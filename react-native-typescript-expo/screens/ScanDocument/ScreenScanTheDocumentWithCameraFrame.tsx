import { Animated, Dimensions, View } from "react-native";
import { PixelScalable, TScreenContainer } from "../../hooks/Template";

export default function ScreenScanTheDocumentWithCameraFrame() {

  const {
    width,
    height
  } = Dimensions.get('window');

  return <View style={[
    {
      borderWidth: PixelScalable(5),
      borderStyle: "dashed",
      borderColor: '#FFFFFF',
      // width: '100%'
      width: width - 2 * TScreenContainer.paddingHorizontal,
      height: height - 2 * PixelScalable(180),
      borderRadius: PixelScalable(30),
      overflow: 'hidden'
    }
  ]}>
    {
      /*<Animated.View style={[
      {
        position: 'absolute',
        left: 0,
        top: 
      }
    ]} />*/
    }
  </View>
}