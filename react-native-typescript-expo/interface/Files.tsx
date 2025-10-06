import { icon_finance, icon_folders, icon_health, icon_home, icon_letter, icon_pet, icon_travel, icon_work } from "../components/icons/RequiredIcons";
import { IFlatList } from "./FlatListInterface";

export enum TFileType {
  PNG = 'png',
  JPG = 'jpg',
  DOC = 'doc',
  PDF = 'pdf',
}

/**
 * EFilesGroupStatus when will be uploading the files will start uploading,
 * when is wait they will stop uploading
 */
export enum EFilesGroupStatus {
  WAIT = "wait",
  UPLOADING = "uploading",
  UPLOADING_AGAIN = "uploading-again",
  UPLOADING_ERROR = "uploading-error"
}

export enum EFileStatus {
  WAITING = "waiting",
  UPLOADING = "uploading...",
  UPLOADING_ERROR = "uploading-error",
  UPLOADING_FINISHED = "uploading-finished",
  CANCELLED = "cancelled",
}

export enum EFileTypeOfGettingTheDocument {
  FROM_DEVICE_FOLDER = "device-folder",
  FROM_SCAN_CAPTURE = "scan-capture"
}

export enum EMimeType {
  PDF = "application/pdf",
  JPG = "image/jpeg",
  PNG = "image/png",
  DOC = "application/msword",
  DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
}

export interface IFile {

  // fileNameCached is for the caching things
  // we need this for unique file names :)
  fileName?: string,

  // fileName is the original filename of attached document
  // we need this for better showing the name of the file :)
  fileNameOriginal?: string,
  /**
   * fileNameBase64 where the same file is saved as Base64 encoding
   */
  fileNameBase64?: string,
  type?: TFileType,
  description?: string,
  errorUploading?: boolean,
  width?: number,
  height?: number,
  assetId?: string,
  base64?: string,
  /**
   * original uri from selected document or from the server url
   */
  uri?: string,
  // fileSize?: number,
  size?: number,
  mimeType?: EMimeType,
  uploaded?: boolean,
  status?: EFileStatus,

  // objectID is the id of the doc,
  // objectID variable is send from algolia
  // if objectID is undefined it will not be able to load the file
  // objectID is the firebase database document ID :), it must be :)
  objectID?: string,

  /** 
   * The file can belong to categories :)
   * Wow, very very very nice we are here :)
  */
  categories?: string[],


  /**
   * the files should have iv for the descrypting purposes
   */
  iv: string,

  /**
   * When you open the document for first time this value should be true
   */
  opened: boolean,


  // AI properties:
  /**
   */
  ai_have_sum: boolean,
  ai_dateIssued: string,
  ai_dateEnded: string,
  ai_documentType: string,
  ai_summary: string,

  /**
   * Each file should have chat data for his local based chat screen
   * The chat system contain IFlatList[] list that hold all the details about the items.
   */
  chat?: {
    list: IFlatList[],
    /**
     * relatedAdditionalDocuments will hold ids of other documents that can be attached to the main file
     */
    relatedAdditionalDocuments: string[]
  }



}

export interface IFileTabParams {


  /**
   * documentId hold the firebase document id
   */
  documentId?: string

}

/**
 * ZCategories are categoires predefined,
 * the document can have custom categories
 */
export const ZCategories = {
  work: 'work',
  health: 'health',
  travel: 'travel',
  finance: 'finance',
  custom: 'custom',
  home: 'home',
  pet: 'pet',
  folders: 'folders',
  letter: 'letter'
} as const;
export type ZCategoryType = typeof ZCategories[keyof typeof ZCategories];


export interface ICategory {

  label: string,
  /**
   * type will have predefined values or id from categories from firebase
   * it is tricky part but we can't do anything
   * It is not tricky part anymore, type no need anymore we will use id of the category
   */
  // type: ZCategoryType | string,

  // icon for now have predefined values equeal to ZCategories
  icon: ZCategoryType | string,

  /**
   * The category document Id
   */
  objectID: string,

}

// this function return the icons by category type
// it is only for the predefined categories
/**/
export const file_category_icon = (icon: string) => {
  if (icon === "work") return icon_work;
  if (icon === "finance") return icon_finance;
  if (icon === "travel") return icon_travel;
  if (icon === "health") return icon_health;
  if (icon === 'home') return icon_home;
  if (icon === 'pet') return icon_pet;
  if (icon === 'folders') return icon_folders;
  if (icon === 'letter') return icon_letter;

  return icon_work;
}
// this function return the label of the categories
// it is only for predefined categories
/*export const FileCategoryTitle = (category: ZCategoryType | string)=>{
  if(category==='work') return 'Work';
  if(category==='finance') return 'Finance';
  if(category==='health') return 'Health';
  if(category==='travel') return 'Travel';
  if(category==='home') return 'Home';
  if(category==='pet') return 'Pet';
  if(category==='folders') return 'Folders';
  if(category==='letter') return 'Letter';
  return 'Undefined Category';
}*/
/**
 * Down are the predefined categories
 */
/*export const category_work: ICategory = {
  icon: 'work',
  label: 'Work',
  type: "work"
};
export const category_finance: ICategory = {
  icon: 'finance',
  label: 'Finance',
  type: "finance"
}
export const category_health: ICategory = {
  icon: 'health',
  label: 'Health',
  type: "health"
}
export const category_travel: ICategory = {
  icon: 'travel',
  label: 'Travel',
  type: "travel"
}
export const category_home: ICategory = {
  icon: 'home',
  label: 'Home',
  type: "home"
}
export const category_pet: ICategory = {
  icon: 'pet',
  label: 'Pet',
  type: "pet"
}
export const category_folders: ICategory = {
  icon: 'folders',
  label: 'Folders',
  type: "folders"
}
export const category_letter: ICategory = {
  icon: 'letter',
  label: 'Letter',
  type: "letter"
}*/