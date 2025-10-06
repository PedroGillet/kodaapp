import FooterDocuments from "../../components/screens/footers/FooterDocuments";
import ScreenHeaderWelcomeMarkNotifications from "../../components/screens/headers/ScreenHeaderWelcomeMarkNotifications";
import ScreenContainer from "../../components/screens/ScreenContainer";
import ScanSelectFilesGroup from "../ScanDocument/ScanSelectFilesGroup";

export default function ScreenUploadHome(){
  return <ScreenContainer
  
    header={<ScreenHeaderWelcomeMarkNotifications titleType="full-name" />}
    footer={<FooterDocuments />}

  >
    
    <ScanSelectFilesGroup itIsFor="tab-upload" />

  </ScreenContainer>
}