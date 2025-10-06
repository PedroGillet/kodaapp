import { Dimensions, StyleProp, Text, TouchableOpacity, View, ViewStyle } from "react-native"
import { PixelScalable, TScreenContainer } from "../../hooks/Template"
import ZIcon, { ZIconType } from "../icons/icons";
import { PlusJakartaSans_600 } from "../../hooks/Texts";

export default function NewsActionsButton(
  {
    iconType,
    title,
    style,
    onPress
  }
    :
    {
      iconType: ZIconType,
      title: string,
      style?: StyleProp<ViewStyle>,
      onPress?: () => void
    }
) {

  const { width: widthWindow } = Dimensions.get('window');

  return <TouchableOpacity
    //key={`action-item-${key}`}
    onPress={() => {
      // here the action
      if (onPress !== undefined) {
        onPress()
      }
    }}
    style={[
      {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F5F5F5',
        borderWidth: 1,
        borderColor: '#E6E6EC',
        borderStyle: 'solid',
        // marginRight: key > 1 ? 0 : PixelScalable(12),
        marginRight: PixelScalable(12),
        borderRadius: PixelScalable(14),
        padding: PixelScalable(10),
        width: (widthWindow - 2 * TScreenContainer.paddingHorizontal - 2 * PixelScalable(12)) / 3
      },
      (style !== undefined ? style : {})
    ]}>
    <View style={[
      {
        marginInline: 'auto',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
        width: PixelScalable(44),
        height: PixelScalable(44),
        borderRadius: PixelScalable(.5 * 44),
        marginBottom: PixelScalable(6)
      }
    ]}>
      <ZIcon type={iconType} width={PixelScalable(20)} height={PixelScalable(20)} />
    </View>
    <Text style={[
      {
        width: '100%',
        color: '#171717',
        fontSize: PixelScalable(14),
        lineHeight: PixelScalable(20),
        fontFamily: PlusJakartaSans_600,
        textAlign: 'center',
        // backgroundColor:"red",
        flexWrap: 'wrap'
      }
    ]}>{title}</Text>
  </TouchableOpacity>
}