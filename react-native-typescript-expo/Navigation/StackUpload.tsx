import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Text, View } from "react-native";
import ScreenScanYourFirstDocument from "../screens/ScanDocument/ScreenScanYourFirstDocument";
import ScreenAttachedDocumentsReadyToUpload from "../screens/ScanDocument/ScreenAttachedDocumentsReadyToUpload";
import ScreenScanDocumentWelcome from "../screens/ScanDocument/ScreenScanDocumentWelcome";
import ScreenScanTheDocumentWithCamera from "../screens/ScanDocument/ScreenScanTheDocumentWithCamera";
import ScreenUploadHome from "../screens/TabUpload/ScreenUploadHome";
import ScreenUploadAttachedDocumentsListUploading from "../screens/TabUpload/ScreenUploadAttachedDocumentsListUploading";

const Stack = createNativeStackNavigator();


const DemoComponent = ()=>{
  return <View>
    <Text>Scanning document demo content</Text>
  </View>
}

export default function StackUpload(){

  // those routes are temporary after login, 
  // the live will be different

  const UploadScreens = [
    {route: 'UploadHome', component: ScreenUploadHome},
    {route: 'UploadAttachedDocumentsListUploading', component: ScreenUploadAttachedDocumentsListUploading},
    /*{route: 'ScanDocumentUploadDocumentsAndTheListOfTheAttachedDocuments', component: ScreenAttachedDocumentsReadyToUpload},
    {route: 'ScanDocumentScanWelcome', component: ScreenScanDocumentWelcome},
    {route: 'ScanDocumentScanDoWithCamera', component: ScreenScanTheDocumentWithCamera},*/
  ];

  return <Stack.Navigator
    // initialRouteName="UploadHome"
    initialRouteName="UploadAttachedDocumentsListUploading"
    screenOptions={{
      
    }}
  >

    {
      UploadScreens.map((obj, key:number)=>{
        return <Stack.Screen
        options={{
          // header: ()=> obj.header,
          headerShown: false,
        }}
          key={`scan-document-screen-${key}`}
          name={obj.route}
          component={obj.component}
        />;
      })
    }

  </Stack.Navigator>

}