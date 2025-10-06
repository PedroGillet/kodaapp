import { useKeepAwake } from 'expo-keep-awake';
import GlobalContextProvider from './context/GlobalContext';
import * as Font from 'expo-font';
import AppNavigation from './AppNavigation';

// not working good this
// the library is installed too 
// import { KeyboardProvider } from 'react-native-keyboard-controller';





export default function App() {

  useKeepAwake();

  Font.useFonts({
    PlusJakartaSans_400: require('./assets/fonts/Plus_Jakarta_Sans/static/PlusJakartaSans-Regular.ttf'),
    PlusJakartaSans_500: require('./assets/fonts/Plus_Jakarta_Sans/static/PlusJakartaSans-Medium.ttf'),
    PlusJakartaSans_600: require('./assets/fonts/Plus_Jakarta_Sans/static/PlusJakartaSans-SemiBold.ttf'),
    PlusJakartaSans_700: require('./assets/fonts/Plus_Jakarta_Sans/static/PlusJakartaSans-Bold.ttf'),
  });

  return <GlobalContextProvider>

    <AppNavigation />

  </GlobalContextProvider> 

  /*return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app is working 12!</Text>

      <Button 
        
        buttonStyle={[
          {
            borderRadius: 10
          }
        ]}
      style={[
        {
          borderRadius: 10,
          backgroundColor: 'red',
          opacity: .2
        }
      ]} title={'this is the button title 3'} onPress={()=>{
        // Alert.alert('1000')
      }} />

      <StatusBar style="auto" />
    </View>
  );*/
}

