import { StyleProp, Text, TouchableOpacity, View, ViewStyle } from "react-native";
import ZIcon, { ZIconType } from "../icons/icons";
import { PixelScalable } from "../../hooks/Template";
import { PlusJakartaSans_600 } from "../../hooks/Texts";

export default function ZButtonSettings(
  {
    style,
    icon,
    hideArrow,
    iconRotation=0,
    textColor="default",
    label,
    onPress
  }
  :
  {
    style?: StyleProp<ViewStyle>,
    icon: ZIconType,
    hideArrow?: boolean,
    iconRotation?: number,
    textColor?: 'default' | "danger",
    label: string,
    onPress?: ()=>void
  }
){
  return <TouchableOpacity 
    onPress={()=>{
      if(onPress!==undefined){
        onPress()
      }
    }}
  style={[
    {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingInline: PixelScalable(14),
      paddingBlock: PixelScalable(17),
      backgroundColor: '#F5F5F5',
      borderWidth: 1,
      borderColor: '#E6E6EC',
      borderStyle: 'solid',
      borderRadius: PixelScalable(18),
      marginBottom: PixelScalable(8)
    },
    (style!==undefined?style:{})
  ]}>
    <ZIcon type={icon} 
      width={PixelScalable(24)} 
      height={PixelScalable(24)}
      color={textColor==='danger' ? "#D92D20" : "#32302C"}
      style={[
        {
          marginRight: PixelScalable(12),
          transform: [{ rotate: `${iconRotation}deg` }]
        }
      ]}
      />
    <View style={[
      {
        flex: 1
      }
    ]}>
      <Text style={[
        {
          color: textColor==='danger' ? '#D92D20' : '#32302C',
          fontSize: PixelScalable(16),
          lineHeight: PixelScalable(1.4*16),
          fontFamily: PlusJakartaSans_600
        }
      ]}>{label}</Text>
    </View>
    {
      hideArrow===true?
        null
        :
        <ZIcon style={[
          {
            marginLeft: PixelScalable(12),
            // pacity: .5,
            /*transform:[
              {
                rotate:`90deg`
              }
            ]*/
          }
        ]} type="arrow-plan" width={PixelScalable(22)} height={PixelScalable(22)} color="#55534E" />
    }
  </TouchableOpacity>
}