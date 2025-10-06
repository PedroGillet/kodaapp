import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import ScreenDocuments from "../screens/TabHome/ScreenDocuments";
import { Text } from "react-native";
import ScreenSettingsHome from "../screens/TabSettings/ScreenSettingsHome";
import ScreenSettingsProfile from "../screens/TabSettings/ScreenSettingsProfile";
import ScreenSettingsPassword from "../screens/TabSettings/ScreenSettingsPassword";
import ScreenSettingsNotifications from "../screens/TabSettings/SettingsNotifications";
import ScreenSettingsSubscribtions from "../screens/TabSettings/ScreenSettingsSubscribtions";
import ScreenSettingsSubscribtionView from "../screens/TabSettings/ScreenSettingsSubscribtionView";



const Stack = createNativeStackNavigator();

const tempComponent = () => {
  return <Text>Temporary component</Text>
}

export default function StackSettings() {

  const settingsScreens: { route: string, component }[] = [
    { route: 'SettingsHome', component: ScreenSettingsHome },
    { route: 'SettingsProfile', component: ScreenSettingsProfile },
    { route: 'SettingsPassword', component: ScreenSettingsPassword },
    { route: 'SettingsNotifications', component: ScreenSettingsNotifications },
    { route: 'SettingsSubscribtions', component: ScreenSettingsSubscribtions },
    { route: 'SettingsSubscribtionView', component: ScreenSettingsSubscribtionView },
  ];

  return <Stack.Navigator
    initialRouteName="SettingsHome"
    // initialRouteName="SettingsProfile"
    // initialRouteName="SettingsPassword"
    // initialRouteName="SettingsNotifications"
    // initialRouteName="SettingsSubscribtions"
    // initialRouteName="SettingsSubscribtionView"
    screenOptions={{

    }}
  >

    {
      settingsScreens.map((obj, key: number) => {
        return <Stack.Screen
          options={{
            // header: ()=> obj.header,
            headerShown: false,
          }}
          key={`settings-screen-${key}`}
          name={obj.route}
          component={obj.component}
        />;
      })
    }

  </Stack.Navigator>

}