/*import { Image, Text, TouchableOpacity, View } from "react-native";
import FooterChat from "../../components/screens/footers/FooterChat/FooterChat";
import ScreenHeaderTitleBack from "../../components/screens/headers/ScreenHeaderTitleBack";
import ScreenContainer from "../../components/screens/ScreenContainer";
import { ChatDropdownHeader } from "./ScreenChatHome";
import { PixelScalable } from "../../hooks/Template";
import ZIcon from "../../components/icons/icons";
import ZDropdown from "../../components/dropdowns/ZDropdown";
import { PlusJakartaSans_500 } from "../../hooks/Texts";
import ChatItem from "./ChatItem";
import { useEffect, useState } from "react";
import { IFlatList } from "../../interface/FlatListInterface";
import { EChatItemType, EChatScreenType, ETypeAnswerParagraph, IAnswerItem, IAnswerParagrap, IChatItem } from "../../interface/Chat";
import { useRoute } from '@react-navigation/native';
import { LoadSingleDocFromFirebase } from "../../hooks/files";
import { useGlobalContext } from "../../context/GlobalContext";
import { IFile } from "../../interface/Files";*/
import ChatContextProvider, { useChatContext } from "../../context/ChatContext";
import ScreenChatGeneratingChat from "./ScreenChatGeneratingChat";
// import { documentId } from "firebase/firestore";


// example document id h67fskuQGeU0vDhJMLeg

/**
 * 
 * @returns 
 * When open from file, the chat will be related to the file :).
 * When will be open from chat screen will be related to global :).
 * Very very simple
 */

export default function ScreenChatGenerating() {



  /**
   * Here demo chats are generating
   */
  /*useEffect(() => {

    return; // for now i will disable them 
    // demo chat items
    set_ChatItems([



      {
        itemType: "ChatItem",
        ChatItem: {
          type: EChatItemType.Answer,
          answerItems: [
            {
              setLikeDislikeCopy: true,
              texts: [
                {
                  type: ETypeAnswerParagraph.Text,
                  text: "Great! Here are some startup ideas tailored to that:"
                },
                {
                  type: ETypeAnswerParagraph.ListLeadText,
                  textsForListWithLeadTexts: [
                    {
                      leadText: "Carbon Footprint Tracker App",
                      text: " – for individuals or companies"
                    },
                    {
                      leadText: "SaaS Platform for ESG Reporting",
                      text: " – helps startups stay compliant"
                    },
                  ]
                }
              ]
            }
          ]
        }
      },

      {
        itemType: "ChatItem",
        ChatItem: {
          type: EChatItemType.Question,
          index: 1,
          text: "I'm passionate about sustainability and climate tech. I also have a background in software engineering.",
          // fileAttached: ''
        }
      } as IFlatList,

      {
        itemType: "ChatItem",
        ChatItem: {
          type: EChatItemType.Answer,
          // : true,
          answerItems: [
            {
              setLikeDislikeCopy: true,
              text: "Absolutely! To tailor ideas to your strengths and interests, can you tell me:\n– What industries or problems you’re passionate about?\n– Any relevant skills or experience?\n– Do you want it to be online, physical, or hybrid?"
            }
          ]
        }
      },

      {
        itemType: "ChatItem",
        ChatItem: {
          type: EChatItemType.Question,
          index: 1,
          text: 'Brainstorm Startup Ideas',
          // fileAttached: ''
        }
      } as IFlatList,


      {
        // first item will be the most bottom item
        itemType: "ChatItem",
        ChatItem: {
          type: EChatItemType.Answer,
          index: 2,
          answerItems: [
            {
              setLikeDislikeCopy: true,
              text: 'Document_18 outlines a strategic overview of a mid-sized company’s expansion into digital markets. It begins by identifying recent trends in consumer behavior, emphasizing the shift toward personalized experiences and sustainable practices.'
            } as IAnswerItem,
            {
              // text: '10  key aspects of the  Document_18 on business strategy:'
              texts: [
                {
                  type: ETypeAnswerParagraph.Text,
                  text: '10  key aspects of the  Document_18 on business strategy:',
                } as IAnswerParagrap,
                {
                  type: ETypeAnswerParagraph.List,
                  textsForList: [
                    'Focus on entering and scaling in online markets. markets.',
                    'Targetin.....',
                    // '',
                    // ''
                  ]
                } as IAnswerParagrap
              ]
            } as IAnswerItem,

          ]
        }
      } as IFlatList,

      {
        itemType: "ChatItem",
        ChatItem: {
          type: EChatItemType.Question,
          text: 'Can you summarize my document?',
          fileAttached: 'document_18.pdf'
        }
      } as IFlatList,

      {
        itemType: "ChatItem",
        ChatItem: {
          type: EChatItemType.DateTime,
          index: 0
        }
      } as IFlatList,


    ])
  }, []);*/


  return <ChatContextProvider>
    <ScreenChatGeneratingChat />
  </ChatContextProvider>
}