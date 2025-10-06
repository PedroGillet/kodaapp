import { IFirebase_UserAuth } from "../interface/Auth";
import { IChatItem } from "../interface/Chat";
import { IFlatList } from "../interface/FlatListInterface";
import {
  express_post_chat,
  // express_post_documents 
} from "./express";

/*export const AddChatItemForDocument = async (IFlatList_Item: any, documentId: string, loggedUser: IFirebase_UserAuth) => {

  // console.log("IFlatList_Item:");


  const result = await express_post_chat("AddChatItemForDocument", {
    userId: loggedUser.uid,
    documentId: documentId,
    IFlatList_Item: JSON.stringify(IFlatList_Item)
  }, loggedUser);

  console.log("result after adding item for chat for document:", result);

  // const 


}*/

export const SaveChatItem = async (item: IFlatList, loggedUser: IFirebase_UserAuth) => {

  console.log("Saving chat item init: ", item);


  const itemNew: IFlatList = { ...item };
  // itemNew.ChatItem?.preloading
  itemNew.ChatItem = {
    ...itemNew.ChatItem,
    // ...{ preloading: false } // we must to preload to false, the items from the database will be only for view 
  } as IChatItem;

  // return;

  console.log("Saving chat item, check if there is documentId:", itemNew.parentDocumentId);


  try {
    const result = await express_post_chat("AddChatItem", {
      userId: loggedUser.uid,
      item: JSON.stringify(itemNew),
      saveFor: itemNew.IsForScreenType,
      parentDocumentId: itemNew.parentDocumentId,
    }, loggedUser);
    console.log("After saving Chat Item result: ", result);
  }
  catch (error) {
    console.log("Error Saving the chat item:", error);
  }

}


