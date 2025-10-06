import { PixelRatio, Text, View } from "react-native";
import BannerPlan from "../../components/banners/BannerPlan";
import ScreenHeaderTitleBack from "../../components/screens/headers/ScreenHeaderTitleBack";
import ScreenContainer from "../../components/screens/ScreenContainer";
import { PlusJakartaSans_700 } from "../../hooks/Texts";
import { PixelScalable } from "../../hooks/Template";
import ZCheckBoxSwitch from "../../components/inputs/ZCheckBoxSwitch";
import SubscribtionPropertyBox from "./SubscribtionPropertyBox";
import { DemoSubscribtions, EAITItle, EPlanTypeTitle, IPlan } from "../../interface/Subscribtion";
import { useRoute } from '@react-navigation/native';
import FooterSubmitButtons from "../../components/screens/footers/FooterSubmitButtons";
import ZButton from "../../components/buttons/ZButton";

export default function ScreenSettingsSubscribtionView(){

  // const plan: IPlan = DemoSubscribtions[0];

  
  const route = useRoute();

  // Destructure the params from route.params
  const { planShared } = route.params;
  const plan: IPlan = planShared as IPlan;


  return <ScreenContainer
    header={<ScreenHeaderTitleBack title={EPlanTypeTitle(plan.type)} />}
    footer={
      plan.current!==true?
      <FooterSubmitButtons children={<>
        <ZButton color="dark-stars" title="Upgrade Now" />
      </>} />
      :
      null
    }
  >
    <BannerPlan 
      title={EPlanTypeTitle(plan.type)}
      subtitle={plan.description}
      current={plan.current===true}
    />

    <View>
      <View style={[
        {
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: PixelScalable(12)
        }
      ]}>
        <Text style={[
          {
            color: '#32302C',
            fontFamily: PlusJakartaSans_700,
            fontSize: PixelScalable(16),
            lineHeight: PixelScalable(24),

          }
        ]}>General Features</Text>

        <ZCheckBoxSwitch checkedFromOut={true} title="Annual" />

      </View>

      <View style={[
        {
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'stretch'
        }
      ]}>
        <SubscribtionPropertyBox icon="coins" value={`$${plan.price}`} description={"Price"} />
        <SubscribtionPropertyBox 
          icon="save" 
          value={`${plan.storage} GB`} 
          valueYellow={plan.shared===true?`Shared`:undefined}
          description="Storage"
          
          />
        <SubscribtionPropertyBox icon="user" value={`${plan.countUsers}`} description="Users" />
        <SubscribtionPropertyBox icon="pencil-ai" value={EAITItle(plan.ai)} description="AI" />
      </View>

    </View>

  </ScreenContainer>
}