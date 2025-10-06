import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ScreenNotificationsHome from "../screens/Notifications/ScreenNotificationsHome";



const Stack = createNativeStackNavigator();

/*const tempComponent = () => {
  return <Text>Temporary component</Text>
}*/

export default function StackNotifications() {

  const settingsScreens: { route: string, component }[] = [
    { route: 'NotificationsHome', component: ScreenNotificationsHome },

  ];

  return <Stack.Navigator
    initialRouteName="NotificationsHome"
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