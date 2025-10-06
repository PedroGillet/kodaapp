import { Dimensions, Text, TouchableOpacity, View } from "react-native";
import ZIcon, { ZIconType } from "../icons/icons";
import { PixelScalable, TScreenContainer } from "../../hooks/Template";
import { PlusJakartaSans_600 } from "../../hooks/Texts";
import NewsActionsButton from "./NewsActionsButton";
import { useEffect, useState } from "react";
import { express_post_documents } from "../../hooks/express";
import { useGlobalContext } from "../../context/GlobalContext";
import { useNavigation } from '@react-navigation/native';

export default function NewsActionsButtons() {

  const navigation = useNavigation()

  /*const items: { icon: ZIconType, text: string }[] = [
    { icon: "document-add", text: '3 new docs' },
    { icon: "document-add", text: '2 pending act' },
    { icon: "document-add", text: '1 renewal' },
  ];*/

  const {
    getLoggedUser
  } = useGlobalContext();


  const [countNewDocuments, set_countNewDocuments] = useState<number>(0);
  const LoadCountOFTheNewDocs = async () => {

    // console.log("LoadCountOFTheNewDocs started");

    try {
      const result = await express_post_documents("AlgoliaLoadCountNewDocuments", { filter_userId: getLoggedUser().uid }, getLoggedUser());
      // console.log("New Documents result: ", result);
      set_countNewDocuments(result.totalCount);
    }
    catch (error) {
      console.log("loading the count of the documents has errors:", error);
    }
  }

  const [countRenewalDocuments, set_countRenewalDocuments] = useState<number>(0);
  const LoadAlgoliaTheCountOfTheDocumentsThatShouldRenew = async () => {
    const result = await express_post_documents("LoadAlgoliaTheCountOfTheDocumentsThatShouldRenew", { filter_userId: getLoggedUser().uid }, getLoggedUser());
    // console.log("New Documents result: ", result);
    set_countRenewalDocuments(result.totalCount);
  }

  useEffect(() => {

    LoadCountOFTheNewDocs();
    LoadAlgoliaTheCountOfTheDocumentsThatShouldRenew();

  }, []);



  return <View style={[
    {
      flexDirection: 'row',
      alignItems: 'stretch',
      justifyContent: 'flex-start',
      flexWrap: 'wrap',
      marginBottom: PixelScalable(24)
    }
  ]}>

    {
      countNewDocuments > 0 ?
        <NewsActionsButton
          // key={`action-button-${key}`}
          iconType="document-add"
          title={`${countNewDocuments} new docs`}
          // {...anotherProps}
          onPress={() => {
            // LoadCountOFTheNewDocs()
            // navigation.navigate('TabDocuments', { screen: 'DocumentsQuickPreview' });
            navigation.navigate('TabDocuments', { screen: 'DocumentsNewPreview' });
          }}
        />
        :
        null
    }

    {/*<NewsActionsButton
      // key={`action-button-${key}`}
      iconType="document-add"
      title={`2 pending act`}
      // {...anotherProps}
      onPress={() => {

      }}
    />*/}
    {
      countRenewalDocuments > 0 ?
        <NewsActionsButton
          // key={`action-button-${key}`}
          iconType="document-add"
          title={`${countRenewalDocuments} renewal`}
          style={{
            marginRight: 0
          }}
          onPress={() => {
            navigation.navigate('TabDocuments', { screen: 'DocumentsForRenewalPreview' });
          }}
        />
        :
        null
    }


    {
      /*items.map((obj, key: number) => {

        let anotherProps = {};
        if (key > 1) {
          anotherProps = {
            style: {
              marginRight: 0
            }
          };
        }

        return <NewsActionsButton
          key={`action-button-${key}`}
          iconType={obj.icon}
          title={obj.text}
          {...anotherProps}
        />
      })*/
    }
  </View>
}