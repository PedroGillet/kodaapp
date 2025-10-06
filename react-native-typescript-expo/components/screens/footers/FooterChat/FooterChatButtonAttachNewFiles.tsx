import { TouchableOpacity } from "react-native";
import ZIcon from "../../../icons/icons";
import { PixelScalable } from "../../../../hooks/Template";
import * as DocumentPicker from 'expo-document-picker';
import { GetAttachedFileListOfDocumentPicker } from "../../../../hooks/files";
import { IFile } from "../../../../interface/Files";
import { useGlobalContext } from "../../../../context/GlobalContext";

export default function FooterChatButtonAttachNewFiles(
  {
    attachedFiles,
    set_attachedFiles
  }
    :
    {
      attachedFiles: IFile[],
      set_attachedFiles: (files: IFile[]) => void
    }
) {

  /*const {
    set_attachedFiles,
    attachedFiles
  } = useGlobalContext();*/

  const OpenPickerForDocuments = async () => {

    try {
      let result = await DocumentPicker.getDocumentAsync({
        multiple: true,
        copyToCacheDirectory: false, // Set this to false to avoid permission issues,
        type: '*/*'
      });

      const attachedNewDocuments = await GetAttachedFileListOfDocumentPicker(
        result.assets
      );

      set_attachedFiles([...attachedFiles, ...(attachedNewDocuments as IFile[])]);

      console.log("Attached documents from the chat system: ", attachedNewDocuments);

    }
    catch (errors) {

    }


  }

  return <TouchableOpacity onPress={() => {
    OpenPickerForDocuments()
  }}>
    <ZIcon type="paperclip" color="#171717" width={PixelScalable(24)} height={PixelScalable(24)} />
  </TouchableOpacity>;

}