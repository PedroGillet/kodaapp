import { useState } from "react";
import ZButton from "../../components/buttons/ZButton";
import FooterSubmitButtons from "../../components/screens/footers/FooterSubmitButtons";
import ScreenHeaderWelcomeMarkNotifications from "../../components/screens/headers/ScreenHeaderWelcomeMarkNotifications";
import ScreenContainer from "../../components/screens/ScreenContainer";
import { useGlobalContext } from "../../context/GlobalContext";
import ListAttachedFilesUploading from "../ScanDocument/ListAttachedFilesUploading";
import ScanSelectFilesGroup from "../ScanDocument/ScanSelectFilesGroup";
import { useNavigation } from "@react-navigation/native";
import { EFilesGroupStatus } from "../../interface/Files";
import { PixelScalable } from "../../hooks/Template";





// <ListAttachedFilesUploading
export default function ScreenUploadAttachedDocumentsListUploading() {

  const navigation = useNavigation();

  const {
    attachedFiles,
    set_attachedFiles,
    setGlobalStateChanged
  } = useGlobalContext();


  const [startUploading, set_startUploading] = useState<EFilesGroupStatus>(EFilesGroupStatus.WAIT);

  const [countUploadedFiles, set_countUploadedFiles] = useState<number>(0);
  const [uploadingIsCompleted, set_uploadingIsCompleted] = useState<boolean>(false);


  return <ScreenContainer
    header={<ScreenHeaderWelcomeMarkNotifications titleType="full-name" />}
    footer={<FooterSubmitButtons children={<>
      {
        attachedFiles.length > 0 ?
          <ZButton
            color="dark"
            disabled={uploadingIsCompleted === true}
            marginBottom={uploadingIsCompleted === true ? PixelScalable(10) : 0}
            title={(() => {
              if (startUploading === EFilesGroupStatus.UPLOADING) {
                return `Uploaded  ${countUploadedFiles} / ${attachedFiles.length} documents`;
              }
              return `Upload ${attachedFiles.length} documents`;
            })()}
            loading={[EFilesGroupStatus.UPLOADING_AGAIN, EFilesGroupStatus.UPLOADING].indexOf(startUploading) !== -1 && !uploadingIsCompleted}
            onPress={() => {

              // navigation.navigate('TabDocuments', {screen: "DocumentsHome"})
              set_startUploading(
                startUploading === EFilesGroupStatus.UPLOADING ? EFilesGroupStatus.UPLOADING_AGAIN : EFilesGroupStatus.UPLOADING
              );

            }} />
          :
          null
      }

      {
        uploadingIsCompleted === true ?
          <ZButton
            color="dark"
            title={`Navigate To Home Page`}
            onPress={() => {

              // navigation.navigate('TabDocuments', {screen: "DocumentsHome"})
              /*set_startUploading(
                startUploading === EFilesGroupStatus.UPLOADING ? EFilesGroupStatus.UPLOADING_AGAIN : EFilesGroupStatus.UPLOADING
              );*/
              set_attachedFiles([]);
              setGlobalStateChanged();
              navigation.navigate('TabDocuments', { screen: "DocumentsHome" })

            }} />
          :
          null
      }

    </>} />}
  >
    <ScanSelectFilesGroup darker={true} />

    <ListAttachedFilesUploading
      uploading={startUploading}
      onUploadingListChange={(countUploadedDocs: number) => {
        set_countUploadedFiles(countUploadedDocs)
      }}
      onUploadingListCompleted={() => {
        // console.log("Uploading is completed");
        set_uploadingIsCompleted(true);
      }}
    />


  </ScreenContainer>
}