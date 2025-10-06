import { Text, TouchableOpacity, View } from "react-native";
import ScreenContainer from "../../components/screens/ScreenContainer";
import ScreenHeaderTitleBack from "../../components/screens/headers/ScreenHeaderTitleBack";
import ZButton from "../../components/buttons/ZButton";
import { PixelScalable } from "../../hooks/Template";

// working perfect :)
// import * as DocumentPicker from 'expo-document-picker';
// import { useCameraDevice } from "react-native-vision-camera";

import {
  Camera,
  //CameraType, 
  CameraView,
  // useCameraPermissions
} from "expo-camera";

import { File, Directory, Paths } from 'expo-file-system';

import { Accelerometer } from 'expo-sensors';

import { useEffect, useRef, useState } from "react";

import { express_post_documents } from "../../hooks/express";
import ScreenScanTheDocumentWithCameraFrame from "./ScreenScanTheDocumentWithCameraFrame";
import { IEdgeDocumentPoints } from "../../interface/Scanning";
import ScreenScanTheDocumentWithCameraEdgePoints from "./ScreenScanTheDocumentWithCameraEdgePoints";
import { createCacheDirectory, SUB_CACHE_DIRECTORY, uploadFile } from "../../hooks/files";
import { useGlobalContext } from "../../context/GlobalContext";
import {
  // EFileTypeOfGettingTheDocument, 
  IFile
} from "../../interface/Files";
import { useNavigation } from "@react-navigation/native";

export default function ScreenScanTheDocumentWithCamera() {

  const {
    getLoggedUser,
    attachedFiles,
    set_attachedFiles
  } = useGlobalContext();


  const navigation = useNavigation();

  const [edgePoints, setEdgePoints] = useState<IEdgeDocumentPoints | null>(null);

  // moving detection
  const [isMoving, setIsMoving] = useState(false);
  const previousGravityRef = useRef({ x: 0, y: 0, z: 0 });

  const SENSOR_UPDATE_INTERVAL = 100; // in milliseconds
  const LINEAR_ACCEL_THRESHOLD = .02; // Threshold for total acceleration

  const [isCapturing, set_isCapturing] = useState<boolean>(false);

  useEffect(() => {
    // console.log('Loaded new edge points:', edgePoints);
  }, [edgePoints]);

  useEffect(() => {
    Accelerometer.setUpdateInterval(SENSOR_UPDATE_INTERVAL);

    const accSubscription = Accelerometer.addListener(accelerometerData => {
      // Apply a simple low-pass filter to isolate gravity
      // Alpha value determines how much influence the new data has
      const alpha = 0.8;
      const gravity = previousGravityRef.current;

      gravity.x = alpha * gravity.x + (1 - alpha) * accelerometerData.x;
      gravity.y = alpha * gravity.y + (1 - alpha) * accelerometerData.y;
      gravity.z = alpha * gravity.z + (1 - alpha) * accelerometerData.z;

      previousGravityRef.current = gravity;

      // Subtract gravity to get linear acceleration
      const linearAcceleration = {
        x: accelerometerData.x - gravity.x,
        y: accelerometerData.y - gravity.y,
        z: accelerometerData.z - gravity.z,
      };

      // Calculate the magnitude of the linear acceleration vector
      const totalLinearAcceleration = Math.sqrt(
        linearAcceleration.x ** 2 +
        linearAcceleration.y ** 2 +
        linearAcceleration.z ** 2
      );

      // // console.log('Total linear acceleration:', totalLinearAcceleration);

      // Check for movement
      if (totalLinearAcceleration > LINEAR_ACCEL_THRESHOLD) {
        setIsMoving(true);
      } else {
        setIsMoving(false);
      }
    });

    return () => {
      accSubscription.remove();
    };
  }, []);
  // moving detection end

  // This effect runs once when the component mounts to request camera permissions.
  useEffect(() => {
    (async () => {
      // Request camera permissions from the user.
      const { status } = await Camera.requestCameraPermissionsAsync();
      // Set the permission state based on the user's response.
      // setHasPermission(status === 'granted');
    })();
  }, []);


  let timeoutTakePhotoAndDoScanning: NodeJS.Timeout;
  const MILLISECONDS_OF_NOT_MOVING_FOR_CAPTURE_PHOTO = 1500;
  useEffect(() => {

    clearTimeout(timeoutTakePhotoAndDoScanning);

    if (isMoving) {
      clearTimeout(timeoutTakePhotoAndDoScanning);
    }
    else {
      timeoutTakePhotoAndDoScanning = setTimeout(() => {
        if (isCapturing === true) { }
        else {
          // console.log("Get the capture now");
          set_isCapturing(true);

          ____StartCapturing();
        }
      }, MILLISECONDS_OF_NOT_MOVING_FOR_CAPTURE_PHOTO);
    }

    return () => {
      clearTimeout(timeoutTakePhotoAndDoScanning);
    }

  }, [isMoving]);

  const cameraRef = useRef(null);


  /*const pickDocument = async () => {
    try {
      let result = await DocumentPicker.getDocumentAsync({
        multiple: true
      });
      // console.log("result:", result);
    }
    catch (errors) {
      // console.log('errros:', errors);
    }
  }*/

  const TakePhoto = async () => {
    if (cameraRef.current === null) return;
    const photo = await cameraRef.current.takePictureAsync({
      // base64: true,
      quality: 1, // Adjust photo quality (0.0 to 1.0)
      exif: true, // Include EXIF data
      shutterSound: false,
    });
    // // console.log("photo:", photo);
    return photo;
  }

  const ____StartCapturing = async () => {

    return null

    const photo = await TakePhoto();
    // console.log("photo:", photo);
    // return;

    try {
      const result = await express_post_documents("DocumentScanning", {
        CameraCaptureForScanning: {
          uri: photo.uri,
          name: `camera-capture-${Math.round(Math.random() * 1000000000)}.jpg`,
          type: 'image/jpeg',
        }
      });
      // console.log("result scanning express:", result);
      // ____StartCapturing()
      setEdgePoints(result.cornerPoints as IEdgeDocumentPoints);
    }
    catch (error) {
      // console.log('Document scannning error:', error);
      // ____StartCapturing()
    }
  }

  const CaptureTheDocumentAndSendToServer = async () => {
    const photo = await TakePhoto();

    // console.log("photo:", photo);

    await createCacheDirectory();

    const fileCaptured = new File(photo.uri);

    const timestamp = Date.now().toString(36); // Base 36 for a shorter string
    const randomPart = Math.random().toString(36).substring(2, 8); // Random characters

    const fileName: string = `capture-${timestamp}-${randomPart}.jpg`;

    const fileCache = new File(Paths.cache, SUB_CACHE_DIRECTORY, fileName);

    const contentFromCapture = await fileCaptured.bytes();
    await fileCache.write(contentFromCapture);


    // console.log('Captured, uploading init....');

    /*const result = await uploadFile({
      file: {
        // uri: file.uri,
        uri: fileCache.uri,
        name: fileName,
        type: "image/jpg",
      },
      userId: getLoggedUser().uid,
      fileName: fileName,
      fileNameCached: fileName,
      documentGettingType: EFileTypeOfGettingTheDocument.FROM_SCAN_CAPTURE
    }, getLoggedUser());*/

    attachedFiles.push({
      fileNameOriginal: fileName,
      fileName: fileName,
      size: fileCache.size,
      mimeType: fileCache.type,
    } as IFile);
    set_attachedFiles([...attachedFiles]);
    navigation.navigate('TabUpload', { screen: "UploadAttachedDocumentsListUploading" });




    console.log("Uploading is completed, the result is: ", result);




  }

  useEffect(() => {

    /*let intervalCaptureThePhoto;

    setInterval(() => {
      TakePhoto()
    }, 1000)

    return () => {
      clearInterval(intervalCaptureThePhoto);
    }*/
  }, [])

  return <ScreenContainer
    isCameraView={true}
    header={
      <View style={[
        {
          position: 'absolute',
          left: 0,
          top: 0,
          width: '100%',
          // backgroundColor: 'yellow',
          height: 300,
          zIndex: 3
        }
      ]}>
        <ScreenHeaderTitleBack title="" isForCameraView={true} />
      </View>
    }
  >



    <View style={{
      backgroundColor: 'yellow',
      // flex: 1,
      // minHeight: 40,
      // height: 200,
      width: '100%',
      flex: 1,
      position: "relative"
    }}>

      <CameraView
        ref={cameraRef}
        facing="back"
        style={[
          {
            backgroundColor: 'red',
            position: 'absolute',
            left: 0,
            top: 0,
            width: '100%',
            height: '100%',
            alignItems: 'center',
            justifyContent: 'center'
            // width: '100%',
            // height:  200,
          }
        ]}
        autofocus="off"
        ratio="4:3"


      >
        {
          // <Text style={[{ color: 'yellow' }]}>This will be the text</Text>
        }
        {
          // now we will add the frame
        }
        <ScreenScanTheDocumentWithCameraFrame />
        {
          edgePoints !== null ?
            <ScreenScanTheDocumentWithCameraEdgePoints points={edgePoints} />
            :
            null
        }
      </CameraView>



      {
        // testing buttons: 
      }
      <View style={[
        {
          position: 'absolute',
          top: '00%',
          width: '100%',
          height: '100%',
          left: 0,
          alignItems: 'center',
          justifyContent: 'center'
        }
      ]}>

        {
          /*<ZButton color="dark" title="Start Camera" marginBottom={PixelScalable(10)} onPress={() => {
          // console.log('Before start Camera');
          // StartCamera()
        }} />
        <ZButton color="dark" title="Pick Document 4" onPress={() => {
          // console.log('Pick document');
          // scan()
          pickDocument()
        }} />*/
        }
        <Text style={[
          {
            color: 'red'
          }
        ]}>{
            isMoving ? 'It is moving' : 'It is not moving'
          }</Text>


        {
          // here the button for make screenshot camera
          // actually this button will be for befor the application to scan the document
        }

      </View>


    </View>


    <View style={[
      {
        position: 'absolute',
        left: 0,
        bottom: PixelScalable(60),
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center'
      }
    ]}>
      <TouchableOpacity style={[
        {
          alignItems: 'center',
          justifyContent: 'center',
          width: PixelScalable(80),
          height: PixelScalable(80),
          borderRadius: PixelScalable(.5 * 80),
          borderWidth: 2, borderColor: "#FFFFFF", borderStyle: "solid",
        }
      ]} onPress={() => {
        // ____StartCapturing()
        CaptureTheDocumentAndSendToServer();
      }}>
        <View style={[
          {
            width: PixelScalable(66),
            height: PixelScalable(66),
            borderRadius: PixelScalable(.5 * 66),
            backgroundColor: "#FFFFFF"
          }
        ]} />
      </TouchableOpacity>
    </View>

  </ScreenContainer>
}