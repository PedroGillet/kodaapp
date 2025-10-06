// this must be included so the CryptoJS will work good
import 'react-native-get-random-values';
import { getStorage, ref, uploadBytes, uploadBytesResumable, uploadString } from 'firebase/storage';

import { Image, Pressable, StyleProp, Text, TouchableOpacity, View, ViewStyle } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import { EFilesGroupStatus, EFileStatus, EFileTypeOfGettingTheDocument, EMimeType, IFile } from "../../interface/Files";
import { PlusJakartaSans_500, PlusJakartaSans_600 } from "../../hooks/Texts";
import {
  icon_doc,
  icon_jpg, icon_pdf,
  icon_png
} from "../../components/icons/RequiredIcons";
import ZIcon from "../../components/icons/icons";
import { useEffect, useRef, useState } from "react";
import Constants from 'expo-constants';
// import * as FileSystem from 'expo-file-system';
import { CryptoEncodedFilePath, formatBytes, SUB_CACHE_DIRECTORY, uploadFile } from "../../hooks/files";
// import { fetch as fetch_expo } from 'expo/fetch';


// this is for bare project :)
// import RNFS from 'react-native-fs';
// this is for managed project :)
// import * as FileSystem from 'expo-file-system';
// import { fetch as fetch_expo } from 'expo/fetch';
import {
  File,
  // Directory, 
  Paths
} from 'expo-file-system';

// import CryptoJS from 'crypto-js';
// import axios from 'axios';
// import { firebase_db, firebase_storage } from '../../firebaseConfig';
import { useGlobalContext } from '../../context/GlobalContext';
// import { doc, setDoc } from 'firebase/firestore';
// import { express_post, express_post_documents } from '../../hooks/express';
import { SendNotification } from '../../hooks/notifications';
import { ENotificationType, EnotificationTypeContent, INotification } from '../../interface/Notifications';




export default function ListAttachedFilesUploadingItem(
  {
    file,
    startUploading,
    onChangeStatus,
    onUnMounted,
    onDocumentIdConsumedFromFirebase,
    style,
    size,
  }
    :
    {
      file: IFile,
      startUploading: boolean,
      onChangeStatus?: (fileStatus: EFileStatus, file: IFile, newDocumentIdConsumed: string) => void,
      style?: StyleProp<ViewStyle>,
      size?: 'default' | 'for-chat-attaching',
      onUnMounted?: (file: IFile, status: EFileStatus) => void,
      onDocumentIdConsumedFromFirebase?: (file: IFile, newDocumentIdConsumed: string) => void
    }
) {

  const {
    attachedFiles,
    set_attachedFiles,
    // loggedUser,
    getLoggedUser
  } = useGlobalContext();

  useEffect(() => {

    console.log("ListAttachedFilesUploadingItem mouted, filename:", file.fileName);

    return () => {
      console.log("ListAttachedFilesUploadingItem unmouted, filename:", file.fileName);

      if (onUnMounted !== undefined) {
        onUnMounted(file, statusFile);
      }

    }

  }, [])

  const [uploading_progress, set_uploading_progress] = useState<number>(0)


  /**
   * After completing uploading we need to set the new id of the document
   */
  const [documentIdAfterSuccessUploading, set_documentIdAfterSuccessUploading] = useState<string>("");
  useEffect(() => {
    if (onDocumentIdConsumedFromFirebase !== undefined && documentIdAfterSuccessUploading !== "") {
      onDocumentIdConsumedFromFirebase(
        file,
        documentIdAfterSuccessUploading
      );
    }
  }, [documentIdAfterSuccessUploading]);

  const [statusFile, setStatusFile] = useState<EFileStatus>(EFileStatus.WAITING);
  useEffect(() => {
    if (onChangeStatus !== undefined) {
      onChangeStatus(statusFile, file, documentIdAfterSuccessUploading);
    }
  }, [statusFile]);



  let intervalProgress: NodeJS.Timeout;

  const setNewProgressValue = () => {
    // if(file.size)
    let newUploadingProgress: number =
      uploading_progress
      +
      .1 * Math.random()
      ;
    if (newUploadingProgress > 1) {
      newUploadingProgress = 1;
    }
    // console.log("uploading_progress:", uploading_progress);
    set_uploading_progress(newUploadingProgress);
  }

  useEffect(() => {

    clearTimeout(intervalProgress);

    if (
      statusFile === EFileStatus.UPLOADING
      // || 1 === 1
    ) {

      // console.log('setting timeout for the progress...');


      const megabytes: number = (file.size as number) / 1000000;
      const megabites: number = megabytes * 8;
      const megabitesPerSecond: number = 6;

      const secondsForUploading = megabites / megabitesPerSecond;
      // const seconds

      clearTimeout(intervalProgress);
      intervalProgress = setTimeout(
        setNewProgressValue, Math.random() * (secondsForUploading * 1000 / 24)
      );
    }
    else {
      clearTimeout(intervalProgress);
      // set_uploading_progress(0);
    }
    return () => {
      clearTimeout(intervalProgress)
    }
  }, [
    statusFile,
    uploading_progress
  ])



  const CancelTheFileUploading = () => {
    // console.log("attachedFiles:", attachedFiles);
    for (let i = 0; i < attachedFiles.length; i++) {
      if (attachedFiles[i].fileName === file.fileName) {

        // Finally remove the item from the array of the global state for the files for uploading :)
        setStatusFile(EFileStatus.CANCELLED);
        attachedFiles.splice(i, 1);
        set_attachedFiles([...attachedFiles]);

        return;
      }
    }
  }


  useEffect(() => {
    // set_uploading_progress(Math.random())

    // LoadFileInfo()

  }, []);





  const UploadTheFileV2 = async () => {




    try {
      const results = await ExpressCryptAndUploadTheFile();
    }
    catch (errorUploading) {
      setStatusFile(EFileStatus.UPLOADING_ERROR)
    }

  }
  const ExpressCryptAndUploadTheFile = async () => {

    // console.log('ExpressCryptAndUploadTheFile started...');
    set_uploading_progress(0);
    setStatusFile(EFileStatus.UPLOADING);

    // console.log('ExpressEncryptTheFile:: started');
    let fileForUploading;
    try {
      fileForUploading = new File(
        Paths.cache,
        SUB_CACHE_DIRECTORY,
        file.fileName as string
        // ''
      );
    }
    catch (error) {
      setStatusFile(EFileStatus.UPLOADING_ERROR);
      return null;
    }

    // return;

    try {

      const results = await uploadFile({
        file: {
          // uri: file.uri,
          uri: fileForUploading.uri,
          name: file.fileName as string,
          type: file.mimeType as string,
        },
        userId: getLoggedUser().uid,
        fileName: file.fileNameOriginal as string,
        fileNameCached: file.fileName as string,
        documentGettingType: EFileTypeOfGettingTheDocument.FROM_DEVICE_FOLDER
      }, getLoggedUser());
      // fetching the file ended
      console.log("Result after uploading file:", results);



      if (statusFile === EFileStatus.CANCELLED) {
        // here we need to check if the file exist on the server and we need to delete it :)
      }
      else if (results === null || results.finished !== true) {
        // console.log('Error while uploading....');
        setStatusFile(EFileStatus.UPLOADING_ERROR);
      }
      else {

        setStatusFile(EFileStatus.UPLOADING_FINISHED);
        set_documentIdAfterSuccessUploading(results.createdDocumentId);

        /***
         * Sending notificaiton that the file is uploaded
         */
        SendNotification(
          {
            title: "Uploading Document Completed",
            message: `The Document "${file.fileNameOriginal}" uploading is completed.`,
            type: ENotificationType.Success,
            typeContent: EnotificationTypeContent.DocumentUploaded
          } as INotification,
          getLoggedUser()
        );

        set_uploading_progress(1);
      }

      return results;
    }
    catch (error) {
      setStatusFile(EFileStatus.UPLOADING_ERROR);
      // console.log("Erro happened while uploading:", error);
      return null;
    }

  }




  const [cacheFile, setCachFile] = useState<File | null>(null);
  useEffect(() => {
    setCachFile(new File(Paths.cache, SUB_CACHE_DIRECTORY, file.fileName as string));
  }, []);

  // const [iStartedUploading, set_iStartedUploading] = useState<boolean>(false);
  useEffect(() => {
    if (

      startUploading === true

      && statusFile === EFileStatus.WAITING

    ) {

      UploadTheFileV2();

    }
  }, [
    startUploading,
    // iStartedUploading
    // statusFile
  ]);

  return <View style={[
    {
      marginBottom: PixelScalable(12),
      position: 'relative'
    },
    (style !== undefined ? style : {})
  ]}>
    {
      // progress start
    }
    <View style={[
      {
        position: 'absolute',
        left: 0,
        top: 0,
        width: '100%',
        height: '100%',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderStyle: 'solid',
        borderColor: file.errorUploading === true ? "#D92D20" : "#E6E6EC",
        borderRadius: PixelScalable(18),
        overflow: 'hidden'
      }
    ]}>
      {
        file.errorUploading === true ?
          null // when error uploading we set null for the progress bar :)
          :
          <View style={[
            {
              position: 'absolute',
              left: 0,
              top: 0,
              height: '100%',
              width: `${Math.round(uploading_progress * 100)}%`,
              backgroundColor: 'rgba(169, 169, 169, 0.12)'
            }
          ]} />
      }
    </View>

    {
      // progress end
    }


    <View style={[
      {
        paddingVertical: PixelScalable(14.5),
        paddingHorizontal: PixelScalable(14),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'relative'
      },
      (size === "for-chat-attaching" ? { paddingVertical: PixelScalable(10), paddingHorizontal: PixelScalable(10) } : {})
    ]}>
      <Image source={(() => {
        if (file.type === 'pdf' || file.mimeType === EMimeType.PDF) return icon_pdf;
        if (file.type === 'jpg' || file.mimeType === EMimeType.JPG) return icon_jpg;
        if (file.type === 'png' || file.mimeType === EMimeType.PNG) return icon_png;
        return icon_doc;
      })()} style={[
        {
          width: PixelScalable(40),
          height: PixelScalable(40),
          marginRight: PixelScalable(12)
        }
      ]} />

      <View style={{
        flex: 1,
        flexGrow: 1,
        // backgroundColor: 'red'
      }}>
        <Text style={[
          {
            fontSize: PixelScalable(16),
            lineHeight: PixelScalable(24),
            fontFamily: PlusJakartaSans_600,
            color: '#32302C',
            marginBottom: PixelScalable(6)
          },
          (size === "for-chat-attaching" ? { fontSize: PixelScalable(12), lineHeight: PixelScalable(12) } : {})
        ]}>{file.fileNameOriginal}</Text>
        <Text style={[
          {
            fontSize: PixelScalable(14),
            lineHeight: PixelScalable(20),
            color: '#6C6B6E',
            fontFamily: PlusJakartaSans_500
          },
          (size === "for-chat-attaching" ? { fontSize: PixelScalable(12), lineHeight: PixelScalable(12) } : {})
        ]}>

          {formatBytes(cacheFile !== null ? cacheFile.size : 0)} - {
            // file.errorUploading===true?
            statusFile === EFileStatus.UPLOADING_ERROR ?
              <Text style={[
                {
                  color: '#D92D20',
                  fontFamily: PlusJakartaSans_600
                }
              ]}>Failed to upload. Try again.</Text>
              :
              (() => {
                /*if (whatFileItemIsDoing === "encrypting")
                  return `${Math.round(encrypting_progress * 100)}% encrypted`;
                else*/
                if (statusFile === EFileStatus.UPLOADING)
                  return `${Math.round(uploading_progress * 100)}% uploaded`;
                else if (statusFile === EFileStatus.UPLOADING_FINISHED) {
                  return <Text style={[{ color: 'green' }]}>finished</Text>
                }
                return 'waiting'
              })()
          }</Text>

      </View>
    </View>

    {
      statusFile !== EFileStatus.UPLOADING_FINISHED || 1 === 1 ?
        <Pressable
          onPress={() => {
            if (
              statusFile === EFileStatus.UPLOADING
              ||
              statusFile === EFileStatus.WAITING
              ||
              statusFile === EFileStatus.UPLOADING_FINISHED
            ) {
              CancelTheFileUploading();
            }
            if (statusFile === EFileStatus.UPLOADING_ERROR) {
              // trying to upload it again
              UploadTheFileV2()
            }
          }}
          style={[
            {
              width: PixelScalable(24),
              height: PixelScalable(24),
              borderRadius: PixelScalable(.5 * 24),
              backgroundColor: '#FFFFFF',
              borderColor: file.errorUploading === true ? 'rgba(217, 45, 32, 0.09)' : 'rgba(55, 53, 47, 0.09)',
              borderStyle: 'solid',
              borderWidth: 1,
              alignItems: 'center',
              justifyContent: 'center',
              position: 'absolute',
              right: PixelScalable(0 - 7),
              top: PixelScalable(0 - 7)
            }
          ]}>
          {
            (() => {
              if (statusFile === EFileStatus.UPLOADING_ERROR)
                return < ZIcon type="refresh" width={PixelScalable(12)} height={PixelScalable(12)} color="#D92D20" />
              return <ZIcon type="x-close" width={PixelScalable(12)} height={PixelScalable(12)} color="#1C1C1C" />
            })()
          }
        </Pressable>
        :
        null
    }


    {
      // when uploading error make this to show
      statusFile === EFileStatus.UPLOADING_ERROR
        // || 1 === 1 // this case is for testing purposes :)
        ?
        <Pressable style={[{
          position: 'absolute',
          left: 0,
          top: 0,
          width: '100%',
          height: '100%',
          // backgroundColor: 'rgba(255,0,0,.3)'
        }]} onPress={() => {
          UploadTheFileV2()
        }} />
        :
        null
    }

  </View>;
}