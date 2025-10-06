import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import ScreenHome from "../screens/TabHome/ScreenHome";

// import { Text, View } from "react-native";
import ScreenWelcomeToKoda from "../screens/UserSignInSignup/ScreenWelcomeToKoda";
import ScreenLoginEmailAndPassword from "../screens/UserSignInSignup/Login/ScreenLoginEmailAndPassword";
import ScreenForgotPassword from "../screens/UserSignInSignup/ForgotPassword/ScreenForgotPassword";
import ScreenSetANewPassword from "../screens/UserSignInSignup/ForgotPassword/ScreenSetANewPassword";
import ScreenChangedPasswordSuccessPage from "../screens/UserSignInSignup/ForgotPassword/ScreenChangedPasswordSuccessPage";
import ScreenCreateYourAccount from "../screens/UserSignInSignup/CreateAccount/ScreenCreateYourAccount";
import ScreenCreateYourAccountAuthentification from "../screens/UserSignInSignup/CreateAccount/ScreenCreateYourAccountAuthentification";
import ScreenEnterYourPhoneNumber from "../screens/UserSignInSignup/CreateAccount/ScreenEnterYourPhoneNumber";
import ScreenCreateYourAccount2StepVerification from "../screens/UserSignInSignup/CreateAccount/ScreenCreateYourAccount2StepVerification";

const Stack = createNativeStackNavigator();



/*const demoContent = ()=>{
  return <View>

    {
      [1,2,3,4,5,6,7,8,9,9,9,9,9,4,4,4,4,4,4,4,4,4,4,4,3,4,5,6,7,8,9,9,9,9,9,4,4,4,4,4,4,4,4,4,4,4,3,4,5,6,7,8,9,9,9,9,9,4,4,4,4,4,4,4,4,4,4,4,3,4,5,6,7,8,9,9,9,9,9,4,4,4,4,4,4,4,4,4,4,4,3,4,5,6,7,8,9,9,9,9,9,4,4,4,4,4,4,4,4,4,4,4,3,4,5,6,7,8,9,9,9,9,9,4,4,4,4,4,4,4,4,4,4,4,3,4,5,6,7,8,9,9,9,9,9,4,4,4,4,4,4,4,4,4,4,4].map((obj, key)=>{
        return <Text key={`base-component-demo-${key}`}>Base component demo</Text>;
      })
    }

  </View>
}*/

export default function StackUserAuth() {

  const authRoutesScreens: { route: string, component: any }[] = [
    { route: 'WelcomeToKoda', component: ScreenWelcomeToKoda },
    { route: 'LoginWithEmailAndPassword', component: ScreenLoginEmailAndPassword },
    { route: 'ForgotPassword', component: ScreenForgotPassword },
    { route: 'SetANewPassword', component: ScreenSetANewPassword },
    { route: 'PasswordResetSuccessPage', component: ScreenChangedPasswordSuccessPage },
    { route: 'CreateYourAccount', component: ScreenCreateYourAccount },
    { route: 'CreateYourAccountAuthentification', component: ScreenCreateYourAccountAuthentification },
    { route: 'CreateYourAccountEnterYourPhoneNumber', component: ScreenEnterYourPhoneNumber },
    { route: 'CreateYourAccount2StepVerification', component: ScreenCreateYourAccount2StepVerification },


  ];

  return <Stack.Navigator
    // initialRouteName="WelcomeToKoda"
    initialRouteName="LoginWithEmailAndPassword"
    // initialRouteName="ForgotPassword"
    // initialRouteName="CreateYourAccount"
    // initialRouteName="CreateYourAccountAuthentification"
    // initialRouteName="CreateYourAccount2StepVerification"
    screenOptions={{

    }}
  >

    {
      authRoutesScreens.map((obj, key: number) => {
        return <Stack.Screen
          options={{
            // header: ()=> obj.header,
            headerShown: false,
          }}
          key={`user-auth-screen-${key}`}
          name={obj.route}
          component={obj.component}
        />;
      })
    }

  </Stack.Navigator>

}