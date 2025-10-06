import { Button, Text } from "react-native";
// import { Button } from "react-native-elements";

// import GetLocation from "react-native-get-location"; // not working with expo
import * as Location from 'expo-location'; // Import the expo-location module
/*import {
  getAuth,
  // getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  // onAuthStateChanged,
  // signOut,
  // GoogleAuthProvider,
  // signInWithPopup // For web, but can be adapted for native with specific packages
} from 'firebase/auth';
import { initializeApp } from "firebase/app";
import { firebaseConfig } from "../../firebaseConfig";*/


// const app = initializeApp( firebaseConfig );
// const auth = getAuth( app );

export default function ScreenHome() {





  const __LoadTheCurrentLocation = async () => {


    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') { }


    try {
      let currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.LocationAccuracy.Balanced,
        timeInterval: 60 * 1000
      });
      // // console.log('currentLocation:', currentLocation);
    }
    catch (error) {
      // // console.log('currentLocation error:', error);
    }

  }


  return <>
    <Text>This will be home page</Text>


    <Button
      // size="lg"
      title={'Get current location(is working)'}
      // type="solid"
      onPress={() => {

        __LoadTheCurrentLocation()

      }}
    />





  </>
}