// import { Firebase_GetDoc } from "../../hooks/firebase.js";
import { FIREBASE_STORAGE_BUCKET, FirebaseBucket, FirestoreDB } from "../../firebase.js";
// import { algoliaClient } from "../../algolia.js";
import { GetSubscriptionByID, GetSubscriptionsList } from "../../hooks/subscribtions.js";
/*const GetAlgoliaTotalSumBytes = async () => {
  let countBytes: number = 0;

  const result = await algoliaClient.agg

  return countBytes;
}*/
/**
 * GetUserDetails
 * @param req
 * @param res
 * @param next
 * @returns object with the userDetails, and userCurrentSubscrition and other thigns also
 */
export const GetUserDetails = async (
// req: Request,
req, res, next) => {
    let userDetails = null;
    // console.log('Custom test controller from users crud :) ');
    // res.json({test:2});
    try {
        let documentForUserDetails = await FirestoreDB.collection("users").doc(req.body.userId).get();
        if (documentForUserDetails === undefined)
            return;
        const DocumentForUseDetailsData = documentForUserDetails.data();
        if (DocumentForUseDetailsData === undefined)
            return;
        // console.log("documentForUserDetails:", documentForUserDetails);
        console.log("documentForUserDetails.data():", documentForUserDetails.data());
        if (DocumentForUseDetailsData === undefined || DocumentForUseDetailsData === null || DocumentForUseDetailsData.Email === undefined) {
            // now we set new data
            // don't forget that the function .set delete the old data and create new :)
            await FirestoreDB.collection("users").doc(req.body.userId).set({
                Email: req.body.userEmail,
                uid: req.body.userId,
                FirstName: "",
                LastName: "",
                PhoneNumber: "",
                profileImageURL: "",
                notifications_important_updates_about_accounts: true,
                notifications_security_alerts_and_recovery_phrase_reminders: true,
                notifications_chat_responses_updated_with_document_links: true,
                notifications_upload_confirmations: true,
                notifications_document_encryption_success_fail_alerts: true,
                notifications_new_feature_announcements: true,
            });
            documentForUserDetails = await FirestoreDB.collection("users").doc(req.body.userId).get();
            // userDetails.data()
        }
        console.log("documentForUserDetails.data():", documentForUserDetails.data());
        // const documentUserDetailsSnap = await documentForUserDetails.get();
        userDetails = documentForUserDetails.data();
        /*const totalBytes = await GetAlgoliaTotalSumBytes();
        userDetails.totalBytes = totalBytes as number;*/
        console.log("userDetails:", userDetails);
    }
    catch (error) {
        return res.status(500).json({
            errorGettingTheUserDetails: true,
            message: "There is error while getting the user details :( ",
            errorFromTheServer: error
        });
    }
    /**
     * we need all subscribtions as a list
     */
    const subscriptions = await GetSubscriptionsList();
    /**
     * Now we need also the current plan,
     * if the user have not current plan we set it to the first free subscription :)
     */
    const userSubscription = await GetSubscriptionByID(userDetails.SubscribtionId, subscriptions);
    /**
     * In case the user is new, we need to add the id of the subscription to that user details
     */
    userDetails.SubscribtionId = userSubscription.id;
    /**
     * Check how many bytes the user used:
     */
    if (userDetails.TotalBytesUsed === undefined || isNaN(Number(userDetails.TotalBytesUsed))) {
        userDetails.TotalBytesUsed = 0;
    }
    return res.status(200).json({
        message: "This route should return back the user details",
        userDetails: userDetails,
        subscritions: subscriptions,
        userSubscription: userSubscription,
    });
};
export const UpdateTheDetails = async (
// req: Request,
req, res, next) => {
    console.log("Upading profile user details init...");
    try {
        // profileImage.
        let profile_image_url = '';
        if (req.file) {
            console.log("Profile image is existing and need to be uploaded");
            const profileImage = FirebaseBucket.file(`${req.body.userId}/${req.file.originalname}`);
            await profileImage.save(req.file.buffer);
            await profileImage.makePublic();
            profile_image_url = `https://storage.googleapis.com/${FIREBASE_STORAGE_BUCKET}/${req.body.userId}/${req.file.originalname}`;
        }
        else {
            console.log("Profile image is not attached");
        }
        console.log("After checking if the profile image is attached or not, we continue to update the other details...");
        const newUpdatedUserDetails = JSON.parse(req.body.details);
        console.log("The details that should update for the user:", newUpdatedUserDetails);
        if (profile_image_url !== "") {
            newUpdatedUserDetails.profileImageURL = profile_image_url;
        }
        await FirestoreDB.collection("users").doc(req.body.userId).update(newUpdatedUserDetails);
        const feedback = {
            userDetailsAreUpdated: true,
            detailsThatAreAdded: req.body.details,
            toUserId: req.body.userId
        };
        console.log("Feedback after updating user details:", feedback);
        return res.status(200).json(feedback);
    }
    catch (error) {
        return res.status(500).json({
            error: error,
            message: "User Detials are not uploaded :(, there was an error."
        });
    }
};
//# sourceMappingURL=crud.js.map