import { FirestoreDB } from "../../firebase.js";
import { algoliaClient } from "../../algolia.js";
import { Firebase_DeleteDoc, Firebase_UpdateDoc } from "../../hooks/firebase.js";
const ALGOLIA_INDEX_NOTIFICATIONS = 'notifications_sorted_desc';
export const SendNotification = async (
// req: Request,
req, res, next) => {
    console.log("req.body.notification:", req.body.notification);
    try {
        const result = await FirestoreDB.collection(`users/${req.body.userId}/notifications`).add({
            details: JSON.parse(req.body.notification),
            userId: req.body.userId,
            createdAt: new Date(),
            readed: false,
        });
    }
    catch (error) {
        console.log("Error sending notification");
        return res.status(500).json({
            errorSendingNotification: true,
            error: error,
            message: "Sending the notification has errors",
            userId: req.body.userId
        });
    }
    return res.status(200).json({
        sendingNotificationSuccess: true,
        message: "Notification is send"
    });
};
const isToday = (someDate) => {
    const today = new Date();
    return someDate.getDate() === today.getDate() &&
        someDate.getMonth() === today.getMonth() &&
        someDate.getFullYear() === today.getFullYear();
};
const isYesterday = (someDate) => {
    const today = new Date();
    today.setDate(today.getDate() - 1);
    return someDate.getDate() === today.getDate() &&
        someDate.getMonth() === today.getMonth() &&
        someDate.getFullYear() === today.getFullYear();
};
export const LoadTheNotifications = async (
// req: Request,
req, res, next) => {
    let result;
    let filtersFinal = "";
    try {
        filtersFinal = `userId:${req.body.filter_userId} ${req.body.filters_equal} ${req.body.filters_not_equal}`;
        result = await algoliaClient.search([
            {
                indexName: ALGOLIA_INDEX_NOTIFICATIONS,
                // query: "",
                params: {
                    query: "",
                    page: 0,
                    hitsPerPage: 40,
                    filters: filtersFinal
                }
            }
        ]);
    }
    catch (error) {
        return res.status(500).json({
            error: true,
            erroLoadingAlgoliaNotifications: error,
            message: "Error downloading algolia messages"
        });
    }
    const NotResult0 = result.results[0];
    const notifications = NotResult0.hits;
    const groupsByDatesNotificaitons = [];
    let lastIndex = -1;
    let lastDateYearMonthDateString = undefined;
    for (let i = 0; i < notifications.length; i++) {
        const tempNotification = notifications[i];
        console.log(tempNotification.createdAt);
        const dateObject = new Date(tempNotification.createdAt._seconds * 1000);
        const tempDateString = `${dateObject.getFullYear()}/${dateObject.getMonth() + 1}/${dateObject.getDate()}`;
        tempNotification.dateStringYearMonthDate = tempDateString;
        tempNotification.isToday = isToday(dateObject);
        tempNotification.isYesterday = isYesterday(dateObject);
        console.log("dateObject:", dateObject);
        console.log("tempDateString:", tempDateString);
        if (lastDateYearMonthDateString !== tempDateString) {
            lastDateYearMonthDateString = tempDateString;
            groupsByDatesNotificaitons.push({
                notifications: [],
                date: dateObject,
                dateStringYearMonthDate: lastDateYearMonthDateString,
                isToday: isToday(dateObject),
                isYesterday: isYesterday(dateObject),
            });
            lastIndex++;
        }
        groupsByDatesNotificaitons[lastIndex].notifications.push(tempNotification);
    }
    return res.status(200).json({
        notificationsGrouped: groupsByDatesNotificaitons,
        filtersFinal: filtersFinal
    });
};
export const DeleteNotification = async (
// req: Request,
req, res, next) => {
    try {
        await Firebase_DeleteDoc(req.body.userId, "notifications", req.body.NotificationDocumentId);
    }
    catch (error) {
        return res.status(500).json({
            error: true,
            deletingNotificationHaveError: true,
            message: "I can not delete the notification",
            errorFromTheServer: error
        });
    }
    console.log("Notification is deleted");
    return res.status(200).json({
        deletedSuccess: true,
        message: 'Notification is deleted succesuful',
        bodyDetails: `userId:${req.body.userId}, NotificationDocumentId:${req.body.NotificationDocumentId}`
    });
};
export const SetTheNotificationReaded = async (
// req: Request,
req, res, next) => {
    try {
        await Firebase_UpdateDoc(req.body.userId, "notifications", req.body.NotificationDocumentId, { readed: true });
    }
    catch (error) {
        return res.status(500).json({
            error: true,
            ErrorSettingTheNotificationInReadedList: true,
            message: "I can not set the notification in readed list",
            errorFromTheServer: error
        });
    }
    return res.status(200).json({
        MessageSetToReadedListSuccess: true,
        message: "Now Message will be in the read list :)"
    });
};
export const GetCountNotReadedNotifications = async (
// req: Request,
req, res, next) => {
    try {
        let results;
        // let algoliaFiles = [];
        try {
            results = await algoliaClient.search([
                {
                    // indexName: `${ALGOLIA_INDEX_NAME}`,
                    indexName: `${ALGOLIA_INDEX_NOTIFICATIONS}`,
                    // query: "",
                    params: {
                        query: "",
                        page: 0,
                        hitsPerPage: 1,
                        filters: `userId:${req.body.filter_userId} AND NOT readed:true`
                    },
                },
            ]);
        }
        catch (errorAlgolia) {
            return res.status(400).json({
                error: 'Algolia queries not good',
                errorAlgolia: errorAlgolia,
                stackTrace: errorAlgolia.stackTrace
            });
        }
        if (results.results !== undefined
            &&
                results.results[0] !== undefined) {
            const algoliaResult0 = results.results[0];
            res.status(200).json({
                message: "Loading the files completed!",
                message2: "Loading the files should be set of array.",
                // testingVariable: testingVariable,
                notificationTemps: algoliaResult0.hits,
                algoliaResult0: algoliaResult0,
                totalCount: algoliaResult0.nbHits
                // files: results
            });
        }
    }
    catch (error) {
        return res.status(500).json({
            error: true,
            errorFromServer: error,
            message: "Algolia load counts new documents have error."
        });
    }
};
//# sourceMappingURL=crud.js.map