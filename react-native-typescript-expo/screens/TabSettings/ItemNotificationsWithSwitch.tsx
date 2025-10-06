import { StyleProp, Text, View, ViewStyle } from "react-native";
import ZCheckBoxSwitch from "../../components/inputs/ZCheckBoxSwitch";
import { PixelScalable } from "../../hooks/Template";
import { PlusJakartaSans_600 } from "../../hooks/Texts";
import { useEffect } from "react";

export default function ItemNotificationsWithSwitch(
  {
    text,
    style,
    onSwitchChanged,
    isChecked
  }
    :
    {
      text: string,
      style?: StyleProp<ViewStyle>,
      onSwitchChanged?: (v: boolean) => void,
      isChecked: boolean
    }
) {

  useEffect(() => {
    if (onSwitchChanged !== undefined) {
      // onSwitchChanged(  );
    }
  }, []);

  return <View
    style={[
      {
        flexDirection: 'row',
        paddingBlock: PixelScalable(20),
        borderBottomColor: '#E6E6EC',
        borderBottomWidth: 1,
        borderStyle: 'solid'
      },
      (style !== undefined ? style : {})
    ]}
  >
    <View style={[
      {
        flex: 1
      }
    ]}>
      <Text style={[
        {
          color: '#252427',
          fontFamily: PlusJakartaSans_600,
          fontSize: PixelScalable(16),
          lineHeight: PixelScalable(1.4 * 16)
        }
      ]}>{text}</Text>
    </View>
    <ZCheckBoxSwitch
      checkedFromOut={isChecked}
      onChange={(v: boolean) => {
        if (onSwitchChanged !== undefined) {
          onSwitchChanged(v);
        }
      }}
      style={[{
        marginLeft: PixelScalable(12)
      }]} />

  </View>
}