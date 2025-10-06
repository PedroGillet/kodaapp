import { Animated, Dimensions, GestureResponderEvent, StyleProp, Text, TouchableOpacity, View, ViewStyle } from "react-native";
import { ENotificationType, EnotificationTypeContent, INotification, INotificationWrap } from "../../interface/Notifications";
import { PixelScalable, TScreenContainer } from "../../hooks/Template";
import ZIcon, { ZIconType } from "../../components/icons/icons";
import { PlusJakartaSans_400, PlusJakartaSans_500, PlusJakartaSans_700 } from "../../hooks/Texts";
import { useEffect, useRef, useState } from "react";
import { SendNotification } from "../../hooks/notifications";
import { useGlobalContext } from "../../context/GlobalContext";
import { IFirebase_UserAuth } from "../../interface/Auth";
import { express_post_notifications } from "../../hooks/express";

export default function NotificationItem(
  {
    notification,
    style,
  }
    :
    {
      notification: INotificationWrap,
      style?: StyleProp<ViewStyle>
    }
) {

  const {
    getLoggedUser
  } = useGlobalContext();

  const { width: windowWidth } = Dimensions.get("window");

  const [touchStartX, set_touchStartX] = useState<number>(0);
  const [movedToTheLeft, set_movedToTheLeft] = useState<boolean>(false);
  // const [touchStarted, set_touchStarted] = useState<boolean>(true);

  const animatedWidthOfIcon = useRef(new Animated.Value(52 + 12)).current;
  const animatedWidthOfTrashButton = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animatedWidthOfTrashButton, {
      toValue: movedToTheLeft ? PixelScalable(52 + 12) : 0, // Target width is 200
      duration: 300, // Animation duration is 1000 milliseconds (1 second)
      useNativeDriver: false, // `width` is a layout property, so useNativeDriver must be false
    }).start();
    Animated.timing(animatedWidthOfIcon, {
      toValue: movedToTheLeft ? 0 : PixelScalable(52 + 12), // Target width is 200
      duration: 300, // Animation duration is 1000 milliseconds (1 second)
      useNativeDriver: false, // `width` is a layout property, so useNativeDriver must be false
    }).start();
  }, [
    movedToTheLeft,
    // touchStarted
  ]);


  const _icon = (): ZIconType => {
    if (notification.details.typeContent === EnotificationTypeContent.PasswordUpdated)
      return "key-filled";
    if (notification.details.typeContent === EnotificationTypeContent.UnrecognizedLoginAttempt)
      return "shield";
    if (notification.details.typeContent === EnotificationTypeContent.DocumentUploaded)
      return "check-boxed";
    if (notification.details.typeContent === EnotificationTypeContent.DocumentDeleted)
      return "trash";
    if (notification.details.typeContent === EnotificationTypeContent.ResponseFromKoda)
      return "message";
    if (notification.details.typeContent === EnotificationTypeContent.CachCleared)
      return "check-boxed";
    if (notification.details.typeContent === EnotificationTypeContent.NewFeature)
      return "rocket";
    return "x-close";
  }

  // console.log('notification:', notification)


  const [alreadyDeleted, set_alreadyDeleted] = useState<boolean>(false);

  const __DeleteTheNotification = async () => {

    set_alreadyDeleted(true);

    const result = await express_post_notifications("DeleteNotification", {
      userId: getLoggedUser().uid,
      NotificationDocumentId: notification.objectID
    }, getLoggedUser());
    // console.log("Result after deleting notification:", result);
  }
  if (alreadyDeleted) return null;

  const [forceToBeReaded, set_forceToBeReaded] = useState<boolean>(false);
  const __SetTheNotificationReaded = async () => {
    set_forceToBeReaded(true)
    const result = await express_post_notifications("SetTheNotificationReaded", {
      userId: getLoggedUser().uid,
      NotificationDocumentId: notification.objectID
    }, getLoggedUser());
  }

  return <View

    //onPress={()=>{}}
    // onmov
    onTouchStart={(e: GestureResponderEvent) => {
      set_touchStartX(e.nativeEvent.pageX);

    }}
    onTouchMove={(e: GestureResponderEvent) => {
      // // console.log(e.);
      // console.log("e.nativeEvent.pageX - touchStartX:", e.nativeEvent.pageX - touchStartX);
      const XDifference: number = e.nativeEvent.pageX - touchStartX;
      if (XDifference < 0 && Math.abs(XDifference) > 20 && !movedToTheLeft) {
        set_movedToTheLeft(true);
      }
      else if (XDifference > 0 && Math.abs(XDifference) > 20 && movedToTheLeft) {
        set_movedToTheLeft(false);
      }
    }}
    onTouchEnd={() => {
      /*// console.log('On touch end');
      // temporary notification
      SendNotification({
        title: "Example message 222 ",
        message: "This is example notification 222 ",
        type: ENotificationType.Success,
        typeContent: EnotificationTypeContent.ResponseFromKoda
      } as INotification, getLoggedUser());*/
    }}
    style={[
      {
        marginBottom: PixelScalable(24),
        flexDirection: 'row',
        alignItems: 'flex-start'
      },
      /*{
        marginBottom: group.notifications.length-1 == key? 0 : PixelScalable(24)
      }*/
      (style !== undefined ? style : {})
    ]}
  >

    <Animated.View style={[
      {
        position: 'relative',
        overflow: "hidden",
        // width: PixelScalable(52),
        width: animatedWidthOfIcon,
        height: PixelScalable(52),
        // marginRight: PixelScalable(12),
      }
    ]}>
      <View style={[
        {
          //position: 'relative',
          position: 'absolute',
          left: 0,
          top: 0,
          width: PixelScalable(52),
          height: PixelScalable(52),
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(224, 224, 224, 0.3)',
          borderColor: '#FFFFFF',
          borderWidth: 1,
          borderStyle: 'solid',
          borderRadius: PixelScalable(10),
        }
      ]}>
        <ZIcon type={_icon()} width={PixelScalable(24)} height={PixelScalable(24)} />
        {
          notification.readed !== true && forceToBeReaded !== true ?
            <View style={[
              {
                width: PixelScalable(8),
                height: PixelScalable(8),
                borderRadius: PixelScalable(4),
                backgroundColor: "#D92D20",
                position: 'absolute',
                top: 0,
                right: 0
              }
            ]} />
            :
            null
        }
      </View>
    </Animated.View>

    <View onTouchEnd={() => {
      // console.log('Clicking the message');

      __SetTheNotificationReaded()

    }} style={[
      {
        // flex: 1,
        // backgroundColor: 'red',
        width: windowWidth - PixelScalable(52) - 2 * TScreenContainer.paddingHorizontal - PixelScalable(105)
      }
    ]}>
      <Text style={[
        {
          fontSize: PixelScalable(16),
          lineHeight: PixelScalable(24),
          color: "#000000",
          fontFamily: PlusJakartaSans_700,
          marginBottom: PixelScalable(8)
        }
      ]}>{notification.details.title}</Text>
      <Text style={[
        {
          fontSize: PixelScalable(14),
          lineHeight: PixelScalable(1.4 * 14),
          color: "#6C6B6E",
          fontFamily: PlusJakartaSans_500
        }
      ]}>{notification.details.message}</Text>
    </View>

    <View style={[
      {
        width: PixelScalable(72),
        marginLeft: PixelScalable(12)
      }
    ]}>
      <Text style={[
        {
          color: "#828282",
          fontSize: PixelScalable(12),
          lineHeight: PixelScalable(12),
          fontFamily: PlusJakartaSans_400
        }
      ]}>{notification.dateStringYearMonthDate}</Text>
    </View>

    <Animated.View style={[
      {
        position: 'relative',
        // width: PixelScalable(52),
        width: animatedWidthOfTrashButton,
        height: PixelScalable(52),
        overflow: 'hidden',
        // marginLeft: PixelScalable(12),
      }
    ]}>
      <TouchableOpacity onPress={() => {
        // here the code for deleting the item

        __DeleteTheNotification();

      }} style={[
        {
          // position: 'relative',
          position: "absolute",
          // left: 0,
          right: 0,
          top: 0,
          width: PixelScalable(52),
          height: PixelScalable(52),
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'rgba(224, 224, 224, 0.3)',
          borderColor: '#FFFFFF',
          borderWidth: 1,
          borderStyle: 'solid',
          borderRadius: PixelScalable(10),
        }
      ]}>
        <ZIcon type={'trash'} width={PixelScalable(24)} height={PixelScalable(24)} color="#D92D20" />
      </TouchableOpacity>
    </Animated.View>

  </View>
}