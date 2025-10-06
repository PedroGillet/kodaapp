/*
LOG  displayName: null
LOG  email: zlatkoflash@gmail.com
LOG  emailVerified: false
LOG  phoneNumber: null
LOG  photoURL: null
LOG  isAnonymous: false
LOG  tenantId: null
LOG  providerData: [object Object]
LOG  metadata: [object Object]
*/
export interface IFirebase_UserAuth {
  // firstName: string,
  // lastName: string,
  displayName: string,
  email: string,
  emailVerified: boolean,
  phoneNumber: string,
  photoURL: string,
  isAnonymous: boolean,
  tenantId: string,
  // uid is the id of the user, it contain id like this string "y8pMd7pHNcazMxPKnbRvVRGtuaW2"
  uid: string,
  // providerData
  // metadata,
  stsTokenManager: {
    accessToken: string
  },

  /**
   * getIdToken will return the token or will generate new token if the token is expired :) very very smart from firebase auth
   */
  getIdToken: (forceRefresh?: boolean | undefined) => Promise<string>,
}
export interface IUserDetails {
  Email: string, // it should come from auth user data
  uid: string, // it should come from auth user data
  /**
   * The variables down should come from document for user :)
   */
  FirstName: string,
  LastName: string,
  PhoneNumber: string,
  profileImageURL: string,
  TotalBytesUsed: number,

  /**
   * SubscribtionId will represent the id of the document for the subscrition attached to the user
   */
  SubscribtionId: string,


  /**
   * Notifications checks
   */

  notifications_important_updates_about_accounts: boolean,
  notifications_security_alerts_and_recovery_phrase_reminders: boolean,
  notifications_chat_responses_updated_with_document_links: boolean,
  notifications_upload_confirmations: boolean,
  notifications_document_encryption_success_fail_alerts: boolean,
  notifications_new_feature_announcements: boolean,

}


export interface IErrorAfterUpdatingPassword {
  code: "not-defined" | "auth/missing-password" | "auth/invalid-credential" | "auth/weak-password",
  name: string,
  jsEngine: string
}