import { useNavigation } from "@react-navigation/core";
import ZButton from "../../../components/buttons/ZButton";
import HeadingParagraph from "../../../components/heading/HeadingParagraph";
import ZInput from "../../../components/inputs/ZInput";
import FooterSubmitButtons from "../../../components/screens/footers/FooterSubmitButtons";
import ScreenHeaderTitleBack from "../../../components/screens/headers/ScreenHeaderTitleBack";
import ScreenContainer from "../../../components/screens/ScreenContainer";

export default function ScreenEnterYourPhoneNumber(){

  const navigation = useNavigation();

  return <ScreenContainer
    header={<ScreenHeaderTitleBack 
      title="Phone Number"
    />}
    footer={<FooterSubmitButtons>
      <ZButton color="dark" title="Send Code" onPress={()=>{
        navigation.navigate('CreateYourAccount2StepVerification');
      }} />
    </FooterSubmitButtons>}
  >

    <HeadingParagraph
      title="Enter Your Phone number"
      paragraph="Authenticate your account via SMS."
    />

    <ZInput label="Phone Number" placeholder="+ 112 6280 1890" isPhoneNumber={true} />

  </ScreenContainer>
}