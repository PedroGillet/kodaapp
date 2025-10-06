// import React from "react";
import { Platform, View } from "react-native";
import { PixelScalable, TScreenContainer } from "../../../hooks/Template";

export default function FooterSubmitButtons(
  {
    children,
    notifications
  }
    :
    {
      children?: React.ReactNode | React.ReactNode[],
      notifications?: React.ReactNode | React.ReactNode[]
    }
) {
  return <View style={[
    {
      backgroundColor: "#FFFFFF",
      // backgroundColor: "red",
      position: 'relative'
    }
  ]}>
    <View style={[
      {
        paddingTop: PixelScalable(10),
        paddingBottom: Platform.OS === 'ios' ? PixelScalable(40) : PixelScalable(50),
        paddingHorizontal: TScreenContainer.paddingHorizontal,
        position: "relative"
      }
    ]}>
      {children}
    </View>
    {
      notifications !== undefined ?
        <>{notifications}</>
        :
        null
    }
  </View>
}