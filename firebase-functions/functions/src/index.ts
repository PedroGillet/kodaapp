/**
 * Import function triggers from their respective submodules:
 *
 * import {onCall} from "firebase-functions/v2/https";
 * import {onDocumentWritten} from "firebase-functions/v2/firestore";
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

import { setGlobalOptions } from "firebase-functions";
import { onRequest } from "firebase-functions/https";
import * as logger from "firebase-functions/logger";

import * as admin from "firebase-admin";


// import * as functions from "firebase-functions";
// import { algoliasearch } from "algoliasearch";
// Import the correct Firestore trigger for Gen 2 functions
import { onDocumentWritten } from "firebase-functions/v2/firestore"


// The new, non-deprecated way to handle environment variables and secrets.
// We import 'defineSecret' for sensitive data and 'defineString' for other variables.
// This is the most secure method, as it prevents secrets from being exposed in your code.
import {
  defineSecret,
  // defineString 
} from 'firebase-functions/params';
import { OnDocumentWriteGlobalFunction } from "./hooks";


// command to add keys: firebase functions:secrets:set ALGOLIA_ADMIN_KEY
// Define the configuration parameters.
// For the API key, we use defineSecret to ensure it's handled securely by Google Secret Manager.
// You must set this secret via the Firebase CLI before deploying:
// `firebase functions:secrets:set ALGOLIA_ADMIN_KEY`
const ALGOLIA_ADMIN_KEY = defineSecret('ALGOLIA_ADMIN_KEY');

// command to add keys: firebase functions:secrets:set ALGOLIA_APP_ID
// For the App ID, we can use defineString.
// You must set this parameter via the Firebase CLI before deploying:
// This value can then be accessed at runtime using process.env.ALGOLIA_APP_ID
const ALGOLIA_APP_ID = process.env.ALGOLIA_APP_ID;

const ALGOLIA_INDEX_NAME = 'documents'; // e.g., 'posts' or 'users'
const ALGOLIA_INDEX_NOTIFICATIONS = 'notifications';
const ALGOLIA_INDEX_CATEGORIES = "document_categories";

// Initialize Firebase Admin SDK
admin.initializeApp();

// Start writing functions
// https://firebase.google.com/docs/functions/typescript

// For cost control, you can set the maximum number of containers that can be
// running at the same time. This helps mitigate the impact of unexpected
// traffic spikes by instead downgrading performance. This limit is a
// per-function limit. You can override the limit for each function using the
// `maxInstances` option in the function's options, e.g.
// `onRequest({ maxInstances: 5 }, (req, res) => { ... })`.
// NOTE: setGlobalOptions does not apply to functions using the v1 API. V1
// functions should each use functions.runWith({ maxInstances: 10 }) instead.
// In the v1 API, each function can only serve one request per container, so
// this will be the maximum concurrent request count.
setGlobalOptions({ maxInstances: 10 });

// export const helloWorld = onRequest((request, response) => {
//   logger.info("Hello logs!", {structuredData: true});
//   response.send("Hello from Firebase!");
// });

// 'onRequest' is used to create an HTTP function that responds to requests
export const helloWorld = onRequest({
  secrets: [ALGOLIA_ADMIN_KEY],
}, (request, response) => {
  // 'logger' is used to write a log message to the Firebase console
  logger.info("Hello logs!", { structuredData: true });
  response.send(`
    Hello from Firebase, Zlatko first function!
    <br/>
    ALGOLIA_APP_ID: ${ALGOLIA_APP_ID}
    <br/>
    ALGOLIA_ADMIN_KEY: ${ALGOLIA_ADMIN_KEY.value()}
    <br/>
    ALGOLIA_INDEX_NAME: ${ALGOLIA_INDEX_NAME}
    `);
});




/*const OnDocumentWriteGlobalFunction = async (event: any, _algolia_index_name_: string) => {
  if (event.data === undefined) return;

  const algoliaClient = algoliasearch(ALGOLIA_APP_ID as string, ALGOLIA_ADMIN_KEY.value());


  const docId = event.params.DocumentId;


  // if (!event.data.before.exists) {
  if (!event.data.after.exists) {
    // Document was deleted
    functions.logger.info("Deleting Algolia record:", docId);
    // In the new API, you call the delete method directly on the client,
    // providing the index name and object ID.
    return algoliaClient.deleteObject({
      // indexName: ALGOLIA_INDEX_NAME,
      indexName: _algolia_index_name_,
      objectID: docId,
    });
  } else {
    // Document was created or updated
    const data = event.data.after.data();
    const objectID = docId;

    // Create or update the Algolia object
    functions.logger.info("Saving/updating Algolia record:", objectID);
    // In the new API, you call the save method directly on the client,
    // providing the index name and the object to save.
    return algoliaClient.saveObject({
      // indexName: ALGOLIA_INDEX_NAME,
      indexName: _algolia_index_name_,
      body: {
        objectID,
        ...data,
      },
    });
  }
}*/




// Function to handle Firestore document changes and sync to Algolia
/**/
export const onDocumentWrite3 = onDocumentWritten({
  document: 'users/{UserId}/documents/{DocumentId}',
  secrets: [ALGOLIA_ADMIN_KEY]
}, async (event) => {

  OnDocumentWriteGlobalFunction(event, ALGOLIA_INDEX_NAME);

});

export const onDocumentWriteCategories = onDocumentWritten({
  // documents_categories
  document: 'users/{UserId}/documents_categories/{DocumentId}',
  secrets: [ALGOLIA_ADMIN_KEY]
}, async (event) => {

  OnDocumentWriteGlobalFunction(event, ALGOLIA_INDEX_CATEGORIES);

});

export const onDocumentWriteNotifications = onDocumentWritten({
  document: 'users/{UserId}/notifications/{DocumentId}',
  secrets: [ALGOLIA_ADMIN_KEY]
}, async (event) => {

  OnDocumentWriteGlobalFunction(event, ALGOLIA_INDEX_NOTIFICATIONS);

});


/**
 * Exports the functions for the documents
 */
exports.documents = require('./documents');