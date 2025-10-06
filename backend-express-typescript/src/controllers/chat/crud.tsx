import type { NextFunction, Request, Response } from "express";
import { FirestoreDB } from "../../firebase.js";
import type { CustomRequest } from "../../interfaces/routes.js";


export const AddChatItem = async (

  // req: Request,
  req: CustomRequest,
  res: Response,
  next: NextFunction

) => {



  try {
    /// await FirestoreDB.collection(`/users/${req.body.userId}/documents/${req.body.documentId}/chat`).add(JSON.parse(req.body.IFlatList_Item));
    let path = "";
    /**
     * The cases should not be changes they are related tot he constants in the frontend
     */
    // ).add(JSON.parse(req.body.item))
    if (req.body.saveFor === "document-id-based") {
      path = `/users/${req.body.userId}/documents/${req.body.parentDocumentId}/chat`;
    }
    else if (req.body.saveFor === "document-id-based") {
      path = `/users/${req.body.userId}/chat`;
    }
    else if (req.body.saveFor === "global-chat") { }

    console.log(path, JSON.parse(req.body.item));
    if (path !== "") {
      await FirestoreDB.collection(path).add(JSON.parse(req.body.item));
    }

  }
  catch (error) {
    console.log("Error:", error);
    return res.status(500).json({
      chatAdded: false,
      error: error,
    });
  }

  console.log("Saving Chat item Completed");

  return res.status(200).json({
    // pathForChatItem: `/users/${req.body.userId}/documents/${req.body.documentId}/chat`,
    chatAdded: true,
    anotherVariable: true,
  });

}