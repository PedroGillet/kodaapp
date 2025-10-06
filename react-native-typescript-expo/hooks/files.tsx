import { collection, doc, DocumentData, getDoc, getDocs, limit, orderBy, query, QueryDocumentSnapshot } from "firebase/firestore";
import { EFileTypeOfGettingTheDocument, IFile } from "../interface/Files";
import { firebase_db } from "../firebaseConfig";
import { useGlobalContext } from "../context/GlobalContext";
import { IFirebase_UserAuth } from "../interface/Auth";
import { express_post_documents, express_post_get_file } from "./express";
import { File, Directory, Paths } from 'expo-file-system';


export const SUB_CACHE_DIRECTORY = "KODA-cache";
export const createCacheDirectory = async () => {
  const DirectoryCache = new Directory(Paths.cache, SUB_CACHE_DIRECTORY);
  if (!DirectoryCache.exists) {
    DirectoryCache.create({
      intermediates: true
    });
  }
}

// Function to prettify a file name.
// For example, "example+++ file name.pdf" becomes "ExampleFileName.pdf"
export const PrettifyFileName = (originalFileName: string) => {
  // Separate the base name from the extension
  // Paths.parse('').name
  const baseName = Paths.parse(originalFileName).name;
  const extension = Paths.parse(originalFileName).ext;

  // Remove any non-alphanumeric characters (except spaces) and replace multiple spaces with a single space
  const cleanedBaseName = baseName.replace(/[^a-zA-Z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();

  // Capitalize the first letter of each word and join them without spaces
  const words = cleanedBaseName.split(' ');
  const formattedName = words.map(word =>
    word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
  ).join('');

  return formattedName + extension;
}


export const formatBytes = (bytes: number, decimals: number = 2) => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

/**
 * CryptoEncodedFilePath must have the user id and also the file name to generate the path
 */
export const CryptoEncodedFilePath = (userId: string, filePath: string): string => {
  return `${userId}/documents/${filePath}/encrypted.z`;
}




export const LoadTheDocsFromFirebase = async (loggedUser: IFirebase_UserAuth, documentsCount?: number) => {

  // console.log("LoadTheDocsFromFirebase init");
  /*try{
    const {
      getLoggedUser,
      loggedUser
    } = useGlobalContext();
  }
  catch(errorLoadingGlobalContext){
    // console.log("errorLoadingGlobalContext:", errorLoadingGlobalContext);
  }*/
  // console.log("LoadTheDocsFromFirebase before try");

  try {

    // console.log("LoadTheDocsFromFirebase started");

    const newDocs: IFile[] = [];
    const collectionDocsRef = collection(firebase_db, 'users', loggedUser.uid, 'documents');
    // this get all the documents:

    const queryGetDocsWithLimit = await query(
      collectionDocsRef,
      orderBy('createdAt', 'desc'),
      limit(documentsCount !== undefined ? documentsCount as number : 20)
    );
    // this is loading all documents:
    // const queryGetDocs = await getDocs( collectionDocsRef );
    // this is loading per limit
    const queryGetDocs = await getDocs(queryGetDocsWithLimit);
    // console.log("queryGetDocs:", queryGetDocs);
    queryGetDocs.forEach(document => {
      // console.log("document:", document);
      // const newFIle:IFile = document.data() as IFile;
      const newFIle: IFile = FirebaseDocToIFile(document);
      newFIle.objectID = document.id;
      newDocs.push(newFIle);
    })
    // set_files( newDocs );
    return newDocs;
  }
  catch (errorLoadingTheDocuments) {
    // console.log('errorLoadingTheDocuments:', errorLoadingTheDocuments);
    return [];
  }
}
export const LoadSingleDocFromFirebase = async (docId: string, loggedUser: IFirebase_UserAuth) => {
  try {

    const docRef = doc(firebase_db, `users/${loggedUser.uid}/documents`, docId);

    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {


      // set_file( docSnap.data() as IFile );
      // return docSnap.data();
      return FirebaseDocToIFile(docSnap);
    }
    else {
      // console.log(`Doc Snap don't exist, the document id is: ${docId}`);
      return null;
    }

  }
  catch (errorLoadingDoc) {
    // console.log(`Loading Doc with ID: ${docId} have errors:`, errorLoadingDoc);
    return null;
  }
}

const FirebaseDocToIFile = (documentFB: QueryDocumentSnapshot<DocumentData, DocumentData>): IFile => {
  const file: IFile = documentFB.data() as IFile;
  // console.log("FirebaseDocToIFile doc:", documentFB);
  file.objectID = documentFB.id;
  return file;
}



export const LoadTheDocsFromAlgolia = async (
  search: string,
  loggedUser: IFirebase_UserAuth,
  filters_equal?: { filter_name: string, value: any }[],
  filters_not_equal?: { filter_name: string, value: any }[]
) => {
  try {
    // console.log('Algolia started loading...');
    let filters_equal_string = "";
    if (filters_equal !== undefined) {
      for (let i = 0; i < filters_equal.length; i++) {
        filters_equal_string = `${filters_equal_string} AND ${filters_equal[i].filter_name}:${filters_equal[i].value}`
      }
    }
    let filters_not_equal_string = '';
    if (filters_not_equal !== undefined) {
      for (let i = 0; i < filters_not_equal.length; i++) {
        filters_not_equal_string = `${filters_not_equal_string} AND NOT ${filters_not_equal[i].filter_name}:${filters_not_equal[i].value}`
      }
    }
    const filesAlgolia = await express_post_documents("AlgoliaLoadFiles", {
      testingVariable: true,
      search: search,
      //filters: { userId: loggedUser.uid },
      filter_userId: loggedUser.uid,
      filters_equal: filters_not_equal_string,
      filters_not_equal: filters_equal_string
    },
      loggedUser
    );
    // console.log("filesAlgolia:", filesAlgolia);
    // console.log("filesAlgolia:", filesAlgolia.files);
    // console.log("filters_equal:", filesAlgolia.filters_equal[0]);
    // set_files( filesAlgolia.files as IFile[] );
    return filesAlgolia.files;
  }
  catch (error) {
    // console.log('error loading algolia:', error);
    return [];
  }
}



export const uploadFile = async (data: {
  file: { uri: string, name: string, type: string },
  userId: string,
  fileName: string,
  fileNameCached: string,
  documentGettingType: EFileTypeOfGettingTheDocument
}, loggedUser: IFirebase_UserAuth) => {
  const results = await express_post_documents("ExpressCryptAndUploadTheFile", {
    file: {
      // uri: file.uri,
      uri: data.file.uri,
      name: data.file.name,
      type: data.file.type,
    },
    // anotherVariable: 'Demo Value',
    userId: data.userId,
    fileName: data.fileName,
    fileNameCached: data.fileNameCached,
    documentGettingType: data.documentGettingType
    // type: 'uploading'
    // fileName: file.fileNameOriginal

  }, loggedUser);
  return results;
}


/*export const GetFileThumbnail = async (
  // userId: string,
  loggedUser: IFirebase_UserAuth,
  fileName: string,
  iv: string
) => {
  const file = new File(Paths.cache, SUB_CACHE_DIRECTORY, fileName, '.jpg');
  if (file.exists) {
    // console.log('The Thumbnail is in the cache memory :) ');
    return file;
  }

  // console.log('the thumbnail dont exist in cache, we will try to load from storebase...');


  const buffer = await express_post_get_file(
    loggedUser,
    fileName,
    iv
  );
  // return buffer;
  if (buffer !== null) {
    await file.write(buffer);

    return file;
  }


  return null;
}*/


export const GetAttachedFileListOfDocumentPicker = async (resultDocumentPickerAssets) => {

  const assets = resultDocumentPickerAssets;

  await createCacheDirectory();
  const filesForUploading: IFile[] = [];


  for (let i = 0; i < assets.length; i++) {
    // console.log('file >>> :');
    // console.log("assets[i]:", assets[i]);

    // const originalUri = assets[i].uri;
    const originalFileName = assets[i].name;

    // Step 2: Create a new, unique temporary file path.
    // This is the key to solving the "unsupported scheme" error.
    const now = new Date();
    // const timestamp = now.toISOString().replace(/[:.]/g, '-');
    const newFileNameInCachSystem = `${now.valueOf()}-${PrettifyFileName(originalFileName)}`;

    const fileAttached = new File(assets[i].uri);
    // fileAttached.move(new Directory(Paths.cache, SUB_CACHE_DIRECTORY));
    const fileForCach = new File(Paths.cache, SUB_CACHE_DIRECTORY, newFileNameInCachSystem);
    const contentFileAttached = await fileAttached.bytes();
    fileForCach.write(contentFileAttached);


    const fileForUploading: IFile = {
      fileNameOriginal: assets[i].name,
      fileName: newFileNameInCachSystem,
      size: assets[i].size,
      mimeType: assets[i].mimeType,
    } as IFile;

    filesForUploading.push(fileForUploading);
    // set_attachedFiles([...attachedFiles, ...(assets as IFile[])]);

  }

  return filesForUploading;

}