import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native"
import { PixelScalable } from "../../../../hooks/Template"
import { useEffect, useState } from "react"
import { EFilesGroupStatus, EFileStatus, IFile, TFileType } from "../../../../interface/Files";
import {
  icon_doc,
  icon_jpg, icon_pdf, icon_png
} from "../../../icons/RequiredIcons";
import { PlusJakartaSans_600 } from "../../../../hooks/Texts";
import ZIcon from "../../../icons/icons";
import { useGlobalContext } from "../../../../context/GlobalContext";
import ListAttachedFilesUploadingItem from "../../../../screens/ScanDocument/ListAttachedFilesUploadingItem";


export default function FilesAttachedList(
  {
    attachedFiles,
    totalCountFinishedFiles,
    set_totalCountFinishedFiles,
    // onUploadingFilesChange,
    onDocumentIdReadyForSingleDocument,
  }
    :
    {
      attachedFiles: IFile[],
      totalCountFinishedFiles: number,
      set_totalCountFinishedFiles: (n: number) => void,
      // onUploadingFilesChange?: (countFinishedFiles: number) => void,
      onDocumentIdReadyForSingleDocument?: (file: IFile, documentId: string, AddOrRemove: "add" | "remove") => void
    }
) {

  /*const {
    attachedFiles
  } = useGlobalContext();*/

  /**
   * Will update always when the array files is changing
   */
  const [totalCountFiles, set_totalCountFiles] = useState<number>(0);
  /**
   * totalCountFinishedFiles will hold the uploaded files and the files that have errors
   */
  //const [totalCountFinishedFiles, set_totalCountFinishedFiles] = useState<number>(0);

  useEffect(() => {
    console.log("KODA Chat new attached files lenght:", attachedFiles.length);
    set_totalCountFiles(attachedFiles.length)
  }, [
    attachedFiles.length
  ]);

  /*
  Can't do this, 
  totalCountFinishedFiles is comming from out
  useEffect(() => {
    if (onUploadingFilesChange !== undefined) {
      onUploadingFilesChange(totalCountFinishedFiles);
    }
  }, [
    totalCountFinishedFiles
  ]);*/


  if (attachedFiles.length === 0) {
    return null;
  }

  return <>

    {
      /*
      testing:
      <Text>
      {`
      totalCountFinishedFiles:${totalCountFinishedFiles} / totalCountFiles: ${totalCountFiles}`}
    </Text>*/
    }
    <ScrollView
      horizontal={true}
      showsHorizontalScrollIndicator={false}
      overScrollMode="never"
      // scrollIndicatorInsets={}
      // scrollEnabled={false}
      // disableScrollViewPanResponder={true}
      style={[
        {
          // height: 50,
          // backgroundColor: 'rgba(255,0,0,.2)'
          paddingTop: PixelScalable(16),
          // paddingInline: PixelScalable(8)
        }
      ]}>
      <View style={[
        {
          paddingInline: PixelScalable(8),
          paddingRight: PixelScalable(24), // i add 24 so last item close button will be visible
          flexDirection: 'row'
        }
      ]}>


        {


          attachedFiles.map((file: IFile, key: number) => {
            return <ListAttachedFilesUploadingItem
              key={`item-file-${file.fileName}`}
              style={[
                {
                  marginRight: key < attachedFiles.length - 1 ? PixelScalable(12) : 0,
                }
              ]}
              size="for-chat-attaching"
              file={file}
              startUploading={
                /*uploading === EFilesGroupStatus.UPLOADING
                &&
                itemIndexForUploading === key*/
                true
              }
              onChangeStatus={(
                statusFile: EFileStatus,
                file: IFile,
                newDocumentIdConsumed: string
              ) => {
                /*/if (statusFile === EFileStatus.UPLOADING_FINISHED) {
                  set_uploadedCount(uploadedCount + 1);
                }*/
                if (statusFile === EFileStatus.UPLOADING_FINISHED || statusFile === EFileStatus.UPLOADING_ERROR) {
                  // setItemIndexForUploading(key + 1)
                  set_totalCountFinishedFiles(totalCountFinishedFiles + 1);
                }
                else if (statusFile === EFileStatus.CANCELLED) {
                  if (newDocumentIdConsumed !== "") {
                    // remove it from the attached list
                    if (onDocumentIdReadyForSingleDocument !== undefined) {

                      onDocumentIdReadyForSingleDocument(
                        file,
                        newDocumentIdConsumed,
                        "remove"
                      )
                    }
                  }
                }
              }}
              onUnMounted={(file: IFile, statusFile: EFileStatus) => {
                if (statusFile === EFileStatus.UPLOADING_FINISHED || statusFile === EFileStatus.UPLOADING_ERROR) {
                  // console.log("totalCountFinishedFiles - 1:", totalCountFinishedFiles - 1);
                  if (totalCountFinishedFiles - 1 >= 0) {
                    set_totalCountFinishedFiles(totalCountFinishedFiles - 1);
                  }
                }

                console.log(`totalCountFinishedFiles: ${totalCountFinishedFiles}`);
                if (totalCountFinishedFiles < 0) {
                  set_totalCountFinishedFiles(0);
                }

              }}
              onDocumentIdConsumedFromFirebase={(file: IFile, newDocumentIdConsumed: string) => {
                if (newDocumentIdConsumed !== "") {
                  // Add for attached list

                  if (onDocumentIdReadyForSingleDocument !== undefined) {

                    onDocumentIdReadyForSingleDocument(
                      file,
                      newDocumentIdConsumed,
                      "add"
                    )
                  }

                }
              }}
            />
          })

        }
      </View>
    </ScrollView>
  </>
}