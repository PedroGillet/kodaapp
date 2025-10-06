import { IFile } from "./Files"

/**
 * EChatScreenType values should not be changed, they are related tot he database
 */
export enum EChatScreenType {

  NotDefinedYet = 'not-defined-yet',
  DocumentIdBased = "document-id-based",
  GlobalChat = "global-chat",
}
export enum EChatItemType {
  Question = "question",
  Answer = "answer",
  DateTime = "date-time"
}
export interface IChatItem {

  index?: number
  type: EChatItemType,
  answerItems?: IAnswerItem[],
  text?: string,
  fileAttached?: string,
  dateAdded_milliseconds?: number,
  // loading?: boolean,
  parentDocumentId?: string,
  documentsIDs?: IAttachedDocument[],
  question?: string,


  // preloading?: boolean,

  // AIInitAnswer?: AIInitialAnswer

  answerContent?: string
}

export interface IChatQuestion {

  chatScreenType: EChatScreenType,
  parentDocumentId?: string,
  DocumentsIDs?: IAttachedDocument[],

  question: string,

  userId: string,

}
/*
server will send ready answer content that after will convert in the answer item
export interface AIInitialAnswer {

  AskSomethingAboutFilesInTheDatabase?: boolean,
  AskSomethingAboutFilesInTheDatabase_FileNames?: string[],

  SummarizeDocument?: boolean,
  SummarizeDocumentText?: string,

  PutTheDocumentInFolder?: boolean,
  PutTheDocumentInFolder_FilesNames?: string[],
  PutTheDocumentInFolder_CategoriesNames?: string[],

  AskItemsList?: boolean,
  AskItemsList_Count?: number,
  AskItemsList_Items?: string[],
  AskItemsList_LeadParagraph?: string,




}*/

export interface IAnswerItem {
  setLikeDislikeCopy?: boolean,
  text?: string,
  texts?: IAnswerParagrap[]
}

export interface IAttachedDocument {
  // real id that is important
  documentId: string,
  // info
  fileName: string,

  /**
   * Sometimes we need the file too, but not always
   */
  file?: IFile,
}

export enum ETypeAnswerParagraph {
  Text = "text",
  List = "list",
  /**
   * ListLeadText = "list-width-lead-text" 
   * the first part of the text is bold text including the number / line
   */
  ListLeadText = "list-width-lead-text"
}
export interface IAnswerListItemLeadText {
  leadText: string,
  text: string
}
/**
 * will be single paragraph or it will be list or another list with lead text
 */
export interface IAnswerParagrap {
  // ZLATKO CONTINUE HERE
  type: ETypeAnswerParagraph,
  text?: string,
  textsForList?: string[],
  textsForListWithLeadTexts?: IAnswerListItemLeadText[]
}

