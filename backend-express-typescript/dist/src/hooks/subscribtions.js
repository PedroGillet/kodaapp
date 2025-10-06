// import { Query } from "firebase-admin/firestore";
import { FirestoreDB } from "../firebase.js";
export const GetSubscriptionsList = async () => {
    const subscritionsRef = FirestoreDB.collection("subscriptions");
    const queerySnapshot = await subscritionsRef.limit(1).get();
    if (queerySnapshot.empty) {
        // when no query we first must create the documents manually :)
        // After we must always use the subscrition documents from the database, they have id
        // await subscritionsRef.add()
        const predefinedPlans = [
            {
                type: "premium",
                savePercent: true,
                price: 9.99,
                priceOriginal: 19.99,
                shared: false,
                storage: 50,
                countUsers: 1,
                ai: "enhanced-ai",
                description: "Secure Storage, Basic Search, Enhanced AI. ",
                isInUse: true
            },
            {
                type: "free",
                savePercent: false,
                price: 0,
                priceOriginal: 0,
                shared: false,
                storage: 1,
                countUsers: 1,
                ai: "ltd-ai-qrys",
                description: "Secure Storage, Basic Search, Ltd AI Qrys. ",
                isInUse: true
            },
            {
                type: "personal",
                savePercent: false,
                price: 4.99,
                priceOriginal: 4.99,
                shared: false,
                storage: 5,
                countUsers: 1,
                ai: "standard-ai",
                description: "Secure Storage, Basic Search, Standar dAI. ",
                isInUse: true
            },
            {
                type: "family",
                savePercent: false,
                price: 14.99,
                priceOriginal: 14.99,
                shared: true,
                storage: 100,
                countUsers: 1,
                ai: "enhanced-ai",
                description: "Secure Storage, Basic Search, Enhanced AI. ",
                isInUse: true
            }
        ];
        for (let i = 0; i < predefinedPlans.length; i++) {
            await subscritionsRef.add(predefinedPlans[i]);
        }
    }
    else { }
    // now we load all subscriptions
    const queerySnapshotFinal = await subscritionsRef
        .where("isInUse", "==", true)
        .get();
    let subscritionsFor = [];
    if (!queerySnapshotFinal.empty) {
        subscritionsFor = queerySnapshotFinal.docs.map((doc) => {
            return {
                ...{ id: doc.id },
                ...doc.data()
            };
        });
    }
    return subscritionsFor;
};
export const GetSubscriptionByID = async (subId, subscriptions) => {
    if (subId !== "" && subId !== undefined) {
        try {
            const documentSnap = await FirestoreDB.collection("subscriptions").doc(subId).get();
            if (documentSnap.exists) {
                return documentSnap.data();
            }
            if (subscriptions === undefined)
                return null;
        }
        catch (error) {
            console.log("There is error getting the subscription: ");
            console.log(error);
            console.log(`It was trying to get subscription for id: ${subId}`);
        }
    }
    // return null;
    if (subscriptions !== undefined) {
        for (let i = 0; i < subscriptions.length; i++) {
            if (subscriptions[i].price === 0)
                return subscriptions[i];
        }
        return subscriptions[0];
    }
    // if no subscription with price 0, then return the first subscribtion
    return null;
};
//# sourceMappingURL=subscribtions.js.map