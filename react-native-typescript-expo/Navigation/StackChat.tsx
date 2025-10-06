import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import ScreenDocuments from "../screens/TabHome/ScreenDocuments";
import { Text } from "react-native";
import ScreenChatHome from "../screens/TabChat/ScreenChatHome";
import ScreenChatGenerating from "../screens/TabChat/ScreenChatGenerating";
import ScreenChatArchive from "../screens/TabChat/ScreenChatArchive";



const Stack = createNativeStackNavigator();

const tempComponent = () => {
  return <Text>Temporary component</Text>
}

export default function StackChat() {

  const chatScreens: { route: string, component }[] = [
    { route: 'ChatHome', component: ScreenChatHome },
    { route: 'ChatGenerating', component: ScreenChatGenerating },
    { route: 'ChatArchive', component: ScreenChatArchive }

  ];

  return <Stack.Navigator
    initialRouteName="ChatHome"
    // initialRouteName="ChatGenerating"
    // initialRouteName="DocumentCategoryCreate"
    screenOptions={{

    }}
  >

    {
      chatScreens.map((obj, key: number) => {
        return <Stack.Screen
          options={{
            // header: ()=> obj.header,
            headerShown: false,
          }}
          key={`chat-screen-${key}`}
          name={obj.route}
          component={obj.component}
        />;
      })
    }

  </Stack.Navigator>

}