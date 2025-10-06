import { IFirebase_UserAuth } from "../interface/Auth";
import { INotification } from "../interface/Notifications";
import { express_post_documents, express_post_notifications } from "./express";

/**
 * Will send the notification to the store and will save there
 * Also need to update the other things in the system
 * @param notification 
 * @param loggedUser 
 */
export const SendNotification = async (
  notification: INotification,
  loggedUser: IFirebase_UserAuth
) => {
  const notificationData = {
    ...notification,
    readed: false
  }
  // const results = await express_post_documents
  const dataForNotification = {
    userId: loggedUser.uid,
    notification: JSON.stringify(notificationData)
  };
  // console.log("dataForNotification:", dataForNotification);
  const results = await express_post_notifications("SendNotification", dataForNotification, loggedUser);
  // console.log("result after sending notification:", results);
}