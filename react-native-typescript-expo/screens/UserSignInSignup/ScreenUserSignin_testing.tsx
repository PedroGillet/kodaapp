import { Button, Text, TextInput, View } from "react-native";
// import { Button } from "react-native-elements";
// import GetLocation from "react-native-get-location"; // not working with expo
// import * as Location from 'expo-location'; // Import the expo-location module
import {
  // getAuth,
  // getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  User,
  signOut,
  // initializeAuth,
  // getReactNativePersistence,
  // onAuthStateChanged,
  // refreshUserData,
  sendPasswordResetEmail,
  // onAuthStateChanged,
  // signOut,
  // GoogleAuthProvider,
  // signInWithPopup // For web, but can be adapted for native with specific packages
} from 'firebase/auth';
// import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
// import { getApp, getApps, initializeApp } from "firebase/app";
import { firebase_app, firebase_auth, firebase_db, firebaseConfig } from "../../firebaseConfig";
// import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
// import { User } from "../../interface/GoogleFirebase";
import { useEffect, useState } from "react";
import { useGlobalContext } from "../../context/GlobalContext";
import {
  // addDoc, 
  // collection, 
  doc, getDoc, setDoc
} from "firebase/firestore";


// const app = initializeApp( firebaseConfig );
/*let app;
if (!getApps().length) { // Check if Firebase app is ALREADY initialized
  app = initializeApp(firebaseConfig);
} else {
  app = getApp(); // If already initialized, get the existing app instance
}*/






export default function ScreenUserSignin() {


  // const demo_email = 'zlatkoflash@gmail.com';
  // const demo_password = 'derkoskiA1#';
  const [demo_email, set_demo_email] = useState<string>('zlatkoflash@gmail.com');
  const [demo_password, set_demo_password] = useState<string>('derkoskiA1#');
  // const [userAfterLogin, set_userAfterLogin] = useState<User | null>( null );
  // (userAfterLogin as User).
  const [errorMessage, set_errorMessage] = useState<Error | null>(null);

  const {
    isLogged,
    getLoggedUser
  } = useGlobalContext();



  const __SinginDemoFunctions = async () => {
    try {
      const {
        user
      } = await signInWithEmailAndPassword(firebase_auth, demo_email, demo_password);
      // // // console.log('user:', user);
      // const userAfterLogin: User = user as User;
      // this will go in th event:
      // set_userAfterLogin( user as User );
    }
    catch (error) {
      // console.log('Logging error:', error);
      set_errorMessage(error as Error)
    }
  }

  const __RegisterDemoFunctions = async () => {
    try {
      await createUserWithEmailAndPassword(firebase_auth, demo_email, demo_password);
    }
    catch (error) {
      // // console.log('Registering error:', error);
      set_errorMessage(error as Error)
    }
  }

  const __DoLogout = async () => {
    try {
      await signOut(firebase_auth);
      // this will go in th event
      // set_userAfterLogin( null );
      // // console.log('Logout should be completed');
    }
    catch (error) {
      // // console.log('Sign out not success, error:', error);
      set_errorMessage(error as Error)
    }
    finally {
      // do something here after logout
    }
  }

  const ___SendVerificationEmail = async () => {
    try {
      await sendEmailVerification(firebase_auth.currentUser as User);
      // it is working, but:
      // sending email is spam
      // after clicking the link for validating it is reloading to web page not to the application
    }
    catch (error) {
      // // console.log('Sending Verification email not good, error:', error);
      set_errorMessage(error as Error)
    }
    finally {
      // here the code for finally
    }
  }

  const createUserPublicDoc = async () => {
    try {

      const dataForUser = {
        userid: getLoggedUser().uid,
        randomValue: Math.random().toString(),
        v1: 'v1',
        v2: 'v2',
        v3: 'v3',
        v4: 'v4',
        v5: 'v5',
        jsonInside: {
          a1: 'a1',
          a2: 'a2',
          a3: 'a3',
          a4: 'a4',
          a5: 'a5',
          a6: 'a6',
          a7: 'a7',
        }
      };
      // const docRef = await addDoc( collection(db, `users`), dataForUser );
      const userRefDoc = doc(firebase_db, 'users', getLoggedUser().uid);
      const docRef = await setDoc(userRefDoc, dataForUser);

      // console.log('docRef:', docRef);
    }
    catch (error) {
      // console.log("error after creating store data:", error);
      set_errorMessage(error as Error)
    }
    finally { }
  }
  const getUserPublicDoc = async () => {
    // // console.log('getLoggedUser:', getLoggedUser());
    try {
      const userPublicDocRef = doc(
        firebase_db,
        'users',
        // 'ynZ2VIV32caw0JANEJeW' // this is the document id 
        getLoggedUser().uid
      );
      // doc()
      const docUserPublic = await getDoc(userPublicDocRef);
      if (docUserPublic.exists()) {
        // console.log('Document exist', docUserPublic.data().randomValue);
      }
      else {
        // console.log('Document dont exist');

      }
    }
    catch (error) {
      // console.log('error:', error);
      set_errorMessage(error as Error)
    }
    finally {
      // console.log('Getting the data ended');
    }
  }


  const ___SendEmailForResettingThePassword = async () => {
    try {
      await sendPasswordResetEmail(firebase_auth, getLoggedUser().email as string);
    }
    catch (error) {
      // console.log('Error sending email for resetting password:', error);
      set_errorMessage(error as Error)
    }
    finally {
      // for final details
    }
  }


  useEffect(() => {
    /*onAuthStateChanged(auth, async (firebaseUser)=>{
      if(firebaseUser){
        // // console.log('Event after logged in, firebaseUser:', firebaseUser);

        // so actually when application load, onAuthStateChanged fire and check if there is user, if it is, then we set it
        set_userAfterLogin( firebaseUser as User )
        await refreshUserData()
      }
      else{
        // // console.log('Event when no firebaseUser:', firebaseUser);
        set_userAfterLogin( null );
      }
    })*/
  }, []);

  return <>
    <Text>Use Auth Functions 3</Text>
    <Text>This will be login page</Text>

    {
      errorMessage !== null
        ?
        <Text style={{
          color: 'red'
        }}>
          {`${errorMessage?.name} ${errorMessage?.message}`}
        </Text>
        :
        null
    }


    <View>
      <TextInput placeholder="Email Address" value={demo_email} onChangeText={(t: string) => {
        set_demo_email(t)
      }} />
      <TextInput placeholder="Password" value={demo_password} onChangeText={(t: string) => {
        set_demo_password(t);
      }} />
    </View>

    {
      !isLogged() ?
        <>
          <Button
            size="lg"
            title={'Sign in to firebase'}
            type="solid"
            onPress={() => {

              __SinginDemoFunctions()

            }}
          />

          <Button
            size="lg"
            title={'Sing up to firebase'}
            type="solid"
            onPress={() => {

              __RegisterDemoFunctions()

            }}
          />
        </>
        :
        <>
          <Button
            size="lg"
            title={'Logout'}
            type="solid"
            onPress={() => {

              __DoLogout()

            }}
          />


          <Button
            size="lg"
            title={'Add Public Data'}
            type="solid"
            onPress={() => {

              createUserPublicDoc()

            }}
          />

          <Button
            size="lg"
            title={'Get Public Data'}
            type="solid"
            onPress={() => {

              getUserPublicDoc()

            }}
          />

        </>
    }



    {
      isLogged() ?
        <Text>The user with email {getLoggedUser().email} is logged in.</Text>
        :
        <Text>User is not logged in</Text>
    }
    {
      isLogged() ?
        <View>
          <Text>Email is not verified = {getLoggedUser().emailVerified ? 'yes' : 'no'}</Text>
          <Button
            size="lg"
            title={'Send Verification Email'}
            type="solid"
            onPress={() => {

              ___SendVerificationEmail()

            }}
          />
        </View>
        :
        null
    }
    {
      isLogged() && getLoggedUser().emailVerified ?
        <View>
          <Text> Email is verified :) </Text>
        </View>
        :
        null
    }

    {
      !isLogged() ?
        <Button
          size="lg"
          title={'Send email for resetting the password'}
          type="solid"
          onPress={() => {

            ___SendEmailForResettingThePassword()

          }}
        />
        :
        null
    }



  </>
}