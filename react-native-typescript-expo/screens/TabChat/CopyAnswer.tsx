import { TouchableOpacity, View } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import ZIcon from "../../components/icons/icons";
import { IAnswerItem } from "../../interface/Chat";
import * as Clipboard from 'expo-clipboard';

export default function CopyAnswer(
  {
    answer
  }
    :
    {
      answer: IAnswerItem
    }
) {



  const __CopyTheAnswer = async () => {
    console.log("answer:", answer);
    const fixedString: string = (answer.text as string).replaceAll("[new-line]", "\n");
    await Clipboard.setStringAsync(
      fixedString
    );
    console.log("The string is copied:", fixedString);
  }

  return <View style={[
    {
      marginLeft: PixelScalable(8)
    }
  ]}>
    <TouchableOpacity onPress={() => {

      __CopyTheAnswer()


    }}>
      <ZIcon type="copy" width={PixelScalable(20)} height={PixelScalable(20)} color="#A9A9A9" />
    </TouchableOpacity>
  </View>;
}