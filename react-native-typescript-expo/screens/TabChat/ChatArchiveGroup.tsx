import { Text, View } from "react-native";
import { PlusJakartaSans_700 } from "../../hooks/Texts";
import { PixelScalable } from "../../hooks/Template";
import ChatArchiveItem from "./ChatArchiveItem";

export default function ChatArchiveGroup(){
  return <View style={[
    {
      marginBottom: PixelScalable(20)
    }
  ]}>
    <Text style={[
      {
        fontFamily: PlusJakartaSans_700,
        fontSize: PixelScalable(16),
        lineHeight: PixelScalable(24),
        color: '#32302C',
        marginBottom: PixelScalable(12)
      }
    ]}>Today</Text>

    {
      [1,2,3,4].map((archiveItem, archiveItemKey:number)=>{
        return <ChatArchiveItem 
          key={`archive-item-${archiveItemKey}`}
        />
      })
    }

  </View>
}