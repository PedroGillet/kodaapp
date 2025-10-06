import { Text } from "react-native";
import ScreenHeaderTitleBack from "../../components/screens/headers/ScreenHeaderTitleBack";
import ScreenContainer from "../../components/screens/ScreenContainer";
import { PixelScalable } from "../../hooks/Template";
import { PlusJakartaSans_600 } from "../../hooks/Texts";
import ZButtonGroup from "../../components/buttons/ZButtonGroup";
import PlansList from "../../components/lists/PlansList";
import FooterSubmitButtons from "../../components/screens/footers/FooterSubmitButtons";
import ZButton from "../../components/buttons/ZButton";
import { FooterPrivacyPolicyTexts } from "../UserSignInSignup/ScreenWelcomeToKoda";

export default function ScreenSettingsSubscribtions(){
  return <ScreenContainer
    header={<ScreenHeaderTitleBack title="Subscriptions" />}

    footer={<FooterSubmitButtons
      children={<>
        <ZButton color="dark" title="Continue" />
        <FooterPrivacyPolicyTexts />
      </>}
      />}

  >

    <Text style={[
      {
        fontSize: PixelScalable(30),
        lineHeight: PixelScalable(40),
        color: '#32302C',
        fontFamily: PlusJakartaSans_600,
        marginBottom: PixelScalable(24),
        textAlign: 'center'
      }
    ]}>Choose your plan</Text>

    <ZButtonGroup />


    <PlansList />

  </ScreenContainer>
}