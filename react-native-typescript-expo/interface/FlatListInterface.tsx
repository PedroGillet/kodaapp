import { EChatScreenType, IChatItem } from "./Chat";



export interface IFlatList {

  /**
   * must have id and id must be unique
   */
  id: string,

  // EChatScreenType.NotDefinedYet
  /**
   * 
   */
  IsForScreenType: EChatScreenType,

  /**
   * When the chat screen is opened from document then it belong to that document
   */
  parentDocumentId?: string,

  /**
   * Flat list will check what item type it is and will set it
   */
  itemType: 'ChatItem' | 'View',

  /**
   * Now we define the props that can be for ChatItem
   */
  ChatItem?: IChatItem,

  /**
   * When itemType is View we must set View :)
   */
  viewChildren?: React.ReactNode,
  /**
   * is welcome screen
   */
  isWelcomeScreen?: boolean
}