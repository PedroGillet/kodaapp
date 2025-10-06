import { Pressable, StyleSheet, Text, View } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import { useState } from "react";
import { ENotificationsGroupingType } from "../../interface/Notifications";
import { PlusJakartaSans_600 } from "../../hooks/Texts";

export default function NotificationsNavigation(
  {
    OnChange
  }
  :
  {
    OnChange: (notificationsGroupingType:ENotificationsGroupingType)=>void
  }
){

  const [notificationsGroupType, set_notificationsGroupType] = useState<ENotificationsGroupingType>(ENotificationsGroupingType.All);


  const ChangeTheGroup = ( gt:ENotificationsGroupingType )=>{
    set_notificationsGroupType( gt );
    OnChange( gt );
  }


  return <View style={[
    {
      paddingTop: PixelScalable(32),
      paddingBottom: PixelScalable(14),
      flexDirection: "row",
      alignItems: 'center',
      justifyContent: 'flex-start',
      // backgroundColor: 'red',
      width: '100%'
    }
  ]}>

    <Pressable onPress={()=>{ChangeTheGroup(ENotificationsGroupingType.All)}} style={[
      StyleNotificationsNavigation.button,
      (notificationsGroupType===ENotificationsGroupingType.All?StyleNotificationsNavigation.buttonActive:{})
    ]}>
      <Text style={[
        StyleNotificationsNavigation.text,
        (notificationsGroupType===ENotificationsGroupingType.All?StyleNotificationsNavigation.textActive:{})
      ]}>All (23)</Text>
    </Pressable>
    <Pressable onPress={()=>{ChangeTheGroup(ENotificationsGroupingType.Unread)}} style={[
      StyleNotificationsNavigation.button,
      (notificationsGroupType===ENotificationsGroupingType.Unread?StyleNotificationsNavigation.buttonActive:{})
    ]}>
      <Text style={[
        StyleNotificationsNavigation.text,
        (notificationsGroupType===ENotificationsGroupingType.Unread?StyleNotificationsNavigation.textActive:{})
      ]}>Unread</Text>
      <View style={[
        {
          width: PixelScalable(8),
          height: PixelScalable(8),
          backgroundColor: "#D92D20",
          borderRadius: PixelScalable(.5*8),
          marginLeft: PixelScalable(8)
        }
      ]} />
    </Pressable>
    <Pressable onPress={()=>{ChangeTheGroup(ENotificationsGroupingType.Read)}} style={[
      StyleNotificationsNavigation.button,
      (notificationsGroupType===ENotificationsGroupingType.Read?StyleNotificationsNavigation.buttonActive:{})
    ]}>
      <Text style={[
        StyleNotificationsNavigation.text,
        (notificationsGroupType===ENotificationsGroupingType.Read?StyleNotificationsNavigation.textActive:{})
      ]}>Read</Text>
    </Pressable>

  </View>
}

const StyleNotificationsNavigation = StyleSheet.create({
  button:{
    paddingBlock: PixelScalable(8),
    paddingInline: PixelScalable(18),
    borderColor: 'transparent',
    borderWidth: 1,
    borderStyle: 'solid',
    backgroundColor: 'transparent',
    borderRadius: PixelScalable(18),
    marginRight: PixelScalable(8),
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row'
  },
  buttonActive:{
    borderColor: "#E6E6EC",
    backgroundColor: "#F5F5F5"
  },
  text:{
    fontSize: PixelScalable(14),
    lineHeight: PixelScalable(1.4*14),
    fontFamily: PlusJakartaSans_600,
    color: "#6C6B6E",
    // width: '100%',
    // fontWeight: 600
  },
  textActive:{
    color: "#32302C"
  }
});