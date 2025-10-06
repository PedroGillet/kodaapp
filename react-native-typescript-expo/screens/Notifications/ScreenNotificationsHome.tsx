import {
  Image,
  // PixelRatio, 
  Text, TouchableOpacity, View
} from "react-native";
import ScreenHeaderTitleBack from "../../components/screens/headers/ScreenHeaderTitleBack";
import ScreenContainer from "../../components/screens/ScreenContainer";
import ZIcon from "../../components/icons/icons";
import { PixelScalable } from "../../hooks/Template";
import NotificationsNavigation from "./NotificationsNavigation";
import { useEffect, useState } from "react";
import { ENotificationsGroupingType, EnotificationTypeContent, INotificationGroupByDate } from "../../interface/Notifications";
import NotificationsGroupedByDate from "./NotificationsGroupedByDate";
import { PlusJakartaSans_500, PlusJakartaSans_600 } from "../../hooks/Texts";
import { express_post_notifications } from "../../hooks/express";
import { useGlobalContext } from "../../context/GlobalContext";

const envelope_illustration = require('./../../assets/images/envelope-illustration-notifications.png');

export default function ScreenNotificationsHome() {

  const {
    getLoggedUser
  } = useGlobalContext();

  const [notifications_groups_by_date, set_notifications_groups_by_date] = useState<INotificationGroupByDate[]>([]);
  const [notificationsGroupType, set_notificationsGroupType] = useState(ENotificationsGroupingType.All);

  useEffect(() => {
    /*set_notifications_groups_by_date([
      {
        notifications: [
          {
            title: "Password updated successfully",
            message: "If this wasn’t you, secure your account.",
            typeContent: EnotificationTypeContent.PasswordUpdated,
            readed: true,
          },
          {
            title: "Unrecognized login attempt",
            message: "Update your password.",
            typeContent: EnotificationTypeContent.UnrecognizedLoginAttempt,
            readed: true
          },
          {
            title: "Upload complete",
            message: "“My_Visa_Docs.pdf” is now encrypte...",
            typeContent: EnotificationTypeContent.DocumentUploaded
          },
          {
            title: "Document deleted",
            message: "“Old_Invoice.png” has been removed...",
            typeContent: EnotificationTypeContent.DocumentDeleted
          },
        ],
        date: new Date()
      } as INotificationGroupByDate,
      {
        notifications: [
          {
            title: "Document deleted",
            message: "Tap to view your latest answer, based on your documents...",
            typeContent: EnotificationTypeContent.DocumentDeleted
          },
        ],
        date: new Date()
      } as INotificationGroupByDate,
      {
        notifications: [
          {
            title: "New response from Koda",
            message: "Tap to view your latest answer, based on your documents.",
            typeContent: EnotificationTypeContent.ResponseFromKoda
          },
          {
            title: "Cache cleared",
            message: "All temporary data is removed from this device. Your docs are safe.",
            typeContent: EnotificationTypeContent.CachCleared
          },
          {
            title: "New feature: smart preview",
            message: "View key text instantly without opening the file.",
            typeContent: EnotificationTypeContent.NewFeature
          },
        ],
        date: new Date()
      } as INotificationGroupByDate
    ]);*/
  }, []);


  const LoadTheNotifications = async () => {
    const result = await express_post_notifications("LoadTheNotifications", {
      filter_userId: getLoggedUser().uid,
      filters_equal: notificationsGroupType === ENotificationsGroupingType.Unread ? `AND NOT readed:true` : "",
      filters_not_equal: notificationsGroupType === ENotificationsGroupingType.Read ? `AND readed:true` : ""
    }, getLoggedUser());

    // console.log("Notifications result:", result);
    if (result.notificationsGrouped.length === 0) {

    }
    else {
      set_notifications_groups_by_date(
        result.notificationsGrouped as INotificationGroupByDate[]
      );
    }
  }

  useEffect(() => {
    // LoadTheNotifications
    // here we load the notifications

    LoadTheNotifications()

  }, [

    notificationsGroupType

  ]);

  return <ScreenContainer
    header={<ScreenHeaderTitleBack
      title="Notifications"
      rightElementSize52x52={
        <TouchableOpacity style={[
          {
            width: PixelScalable(52),
            height: PixelScalable(52),
            borderRadius: PixelScalable(.5 * 52),
            backgroundColor: "#171717",
            alignItems: 'center',
            justifyContent: 'center'
          }
        ]}>
          <ZIcon type="check-double" width={PixelScalable(20)} height={PixelScalable(20)} color="#FFFFFF" />
        </TouchableOpacity>
      }
      bottomElement={
        <NotificationsNavigation OnChange={(gr: ENotificationsGroupingType) => {
          set_notificationsGroupType(gr);
        }} />
      }
    />}
  >
    {
      // notificationsGroupType === ENotificationsGroupingType.All 
      notifications_groups_by_date.length > 0
        ?
        notifications_groups_by_date.map((notificationGroup: INotificationGroupByDate, key: number) => {
          return <NotificationsGroupedByDate group={notificationGroup} key={`notification-grouped-by-date-${key}`} />
        })
        :
        <View>
          <Image source={envelope_illustration} style={[
            {
              width: PixelScalable(161),
              height: PixelScalable(178),
              marginInline: 'auto'
            }
          ]} />
          <Text style={[
            {
              textAlign: 'center',
              marginBottom: PixelScalable(8),
              color: "#32302C",
              fontSize: PixelScalable(30),
              lineHeight: PixelScalable(40),
              fontFamily: PlusJakartaSans_600
            }
          ]}>
            No messages yet
          </Text>
          <Text style={[
            {
              textAlign: 'center',
              // marginBottom: PixelScalable(8),
              color: "#6C6B6E",
              fontSize: PixelScalable(16),
              lineHeight: PixelScalable(24),
              fontFamily: PlusJakartaSans_500
            }
          ]}>
            You’re all caught up — we’ll let you know when something important happens.
          </Text>
        </View>
    }
  </ScreenContainer>
}