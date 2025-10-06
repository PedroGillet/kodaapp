import FirebaseAdmin from 'firebase-admin';
export declare const FIREBASE_STORAGE_BUCKET = "koda-2025.firebasestorage.app";
declare const FirebaseApp: FirebaseAdmin.app.App;
declare const FirebaseStorage: FirebaseAdmin.storage.Storage;
type FirebaseBucketType = ReturnType<typeof FirebaseStorage.bucket>;
declare const FirebaseBucket: FirebaseBucketType;
declare const FirebaseAuth: FirebaseAdmin.auth.Auth;
declare const FirestoreDB: FirebaseAdmin.firestore.Firestore;
export { FirebaseApp, FirebaseStorage, FirebaseBucket, FirebaseAuth, FirestoreDB };
//# sourceMappingURL=firebase.d.ts.map