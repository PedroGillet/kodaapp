import { Pressable, StyleSheet, Text, View } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import { useState } from "react";
import { PlusJakartaSans_600 } from "../../hooks/Texts";

/**
 * 
 * @returns this script contain 2 buttons that change color when you press them
 */
export default function ZButtonGroup(){

  const [activeButtonIndex, set_activeButtonIndex] = useState<"button-1" | "button-2">("button-1");

  return <View style={[
    {
      paddingInline: PixelScalable(6),
      paddingBlock: PixelScalable(7),
      backgroundColor: '#F5F5F5',
      borderWidth: 1,
      borderColor: '#E6E6EC',
      borderStyle: 'solid',
      borderRadius: PixelScalable(.5*50),
      flexDirection: 'row',
      alignItems: 'stretch',
      justifyContent: 'center',
      marginBottom: PixelScalable(24)
    }
  ]}>
    <Pressable 
      onPress={()=>{
        set_activeButtonIndex('button-1')
      }}
    style={[
      StyleX2GroupButtons.button,
      {
        width: '40%',
        backgroundColor: activeButtonIndex==='button-1' ? "#FFFFFF" : "transparent",
      }
    ]}>
      <Text style={[
        StyleX2GroupButtons.buttonText,
        {
          color: activeButtonIndex==='button-1' ? "#32302C" : "#6C6B6E",
        }
      ]}>Pay monthly</Text>
    </Pressable>
    <Pressable 
      onPress={()=>{
        set_activeButtonIndex('button-2')
      }}
    style={[
      StyleX2GroupButtons.button,
      {
        width: '60%',
        backgroundColor: activeButtonIndex==='button-2' ? "#FFFFFF" : "transparent",
        // color: activeButtonIndex==='button-2' ? "#FFFFFF" : "transparent",
      }
    ]}>
      <Text style={[
        StyleX2GroupButtons.buttonText,
        {
          color: activeButtonIndex==='button-2' ? "#32302C" : "#6C6B6E",
        }
      ]}>
        Pay yearly
      </Text>
      <View style={[
        {
          marginLeft: PixelScalable(8),
          paddingInline: PixelScalable(12),
          paddingBlock: PixelScalable(4),
          backgroundColor: '#FBBC04',
          borderRadius: PixelScalable(.5*22),
          alignItems: 'center',
          justifyContent: 'center'
        }
      ]}>
        <Text style={[
          StyleX2GroupButtons.buttonText,
          {
            fontSize: PixelScalable(12),
            color: '#000000'
          }
        ]}>Save 20%</Text>
      </View>
    </Pressable>
  </View>
}

const StyleX2GroupButtons = StyleSheet.create({
  button:{
    padding: PixelScalable(8),
    borderRadius: PixelScalable(.5*36),
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  buttonText:{
    fontFamily: PlusJakartaSans_600,
    fontSize: PixelScalable(14),
    lineHeight: PixelScalable(1.4*14),
    // color: '#6C6B6E'
  }
});