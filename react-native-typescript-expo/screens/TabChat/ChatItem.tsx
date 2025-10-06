import { Image, Text, TouchableOpacity, View } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import { demoProfileImage } from "../../components/screens/headers/ScreenHeaderWelcomeMarkNotifications";
import ZIcon from "../../components/icons/icons";
import { PlusJakartaSans_400, PlusJakartaSans_500 } from "../../hooks/Texts";
import { EChatItemType, IAnswerItem, IChatItem } from "../../interface/Chat";
import ChatItemDateTime from "./ChatItemDateTieme";
import ChatItemQuestion from "./ChatItemQuestion";
import ChatItemAnswer from "./ChatItemAnswer";
import ChatItemAnswerWrap from "./ChatItemAnswerWrap";






export default function ChatItem({ data }: { data: IChatItem }) {
  const {
    index,
    type,
    // AIInitAnswer
  } = data;



  return <>
    <View style={[
      {
        marginBottom: PixelScalable(24)
      }
    ]}>
      {
        // <Text>Item index: {index}</Text>
      }
      {
        (() => {
          if (type === EChatItemType.Question)
            return <ChatItemQuestion data={data} />
          else if (type === EChatItemType.Answer) {

            // return <ChatItemAnswer answerItems={data.answerItems as IAnswerItem[]} />
            return <ChatItemAnswerWrap data={data} />;

          }
          else if (type === EChatItemType.DateTime)
            return <ChatItemDateTime data={data} />
          return null;
        })()
      }
    </View>
  </>
}