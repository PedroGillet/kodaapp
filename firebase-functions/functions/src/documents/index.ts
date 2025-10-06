import * as admin from "firebase-admin";
import { onDocumentWritten } from "firebase-functions/firestore";

export const OnDocumentCreateUpdate_UpdateBytesUsed = onDocumentWritten({
  document: `users/{UserId}/documents/{DocumentId}`
}, async (event) => {


  if (event.data === undefined) return;
  if (event.data.before.exists && event.data.after.exists) {
    // this is the case when the file document is updating :)
    return;
  }


  let documentData;
  if (!event.data.after.exists) {
    documentData = event.data.before.data();
  }
  else if (!event.data.before.exists) {
    documentData = event.data.after.data();
  }
  let SizeBytesForAddingOrRemoving = 0;
  let DocumentBytesSize: number;

  if (documentData !== undefined) {
    DocumentBytesSize = isNaN((documentData.size as number)) ? 0 : (documentData.size as number);

    if (!event.data.after.exists) {
      // when the document is deleted 
      SizeBytesForAddingOrRemoving = 0 - DocumentBytesSize;
    }
    if (!event.data.before.exists) {
      // when the document is updated or created
      SizeBytesForAddingOrRemoving = 0 + DocumentBytesSize;
    }
  }

  const UserId = event.params.UserId;
  // const DocumentId = event.params.DocumentId;


  const userDocRef = admin.firestore().collection(`users`).doc(UserId);
  const userDocSnapshot = await userDocRef.get();
  if (!userDocSnapshot.exists) {
    console.log({ status: 'error', message: 'Document For The User Not Found :( ' });

  }
  else {

    const UseData = userDocSnapshot.data();

    if (userDocSnapshot !== undefined && UseData !== undefined) {

      let TotalBytesUsed: number = UseData.TotalBytesUsed as number;
      if (isNaN(TotalBytesUsed)) {
        TotalBytesUsed = 0;
      }

      TotalBytesUsed += SizeBytesForAddingOrRemoving;
      if (TotalBytesUsed < 0) {
        TotalBytesUsed = 0;
      }

      await userDocRef.update({
        TotalBytesUsed: TotalBytesUsed
      });
      console.log({ status: 'success', message: 'Document For The User Found :)' });
    }
    else {
      console.log({ status: 'error', message: 'Document For The User Dont have Data :(' });
    }
  }




})