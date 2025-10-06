import { useEffect, useState } from "react";
import { View } from "react-native";
import { ENotificationType, INotification } from "../../interface/Notifications";
import NotificationAfterAction from "./NotificationAfterAction";
import { PixelScalable, TScreenContainer } from "../../hooks/Template";

export default function NotificationAfterActionGroup(
  {
    notificationsOut
  }
    :
    {
      notificationsOut?: INotification[]
    }
) {

  const [notifications, set_notifications] = useState<INotification[]>([]);
  const [finishedNotifications, set_finishedNotifications] = useState<INotification[]>([]);

  useEffect(() => {
    // console.log("notificationsOut;", notificationsOut);
  }, [notificationsOut]);

  const notificationsGet = (): INotification[] => {
    if (notificationsOut !== undefined)
      return notificationsOut;
    return notifications;
  }

  useEffect(() => {
    set_notifications([
      /*{
        type: ENotificationType.Success,
        message: "4 documents have been successfully uploaded."
      },
      {
        type: ENotificationType.Error,
        message: "Hmm… the upload didn’t work. Please retry."
      }*/
    ]);
    // reset the finished notifications
    set_finishedNotifications([]);
  }, []);

  /*useEffect(() => {
    // checking the finished notifications
    // // console.log('finishedNotifications:', finishedNotifications);
  }, [finishedNotifications]);*/

  /*if (notifications.length === finishedNotifications.length)
    return null;*/

  return <View style={[
    {
      position: 'absolute',
      left: 0,
      bottom: '100%',
      paddingBottom: PixelScalable(20),
      width: '100%',
      paddingInline: TScreenContainer.paddingHorizontal,
      // backgroundColor: "yellow"
    }
  ]}>
    {
      notificationsGet().map((notification: INotification, key: number) => {
        return <NotificationAfterAction
          key={`notification-item-${key}`}
          position="static"
          show={true}
          set_show={(b: boolean): void => { }}
          notification={notification}
          eventAfterHide={(not: INotification) => {
            // set_notifications( notifications.splice( notifications.indexOf(not), 1 ) )

            finishedNotifications.push(not)
            set_finishedNotifications([...finishedNotifications]);
          }}
          style={[
            {
              marginBottom: key < notifications.length - 1 ? PixelScalable(10) : 0
            }
          ]}
        />
      })
    }
  </View>
}