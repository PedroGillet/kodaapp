import * as functions from "firebase-functions";
import { algoliasearch } from "algoliasearch";

// The new, non-deprecated way to handle environment variables and secrets.
// We import 'defineSecret' for sensitive data and 'defineString' for other variables.
// This is the most secure method, as it prevents secrets from being exposed in your code.
import {
  defineSecret,
  // defineString 
} from 'firebase-functions/params';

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

// const ALGOLIA_INDEX_NAME = 'documents'; // e.g., 'posts' or 'users'
// const ALGOLIA_INDEX_NOTIFICATIONS = 'notifications';


export const OnDocumentWriteGlobalFunction = async (event: any, _algolia_index_name_: string) => {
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
}