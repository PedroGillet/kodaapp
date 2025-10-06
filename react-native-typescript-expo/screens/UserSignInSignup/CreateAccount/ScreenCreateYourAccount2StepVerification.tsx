import { useNavigation } from "@react-navigation/core";
import ZButton from "../../../components/buttons/ZButton";
import HeadingParagraph from "../../../components/heading/HeadingParagraph";
import ZInput from "../../../components/inputs/ZInput";
import FooterSubmitButtons from "../../../components/screens/footers/FooterSubmitButtons";
import ScreenHeaderTitleBack from "../../../components/screens/headers/ScreenHeaderTitleBack";
import ScreenContainer from "../../../components/screens/ScreenContainer";
import { PixelScalable } from "../../../hooks/Template";
import ZInput6Codes from "../../../components/inputs/ZInput6Codes";

export default function ScreenCreateYourAccount2StepVerification(){

  const navigation = useNavigation();

  return <ScreenContainer
  
    header={<ScreenHeaderTitleBack title="OTP" />}
    footer={
      <FooterSubmitButtons>
        <ZButton 
          color="dark" 
          // disabled={true}
          marginBottom={PixelScalable(16)} title="Verify & Continue" onPress={()=>{
          navigation.navigate('ScanDocument', {screen:'ScanDocumentUploadFirstDocument'});
        }} />
        <ZButton title="Send via WhatsApp instead" color="outline-google-login" iconZ="whatsapp" onPress={()=>{
          navigation.navigate('ScanDocument', {screen:'ScanDocumentUploadFirstDocument'});
        }} />
      </FooterSubmitButtons>
    }

  >

    <HeadingParagraph
      title="2-Step Verification"
      paragraph="Keep your Koda account safe. Enter the 6-digit code sent to your phone."
    />

    <ZInput 
      label="Phone" 
      labelRight="Change Number"
      isOnlyAText={true} valueOut="+1 ••• •••• 521" />

    <ZInput6Codes  />

  </ScreenContainer>
}