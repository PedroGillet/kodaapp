import { Text, View } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import { PlusJakartaSans_500 } from "../../hooks/Texts";
import { IChatItem } from "../../interface/Chat";
import { useEffect } from "react";
import { formatTimestamp_TodayYesterdayTime } from "../../hooks/dateTime";

export default function ChatItemDateTime(
  {
    data
  }
    :
    {
      data: IChatItem
    }
) {

  // useEffect()
  const getStringDate = () => {
    // data.dateAdded_milliseconds
  }

  return <View style={[
    {
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: PixelScalable(24)
    }
  ]}>
    <Text style={[
      {
        color: '#ABAAA9',
        fontFamily: PlusJakartaSans_500,
        fontSize: PixelScalable(12),
        lineHeight: PixelScalable(1.4 * 12)
      }
    ]}>
      {
        formatTimestamp_TodayYesterdayTime(data.dateAdded_milliseconds as number)
      }
    </Text>
  </View>
}