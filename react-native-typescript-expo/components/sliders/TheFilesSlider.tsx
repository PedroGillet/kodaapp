import { View, Text, TouchableOpacity, ScrollView, useWindowDimensions } from "react-native";
import { PixelScalable, TScreenContainer } from "../../hooks/Template";
import { PlusJakartaSans_400, PlusJakartaSans_700 } from "../../hooks/Texts";
import ThumbnailFile from "./ThumbnailFile";

import { useNavigation } from '@react-navigation/native';
import { IFile } from "../../interface/Files";
import { useEffect, useState } from "react";
import { LoadTheDocsFromFirebase } from "../../hooks/files";
import { useGlobalContext } from "../../context/GlobalContext";
import ThumbnailFileLive from "./ThumbnailFileLive";

export default function TheFilesSlider(

  {
    filesFromOut
  }
    :
    {
      filesFromOut?: IFile[]
    }

) {

  const {
    getLoggedUser,
    globalStateChanged
  } = useGlobalContext();

  const navigation = useNavigation()

  // const itemsFiles = [1,2,3,4];
  const [itemsFiles, set_itemsFiles] = useState<IFile[]>([]);
  const filesArray = (): IFile[] => {
    if (filesFromOut !== undefined && filesFromOut.length > 0) {
      return filesFromOut;
    }
    else {
      return itemsFiles;
    }
  }
  const LoadTheLatestDocuments = async () => {
    console.log("Loading latest documents started");
    const latestDocumentsAdded: IFile[] = await LoadTheDocsFromFirebase(
      getLoggedUser(),
      10
    );
    set_itemsFiles(latestDocumentsAdded);
    console.log("Loading latest documents ended");
  }
  useEffect(() => {
    if (filesFromOut !== undefined && filesFromOut.length > 0) { }
    else {
      LoadTheLatestDocuments()
    }
  }, []);
  useEffect(() => {

    console.log("globalStateChanged:", globalStateChanged);

    console.log("Event for global state changed:");
    if (filesFromOut !== undefined && filesFromOut.length > 0) {
      console.log("Files from out are existing");
    }
    else {
      console.log("Init LoadTheLatestDocuments()");
      LoadTheLatestDocuments()
    }
  }, [
    globalStateChanged
  ]);


  const {
    width: deviceWidth
  } = useWindowDimensions();
  // console.log('deviceWidth:', deviceWidth);


  return <View style={{
    marginBottom: PixelScalable(24)
  }}>
    <View style={[
      {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        marginBottom: PixelScalable(12)
      }
    ]}>
      {/*this will be the header*/}
      <Text style={[
        {
          color: '#32302C',
          fontFamily: PlusJakartaSans_700,
          fontSize: PixelScalable(16),
          lineHeight: PixelScalable(24)
        }
      ]}>Quick Access</Text>

      <TouchableOpacity onPress={() => {
        navigation.navigate('TabDocuments', { screen: 'DocumentsQuickPreview' })
      }}>
        <Text style={[
          {
            color: '#171717',
            fontFamily: PlusJakartaSans_700,
            fontSize: PixelScalable(16),
            lineHeight: PixelScalable(24)
          }
        ]}>See All</Text>
      </TouchableOpacity>


    </View>




    <View style={[
      {
        width: deviceWidth,
        // width: 630,
        marginInline: 0 - PixelScalable(TScreenContainer.paddingHorizontal),
        // borderWidth: 4, borderStyle: 'solid'
      }
    ]}>
      <ScrollView
        // pagingEnabled={true}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        style={{
          paddingLeft: TScreenContainer.paddingHorizontal,
          // paddingRight: TScreenContainer.paddingHorizontal,
          flexDirection: 'row',
          // borderWidth: 4,borderStyle: 'solid'
        }}
      >
        {
          filesArray().length === 0
            ?
            <Text style={[
              {
                fontFamily: PlusJakartaSans_400,
                fontSize: PixelScalable(12),
                color: '#000000'
              }
            ]}>No Documents In The Query</Text>
            :
            null
        }
        {
          filesArray().map((file: IFile, key: number) => {
            const keyText: string = `thumbnail-file-${key}-${file.objectID}`;
            console.log(`keyText: ${keyText}`)
            return <ThumbnailFileLive
              key={keyText}
              file={file}
              style={[
                {
                  marginRight: key <= itemsFiles.length - 1 ? PixelScalable(12) : 0
                }
              ]}
            />
          })
        }
        {/*Adding thumbnail end so it will have padding*/}
        <View style={{ width: TScreenContainer.paddingHorizontal, height: 10, backgroundColor: 'transparent' }}>
        </View>

      </ScrollView>
    </View>

  </View>
}