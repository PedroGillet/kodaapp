import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ScreenHome from "../screens/TabHome/ScreenHome";

const Stack = createNativeStackNavigator();

export default function StackHome(){
  return <Stack.Navigator initialRouteName="RouteHome">
    <Stack.Screen
      name="RouteHome"
      component={ScreenHome}
    />

    

  </Stack.Navigator>
}