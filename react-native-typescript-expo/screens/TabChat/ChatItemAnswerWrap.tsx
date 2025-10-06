import { Text } from "react-native";
import { AIInitialAnswer, ETypeAnswerParagraph, IAnswerItem, IAnswerParagrap, IChatItem } from "../../interface/Chat";
import { useChatContext } from "../../context/ChatContext";
import { useEffect, useState } from "react";
import ChatItemAnswer from "./ChatItemAnswer";

export default function ChatItemAnswerWrap(
  { data }
    :
    { data: IChatItem }
) {

  const {
    chatItems
  } = useChatContext();

  useEffect(() => {

    console.log("data.AIInitAnswer:", data.AIInitAnswer);
    // console.log("chatItems:", chatItems);



    console.log("data for chat item answer:", data);


  }, []);


  // if (data.AIInitAnswer === undefined || data.AIInitAnswer === null) {
  if (data.answerContent === undefined || data.answerContent === null || data.answerContent === "") {
    console.log(`ChatItemAnswerWrap can't be rendered, reason: data.AIInitAnswer===undefined || data.AIInitAnswer===null`);
    return null;
  }

  /*const contentForAnswer = ()=>{

    if(data.AIInitAnswer?.SummarizeDocument===true){

    }

    return <Text>
      Undefined content for the answer
    </Text>
  }*/
  const [answerItems, set_answerItems] = useState<IAnswerItem[]>([]);
  useEffect(() => {

    set_answerItems([
      {
        setLikeDislikeCopy: true,
        text: data.answerContent
      }
    ]);

    /*console.log("data.AIInitAnswer:", data.AIInitAnswer);
    if (data.AIInitAnswer?.SummarizeDocument === true) {
      set_answerItems([
        {
          setLikeDislikeCopy: true,
          text: data.AIInitAnswer.SummarizeDocumentText
        }
      ]);
    }
    else if (data.AIInitAnswer?.AskItemsList === true) {

      set_answerItems([
        {
          setLikeDislikeCopy: true,
          texts: [
            {
              type: ETypeAnswerParagraph.Text,
              text: data.AIInitAnswer.AskItemsList_LeadParagraph
            },
            {
              type: ETypeAnswerParagraph.List,
              textsForList: data.AIInitAnswer.AskItemsList_Items
            }
          ]
        }
      ]);
    }
    else {

      set_answerItems([
        {
          setLikeDislikeCopy: true,
          text: `I need a bit more context from your documents to provide an accurate answer. Could you please specify "which documents or section" I should be referencing?`
        }
      ]);
    }*/
  }, []);

  return <>
    <ChatItemAnswer
      answerItems={answerItems}
    />
  </>


}