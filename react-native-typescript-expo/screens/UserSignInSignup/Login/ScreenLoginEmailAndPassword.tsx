import { Text, TouchableOpacity, View } from "react-native";
import ScreenContainer from "../../../components/screens/ScreenContainer";
import ScreenHeaderTitleBack from "../../../components/screens/headers/ScreenHeaderTitleBack";
import HeadingParagraph from "../../../components/heading/HeadingParagraph";
import ZInput from "../../../components/inputs/ZInput";
import { PixelScalable } from "../../../hooks/Template";
import {
  // PlusJakartaSans_500, 
  PlusJakartaSans_600
} from "../../../hooks/Texts";
import { useState } from "react";
import ZCheckbox from "../../../components/inputs/ZCheckbox";
import FooterSubmitButtons from "../../../components/screens/footers/FooterSubmitButtons";
import ZButton from "../../../components/buttons/ZButton";
import { useNavigation } from "@react-navigation/native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { firebase_auth } from "../../../firebaseConfig";
import { IFirebase_UserAuth } from "../../../interface/Auth";
import NotificationAfterAction from "../../../components/balloons/NotificationAfterAction";
import { ENotificationType, INotification } from "../../../interface/Notifications";

export default function ScreenLoginEmailAndPassword() {

  const navigation = useNavigation();

  const [rememberFor30days, set_rememberFor30days] = useState<boolean>(false);
  const [email, set_email] = useState<string>('zlatkoflash@gmail.com');
  const [password, set_password] = useState<string>('derkoskiA1#');
  const [loading, set_loading] = useState<boolean>(false);
  const [errorMessage, set_ErrorMesage] = useState<string>("");
  const [showNotificationError, set_showNotificationError] = useState<boolean>(false);

  const Login = async () => {
    set_loading(true);
    set_ErrorMesage("");
    set_showNotificationError(false);
    try {
      const {
        operationType,
        providerId,
        user
      } = await signInWithEmailAndPassword(
        firebase_auth,
        email,
        password
      );

      // user.
      const _user_: IFirebase_UserAuth = user as IFirebase_UserAuth;
      //_user_.

      // console.log( operationType, providerId, user);

      for (let i in user) {
        // console.log(`${i}: ${user[i]}`);
      }

      set_loading(false);

    }
    catch (error) {

      // console.log(error);

      set_ErrorMesage("Login failed. Please check your credentials.")
      set_loading(false);
      set_showNotificationError(true);

    }
  }

  return <ScreenContainer
    childrenJustifyContent="flex-start"
    // headerContent={}
    header={<ScreenHeaderTitleBack
      title="Sign in"
      backRoute="WelcomeToKoda"
    />}

    footer={<FooterSubmitButtons notifications={
      <NotificationAfterAction
        position="above-element"
        // label="Link Copied to clipboard" 
        // show={true} 
        // showF={(v:boolean)=>{}}
        show={showNotificationError}
        set_show={set_showNotificationError}
        notification={{
          message: "Hmm, that didn’t work. Double-check your email and password and try again.",
          type: ENotificationType.Error
        } as INotification}
      />
    }>
      <ZButton color="dark" title="Sign In" loading={loading} onPress={() => {
        // navigation.navigate();
        // this is when we were testing :)
        // navigation.navigate('ScanDocument', { screen: 'ScanDocumentUploadFirstDocument' });

        Login()
      }} />
    </FooterSubmitButtons>}

  >

    <HeadingParagraph
      title="Welcome back!"
      paragraph="Please enter your credentials to log in."
    />

    {
      /*errorMessage!==""
      ?
      <View style={[
        {
          marginBottom: PixelScalable(20)
        }
      ]}>
        <Text style={[
          {
            textAlign: 'center',
            color: '#D92D20',
            fontSize: PixelScalable(14),
            lineHeight: PixelScalable(20),
            fontFamily: PlusJakartaSans_600
          }
        ]}>{errorMessage}</Text>
      </View>
      :
      null*/
    }


    <ZInput
      placeholder="Enter your email"
      isEmail={true}
      label="Email"
      valueOut={email}
      valueOutSet={set_email}
    />
    <ZInput
      placeholder="••••••••"
      isPassword={true}
      label="Password"
      valueOut={password}
      valueOutSet={set_password}
    />


    <View style={[
      {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: "center"
      }
    ]}>
      <View style={{ maxWidth: '50%' }}>
        <ZCheckbox
          checked={rememberFor30days}
          set_checked={set_rememberFor30days}
          label="Remember for 30 days"
        />
      </View>
      <TouchableOpacity onPress={() => { }} style={{ maxWidth: '50%' }} onPress={() => {
        navigation.navigate('ForgotPassword');
      }}>
        <Text style={[
          {
            color: '#181818',
            fontSize: PixelScalable(16),
            lineHeight: PixelScalable(24),
            fontFamily: PlusJakartaSans_600
          }
        ]}>Forgot Password?</Text>
      </TouchableOpacity>
    </View>


  </ScreenContainer>
}