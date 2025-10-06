import { Dimensions, Image, View } from "react-native";
import { PixelScalable, TScreenContainer } from "../../hooks/Template";
import { Text } from "react-native";
import { PlusJakartaSans_600 } from "../../hooks/Texts";
import { useGlobalContext } from "../../context/GlobalContext";
const illustration_sphere = require('./../../assets/images/illustration-sphere.png');

export default function ChatWelcomeItem() {

  // TScreenContainer

  const {
    getLoggedUserDetails,
    getLoggedUser
  } = useGlobalContext();

  const {
    height: heightWindow
  } = Dimensions.get("window");


  return <View style={[
    {
      // backgroundColor: 'red',
      // position: 'absolute',
      // left: TScreenContainer.paddingHorizontal,
      // top: 0,
      // bottom: PixelScalable(110), // to put in center the text
      height: heightWindow - PixelScalable(300),
      width: '100%',
      alignItems: 'center',
      justifyContent: 'center',
      // borderWidth: 2,
    }
  ]}>
    <View>
      <View style={[
        {
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: PixelScalable(8)
        }
      ]}>
        <Image
          source={illustration_sphere}
          style={[
            {
              width: PixelScalable(122),
              height: PixelScalable(110)
            }
          ]}
        />
      </View>
      <Text style={[
        {
          fontFamily: PlusJakartaSans_600,
          fontSize: PixelScalable(30),
          lineHeight: PixelScalable(40),
          color: '#32302C',
          textAlign: 'center'
        }
      ]}>Hey {
          getLoggedUserDetails().FirstName !== '' ?
            getLoggedUserDetails().FirstName
            :
            getLoggedUser().email.split('@')[0]
        }. What are you looking for today?</Text>
    </View>
  </View>;
}