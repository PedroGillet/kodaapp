import { Text, View } from "react-native";
import ZIcon from "../../components/icons/icons";
import { PixelScalable } from "../../hooks/Template";
import { PlusJakartaSans_400 } from "../../hooks/Texts";
import { IAttachedDocument } from "../../interface/Chat";

export default function AttachedFile({
  attachedDocument
}:
  {
    attachedDocument: IAttachedDocument
  }) {


  return <View style={[
    {
      flexDirection: 'row',
      alignItems: "flex-start"
    }
  ]}>
    <ZIcon
      type="paperclip"
      width={PixelScalable(20)}
      height={PixelScalable(20)}
      style={[
        {
          marginRight: PixelScalable(6)
        }
      ]}
      color="#6C6B6E"
    />
    <Text style={[
      {
        color: '#6C6B6E',
        fontSize: PixelScalable(12),
        lineHeight: PixelScalable(18),
        fontFamily: PlusJakartaSans_400
      }
    ]}>
      {attachedDocument.fileName}
    </Text>
  </View>
}