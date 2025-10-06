import { Image, Text, TouchableOpacity, View, ViewStyle } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import { StyleProp } from "react-native";
import { PlusJakartaSans_500, PlusJakartaSans_600 } from "../../hooks/Texts";
import { useNavigation } from '@react-navigation/native';
import ZIcon from "../icons/icons";
import { IFile } from "../../interface/Files";
import { formatBytes, GetFileThumbnail } from "../../hooks/files";
import { useEffect, useState } from "react";
import { useGlobalContext } from "../../context/GlobalContext";

const bg_thumbnail = require('./../../assets/images/folder-file-background.jpg');
const folder_bg = require('./../../assets/images/folder-background.png');
const folder_envelope = require('./../../assets/images/folder-envelope-need-better.png');
const example_document_screenshot = require('./../../assets/images/example-document-screenshot.jpg');
import { File, Directory, Paths } from 'expo-file-system';
import { get_file_url } from "../../hooks/express";

export default function ThumbnailFileLive(
  {
    style,
    file,
  }
    :
    {
      style?: StyleProp<ViewStyle>,
      file: IFile
    }
) {

  const {
    getLoggedUser
  } = useGlobalContext();

  const navigation = useNavigation();

  // const [thumbnailFile, set_thumbnailFile] = useState<File | null>(null);
  const [thumbnail_uri, set_thumbnail_uri] = useState<string>('');

  const InitTheThumbnailImage = async () => {

    // // console.log("file:", file);
    // // console.log('GetLoggedUser', getLoggedUser());

    // getLoggedUser()

    /*const fileThumbnail = await GetFileThumbnail(
      getLoggedUser(),
      file.fileName as string,
      file.iv as string
    );*/


    const thumbnail_url = await get_file_url(
      getLoggedUser(),
      // file.fileName as string,
      // file.iv as string
      file,
      // 'no-cache'
      'cache'
    );

    set_thumbnail_uri(
      thumbnail_url as string
    );

    /*if (fileThumbnail !== null) {
      set_thumbnailFile(file);
    }*/

    // // console.log("fileThumbnail:", fileThumbnail);

  }

  useEffect(() => {

    InitTheThumbnailImage()

  }, []);

  return <TouchableOpacity
    onPress={() => {

      // // console.log('');
      // console.log(`file.objectID: ${file.objectID}`);

      // InitTheThumbnailImage(); return; //testing

      // navigation.goBack()

      /*if (1 === 1) {
        navigation.goBack()
      }
      else {
        navigation.navigate(
          'TabDocuments',
          {
            screen: 'DocumentPreview',
            params: {
              // category: category,
              documentId: file.objectID
            }
          })
      }*/

      navigation.navigate(
        'TabDocuments',
        {
          screen: 'DocumentPreview',
          params: {
            // category: category,
            documentId: file.objectID
          }
        })

    }}
    style={
      [
        {
          width: PixelScalable(180),
          height: PixelScalable(195),
          backgroundColor: '#ffffff',
          borderWidth: 1,
          borderColor: '#E6E6EC',
          borderStyle: 'solid',
          borderRadius: PixelScalable(12),
          padding: PixelScalable(4),
          paddingBottom: PixelScalable(12),
          justifyContent: 'space-between'
        },
        (style !== undefined ? style : {})

      ]
    }>
    <View style={[
      {
        position: 'relative',
        overflow: 'hidden',
        borderRadius: PixelScalable(8),
        height: PixelScalable(128),
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center'
        // backgroundColor: 'red'
      }
    ]}>
      <Image
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
        source={bg_thumbnail}
      // src={file.uri}
      />

      {
        // the arrow:
      }
      <View
        style={[
          {
            // borderWidth: 5, borderStyle: 'solid', borderColor: 'red'
            backgroundColor: '#FFFFFF',
            borderWidth: 1,
            borderStyle: 'solid',
            borderColor: 'rgba(55, 53, 47, 0.09)',
            width: PixelScalable(32),
            height: PixelScalable(32),
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: PixelScalable(16),
            position: 'absolute',
            top: PixelScalable(8),
            right: PixelScalable(8)
          }
        ]}
      // onPress={()=>{}}
      >
        <ZIcon type="arrow-narrow-left"
          width={PixelScalable(15)}
          height={PixelScalable(15)} style={[{
            transform: [
              { rotate: '180deg' }
            ]
          }]} />
      </View>

      {
        // the folder
      }
      <View style={[
        {
          width: PixelScalable(85),
          height: PixelScalable(81),
          position: 'relative'
        }
      ]}>
        <Image source={folder_bg} style={[
          {
            width: PixelScalable(85),
            height: PixelScalable(81)
          }
        ]} />
        {
          // the document screenshot
        }
        <View style={[
          {
            width: PixelScalable(73),
            height: PixelScalable(61),
            borderRadius: PixelScalable(4),
            overflow: 'hidden',
            position: 'absolute',
            left: PixelScalable(5.5),
            top: PixelScalable(8.76),

          }
        ]}>
          {
            thumbnail_uri !== '' && file.iv !== undefined ?
              <>
                <Image
                  // source={example_document_screenshot}
                  // src={thumbnailFile.uri}
                  src={thumbnail_uri}
                  style={[
                    {
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }
                  ]} />
              </>
              :
              <View
                style={[
                  {
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: '#FFFFFF',
                  }
                ]} />
          }
        </View>
        {
          // envelope
        }
        <Image source={folder_envelope} style={[
          {
            position: 'absolute',
            left: 0, bottom: 0
          }
        ]} />
      </View>

    </View>


    <View>
      <Text style={[
        {
          fontFamily: PlusJakartaSans_600,
          fontSize: PixelScalable(14),
          lineHeight: PixelScalable(14 * 1.4),
          color: '#32302C'
        }
      ]}>{file.fileName?.substring(file.fileName.length - 20, file.fileName.length)}</Text>
      <Text style={[
        {
          fontFamily: PlusJakartaSans_500,
          fontSize: PixelScalable(14),
          lineHeight: PixelScalable(14 * 1.1),
          color: '#6C6B6E'
        }
      ]}>{formatBytes(file.size)}</Text>
    </View>

  </TouchableOpacity>
}