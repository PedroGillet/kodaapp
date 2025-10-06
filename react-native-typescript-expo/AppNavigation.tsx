
import { PlusJakartaSans_500 } from './hooks/Texts';
import StackScanDocument from './Navigation/StackScanDocument';
import StackDocuments from './Navigation/StackDocuments';
import StackChat from './Navigation/StackChat';
import StackUpload from './Navigation/StackUpload';
import StackSettings from './Navigation/StackSettings';
import StackNotifications from './Navigation/StackNotifications';
import ScreenKnowledgeHome from './screens/Knowledge/ScreenKnowledgeHome';
import StackUserAuth from './Navigation/StackUserAuth';
// import ScreenUserSignin from './screens/UserSignInSignup/ScreenUserSignin';
// import { Button } from 'react-native-elements';
import StackHome from './Navigation/StackHome';
import { NavigationContainer } from '@react-navigation/native';
//import { StatusBar } from 'expo-status-bar'; 
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  // Alert, 
  // StyleSheet, 
  Text, View
} from 'react-native';
import { useGlobalContext } from './context/GlobalContext';
import { useEffect } from 'react';
import PreloadingScreen from './screens/PreloadingScreen/PreloadingScreen';
import StackDocumentsDemo from './Navigation/StackDocumentsDemo';


/*const HomeTempComponent = ()=>{
  return <View><Text>HomeTempComponent</Text></View>
}*/
const KodaTempComponent = () => {
  return <View><Text>KodaTempComponent</Text></View>
}
/*const KnowledgeTempComponent = ()=>{
  return <View><Text>KnowledgeTempComponent</Text></View>
}*/
const AccountTempComponent = () => {
  return <View><Text>AccountTempComponent</Text></View>
}
/*const LoginTempComponent = ()=>{
  return <View><Text>LoginTempComponent</Text></View>
}*/
const SignupTempComponent = () => {
  return <View><Text>SignupTempComponent</Text></View>
}

const Tab = createBottomTabNavigator();

export default function AppNavigation() {

  const {
    loggedUser,
    loading
  } = useGlobalContext();

  // console.log('AppNavigation loggedUser::', loggedUser);

  useEffect(() => {
    // console.log("Loading the navigation");
  }, [loggedUser]);

  if (loading === true) {
    // this should be the case when the applications is loading
    // here should be loading screen, the client should explain us what to do here
    // return null;
  }



  if (loading === true) {
    return null;
  }



  if (loggedUser === null)
    return <>
      <PreloadingScreen />
      <NavigationContainer>
        <Tab.Navigator
          // initialRouteName="Knowledge"
          // initialRouteName="TabLogin"
          /*initialRouteName={
            loggedUser === null ? "TabLogin" : "TabDocuments"
          }*/
          // initialRouteName={}
          // initialRouteName="TabDocuments"
          // initialRouteName="ScanDocument"
          // initialRouteName="TabChat"
          // initialRouteName="TabUpload"
          // initialRouteName="TabSettings"
          // initialRouteName="TabNotifications"
          screenOptions={{
            // tabbar
          }}
        >

          <Tab.Screen
            name="TabLogin"
            component={StackUserAuth}
            options={{
              headerShown: false,
              tabBarStyle: {
                display: 'none'
              }
            }}
          />
          {
            /*
            Will be visible on logged in user this demo elements
            <Tab.Screen
            name="TabDocumentsDemo"
            component={StackDocumentsDemo}
            options={{
              headerShown: false,
              tabBarStyle:{
                display: 'none'
              }
            }}
            />*/
          }

          {/*<Tab.Screen 
          name="ScanDocument" 
          component={StackScanDocument}
          options={{
            headerShown: false,
            tabBarStyle:{
              display: 'none'
            }
          }}
        />*/}
          {/*<Tab.Screen
          name="TabChat"
          component={StackChat}
          options={{
            headerShown: false,
            tabBarStyle:{
              display: 'none'
            }
          }}
          />
        <Tab.Screen
          name="TabUpload"
          component={StackUpload}
          options={{
            headerShown: false,
            tabBarStyle:{
              display: 'none'
            }
          }}
          />
        <Tab.Screen
          name="TabSettings"
          component={StackSettings}
          options={{
            headerShown: false,
            tabBarStyle:{
              display: 'none'
            }
          }}
          />
        <Tab.Screen
          name="TabNotifications"
          component={StackNotifications}
          options={{
            headerShown: false,
            tabBarStyle:{
              display: 'none'
            }
          }}
          />*/}





          {
            // those screens are for temporary purposes
          }
          <Tab.Screen name="Signup" component={SignupTempComponent} />
          <Tab.Screen
            name="Home" component={StackHome}
            options={
              {
                headerShown: false
              }
            }
          />
          <Tab.Screen name="Koda" component={KodaTempComponent} />
          <Tab.Screen name="Knowledge" component={ScreenKnowledgeHome} />
          <Tab.Screen name="Account" component={AccountTempComponent} />

        </Tab.Navigator>
      </NavigationContainer>
    </>
  else
    return <>
      <PreloadingScreen />
      <NavigationContainer>
        <Tab.Navigator
          // initialRouteName="Knowledge"
          // initialRouteName="TabLogin"
          /*initialRouteName={
            loggedUser === null ? "TabLogin" : "TabDocuments"
          }*/
          // initialRouteName={}
          initialRouteName="TabDocuments"
          // initialRouteName="ScanDocument"
          // initialRouteName="TabChat"
          // initialRouteName="TabUpload"
          // initialRouteName="TabSettings"
          // initialRouteName="TabNotifications"
          screenOptions={{
            // tabbar
          }}
        >

          {/*<Tab.Screen 
          name="TabLogin" 
          component={StackUserAuth} 
          options={{
            headerShown: false,
            tabBarStyle:{
              display: 'none'
            }
          }}
          />*/}
          <Tab.Screen
            name="TabDocuments"
            component={StackDocuments}
            options={{
              headerShown: false,
              tabBarStyle: {
                display: 'none'
              }
            }}
          />
          <Tab.Screen
            name="TabDocumentsDemo"
            component={StackDocumentsDemo}
            options={{
              headerShown: false,
              tabBarStyle: {
                display: 'none'
              }
            }}
          />

          <Tab.Screen
            name="ScanDocument"
            component={StackScanDocument}
            options={{
              headerShown: false,
              tabBarStyle: {
                display: 'none'
              }
            }}
          />
          <Tab.Screen
            name="TabChat"
            component={StackChat}
            options={{
              headerShown: false,
              tabBarStyle: {
                display: 'none'
              }
            }}
          />
          <Tab.Screen
            name="TabUpload"
            component={StackUpload}
            options={{
              headerShown: false,
              tabBarStyle: {
                display: 'none'
              }
            }}
          />
          <Tab.Screen
            name="TabSettings"
            component={StackSettings}
            options={{
              headerShown: false,
              tabBarStyle: {
                display: 'none'
              }
            }}
          />
          <Tab.Screen
            name="TabNotifications"
            component={StackNotifications}
            options={{
              headerShown: false,
              tabBarStyle: {
                display: 'none'
              }
            }}
          />





          {
            // those screens are for temporary purposes
          }
          {/*<Tab.Screen name="Signup" component={SignupTempComponent} />
        <Tab.Screen 
          name="Home" component={StackHome} 
          options={
            {
              headerShown: false
            }
          }
        /> 
        <Tab.Screen name="Koda" component={KodaTempComponent} />
        <Tab.Screen name="Knowledge" component={ScreenKnowledgeHome} />
        <Tab.Screen name="Account" component={AccountTempComponent} />*/}

        </Tab.Navigator>
      </NavigationContainer>
    </>
}
/*const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});*/