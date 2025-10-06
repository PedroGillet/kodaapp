import { useNavigation } from "@react-navigation/core";
import ZButton from "../../../components/buttons/ZButton";
import HeadingParagraph from "../../../components/heading/HeadingParagraph";
import ScreenHeaderTitleBack from "../../../components/screens/headers/ScreenHeaderTitleBack";
import ScreenContainer from "../../../components/screens/ScreenContainer";
import { PixelScalable } from "../../../hooks/Template";
import FooterSubmitButtons from "../../../components/screens/footers/FooterSubmitButtons";

export default function ScreenCreateYourAccountAuthentification(){

  
  const navigation = useNavigation();

  return <ScreenContainer
    header={<ScreenHeaderTitleBack title="Authentification" />}
    footer={<FooterSubmitButtons>
      <ZButton color="dark" title="Send Code" onPress={()=>{
        navigation.navigate('CreateYourAccountEnterYourPhoneNumber');
      }} />
    </FooterSubmitButtons>}
  >

    <HeadingParagraph 
      title="Authentification"
      paragraph="Choose a method to authenticate your account."
    />

    <ZButton title="Continue With Email" color="outline-google-login" marginBottom={PixelScalable(16)} iconZ="envelope" onPress={()=>{
      navigation.navigate('ScanDocument', {screen:'ScanDocumentUploadFirstDocument'});
    }} />
    <ZButton title="Continue With Phone" color="outline-google-login" marginBottom={PixelScalable(16)} iconZ="phone" onPress={()=>{
      navigation.navigate('CreateYourAccountEnterYourPhoneNumber');
    }} />

  </ScreenContainer>
}