import { useEffect, useState } from "react";
import ZDropdown from "../../components/dropdowns/ZDropdown";
import FooterChat from "../../components/screens/footers/FooterChat/FooterChat";
import ScreenHeaderTitleBack from "../../components/screens/headers/ScreenHeaderTitleBack";
import ScreenContainer from "../../components/screens/ScreenContainer";
import { useChatContext } from "../../context/ChatContext";
import {
  // EChatItemType, 
  EChatScreenType, IAttachedDocument
} from "../../interface/Chat";
// import { IFlatList } from "../../interface/FlatListInterface";
// import { ChatDropdownHeader } from "./ScreenChatHome";
// import { IFile } from "../../interface/Files";
// import { LoadSingleDocFromFirebase } from "../../hooks/files";
// import { useGlobalContext } from "../../context/GlobalContext";
import { useRoute } from '@react-navigation/native';
import { Text } from "react-native";
import ChatDropdownHeader from "./ChatDropDownHeader";



export default function ScreenChatGeneratingChat(
  {
    welcomeScreen
  }
    :
    {
      welcomeScreen?: boolean
    }
) {

  const {
    chatItems,
    // set_ChatItems,
    // generate_flat_list_item_unique_id
  } = useChatContext()



  const {
    initChat
  } = useChatContext();


  const route = useRoute();
  // const params = route.params as IFileTabParams;
  // const { key } = route.params;
  const key = route.params === undefined ? "global-chat" : route.params.key;

  // example document for chating: h67fskuQGeU0vDhJMLeg


  /**
   * Now let's set the chat type based on what params the screen get
   */
  useEffect(() => {

    let parentDocumentId: string = (
      route.params !== undefined && route.params.documentId !== undefined
        && route.params.documentId !== ""
        ?
        route.params.documentId as string
        :
        ""
    );
    let parentDocumentFileName: string = (
      route.params !== undefined && route.params.documentFileName !== undefined
        && route.params.documentFileName !== ""
        ?
        route.params.documentFileName as string
        :
        ""
    );

    //testing
    // parentDocument that is newsletter
    /*parentDocumentId = "VssyTbCRIMDsL2hPVSUE";
    parentDocumentFileName = "ExampleFileName.pdf";*/

    /*
    {
        itemType: "ChatItem",
        ChatItem: {
          type: EChatItemType.DateTime,
          index: 0
        }
      } as IFlatList,
    */

    if (parentDocumentId !== "") {

      initChat(
        parentDocumentId,
        [
          {
            documentId: parentDocumentId,
            fileName: parentDocumentFileName
          } as IAttachedDocument
        ],
        EChatScreenType.DocumentIdBased
      );

    }
    // else if(){} // here is the case for loading the archived chat
    else {
      // global chat here
      initChat(
        "",
        [],
        EChatScreenType.GlobalChat,
        welcomeScreen
      );

    }
  }, [
    // this key is random, it is adding in each navigation, it is using to check again if the chat screen have some other settings
    key
  ]);





  return <ScreenContainer
    // childrenJustifyContent="flex-end"
    scrollContainerType="flat-list"


    /**
     * Now we are adding the flat list :)
     */
    FlatListItems={chatItems}


    header={
      <ScreenHeaderTitleBack
        // title="Here KODA logo should go"
        titleNode={
          <>
            <ZDropdown
              align="center-bottom"
              items={[
                {
                  label: "Share",
                  icon: "logout",
                  onClick: () => { }
                },
                {
                  label: "Share",
                  icon: "logout",
                  onClick: () => { }
                },
                {
                  label: "Share",
                  icon: "logout",
                  onClick: () => { }
                },
                {
                  label: "Share",
                  icon: "logout",
                  onClick: () => { }
                },
              ]}
              kodaDropdown={true}
            />

          </>
        }
        rightElementSize52x52={<ChatDropdownHeader />}
      />
    }
    footer={
      <FooterChat
      // parentDocumentId={parentDocumentId}
      // documents_IDs={documents_IDs}
      // IsForScreenType={chatScreenType}
      />
    }
  >

    <Text style={{ color: 'red' }}>Example text</Text>

    {/*<View style={[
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
          lineHeight: PixelScalable(1.4*12)
        }
      ]}>Today 12:12 PM</Text>
    </View>

    <ChatItem type="question" />*/}

  </ScreenContainer>;
}