// import { Text, View } from "react-native";
import ZDropdown from "../../components/dropdowns/ZDropdown";
// import ScreenHeaderTitleBack from "../../components/screens/headers/ScreenHeaderTitleBack";
// import ScreenContainer from "../../components/screens/ScreenContainer";
// import FooterChat from "../../components/screens/footers/FooterChat/FooterChat";
// import { PixelScalable, TScreenContainer } from "../../hooks/Template";
// import { Image } from "react-native";
// import { PlusJakartaSans_600 } from "../../hooks/Texts";
// import { useNavigation } from "@react-navigation/core";
// import { useGlobalContext } from "../../context/GlobalContext";
import ChatContextProvider from "../../context/ChatContext";
import ScreenChatGeneratingChat from "./ScreenChatGeneratingChat";


// const illustration_sphere = require('./../../assets/images/illustration-sphere.png');



export default function ScreenChatHome() {

  /*const {
    getLoggedUser,
    getLoggedUserDetails
  } = useGlobalContext();

  return <ScreenContainer
    header={
      <ScreenHeaderTitleBack

        title=""
        rightElementSize52x52={<ChatDropdownHeader />}

      />
    }

    footer={<FooterChat />}
  >

    <View style={[
      {
        // backgroundColor: 'red',
        position: 'absolute',
        left: TScreenContainer.paddingHorizontal,
        top: 0,
        bottom: PixelScalable(110), // to put in center the text
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center'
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
    </View>

  </ScreenContainer>
  */
  return <ChatContextProvider>
    <ScreenChatGeneratingChat welcomeScreen={true} />
  </ChatContextProvider>
}