import { Animated, Easing, Text, TouchableOpacity, View } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import { Image } from "react-native";
import { demoProfileImage } from "../../components/screens/headers/ScreenHeaderWelcomeMarkNotifications";
import { PlusJakartaSans_400, PlusJakartaSans_500 } from "../../hooks/Texts";
import ZIcon from "../../components/icons/icons";
import { IAttachedDocument, IChatItem } from "../../interface/Chat";
import { useGlobalContext } from "../../context/GlobalContext";
import { useChatContext } from "../../context/ChatContext";
import { useEffect, useRef, useState } from "react";
import { express_post_documents } from "../../hooks/express";
import PreloaderQuestion from "../../components/preloaders/PreloaderQuestion";
import AttachedFile from "./AttachedFile";

export default function ChatItemQuestion(
  { data }
    :
    { data: IChatItem }
) {


  const {
    getLoggedUserDetails,
    getLoggedUser
  } = useGlobalContext();

  const {
    QuestionIsLoading,
    set_QuestionIsLoading,
    Answer,
  } = useChatContext();

  let imageSourceProperties: any = {
    source: demoProfileImage
  };
  if (getLoggedUserDetails().profileImageURL !== "" && getLoggedUserDetails().profileImageURL !== undefined) {
    imageSourceProperties = {
      src: getLoggedUserDetails().profileImageURL
    };
  }





  const [___RANDOM_TEST_NUMBER___, set___RANDOM_TEST_NUMBER___] = useState<number>(0);
  useEffect(() => {
    set___RANDOM_TEST_NUMBER___(Math.random());
  }, []);

  const [loaded, set_loaded] = useState<boolean>(false);

  useEffect(() => {

    if (QuestionIsLoading === false) {
      set_loaded(true);
    }

  }, [QuestionIsLoading]);

  return <View style={[
    {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  ]}>

    <View style={[
      {
        width: PixelScalable(36),
        height: PixelScalable(36),
        overflow: 'hidden',
        borderRadius: PixelScalable(.5 * 36),
        position: 'relative',
        marginRight: PixelScalable(10)
      }
    ]}>
      <Image
        {...imageSourceProperties}
        style={[{
          width: '100%',
          height: '100%',
          position: 'absolute',
          left: 0,
          top: 0,
          objectFit: 'cover'
        }]} />
    </View>

    <View style={[
      {
        flex: 1,
        // backgroundColor: 'red'
      }
    ]}>
      {
        /*<Text>testing random number: {
        ___RANDOM_TEST_NUMBER___
      }</Text>*/
      }
      <Text style={[
        {
          fontFamily: PlusJakartaSans_500,
          fontSize: PixelScalable(16),
          lineHeight: PixelScalable(24),
          color: '#32302C',
          marginBottom: PixelScalable(4)
        }
      ]}>{data.text}</Text>
      {
        data.fileAttached !== undefined ?

          <>
            {
              data.documentsIDs?.map((objAttachedDoc: IAttachedDocument, keyAttachedDoc: number) => {

                return <AttachedFile
                  key={`attached-doc-${keyAttachedDoc}`}
                  attachedDocument={objAttachedDoc}
                />

              })
            }
          </>
          :
          null
      }

    </View>
    <View style={[
      {
        marginLeft: PixelScalable(10)
      }
    ]}>
      {
        /*AnalizeIsLoaded === false && data.askAI ?
          <PreloaderQuestion />
          :
          null*/

      }
      <PreloaderQuestion doPreloading={
        loaded !== true
      } />

    </View>



  </View>
}