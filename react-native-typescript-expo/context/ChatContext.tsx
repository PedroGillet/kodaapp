import { createContext, useContext, useEffect, useState } from "react";
import { IFlatList } from "../interface/FlatListInterface";
import {
  // AIInitialAnswer, 
  EChatItemType, EChatScreenType, IAttachedDocument, IChatItem, IChatQuestion
} from "../interface/Chat";
import { useGlobalContext } from "./GlobalContext";
import { SaveChatItem } from "../hooks/chat";
import { AIGetInitialAnswers } from "../hooks/ai";
import ChatWelcomeItem from "../screens/TabChat/ChatWelcomeItem";

interface IChatContext {

  questionString: string,
  set_questionString: (s: string) => void,

  QuestionIsLoading: boolean,
  set_QuestionIsLoading: (b: boolean) => void,

  latestAskedQuestion: IChatQuestion,

  // latest_AI_inital_answer: AIInitialAnswer,
  latest_AI_inital_answer: string,

  parentDocumentid?: string,
  documentIds?: IAttachedDocument[],
  screenType: EChatScreenType,
  initChat: (
    _parentDocumentid_?: string,
    _documentIds_?: IAttachedDocument[],
    _screenType_?: EChatScreenType,
    _is_welcome_screen?: boolean
  ) => void,

  chatItems: IFlatList[],
  // set_ChatItems: (ci: IFlatList[]) => void,
  // Add_ChatItem: (ci: IFlatList) => void,

  Answer: (asnwer: any, documentParentId: string) => void,
  AskQuestion: (
    questionStr: string,
    attachedDocuments: IAttachedDocument[],
    signal: AbortSignal,
  ) => Promise<void>,

  generate_flat_list_item_unique_id: () => string,


}


const ChatContext = createContext<IChatContext | undefined>(undefined);
export const useChatContext = () => {
  const context = useContext(ChatContext);

  if (context === undefined) {
    throw new Error("Global context to have values should have Provider");
  }

  return context;

}


export default function ChatContextProvider(
  {
    children
  }
    :
    {
      children: React.ReactNode | React.ReactNode[]
    }
) {

  const {
    // loggedUser
    getLoggedUser
  } = useGlobalContext();

  /* debugging
  useEffect(() => {
    console.log("from parent context loggedUser:", loggedUser);
  }, []);*/


  const [questionString, set_questionString] = useState<string>("");



  const [QuestionIsLoading, set_QuestionIsLoading] = useState<boolean>(false);



  const [chatItems, set_ChatItems] = useState<IFlatList[]>([]);
  const Add_ChatItem = (
    chatItem: IFlatList
  ) => {


    console.log("Chat Items before length: ", chatItems.length);
    /*
    This is not working when add 2 items in same function
    const ChatItemsAfter: IFlatList[] = [
      chatItem,
      ...chatItems
    ];*/

    // 👇 Use the functional update form!
    set_ChatItems(prevItems => {
      // prevItems is guaranteed to be the LATEST state of chatItems.

      let oldArray: IFlatList[] = prevItems;
      if (prevItems.length === 1 && prevItems[0].isWelcomeScreen === true) {
        // this is case when we have only 1 item and it is the welcome screen
        // we will set the array to empty array so we will start with the chat with KODA AI
        oldArray = [];
      }

      const ChatItemsAfter: IFlatList[] = [
        chatItem,
        ...oldArray // Use the guaranteed latest array
      ];

      console.log("Chat Items before length (prevItems): ", prevItems.length);
      console.log("ChatItemsAfter after length:", ChatItemsAfter.length);

      return ChatItemsAfter; // Return the new array
    });


    // console.log("ChatItemsAfter after length:", ChatItemsAfter.length);

    // this is not working when you add 2 times items in same function
    // set_ChatItems(ChatItemsAfter);


  }

  const generate_flat_list_item_unique_id = (): string => {
    return `flat-list-item-${Date.now().toString(36) + Math.random().toString(36).substring(2)}`;
  }

  const [latestAskedQuestion, set_latestAskedQuestion] = useState<IChatQuestion>({} as IChatQuestion);
  // const [latest_AI_inital_answer, set_latest_AI_inital_answer] = useState<AIInitialAnswer>({} as AIInitialAnswer);
  const [latest_AI_inital_answer, set_latest_AI_inital_answer] = useState<string>("");

  /**
   * 
   * @param answer 
   * @param documentParentId 
   * will check if the documentParentId is !== "" and !== undefined
   */
  const Answer = async (
    // answer: AIInitialAnswer //old way
    answer: string
  ) => {

    set_latest_AI_inital_answer(answer)

    const newChatItem_answer: IFlatList = {
      id: generate_flat_list_item_unique_id(),
      IsForScreenType: screenType,
      itemType: "ChatItem",
      parentDocumentId: latestAskedQuestion.parentDocumentId,
      ChatItem: {
        type: EChatItemType.Answer,
        answerContent: answer
      }
    } as IFlatList;

    Add_ChatItem(newChatItem_answer);
  }

  /**
   * After asking question this message should start working
   */
  // const AskQuestion = async (question: IChatQuestion) => {
  const AskQuestion = async (
    questionStr: string,
    additionalAttachedFiles: IAttachedDocument[],
    signal: AbortSignal
    // userId: string
  ) => {


    set_questionString(questionStr);
    let AttachedDocumentsIds: IAttachedDocument[] = [];
    if (parentDocumentid !== "" && parentDocumentid !== undefined && parentDocumentid !== null && documentIds.length > 0) {

      /**
       * When we have opened chat for document his id must be the first
       */

      AttachedDocumentsIds = [
        documentIds[0],
        // parentDocumentid
        ...additionalAttachedFiles
      ];
    }
    else {

      /**
       * We need option for removing attachment
       */

      AttachedDocumentsIds = [
        ...documentIds,
        ...additionalAttachedFiles
      ];
    }
    set_documentIds(AttachedDocumentsIds);


    set_QuestionIsLoading(true);


    const question: IChatQuestion = {
      chatScreenType: screenType,
      question: questionStr,
      userId: getLoggedUser().uid,
      DocumentsIDs: [
        ...AttachedDocumentsIds
      ],
      parentDocumentId: parentDocumentid
    } as IChatQuestion;

    set_latestAskedQuestion(question);

    /**
     * We set to be empty string
     */
    console.log(`// set_questionString(""); is commented, because of testing, please uncomment when you will finish with the tests`);
    // set_questionString("");


    try {
      // if(details.)
      /*if(question.chatScreenType === EChatScreenType.DocumentIdBased){
        // 
      }*/
      // getLoggedUser().uid

      console.log("ChatContext.tsx AskQuestion:", question);

      const flatListItem: IFlatList = {

        id: generate_flat_list_item_unique_id(),
        itemType: "ChatItem",
        parentDocumentId: question.parentDocumentId,
        IsForScreenType: question.chatScreenType,

        ChatItem: {
          question: question.question,
          type: EChatItemType.Question,
          dateAdded_milliseconds: (new Date()).valueOf(),
          documentsIDs: question.DocumentsIDs,
          parentDocumentId: question.parentDocumentId,
          text: question.question,
          fileAttached: 'document_18.pdf'
          // preloading: true,
        } as IChatItem

      } as IFlatList;

      Add_ChatItem(flatListItem);

      /**
       * Now we are saving the question in the server
       */
      // for now we will not save the chats, client by the design is giving other logic
      // await SaveChatItem(flatListItem, getLoggedUser());
      // if(question.chatScreenType===)

      // await 
      // now we ask the server question :)
      // await AskKodaAI();
      /**
       * Now we ask AI question that will send back initial details
       * from the init question, it will search in database, will get files if are added in the questions, will search trought files and so on ...
       */

      // AbortController

      const AI_answersFromInitQuestion = await AIGetInitialAnswers(
        question,
        getLoggedUser(),
        signal
      );

      console.log("Question loading ended");
      console.log("AI_answersFromInitQuestion:", AI_answersFromInitQuestion);

      /*const __latestAIInitialAnswer___: AIInitialAnswer = AI_answersFromInitQuestion.ai_result as AIInitialAnswer;

      set_latest_AI_inital_answer(__latestAIInitialAnswer___);*/

      // old way
      // Answer(AI_answersFromInitQuestion.ai_result as AIInitialAnswer);
      // we will add content for answer that will grow up in the feature
      if (AI_answersFromInitQuestion !== null) {

        Answer(AI_answersFromInitQuestion.ai_response_content as string);
      }
      else {
        Answer("You stopped this response");
      }


      set_QuestionIsLoading(false)

    }
    catch (error) {

      console.log("AskQuestionSystem Error");
      set_QuestionIsLoading(false);

      // set_questionString(latestAskedQuestion.question);

    }


  }


  /**
   * parentDocumentid should be empty string if global chat
   * documentIds will be attached documents including parentDocumentid if is chat based on parentDocumentid
   */
  const [parentDocumentid, set_parentDocumentid] = useState<string>("");
  const [documentIds, set_documentIds] = useState<IAttachedDocument[]>([]);
  const [screenType, set_screenType] = useState<EChatScreenType>(EChatScreenType.NotDefinedYet);
  const initChat = (
    _parentDocumentid_?: string,
    _documentIds_?: IAttachedDocument[],
    _screenType_?: EChatScreenType,
    _is_welcome_screen?: boolean
  ) => {
    set_parentDocumentid(_parentDocumentid_ as string);
    set_documentIds(_documentIds_ as IAttachedDocument[]);
    set_screenType(_screenType_ as EChatScreenType);

    // in case of archived chat, we need to load the chat from the database too :)
    // if not we add first item time from now:

    if (_is_welcome_screen === true) {
      Add_ChatItem(
        {
          itemType: "View",
          id: generate_flat_list_item_unique_id(),
          isWelcomeScreen: true,
          viewChildren: <ChatWelcomeItem />
        } as IFlatList
      );
    }
    else {
      Add_ChatItem(
        {
          itemType: "ChatItem",
          id: generate_flat_list_item_unique_id(),
          ChatItem: {
            type: EChatItemType.DateTime,
            dateAdded_milliseconds: (new Date()).valueOf(),
            index: 0
          }
        } as IFlatList,
      );
    }



  }



  useEffect(() => {
    console.log("ChatContext.tsx is rendered");
  }, []);


  return <ChatContext.Provider value={{

    questionString,
    set_questionString,

    QuestionIsLoading,
    set_QuestionIsLoading,

    chatItems,
    //set_ChatItems,
    // Add_ChatItem,

    parentDocumentid,
    documentIds,
    screenType,
    initChat,

    Answer,
    AskQuestion,

    latestAskedQuestion,

    latest_AI_inital_answer,

    generate_flat_list_item_unique_id
  }}>
    {children}
  </ChatContext.Provider>
}