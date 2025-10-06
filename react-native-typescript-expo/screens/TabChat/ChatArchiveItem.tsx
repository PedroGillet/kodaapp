import { Pressable, Text, TouchableOpacity, View } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import ZIcon from "../../components/icons/icons";
import { PlusJakartaSans_600 } from "../../hooks/Texts";

export default function ChatArchiveItem(){
  return <View style={[
    {
      marginBottom: PixelScalable(8),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: "space-between",
      borderWidth: 1,
      borderStyle: 'solid',
      borderColor: '#E6E6EC',
      paddingInline: PixelScalable(14),
      paddingBlock: PixelScalable(17),
      borderRadius: PixelScalable(18)
    }
  ]}>

    <Pressable onPress={()=>{}} style={[
      {
        marginRight: PixelScalable(12)
      }
    ]}>
      <ZIcon type="message" width={PixelScalable(24)} height={PixelScalable(24)} color="#32302C" />
    </Pressable>

    <View style={[
      {
        flex: 1
      }
    ]}>
      <Text style={[
        {
          fontFamily: PlusJakartaSans_600,
          fontSize: PixelScalable(16),
          lineHeight: PixelScalable(1.4*16),
          color: '#32302C'
        }
      ]}>
        Brainstorm Startup Ideas
      </Text>
    </View>

    <TouchableOpacity onPress={()=>{}} style={[
      {
        marginLeft: PixelScalable(12)
      }
    ]}>
      <ZIcon type="x3-dots-vertical" width={PixelScalable(24)} height={PixelScalable(24)} color="#32302C" style={{
        transform:[{rotate: "90deg"}]
      }} />
    </TouchableOpacity>

  </View>
}