import { Text, View } from "react-native";
import ZButtonProfile from "../../components/buttons/ZButtonProfile";
import FooterDocuments from "../../components/screens/footers/FooterDocuments";
import ScreenHeaderWelcomeMarkNotifications from "../../components/screens/headers/ScreenHeaderWelcomeMarkNotifications";
import ScreenContainer from "../../components/screens/ScreenContainer";
import ZButtonPlan from "../../components/buttons/ZButtonPlan";
import ZButtonPlanUpgrade from "../../components/buttons/ZButtonPlanUpgrade";
import { PixelScalable } from "../../hooks/Template";
import { PlusJakartaSans_700 } from "../../hooks/Texts";
import ZButtonSettings from "../../components/buttons/ZButtonSettings";
import { useNavigation } from '@react-navigation/native';
import { signOut } from "firebase/auth";
import { firebase_auth } from "../../firebaseConfig";
import ButtonClearTheCash from "./ButtonClearTheCache";

export default function ScreenSettingsHome() {

  const navigation = useNavigation();

  const DoSignOut = async () => {
    try {
      await signOut(firebase_auth);
    }
    catch (errors) {
      // console.log("Error logging out: ", errors);
    }
  }

  return <ScreenContainer
    header={<ScreenHeaderWelcomeMarkNotifications iconInsteadProfileImage="settings"
      titleCustomText="Settings"
    />}
    footer={<FooterDocuments />}
  >

    <ZButtonProfile onPress={() => {

      navigation.navigate(
        'TabSettings',
        {
          screen: 'SettingsProfile',
          params: {
            // search: searchValue
          }
        })

    }} />


    <View style={[
      {
        flexDirection: 'row',
        alignItems: 'stretch',
        justifyContent: 'space-between',
        marginBottom: PixelScalable(24)
      }
    ]}>
      <ZButtonPlan />
      <ZButtonPlanUpgrade />
    </View>

    <View style={[
      {
        marginBottom: PixelScalable(32)
      }
    ]}>
      <Text style={[
        {
          color: '#32302C',
          fontFamily: PlusJakartaSans_700,
          marginBottom: PixelScalable(12),
          fontSize: PixelScalable(16),
          lineHeight: PixelScalable(24)
        }
      ]}>General</Text>

      <ZButtonSettings icon="key" label="Password" onPress={() => {
        navigation.navigate("TabSettings", { screen: "SettingsPassword" })
      }} />
      <ZButtonSettings icon="bell" label="Notifications" onPress={() => {
        navigation.navigate("TabSettings", { screen: "SettingsNotifications" })
      }} />

      <ButtonClearTheCash />

      <ZButtonSettings
        icon="logout"
        iconRotation={90}
        hideArrow={true}
        label="Log Out"
        textColor="danger"
        onPress={() => {
          // console.log('Signout init');
          DoSignOut()
        }}
      />

    </View>


  </ScreenContainer>
}