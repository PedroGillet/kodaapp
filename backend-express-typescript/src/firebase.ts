import FirebaseAdmin, { type ServiceAccount } from 'firebase-admin';// you should generate this Project Settings -> Service Accounts -> button "Generate new private key"

// import FirebaseServiceAccount from './../firebase/admin.key-koda-zlatkoflash-firebase-adminsdk-fbsvc-f98e8bbc95.json';
// import FirebaseServiceAccount from './../firebase/pedro-koda-91fd5-b42531fbc72c.json';
import FirebaseServiceAccount from './../firebase/koda-2025-firebase-adminsdk-fbsvc-e8f84faba6.json' with { type: 'json' };


import type { Bucket } from '@google-cloud/storage';
// import { getFirestore } from 'firebase-admin/firestore';


export const FIREBASE_STORAGE_BUCKET = "koda-2025.firebasestorage.app";

const FirebaseApp: FirebaseAdmin.app.App = FirebaseAdmin.initializeApp({
  credential: FirebaseAdmin.credential.cert(
    FirebaseServiceAccount as ServiceAccount
  ),
  // the-name-of-the-project.firebasestorage.app
  storageBucket: FIREBASE_STORAGE_BUCKET,
});

// FirebaseAdmin.auth().verifyIdToken()

const FirebaseStorage: FirebaseAdmin.storage.Storage = FirebaseAdmin.storage();

type FirebaseBucketType = ReturnType<typeof FirebaseStorage.bucket>;
const FirebaseBucket: FirebaseBucketType = FirebaseStorage.bucket();
// FirebaseBucket.
const FirebaseAuth: FirebaseAdmin.auth.Auth = FirebaseAdmin.auth();
const FirestoreDB = FirebaseAdmin.firestore();

/*export const FirebaseStorage = (): FirebaseAdmin.storage.Storage => {
  return _FirebaseStorage;
}
export const FirebaseBucket = (): any => {
  return _FirebaseBucket;
}
export const FirebaseAuth = (): FirebaseAdmin.auth.Auth => {
  return _FirebaseAuth;
}*/
export {
  FirebaseApp,
  FirebaseStorage,
  FirebaseBucket,
  FirebaseAuth,
  FirestoreDB
};

// FirestoreDB.doc()