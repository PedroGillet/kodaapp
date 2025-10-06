// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
  getAuth,
  initializeAuth,
  getReactNativePersistence,
} from "firebase/auth";
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { Firestore, getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// import { getFirestore } from "@react-native-firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
export const firebaseConfig = {
  apiKey: "AIzaSyAvWgIfU94jNBo3b9beONtU_gqG1fS3uHM",
  authDomain: "koda-zlatkoflash.firebaseapp.com",
  projectId: "koda-zlatkoflash",
  storageBucket: "koda-zlatkoflash.firebasestorage.app",
  messagingSenderId: "410421510811",
  appId: "1:410421510811:web:da94cec01b60e5878e7c3e",
  measurementId: "G-4SP05MW51D"
};
// Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);



export const firebase_app = initializeApp(firebaseConfig);

// auth should be initalized only once
// I was doing this const auth = getAuth( app ); on another file and imagine errors:
/*
You are initializing Firebase Auth for React Native without providing
AsyncStorage. Auth state will default to memory persistence and will not
persist between sessions. In order to persist auth state, install the package
"@react-native-async-storage/async-storage" and provide it to
initializeAuth:

import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});
*/
export const firebase_auth = initializeAuth(firebase_app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

export const firebase_db: Firestore = getFirestore( firebase_app )
// export db = getFirestore();


export const firebase_storage = getStorage(firebase_app);