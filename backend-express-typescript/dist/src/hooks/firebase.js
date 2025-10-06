import { FirestoreDB } from "../firebase.js";
const Firebase_DocPath = (userId, collection) => {
    return `users/${userId}/${collection}`;
};
export const Firebase_GetDoc = async (userId, collection, DocumentId) => {
    const collectionPath = Firebase_DocPath(userId, collection);
    const documentSnap = await FirestoreDB.collection(collectionPath).doc(DocumentId).get();
    const documentFinal = documentSnap.data();
    return documentFinal;
};
export const Firebase_UpdateDoc = async (userId, collection, DocumentId, data) => {
    const collectionPath = Firebase_DocPath(userId, collection);
    await FirestoreDB.collection(collectionPath).doc(DocumentId).update(data);
    return null;
};
export const Firebase_DeleteDoc = async (userId, collection, DocumentId) => {
    const collectionPath = Firebase_DocPath(userId, collection);
    await FirestoreDB.collection(collectionPath).doc(DocumentId).delete();
    return null;
};
//# sourceMappingURL=firebase.js.map