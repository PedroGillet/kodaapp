import { Text, TouchableOpacity, View } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import { PlusJakartaSans_600 } from "../../hooks/Texts";
import { INotification, INotificationGroupByDate, INotificationWrap } from "../../interface/Notifications";
import ZIcon from "../../components/icons/icons";
import NotificationItem from "./NotificationItem";

export default function NotificationsGroupedByDate(
  {
    group
  }
    :
    {
      group: INotificationGroupByDate
    }
) {


  // // console.log("group:", group);
  // // console.log(group.date.toLocaleDateString());

  return <View style={[
    {
      marginBottom: PixelScalable(24)
    }
  ]}>


    <Text style={[
      {
        marginBottom: PixelScalable(16),
        color: "#32302C",
        fontSize: PixelScalable(16),
        lineHeight: PixelScalable(24),
        fontFamily: PlusJakartaSans_600
      }
    ]}>{(
      () => {
        // if(group.)
        if (group.isToday === true) return 'Today';
        if (group.isYesterday === true) return 'Yesterday';
        return group.dateStringYearMonthDate;
      }
    )()}</Text>

    {
      group.notifications.map((notification: INotificationWrap, key: number) => {
        return <NotificationItem
          notification={notification}
          key={`notification-item-${key}`}
          style={[
            (key === group.notifications.length - 1 ? { marginBottom: 0 } : {})
          ]}
        />
      })
    }

  </View>
}