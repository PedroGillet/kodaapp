import { Animated, Pressable, StyleProp, Text, View, ViewStyle } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import { useEffect, useState } from "react";
import { PlusJakartaSans_600 } from "../../hooks/Texts";

export default function ZCheckBoxSwitch(
  {
    style,
    checkedFromOut,
    title,
    onChange
  }
    :
    {
      style?: StyleProp<ViewStyle>,
      checkedFromOut?: boolean,
      title?: string,
      onChange?: (v: boolean) => void
    }
) {

  const [isChecked, set_isChecked] = useState<boolean>(false);

  useEffect(() => {
    if (onChange !== undefined) {
      onChange(isChecked)
    }
  }, [
    isChecked
  ]);

  useEffect(() => {

    console.log("ZCheckBoxSwitch checkedFromOut:", checkedFromOut);

    if (checkedFromOut !== undefined) {
      set_isChecked(checkedFromOut);
    }
  }, [])

  return <Pressable
    onPress={() => {
      set_isChecked(!isChecked);
    }}
    style={[
      {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start'
      },
      (style !== undefined ? style : {})
    ]}
  >
    {
      title !== undefined && title !== "" ?
        <View style={[
          {
            marginRight: PixelScalable(12)
          }
        ]}>
          <Text style={[
            {
              color: "#252427",
              fontFamily: PlusJakartaSans_600,
              fontSize: PixelScalable(16),
              lineHeight: PixelScalable(1.4 * 16)
            }
          ]}>{title}</Text>
        </View>
        :
        null
    }
    <Animated.View style={[
      {
        backgroundColor: isChecked === true ? '#181818' : '#F5F5F5',
        width: PixelScalable(36),
        height: PixelScalable(20),
        borderRadius: PixelScalable(12),
        position: 'relative'
      }
    ]}>
      <Animated.View style={[
        {
          backgroundColor: '#FFFFFF',
          width: PixelScalable(16),
          height: PixelScalable(16),
          position: 'absolute',
          left: isChecked === true ? PixelScalable(36 - 16 - 2) : PixelScalable(2),
          top: PixelScalable(2),
          borderRadius: PixelScalable(.5 * 16)
        }
      ]} />
    </Animated.View>
  </Pressable>
}