import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ScreenDocuments from "../screens/TabHome/ScreenDocuments";
import { Text } from "react-native";
import ScreenDocumentsQuickPreview from "../screens/TabHome/ScreenDocumentsQuickPreview";
import ScreenDocumentsByCategory from "../screens/TabHome/ScreenDocumentsByCategory";
import ScreenDocumentPreview from "../screens/TabHome/ScreenDocumentPreview";
import ScreenDocumentCategoryCreate from "../screens/TabHome/ScreenDocumentCategoryCreate";
import ScreenDocumentsDemoElements from "../screens/TabHome/ScreenDocumentsDemoElements";
import ScreenDocumentsNewPreview from "../screens/TabHome/ScreenDocumentsNewPreview";
import ScreenDocumentsForRenewalPreview from "../screens/TabHome/ScreenDocumentsForRenewalPreview";


const Stack = createNativeStackNavigator();

const tempComponent = () => {
  return <Text>Temporary component</Text>
}

export default function StackDocuments() {

  const documentsScreens: { route: string, component }[] = [
    { route: 'DocumentsHome', component: ScreenDocuments },
    // {route:'DocumentsHomeDemoElements', component: ScreenDocumentsDemoElements},
    { route: 'DocumentsQuickPreview', component: ScreenDocumentsQuickPreview },
    { route: 'DocumentsNewPreview', component: ScreenDocumentsNewPreview },

    { route: 'DocumentsForRenewalPreview', component: ScreenDocumentsForRenewalPreview },

    { route: 'DocumentsPreviewByCategory', component: ScreenDocumentsByCategory },
    { route: 'DocumentPreview', component: ScreenDocumentPreview },
    { route: 'DocumentCategoryCreate', component: ScreenDocumentCategoryCreate },
  ];

  return <Stack.Navigator
    initialRouteName="DocumentsHome"
    // initialRouteName="DocumentsQuickPreview"
    // initialRouteName="DocumentPreview"
    // initialRouteName="DocumentsForRenewalPreview"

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

          // don't forget to comment the initalParams :)
          // initialParams={{ "documentId": "q2hwRVzf97gHmZZBYQH3" }}
          //// demo initial Params
          /////////////////////////////////////////////////////////

          key={`documents-screen-${key}`}
          name={obj.route}
          component={obj.component}
        />;
      })
    }

  </Stack.Navigator>

}