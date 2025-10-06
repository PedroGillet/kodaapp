import { useNavigation } from "@react-navigation/core";
import ZButton from "../../../components/buttons/ZButton";
import FooterSubmitButtons from "../../../components/screens/footers/FooterSubmitButtons";
import ScreenContainer from "../../../components/screens/ScreenContainer";
import HeadingParagraph from "../../../components/heading/HeadingParagraph";
import { View } from "react-native";
import ZIcon from "../../../components/icons/icons";
import { PixelScalable } from "../../../hooks/Template";
import CirclesIcon from "../../../components/icons/CirclesIcon";

export default function ScreenChangedPasswordSuccessPage(){
  
  const navigation = useNavigation();

  return <ScreenContainer childrenJustifyContent="center" footer={<FooterSubmitButtons>
    <ZButton color="dark" title="Back to Log In" onPress={()=>{
      navigation.navigate('LoginWithEmailAndPassword');
    }} />
  </FooterSubmitButtons>}>

    {
      /*<View style={{
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: PixelScalable(22)
    }}>
      <View style={{
        alignItems: 'center',
        justifyContent: 'center',
        width: PixelScalable(140),
        height: PixelScalable(140),
        borderRadius: PixelScalable(.5*140),
        backgroundColor: 'rgba(52, 168, 83, 0.6)'
      }}>
        <View style={{
          alignItems: 'center',
          justifyContent: 'center',
          width: PixelScalable(120),
          height: PixelScalable(120),
          borderRadius: PixelScalable(.5*120),
          backgroundColor: 'rgba(52, 168, 83, 0.6)'
        }}>
          <View style={{
            alignItems: 'center',
            justifyContent: 'center',
            width: PixelScalable(100),
            height: PixelScalable(100),
            borderRadius: PixelScalable(.5*100),
            backgroundColor: 'rgba(52, 168, 83, 0.6)'
          }}>
            <ZIcon type="check" width={PixelScalable(56)} height={PixelScalable(56)} />
          </View>
        </View>
      </View>
    </View>*/
    }

    <CirclesIcon style={{
      marginBottom: PixelScalable(22)
    }} />

    <HeadingParagraph 
      title="Congratulations!"
      paragraph="Your password has been reset."
    />

  </ScreenContainer>
}