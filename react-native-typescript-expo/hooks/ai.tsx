import { IFirebase_UserAuth } from "../interface/Auth";
import { IChatQuestion } from "../interface/Chat";
import { express_post_ai } from "./express"

export const AskKodaAI = async () => {
}

/**
 * Reason why we need AI inital answer is, maybe ai will ask search trought all files.... then if this happen we need to search and find the files because we can't search at once to all files
 * Now we ask AI question that will send back initial details
 * from the init question, it will search in database, will get files if are added in the questions, will search trought files and so on ...
 * 
 * If the user ask for example, Search for the filename "Filename.jpg" or "Filename" then this should return info that the question is about that, the info should be:
 * SearchFiles: true,
 * SearchFilesNames: string[] // this will be array that AI will return
 * 
 * Or for example if it say add this document(it mean to the opened chat for the document) to category Work, AI should return
 * AddTheDocumentToCategory: true,
 * CategoryName: "Work", 
 * 
 * but if for example say tell me summarization for the document it should return back:
 * SummaraziationForTheDocument: true
 * Here we will only sumarize the document
 * 
 * or for example if the user ask 
 * what is written in the document then it should return 
 * QuestionIsAboutTheRelatedDocument: true
 * 
 * If the user ask what is written in the documents then it should return
 * QuestionIsAboutTheRelatedDocuments
 * 
 * In Case no need for additional asking, then it will return result in the same request, if not will do other requests
 * 
 */
export const AIGetInitialAnswers = async (
  question: IChatQuestion,
  loggedUser: IFirebase_UserAuth,
  signal?: AbortSignal
) => {

  console.log("AIGetInitialAnswers init");

  const results = await express_post_ai("AIGetInitialAnswers", {

    userId: loggedUser.uid,
    question: JSON.stringify(question),

  }, loggedUser, signal);


  return results;

}