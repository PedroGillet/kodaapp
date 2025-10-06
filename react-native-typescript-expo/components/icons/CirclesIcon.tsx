import { StyleProp, View, ViewStyle } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import ZIcon, { ZIconType } from "./icons";

interface ICircleIconSizes{
  size_c1: number,
  size_c2: number,
  size_c3: number,
  size_icon: number
}

const ZCirclesIconColors = {
  green: 'green',
  red: 'red'
} as const;
export type ZCirclesIconColorType = typeof ZCirclesIconColors[ keyof typeof  ZCirclesIconColors];


export default function CirclesIcon(
  {
    iconType="check",
    size="140",
    style,
    colorType="green"
  }
  :
  {
    iconType?:ZIconType,
    size?: '140' | '44' | '36'
    style?: StyleProp<ViewStyle>,
    colorType?: ZCirclesIconColorType
  }
){

  const sizes = (): ICircleIconSizes=>{
    if(size==='36')
      return {
        size_c1: 36,
        size_c2: 30,
        size_c3: 24,
        size_icon: 14.4
      }
    if(size==='44')
      return {
        size_c1: 44,
        size_c2: 37,
        size_c3: 31,
        size_icon: 20
      }
    return {
      size_c1: 140,
      size_c2: 120,
      size_c3: 100,
      size_icon: 56
    }
  }
  const color = (opacity:number)=>{
    if(colorType==='red')return `rgba(217, 45, 32, ${opacity})`;
    else return `rgba(52, 168, 83, ${opacity})`;
  }

  return <View style={[
    {
      alignItems: 'center',
      justifyContent: 'center',
      // marginBottom: PixelScalable(22)
    },
    (style!==undefined?style:{})
  ]}>
    <View style={{
      alignItems: 'center',
      justifyContent: 'center',
      width: PixelScalable(sizes().size_c1),
      height: PixelScalable(sizes().size_c1),
      borderRadius: PixelScalable(.5*sizes().size_c1),
      backgroundColor: color(.6)
    }}>
      <View style={{
        alignItems: 'center',
        justifyContent: 'center',
        width: PixelScalable(sizes().size_c2),
        height: PixelScalable(sizes().size_c2),
        borderRadius: PixelScalable(.5*sizes().size_c2),
        backgroundColor: color(.6)
      }}>
        <View style={{
          alignItems: 'center',
          justifyContent: 'center',
          width: PixelScalable(sizes().size_c3),
          height: PixelScalable(sizes().size_c3),
          borderRadius: PixelScalable(.5*sizes().size_c3),
          backgroundColor: color(1)
        }}>
          <ZIcon type={iconType} width={PixelScalable(sizes().size_icon)} height={PixelScalable(sizes().size_icon)} color="#ffffff" />
        </View>
      </View>
    </View>
  </View>
}