import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ScreenDocuments from "../screens/TabHome/ScreenDocuments";
import { Text } from "react-native";
import ScreenDocumentsQuickPreview from "../screens/TabHome/ScreenDocumentsQuickPreview";
import ScreenDocumentsByCategory from "../screens/TabHome/ScreenDocumentsByCategory";
import ScreenDocumentPreview from "../screens/TabHome/ScreenDocumentPreview";
import ScreenDocumentCategoryCreate from "../screens/TabHome/ScreenDocumentCategoryCreate";
import ScreenDocumentsDemoElements from "../screens/TabHome/ScreenDocumentsDemoElements";


const Stack = createNativeStackNavigator();

const tempComponent = () => {
  return <Text>Temporary component</Text>
}

export default function StackDocumentsDemo() {

  const documentsScreens: { route: string, component }[] = [
    // {route:'DocumentsHome', component: ScreenDocuments},
    { route: 'DocumentsHomeDemoElements', component: ScreenDocumentsDemoElements },

  ];

  return <Stack.Navigator
    initialRouteName="DocumentsHomeDemoElements"
    // initialRouteName="DocumentPreview"
    // initialRouteName="DocumentCategoryCreate"
    screenOptions={{

    }}
  >

    {
      documentsScreens.map((obj, key: number) => {
        return <Stack.Screen
          options={{
            // header: ()=> obj.header,
            headerShown: false,
          }}
          key={`documents-screen-${key}`}
          name={obj.route}
          component={obj.component}
        />;
      })
    }

  </Stack.Navigator>

}