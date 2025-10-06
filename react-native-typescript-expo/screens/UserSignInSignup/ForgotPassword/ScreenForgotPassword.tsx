import { useNavigation } from "@react-navigation/core";
import ZButton from "../../../components/buttons/ZButton";
import HeadingParagraph from "../../../components/heading/HeadingParagraph";
import ZInput from "../../../components/inputs/ZInput";
import FooterSubmitButtons from "../../../components/screens/footers/FooterSubmitButtons";
import ScreenHeaderTitleBack from "../../../components/screens/headers/ScreenHeaderTitleBack";
import ScreenContainer from "../../../components/screens/ScreenContainer";

export default function ScreenForgotPassword(){
  
  const navigation = useNavigation();

  return <ScreenContainer
    header={<ScreenHeaderTitleBack title="Password Reset" />}
    footer={<FooterSubmitButtons>
      <ZButton color="dark" title="Continue" onPress={()=>{
        navigation.navigate('SetANewPassword');
      }} />
    </FooterSubmitButtons>}
  >
    
    <HeadingParagraph 
      title="Forgot Password?"
      paragraph="Let’s get you back in. Enter Backup Key."
    />

    <ZInput label="Backup Key" placeholder="Enter Backup Key" />

  </ScreenContainer>
}