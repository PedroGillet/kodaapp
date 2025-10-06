import { Text, View } from "react-native";
import ScreenHeaderTitleBack from "../../components/screens/headers/ScreenHeaderTitleBack";
import ScreenContainer from "../../components/screens/ScreenContainer";
import FooterDocuments from "../../components/screens/footers/FooterDocuments";
import ZDropdown from "../../components/dropdowns/ZDropdown";
import { Image } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import FooterDocumentPreview from "../../components/screens/footers/FooterDocumentPreview";
import DocumentCategorySelector from "../../components/balloons/DocumentCategorySelector";
import { useEffect, useState } from "react";
import { useRoute } from '@react-navigation/native';
import { IFile, IFileTabParams } from "../../interface/Files";
// import { doc, getDoc } from "firebase/firestore";
// import { firebase_db } from "../../firebaseConfig";
import { useGlobalContext } from "../../context/GlobalContext";
import { LoadSingleDocFromFirebase } from "../../hooks/files";
import { express_post_documents, get_file_url } from "../../hooks/express";
import { PlusJakartaSans_400, PlusJakartaSans_700 } from "../../hooks/Texts";

const example_document = require('./../../assets/images/example-document.png');

export default function ScreenDocumentPreview() {


  const {
    getLoggedUser
  } = useGlobalContext();

  const [showCategoriesSelector, set_showCategoriesSelector] = useState<boolean>(false);

  const route = useRoute();
  const params = route.params as IFileTabParams;

  const [file, set_file] = useState<IFile | null>(null);
  const LoadTheFileFromFirebase = async () => {



    console.log("params.documentId:", params.documentId);

    const PreviewFile: IFile | null = await LoadSingleDocFromFirebase(
      params.documentId as string,
      getLoggedUser()
    );

    // console.log("PreviewFile:", PreviewFile);
    // testing doc file: {"documentId": "iID3m5UHcGPyyuCC0MXa"}

    if (PreviewFile !== null && PreviewFile.opened !== true) {
      const resulsAfterOpening = await express_post_documents("SetDocumentOpened", { documentId: params.documentId, userId: getLoggedUser().uid }, getLoggedUser());
      // console.log("resulsAfterOpening:", resulsAfterOpening);
    }

    await LoadTheThumbnailUrl(PreviewFile as IFile);
    console.log("PreviewFile:", PreviewFile);

    set_file(PreviewFile);

  }

  useEffect(() => {

    // console.log('Thea Params: ', params);
    LoadTheFileFromFirebase();

  }, []);


  const [thum_uri, set_thumb_uri] = useState<string>('');
  const LoadTheThumbnailUrl = async (fileFor: IFile) => {
    // now when file is loaded from firebase documents we need to load the thumbnail
    const thumb_uri_loading: string = await get_file_url(
      getLoggedUser(),
      fileFor,
      'cache'
    );
    set_thumb_uri(thumb_uri_loading);
  }
  /*useEffect(() => {
    LoadTheThumbnailUrl();
  }, []);*/

  // if(file)

  // if (file === null) return null;

  return <ScreenContainer
    childrenJustifyContent="center"
    header={
      <ScreenHeaderTitleBack
        // title="Insurance Card"
        title={
          file !== null ?
            file.fileNameOriginal :
            'File Loading...'
        }
        // backRoute="TabDocuments"
        // backRouteScreen="DocumentsHome"
        // title={file.fileName?.length>30?file.fileName?.substring(0,30):file.fileName}
        rightElementSize52x52={<ZDropdown items={[
          {
            label: "Search in doc",
            icon: "search",
            onClick: () => { }
          },
          {
            label: "Save to gallery",
            icon: "download",
            onClick: () => { }
          },
          {
            label: "Rename",
            icon: "edit",
            onClick: () => { }
          },
          {
            label: "Duplicate",
            icon: "copy",
            onClick: () => { }
          },
          {
            label: "Add to category",
            icon: "star",
            onClick: () => {
              set_showCategoriesSelector(true)
            }
          },
          {
            label: "Remove from category",
            icon: "x-close",
            onClick: () => {
              set_showCategoriesSelector(true)
            }
          },
          {
            label: "Print",
            icon: "printer",
            onClick: () => { }
          },
        ]} />}
      />
    }
    footer={
      <>
        {
          file !== null ?
            <FooterDocumentPreview document={file} />
            :
            null
        }
      </>
    }
  >
    {
      thum_uri !== '' && file?.iv !== undefined
        ?
        <Image
          // source={example_document} 
          src={thum_uri}
          style={[
            {
              width: '100%',
              height: PixelScalable(400),
              objectFit: 'contain',
              // borderWidth: 2,,
              borderRadius: PixelScalable(20),

            }
          ]} />
        :
        <View
          // source={example_document} 
          // src={thum_uri}
          style={[
            {
              width: '100%',
              height: PixelScalable(400),
              //objectFit: 'contain',
              // borderWidth: 2,
              backgroundColor: "silver",
              borderRadius: PixelScalable(20),
              alignItems: 'center',
              justifyContent: 'center'
            }
          ]} >
          <Text>Preview Thumbnail Loading...</Text>
        </View>
    }

    {
      file?.ai_have_sum === true ?
        <Text style={[
          {
            fontFamily: PlusJakartaSans_400,
            fontSize: PixelScalable(14)
          }
        ]}>
          <Text style={[
            {
              fontFamily: PlusJakartaSans_700
            }
          ]}>Summary:</Text>
          {file.ai_summary}
        </Text>
        :
        null
    }


    <DocumentCategorySelector
      show={showCategoriesSelector}
      showF={set_showCategoriesSelector}
      file={file}
      // documentId={params.documentId}
      onAfterCategoriesChanged={() => {
        // console.log('Category changing finished');
        LoadTheFileFromFirebase()
      }}
    />

  </ScreenContainer>
}