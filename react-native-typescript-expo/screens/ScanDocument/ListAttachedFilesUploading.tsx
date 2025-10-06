import { Text, View } from "react-native";
import { PixelScalable } from "../../hooks/Template";
// import { Image } from "react-native-elements";
import { PlusJakartaSans_500, PlusJakartaSans_600 } from "../../hooks/Texts";
import { EFilesGroupStatus, EFileStatus, IFile, TFileType } from "../../interface/Files";
import ListAttachedFilesUploadingItem from "./ListAttachedFilesUploadingItem";
import { useGlobalContext } from "../../context/GlobalContext";
import { useEffect, useState } from "react";



export default function ListAttachedFilesUploading(
  {
    uploading,
    onUploadingListChange,
    onUploadingListCompleted
  }
    :
    {
      uploading: EFilesGroupStatus,
      onUploadingListChange?: (numberOfFilesUploaded: number) => void,
      onUploadingListCompleted?: () => void
    }
) {

  const {
    attachedFiles
  } = useGlobalContext();


  const [uploadedCount, set_uploadedCount] = useState<number>(0);
  const [itemIndexForUploading, setItemIndexForUploading] = useState<number>(0);
  useEffect(() => {
    if (itemIndexForUploading >= attachedFiles.length && attachedFiles.length > 0) {
      // this is the case when the files are uploaded 
      if (onUploadingListCompleted !== undefined) {
        onUploadingListCompleted();
      }
    }
    if (onUploadingListChange !== undefined) {
      onUploadingListChange(uploadedCount);
    }
  }, [
    itemIndexForUploading,
    uploadedCount
  ]);

  useEffect(() => {
    // console.log('Files for uploading: ', attachedFiles);
  }, [uploading])

  return <View>
    {
      attachedFiles.map((file: IFile, key: number) => {
        return <ListAttachedFilesUploadingItem
          key={`item-file-${file.fileName}`}
          file={file}
          startUploading={
            uploading === EFilesGroupStatus.UPLOADING
            &&
            itemIndexForUploading === key
          }
          onChangeStatus={(
            statusFile: EFileStatus,
            file: IFile
          ) => {
            if (statusFile === EFileStatus.UPLOADING_FINISHED) {
              set_uploadedCount(uploadedCount + 1);
            }
            if (statusFile === EFileStatus.UPLOADING_FINISHED || statusFile === EFileStatus.UPLOADING_ERROR) {
              setItemIndexForUploading(key + 1)
            }
          }}
        />
      })
    }
  </View>
}