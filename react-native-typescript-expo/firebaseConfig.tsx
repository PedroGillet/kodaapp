// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
  initializeAuth,
  getReactNativePersistence,
  getAuth
} from "firebase/auth";
import { Firestore, getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// live koda, live koda need good firebase koda, the koda firebase that client gived me don't have all permissions
/*const firebaseConfig = {
  apiKey: "AIzaSyAJp5jONNa5wUzZzGaM8mrSUXbakzRKIGw",
  authDomain: "koda-91fd5.firebaseapp.com",
  projectId: "koda-91fd5",
  storageBucket: "koda-91fd5.firebasestorage.app",
  messagingSenderId: "512529578764",
  appId: "1:512529578764:web:9d3fc96ec00fe705d7e729",
  measurementId: "G-7S6K2RX3YB"
};*/

//Zlatko koda
/*const firebaseConfig = {
  apiKey: "AIzaSyAvWgIfU94jNBo3b9beONtU_gqG1fS3uHM",
  authDomain: "koda-zlatkoflash.firebaseapp.com",
  projectId: "koda-zlatkoflash",
  storageBucket: "koda-zlatkoflash.firebasestorage.app",
  messagingSenderId: "410421510811",
  appId: "1:410421510811:web:da94cec01b60e5878e7c3e",
  measurementId: "G-4SP05MW51D"
};*/
/**
 * Pedro koda:
 */
const firebaseConfig = {
  apiKey: "AIzaSyDnbrJUpnlrGDvm1GaxfZ-93hIUcdcsLgE",
  authDomain: "koda-2025.firebaseapp.com",
  projectId: "koda-2025",
  storageBucket: "koda-2025.firebasestorage.app",
  messagingSenderId: "1047184401955",
  appId: "1:1047184401955:web:d5ec89cad16e9506cf7396",
  measurementId: "G-YJZR1BZSK9"
};


// Initialize Firebase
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

// export const firebase_analytics = getAnalytics( firebase_app );

export const firebase_auth = initializeAuth(firebase_app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

export const firebase_db: Firestore = getFirestore(firebase_app)
// export db = getFirestore();


export const firebase_storage = getStorage(firebase_app);