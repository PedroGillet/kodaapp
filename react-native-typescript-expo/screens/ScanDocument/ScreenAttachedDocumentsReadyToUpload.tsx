import ZButton from "../../components/buttons/ZButton";
import FooterSubmitButtons from "../../components/screens/footers/FooterSubmitButtons";
import ScreenHeaderTitleBack from "../../components/screens/headers/ScreenHeaderTitleBack";
import ScreenContainer from "../../components/screens/ScreenContainer";
import ListAttachedFilesUploading from "./ListAttachedFilesUploading";
import ScanSelectFilesGroup from "./ScanSelectFilesGroup";
import { useNavigation } from '@react-navigation/native';

export default function ScreenAttachedDocumentsReadyToUpload(){

  const navigation = useNavigation();

  return <ScreenContainer
    childrenJustifyContent="flex-start"
    header={<ScreenHeaderTitleBack 
      title="Upload first Doc" 
      addSkip={true}
      skipTabRoute="ScanDocument"
      skipTabScreenRoute="ScanDocumentScanWelcome"
    />}

    footer={<FooterSubmitButtons>
      <ZButton color="dark" title="Upload 3 documents" onPress={()=>{
        navigation.navigate("TabDocuments")
      }} />
    </FooterSubmitButtons>}
  >

    <ScanSelectFilesGroup darker={true} />

    <ListAttachedFilesUploading />
    
  </ScreenContainer>
}