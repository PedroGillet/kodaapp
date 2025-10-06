import Constants from 'expo-constants';
import { IFirebase_UserAuth } from '../interface/Auth';
import { IFile } from '../interface/Files';

export const express_post = async (
  url: string,
  data: any,
  Authorization?: boolean,
  loggedUser?: IFirebase_UserAuth,
  signal?: AbortSignal
) => {

  console.log("url express path for post:", url);
  // // console.log('Data:', data);

  const formdata = new FormData();
  for (let i in data) {
    // // console.log(`formdata append ${i}: ${data[i]}`);
    formdata.append(i, data[i]);
  }

  // Optional: Log the FormData to verify its contents
  /*for (let pair of formdata.entries()) {
    // console.log(`checking if the form data have the values: ${pair[0]}: ${pair[1]}`);
  }*/

  /*formdata.append('document', {
    uri: file.uri,
    name: file.fileName,
    type: file.mimeType,
  });*/
  // Constants

  /**
   * headers: {
          // Important: Do NOT set Content-Type here. The browser will handle it.
          'Authorization': `Bearer ${idToken}`,
        },
   */
  const post_data = {
    method: "POST",
    body: formdata,
    signal: signal
  };
  if (Authorization === true && loggedUser !== undefined && loggedUser !== null) {
    // loggedUser
    /**
     * getIdToken will return the token or will generate new token if the token is expired :) very very smart from firebase auth
     */
    const token: string = await loggedUser.getIdToken();
    // console.log("express_post token: ", token);

    post_data.headers = {
      //Authorization: `Bearer ${loggedUser.stsTokenManager.accessToken}`
      Authorization: `Bearer ${token}`
    };
  }
  try {
    const resultData = await fetch(
      `${url}`,
      post_data,
    );

    // console.log("resultData express_post:", resultData);
    console.log("Fetching data finished");

    // return result;
    const result = await resultData.json();
    console.log("Fetching data to json finished");
    // const result = await resultData.json();

    // console.log("result post json express_post data:", result);

    return result;
  }
  catch (error) {
    console.log('Fetching data have errors: ', error);
    return null;
  }

}

export const express_post_documents = async (
  route: string,
  data: any,
  loggedUser?: IFirebase_UserAuth
) => {
  try {
    const resultJSON = await express_post(
      `${Constants.expoConfig?.extra.API_DOCUMENTS_URL}${route}`,
      data,
      true, // need authorization
      loggedUser, // logged user should exist
    );
    return resultJSON;
  }
  catch (error) {
    // console.log("express_post_documents error:", error);
    return null;
  }
}
export const express_post_users = async (
  route: string,
  data: any,
  loggedUser?: IFirebase_UserAuth
) => {
  try {
    const resultJSON = await express_post(
      `${Constants.expoConfig?.extra.API_USERS_URL}${route}`,
      data,
      true, // need authorization
      loggedUser, // logged user should exist
    );
    return resultJSON;
  }
  catch (error) {
    // console.log("express_post_users error:", error);
    return null;
  }
}

/**
 * This function will return blob binnary data for the file
 * @param loggedUser
 * @param fileName 
 * @param iv 
 * @returns 
 */
/*export const express_post_get_file = async (
  loggedUser: IFirebase_UserAuth,
  fileName: string,
  iv: string,
  userToken: string
) => {
  try {

    // const file = new File();


    const result = await fetch(get_file_url(
      loggedUser,
      fileName,
      iv
    ));

    // console.log('result after getting:', result);

    // it is working
    // const result = await imageBuffer.json(); // console.log("result:", result);

    try {

      const blob = await result.blob();
      // blob.bytes()
      // const bufferImage = await blob.bytes();
      // console.log('Blob:', blob);
      // // console.log('blob: ', blob);
      // return bufferImage;
      const tempUrl = URL.createObjectURL(blob);
      // console.log('tempUrl:', tempUrl);

      return null;
    }
    catch (error) {
      // console.log("error getting blob for the file:", error);
      return null
    }

    return null;
  }
  catch (error) {
    // console.log("errors getting the blob:", error);
    return null;
  }

}*/


/**
 * 
 * @param loggedUser 
 * @param fileName 
 */
export const generate_file_temporary_token = async (

  loggedUser: IFirebase_UserAuth,
  file: IFile

) => {
  // console.log("file.objectID:", file.objectID);
  const resultJson = await express_post_documents("GetTemporaryFileURLToken", {
    documentId: file.objectID,
    userId: loggedUser.uid
  }, loggedUser);

  // const jsonObj = await result.json();

  // console.log("resultJson for temporary url:", resultJson);
}
export const get_file_url = async (
  loggedUser: IFirebase_UserAuth,
  file: IFile,
  // fileName: string,
  // iv: string
  cacheType: 'cache' | 'no-cache'
) => {

  /**
   * First we make the document to have UrlToTheDecryptedSource_TemporaryPublic === true
   */
  const tokenTemporary = await generate_file_temporary_token(
    loggedUser,
    file
  );

  /**
   * After we return the url to the file
   */
  const urlForTheFile: string = `${Constants.expoConfig?.extra.API_DOCUMENTS_URL}GetTheFile?${new URLSearchParams({
    userId: loggedUser.uid,
    fileName: file.fileName as string,
    documentId: file.objectID as string,
    iv: file.iv as string,
    cacheKiller: cacheType === 'no-cache' ? Math.random().toString() : '1',
    // randomNumber: Math.random().toString() // removing cache, testing :)
  }).toString()}`;
  // console.log("Final url to the file: ", urlForTheFile);
  return urlForTheFile;
}


export const express_post_notifications = async (route: string, data: any, loggedUser: IFirebase_UserAuth) => {
  try {
    const resultJson = await express_post(
      `${Constants.expoConfig?.extra.API_NOTIFICATIONS_URL}${route}`,
      data,
      true, // need authorization
      loggedUser // logged user
    );

    return resultJson;
  }
  catch (error) {
    // console.log('express notification post error:', error);
    return null;
  }
}



export const express_post_chat = async (route: string, data: any, loggedUser: IFirebase_UserAuth) => {
  try {
    const resultJson = await express_post(
      `${Constants.expoConfig?.extra.API_CHATS_URL}${route}`,
      data,
      true, // need authorization
      loggedUser // logged user
    );

    return resultJson;
  }
  catch (error) {
    // console.log('express notification post error:', error);
    return null;
  }
}


export const express_post_ai = async (route: string, data: any, loggedUser: IFirebase_UserAuth, signal?: AbortSignal) => {
  try {
    const resultJson = await express_post(
      `${Constants.expoConfig?.extra.API_AI_URL}${route}`,
      data,
      true, // need authorization
      loggedUser, // logged user
      signal
    );

    return resultJson;
  }
  catch (error) {
    console.log('express notification post error:', error);
    return null;
  }
}