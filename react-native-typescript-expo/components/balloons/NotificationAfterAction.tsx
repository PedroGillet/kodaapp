// Document Preview Copy
// For the notification with green check, black container and text: "Link Copied to clipboard"
// the parent must have position relative

import { Alert, Animated, Dimensions, Text, TouchableOpacity, TouchableWithoutFeedback, useAnimatedValue, View, ViewStyle } from "react-native";
import { PixelScalable, TScreenContainer } from "../../hooks/Template";
import CirclesIcon, { ZCirclesIconColorType } from "../icons/CirclesIcon";
import { PlusJakartaSans_400 } from "../../hooks/Texts";
import { ZIconType } from "../icons/icons";
import { useEffect, useState } from "react";
import { ENotificationType, INotification } from "../../interface/Notifications";
import { StyleProp } from "react-native";

export default function NotificationAfterAction(
  {
    position,
    // icon = "check",
    // label,
    // show = true,
    // showF,
    show,
    set_show,
    notification,
    style,
    // standAlone
    eventAfterHide,
  }
    :
    {
      /**
       * position static is for notifications grouped for the element <NotificationAfterActionGroup /> :)
       */
      position: 'above-element' | 'below-element' | "static",
      // icon?: ZIconType,
      // label: string,
      // show?: boolean,
      // showF?: (v:boolean)=>void,
      show: boolean,
      set_show: (v: boolean) => void,
      notification: INotification,
      style?: StyleProp<ViewStyle>,
      // standAlone?: boolean
      eventAfterHide?: (not: INotification) => void
    }
) {

  // const [show, set_show] = useState<boolean>(true);
  const [destroyed, set_destroyed] = useState<boolean>(false);

  const { width: windowWidth } = Dimensions.get('window');
  const opacityAnimated = useAnimatedValue(show === true ? 1 : 0)

  let timerId: string | number | NodeJS.Timeout | undefined;

  const circlesColorType = (): ZCirclesIconColorType => {
    if (notification.type === ENotificationType.Success)
      return "green"
    if (notification.type === ENotificationType.Error)
      return "red"

    return "green";
  }

  const icon = (): ZIconType => {
    if (notification.type === ENotificationType.Error)
      return "danger"
    if (notification.type === ENotificationType.Success)
      return "check";

    return "check";
  }

  const HideTheNotification = () => {
    // return;
    set_show(false);
    setTimeout(() => {
      // after 300 milliseconds parse info back that the notification have ended :)
      if (eventAfterHide !== undefined) {
        eventAfterHide(notification);
        set_destroyed(true);
      }
    }, 300);
  }

  useEffect(() => {

    // // console.log('It is working');
    Animated.timing(opacityAnimated, {
      delay: 0,
      toValue: show ? 1 : 0,
      duration: 300,
      useNativeDriver: true
    }).start();

    // console.log('clearTimeout( timerId );');
    clearTimeout(timerId);

    if (show === true) {
      // this is the code for auto hidding
      timerId = setTimeout(() => {
        HideTheNotification()
      }, Math.round(Math.random() * 2000) + 4000);
    }

    /*if(show===false){
      // this is not good way of doing it
      setTimeout(()=>{
        Alert.alert('hidding completed')
      }, 300);
    }*/

    return () => {
      clearTimeout(timerId);
    }


  }, [show]);

  // if(!show)return null;

  if (destroyed) return null;

  return <Animated.View style={[
    {
      position: position === "static" ? "static" : "absolute",
      display: 'flex',
      bottom: position === 'above-element' ? '100%' : "auto",
      top: position === 'below-element' ? '100%' : 'auto',
      // bottom: "100%",
      paddingBottom: position === 'above-element' ? PixelScalable(10) : 0,
      paddingTop: position === 'below-element' ? PixelScalable(10) : 0,
      left: TScreenContainer.paddingHorizontal,
      // left: 0,
      width: PixelScalable(windowWidth - 2 * TScreenContainer.paddingHorizontal),
      // backgroundColor: 'red',
      opacity: opacityAnimated,
      pointerEvents: show ? 'auto' : 'none',
      // backgroundColor: "yellow"
    },
    (style !== undefined ? style : null)
  ]}>
    <TouchableWithoutFeedback
      onPress={() => {
        HideTheNotification();
      }}>
      <View
        style={
          [
            {
              backgroundColor: '#181818',
              padding: PixelScalable(10),
              borderRadius: PixelScalable(14),
              width: '100%',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              alignItems: 'center'
            }
          ]
        }>
        <View style={[
          {
            marginRight: PixelScalable(12)
          }
        ]}>
          <CirclesIcon size="36" iconType={icon()} colorType={circlesColorType()} />
        </View>
        <Text style={[
          {
            flex: 1,
            color: '#FFFFFF',
            fontFamily: PlusJakartaSans_400,
            fontSize: PixelScalable(14),
            lineHeight: PixelScalable(20),
            // backgroundColor: 'red'
          }
        ]}>
          {notification.message}
        </Text>
      </View>
    </TouchableWithoutFeedback>
  </Animated.View>
}