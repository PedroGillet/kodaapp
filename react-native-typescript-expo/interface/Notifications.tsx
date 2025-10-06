export enum ENotificationType {
  Success = "success",
  Error = "error",
}
export enum EnotificationTypeContent {
  PasswordUpdated = "password-updated",
  UnrecognizedLoginAttempt = "unrecognizedLoginAttempt",
  DocumentUploaded = "document-uploaded",
  DocumentDeleted = "document-deleted",
  ResponseFromKoda = "response-from-koda",
  CachCleared = "cach-cleared",
  NewFeature = "new-feature",
}
export interface INotification {
  title?: string,
  message?: string,
  type?: ENotificationType,
  typeContent?: EnotificationTypeContent
  // readed?: boolean
}
export interface INotificationWrap {
  /**
   * objectID represent the DocumentId From google firebase notifications collection for each user have different collection
   */
  objectID: string,
  details: INotification,
  userId: string,
  readed: boolean,
  createdAt: Date,
  dateStringYearMonthDate?: string, // the date in format for example: 24/07/2025,
  isToday: boolean,
  isYesterday: boolean
}
export enum ENotificationsGroupingType {
  All = 'all',
  Unread = 'unread',
  Read = 'read'
}
export interface INotificationGroupByDate {
  // notifications: INotification[],
  notifications: INotificationWrap[],
  // date: Date,
  date: string, // the date value with timezone
  dateStringYearMonthDate: string, // the date in format for example: 24/07/2025
  isToday: boolean,
  isYesterday: boolean,
}