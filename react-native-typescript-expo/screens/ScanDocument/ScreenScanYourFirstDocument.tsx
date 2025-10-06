import ScreenHeaderTitleBack from "../../components/screens/headers/ScreenHeaderTitleBack";
import ScreenContainer from "../../components/screens/ScreenContainer";
import ScanSelectFilesGroup from "./ScanSelectFilesGroup";

export default function ScreenScanYourFirstDocument(){
  return <ScreenContainer 
    childrenJustifyContent="center"
    header={<ScreenHeaderTitleBack 
      title="Upload first Doc" 
      addSkip={true}
      skipTabRoute="ScanDocument"
      skipTabScreenRoute="ScanDocumentScanWelcome"
      backRoute="TabLogin"
      />}
      backgroundColorForScrollView="#F5F5F5"
  >

    <ScanSelectFilesGroup /> 

  </ScreenContainer>
}