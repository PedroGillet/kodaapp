import { View } from "react-native";
import { PixelScalable } from "../../../hooks/Template";
import { LinearGradient } from "expo-linear-gradient";
// import { LinearGradient } from "react-native-svg";

export default function FooterWhiteShadow(){
  return <View style={[
    {
      // height: PixelScalable(88),
      // backgroundColor: 'red',
      height: 0,
      position: 'relative',
      pointerEvents: 'none'
    }
  ]}>


  <View style={[
    {
      height: PixelScalable(88),
      position: 'absolute',
      left: 0,
      bottom: 0,
      width: '100%',
    }
  ]}>
    
    <LinearGradient
      colors={['rgba(255,255,255,0)', '#FFFFFF']} // White to transparent white
      start={[0, 0]} // Start at the top (x=0, y=0)
      end={[0, 1]}   // End at the bottom (x=0, y=1)
      style={[
        {
          position: 'absolute',
          left: 0,
          top: 0,
          width: '100%',
          height: '100%'
        }
      ]}
    />

  </View>

  </View>
}