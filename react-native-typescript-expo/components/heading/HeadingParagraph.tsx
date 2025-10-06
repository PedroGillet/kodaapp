import { Text, View } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import { CapitalizeWords, PlusJakartaSans_500, PlusJakartaSans_600 } from "../../hooks/Texts";

export default function HeadingParagraph(
  {
    title,
    paragraph
  }
    :
    {
      title: string,
      paragraph?: string
    }
) {
  return <View style={[
    {
      marginBottom: PixelScalable(32)
    }
  ]}>



    <Text style={[
      {
        textAlign: 'center',
        color: '#32302C',
        fontWeight: 600,
        fontSize: PixelScalable(30),
        lineHeight: PixelScalable(40),
        marginBottom: PixelScalable(8),
        fontFamily: PlusJakartaSans_600
      }
    ]}>{CapitalizeWords(title)}</Text>
    <Text style={[
      {
        textAlign: 'center',
        color: '#6C6B6E',
        fontWeight: 500,
        fontSize: PixelScalable(16),
        lineHeight: PixelScalable(24),
        fontFamily: PlusJakartaSans_500
      }
    ]}>{paragraph}</Text>
  </View>
}