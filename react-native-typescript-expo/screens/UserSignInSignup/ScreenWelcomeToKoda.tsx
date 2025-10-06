import { Image, Platform, StyleSheet, StyleSheetProperties, Text, TouchableOpacity, View } from "react-native";
import ScreenContainer from "../../components/screens/ScreenContainer";
import { PixelScalable } from "../../hooks/Template";
import HeadingParagraph from "../../components/heading/HeadingParagraph";
import ZButton from "../../components/buttons/ZButton";
import TitleWithLine from "../../components/heading/TitleWithLine";
// import { SvgXml } from "react-native-svg";
// import ZIcon from "../../components/icons/icons";
import { PlusJakartaSans_400, PlusJakartaSans_600 } from "../../hooks/Texts";
// import { useNavigation } from "@react-navigation/native";

const logo_coda = require('./../../assets/images/logo-koda.png');
// const logo_google = require('./../../assets/images/logo-google.svg');
// const logo_apple = require('./../../assets/images/logo-apple.svg');

// import IconGoogle from './../../assets/images/logo-google.svg';
// import IconApple from './../../assets/images/logo-apple.svg';

export default function ScreenWelcomeToKoda(
  {
    navigation
  }
) {

  // const navigation = useNavigation();
  // // console.log('navigation:', navigation);

  return <ScreenContainer
    childrenJustifyContent="center"
    footer={<FooterPrivacyPolicyTexts />}
  >

    <View>


      <View style={[
        {
          alignItems: 'center',
          justifyContent: "center",
          marginBottom: PixelScalable(24)
        }
      ]}>
        <View style={[
          {
            width: PixelScalable(54),
            height: PixelScalable(54),
            borderRadius: PixelScalable(54 / 2),
            backgroundColor: '#E6E6EC',
            alignItems: 'center',
            justifyContent: 'center'
          }
        ]}>
          <Image source={logo_coda} style={[
            {
              width: PixelScalable(47),
              height: PixelScalable(47)
            }
          ]} />
        </View>
      </View>


      <HeadingParagraph
        title="Welcome to Koda"
        paragraph="Keep your files safe. Ask questions. Get instant answers—only you have access."
      />


      <ZButton title="Sign In" color="dark" marginBottom={PixelScalable(24)} onPress={() => {
        navigation.navigate('LoginWithEmailAndPassword');
      }} />

      <TitleWithLine title="OR" marginBottom={PixelScalable(24)} />

      <ZButton title="Sign Up" color="outline-google-login" marginBottom={PixelScalable(16)} onPress={() => {
        navigation.navigate('CreateYourAccount');
      }} />
      <ZButton title="Log in with google" color="outline-google-login" marginBottom={PixelScalable(16)} iconZ="google" onPress={() => {
        navigation.navigate('ScanDocument', { screen: 'ScanDocumentUploadFirstDocument' });
      }} />
      <ZButton title="Log in with Apple" color="outline-google-login" iconZ="apple" onPress={() => {
        navigation.navigate('ScanDocument', { screen: 'ScanDocumentUploadFirstDocument' });
      }} />






    </View>

  </ScreenContainer>
}


export const FooterPrivacyPolicyTexts = () => {



  return <View style={[
    {
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: PixelScalable(20),
      paddingBottom: PixelScalable(Platform.OS === 'ios' ? 32 : 50),
      backgroundColor: '#ffffff'
    }
  ]}>
    <View style={[
      {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        maxWidth: PixelScalable(303)
      }
    ]}>
      <Text style={[
        StyleFooterWelcomeScreen.text,
        {
          // marginRight: PixelScalable(5)
        }
      ]}>By continuing you accept our</Text>
      <TouchableOpacity><Text style={[
        StyleFooterWelcomeScreen.text,
        StyleFooterWelcomeScreen.textLink
      ]}>Terms</Text></TouchableOpacity>
      <Text style={[
        StyleFooterWelcomeScreen.text,
      ]}>and</Text>
      <TouchableOpacity>
        <Text style={
          [
            StyleFooterWelcomeScreen.text,
            StyleFooterWelcomeScreen.textLink,
            { marginRight: 0 }
          ]
        }>Privacy Policy</Text>
      </TouchableOpacity>
    </View>
  </View>
}

const StyleFooterWelcomeScreen = StyleSheet.create({
  text: {
    color: '#6C6B6E',
    fontFamily: PlusJakartaSans_400,
    fontSize: PixelScalable(14),
    lineHeight: PixelScalable(20),
    marginRight: PixelScalable(5)
  },
  textLink: {
    fontFamily: PlusJakartaSans_600,
    color: '#181818'
  }
});