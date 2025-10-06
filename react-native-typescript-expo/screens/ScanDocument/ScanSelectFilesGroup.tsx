import { Alert, Image, Platform, Text, View } from "react-native";
import ZIcon from "../../components/icons/icons";
// import { Image } from "react-native-elements";
import { PixelScalable } from "../../hooks/Template";
import { PlusJakartaSans_500, PlusJakartaSans_600, PlusJakartaSans_700 } from "../../hooks/Texts";
import ZButton from "../../components/buttons/ZButton";
import { useNavigation } from "@react-navigation/native";
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import { useGlobalContext } from "../../context/GlobalContext";
import { IFile } from "../../interface/Files";
import * as FileSystem from 'expo-file-system';
import { File, Directory, Paths } from 'expo-file-system';
import { createCacheDirectory, GetAttachedFileListOfDocumentPicker, PrettifyFileName, SUB_CACHE_DIRECTORY } from "../../hooks/files";

const thefolder = require('./../../assets/images/folder-documents.png');

export default function ScanSelectFilesGroup(
  {
    darker,
    /**
     * itIsFor will show to the component for where it is
     * after login screen or when is in the document tab upload 
     */
    itIsFor,
  }
    :
    {
      darker?: boolean,
      itIsFor?: "after-login" | "tab-upload"
    }
) {



  const {
    attachedFiles,
    set_attachedFiles
  } = useGlobalContext();

  const navigation = useNavigation();

  const OpenPickerForDocuments = async () => {


    // DocumentPick
    /*
    'expo-document-picker':*/

    try {
      let result = await DocumentPicker.getDocumentAsync({
        multiple: true,
        copyToCacheDirectory: false, // Set this to false to avoid permission issues,
        type: '*/*'
      });
      // console.log("result:", result);


      /*await createCacheDirectory();
      const filesForUploading: IFile[] = [];


      for (let i = 0; i < result.assets?.length; i++) {
        // console.log('file >>> :');
        // console.log("result.assets[i]:", result.assets[i]);

        // const originalUri = result.assets[i].uri;
        const originalFileName = result.assets[i].name;

        // Step 2: Create a new, unique temporary file path.
        // This is the key to solving the "unsupported scheme" error.
        const now = new Date();
        // const timestamp = now.toISOString().replace(/[:.]/g, '-');
        const newFileNameInCachSystem = `${now.valueOf()}-${PrettifyFileName(originalFileName)}`;

        const fileAttached = new File(result.assets[i].uri);
        // fileAttached.move(new Directory(Paths.cache, SUB_CACHE_DIRECTORY));
        const fileForCach = new File(Paths.cache, SUB_CACHE_DIRECTORY, newFileNameInCachSystem);
        const contentFileAttached = await fileAttached.bytes();
        fileForCach.write(contentFileAttached);


        const fileForUploading: IFile = {
          fileNameOriginal: result.assets[i].name,
          fileName: newFileNameInCachSystem,
          size: result.assets[i].size,
          mimeType: result.assets[i].mimeType,
        } as IFile;

        filesForUploading.push(fileForUploading);
        // set_attachedFiles([...attachedFiles, ...(result.assets as IFile[])]);

      }*/

      const filesForUploading = await GetAttachedFileListOfDocumentPicker(
        result.assets
      );


      // attachedFiles.push( fileForUploading );
      // set_attachedFiles([...attachedFiles]);

      set_attachedFiles([...attachedFiles, ...(filesForUploading as IFile[])]);

      navigation.navigate('TabUpload', { screen: "UploadAttachedDocumentsListUploading" });

    }
    catch (errors) {
      // console.log('errros attaching files:', errors);
    }


  }

  return <View style={[
    (darker === true ? { backgroundColor: '#F5F5F5', borderRadius: PixelScalable(20), paddingVertical: PixelScalable(54), paddingHorizontal: PixelScalable(17), marginBottom: PixelScalable(24) } : null)
  ]}>
    <View style={[
      {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: PixelScalable(32)
      }
    ]}>
      <Image style={{
        width: PixelScalable(86),
        height: PixelScalable(80)
      }} source={thefolder} />
    </View>

    <View style={[
      {
        marginBottom: PixelScalable(32),
        marginInline: 'auto',
        maxWidth: PixelScalable(366)
      }
    ]}>
      <Text style={[
        {
          textAlign: "center",
          fontSize: PixelScalable(20),
          lineHeight: PixelScalable(30),
          fontFamily: PlusJakartaSans_600,
          color: '#32302C',
          marginBottom: PixelScalable(4)
        }
      ]}>Upload Documents</Text>
      <Text style={[
        {
          textAlign: "center",
          fontSize: PixelScalable(16),
          lineHeight: PixelScalable(24),
          fontFamily: PlusJakartaSans_500,
          color: '#6C6B6E'
        }
      ]}>
        Start with uploading your first document. Supported files: SVG, PNG, JPG or GIF (max. 800x400px). <Text style={[
          {
            fontFamily: PlusJakartaSans_700
          }
        ]}>All file types supported (max 15MB)</Text>
      </Text>
    </View>

    <View style={[
      {
        width: '100%',
        maxWidth: PixelScalable(340),
        marginInline: 'auto',
        flexDirection: "row",
        justifyContent: 'space-between',
        alignItems: "center"
      }
    ]}>
      <View style={{
        width: '47%',
      }}>
        <ZButton color="outline-light" title="Scan" iconZ="scan" onPress={() => {
          // navigation is demo trought the templates
          /*if (itIsFor === 'tab-upload') {
            navigation.navigate('TabUpload', { screen: "UploadAttachedDocumentsListUploading" });
          }
          else {
            navigation.navigate('ScanDocumentScanWelcome');
          }*/
          navigation.navigate('ScanDocument', { screen: "ScanDocumentScanWelcome" });
        }} />
      </View>
      <View style={{
        width: '47%',
      }}>
        <ZButton color="dark" title="Select Files" onPress={() => {
          // as i said before, navigation is only a demo
          /*
          This is for the demo :)
          if(itIsFor==='tab-upload'){
            navigation.navigate('TabUpload', {screen:"UploadAttachedDocumentsListUploading"});
          }
          else{
            navigation.navigate("ScanDocumentUploadDocumentsAndTheListOfTheAttachedDocuments");
          }
          let's go real uploading documents :D  
          */

          OpenPickerForDocuments();

        }} />
      </View>
    </View>

  </View>
}