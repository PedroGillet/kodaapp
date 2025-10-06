import { Text, View } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import { PlusJakartaSans_400 } from "../../hooks/Texts";

export default function TitleWithLine(
  {
    title,
    marginBottom
  }
  :
  {
    title: string,
    marginBottom?: number
  }
){
  return <View style={[
    {
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative'
    },
    (marginBottom!==undefined?{marginBottom:marginBottom}:null)
  ]}>
    <View style={[
      {
        position: "absolute",
        left: 0,
        width: '100%',
        top: PixelScalable(.5*20),
        borderBottomWidth: 1,
        borderStyle: 'solid',
        borderColor: '#E6E6EC'
      }
    ]} />
    <Text style={[
      {
        backgroundColor: '#ffffff',
        fontSize: PixelScalable(14),
        lineHeight: PixelScalable(20),
        paddingHorizontal: PixelScalable(8),
        position: 'relative',
        color: '#6C6B6E',
        fontFamily: PlusJakartaSans_400
      }
    ]}>{title}</Text>
  </View>
}