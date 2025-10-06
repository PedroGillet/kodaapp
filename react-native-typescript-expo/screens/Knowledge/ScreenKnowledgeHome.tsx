
import { Button, Text, TextInput, View } from "react-native";
import { useGlobalContext } from "../../context/GlobalContext";
import { useState } from "react";
import * as ImagePicker from 'expo-image-picker';
// import * as DocumentPicker from 'expo-document-picker';
import { IExpoImageAsset } from "../../interface/Expo";
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage'; // Modular Firebase Storage
import { db, storage } from "../../firebaseConfig";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";


export default function ScreenKnowledgeHome() {

  const {

    isLogged,
    getLoggedUser

  } = useGlobalContext();

  const [errorMessage, set_errorMessage] = useState<Error | null>(null);
  const [selectedImageDocumentPath, set_selectedImageDocumentPath] = useState<string>('');
  const [uploadingPercentImage, set_uploadingPercentImage] = useState<number>(0);
  const [selectedImage, set_selectedImage] = useState<IExpoImageAsset | null>(null);



  const ___AtachImage = async () => {
    try {
      let resultImageSelecting = await ImagePicker.launchImageLibraryAsync({
        allowsEditing: false,
        quality: 1,
        allowsMultipleSelection: false,
        // selectionLimit: 5
      });
      if (!resultImageSelecting.canceled && resultImageSelecting.assets && resultImageSelecting.assets.length === 1) {
        // console.log(resultImageSelecting.assets);
        const selectedImage: IExpoImageAsset = resultImageSelecting.assets[0] as IExpoImageAsset;
        set_selectedImage(selectedImage);
        set_selectedImageDocumentPath(selectedImage.fileName);
      }
      else {
        // cancelled
        set_errorMessage({ name: 'Selecting Image', message: 'Selecting Image Cancelled' } as Error);
      }
    }
    catch (error) {
      set_errorMessage(error as Error)
    }
    finally { }
  }
  const ___UploadTheImage = async () => {
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}-${selectedImage?.fileName}`;
    const storageRef = ref(storage, `${getLoggedUser().uid}/images/${fileName}`);

    let blob;
    try {
      const response = await fetch(selectedImage?.uri as string);
      blob = await response.blob();
    }
    catch (error) {
      set_errorMessage(error as Error);
    }
    finally {
      // finally actions
    }

    // starting to uploading
    const uploadTask = uploadBytesResumable(storageRef, blob);
    uploadTask.on('state_changed',
      (snapshot) => {
        const progress = 100 * (snapshot.bytesTransferred / snapshot.totalBytes);
        set_uploadingPercentImage(Number(progress))
      },
      (error) => {
        set_errorMessage(error as Error)
      },
      async () => {
        const url = await getDownloadURL(uploadTask.snapshot.ref);
        await addDoc(collection(db, 'users_uploads'), {
          userId: getLoggedUser().uid,
          fileName: fileName,
          fileMimeType: selectedImage?.mimeType,
          fileType: selectedImage?.type,
          downloadUrl: url,
          uploadedAt: serverTimestamp()
        });
      }
    )
  }


  return <View>

    {
      !isLogged()
        ?
        <Text style={{
          color: 'red'
        }}>You must be logged to upload files</Text>
        :
        null
    }
    {
      errorMessage !== null
        ?
        <Text style={{
          color: 'red'
        }}>
          {`${errorMessage?.name} ${errorMessage?.message}`}
        </Text>
        :
        null
    }

    <Text>
      Knoledge page
    </Text>

    <Input placeholder="Search your documents..." />

    <Text>Documents lists</Text>

    <Button title={'Attach Image'} onPress={() => {
      ___AtachImage();
    }} />

    {
      selectedImage !== null ?
        <>
          <Button title={"Upload the Image"} onPress={() => {
            ___UploadTheImage();
          }} />
          <Text>Uploading: {uploadingPercentImage.toString()}%</Text>
        </>
        :
        null
    }



    <Button title={'Attach document'} />
    <Button title={"Upload the document"} />


    <TextInput placeholder="Select Image/Document Name" value={selectedImageDocumentPath} />

  </View>
}