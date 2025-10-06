import { useNavigation } from "@react-navigation/core";
import ZButton from "../../../components/buttons/ZButton";
import HeadingParagraph from "../../../components/heading/HeadingParagraph";
import ZInput from "../../../components/inputs/ZInput";
import FooterSubmitButtons from "../../../components/screens/footers/FooterSubmitButtons";
import ScreenHeaderTitleBack from "../../../components/screens/headers/ScreenHeaderTitleBack";
import ScreenContainer from "../../../components/screens/ScreenContainer";

export default function ScreenSetANewPassword(){
  
  const navigation = useNavigation();

  return <ScreenContainer
    header={<ScreenHeaderTitleBack title="Password Reset" />}
    footer={<FooterSubmitButtons>
      <ZButton color="dark" title="Save" onPress={()=>{
        navigation.navigate('PasswordResetSuccessPage');
      }} />
    </FooterSubmitButtons>}
  >

    <HeadingParagraph 
      title="Set a New Password"
      paragraph="Set a new secure password."
    />
    
    <ZInput label="New Password" placeholder="****" isPassword={true} />
    <ZInput label="Confirm Password" placeholder="****" isPassword={true} />

  </ScreenContainer>
}