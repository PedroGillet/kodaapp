import { FirestoreDB } from "../firebase.js"

const Firebase_DocPath = (userId: string, collection: string): string => {
  return `users/${userId}/${collection}`;
}
export const Firebase_GetDoc = async (userId: string, collection: string, DocumentId: string) => {
  const collectionPath = Firebase_DocPath(userId, collection);
  const documentSnap = await FirestoreDB.collection(collectionPath).doc(DocumentId).get();
  const documentFinal = documentSnap.data();
  return documentFinal;
}
export const Firebase_UpdateDoc = async (userId: string, collection: string, DocumentId: string, data: any) => {
  const collectionPath = Firebase_DocPath(userId, collection);
  await FirestoreDB.collection(collectionPath).doc(DocumentId).update(data);
  return null;
}
export const Firebase_DeleteDoc = async (userId: string, collection: string, DocumentId: string) => {
  const collectionPath = Firebase_DocPath(userId, collection);
  await FirestoreDB.collection(collectionPath).doc(DocumentId).delete();
  return null;
}