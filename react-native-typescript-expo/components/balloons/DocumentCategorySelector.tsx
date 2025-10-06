import { Alert, Dimensions, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import ZIcon from "../icons/icons";
import { PixelScalable, TScreenContainer } from "../../hooks/Template";
import { ZDialogStyles } from "./ZDialog";
import CategoryThumbnailCheck from "../sliders/CategoryThumbnailCheck";
// import { ZCategories, ZCategoryType } from "../sliders/CategoryThumbnail";
// import { ICategoryForList } from "../sliders/CategoriesSlider";
import ZButtonCreateCategory from "../buttons/ZButtonPlusCreateCategory";

import { useNavigation } from '@react-navigation/native';
import {
  // category_finance, category_health, category_travel, 
  // category_work, 
  ICategory, IFile
} from "../../interface/Files";
import { doc, updateDoc } from "firebase/firestore";
import { firebase_db } from "../../firebaseConfig";
import { useGlobalContext } from "../../context/GlobalContext";
import { useEffect, useState } from "react";
import { express_post_documents } from "../../hooks/express";

const illustration_for_categories = require('./../../assets/images/illustration-for-categories.png');



export default function DocumentCategorySelector(
  {
    show,
    showF,
    file,
    // i decided to cut documentId, file must have objectId, if it is not comming from algolia then should be added the docId manually
    // documentId,
    onAfterCategoriesChanged
  }
    :
    {
      show: boolean,
      showF: (b: boolean) => void,
      file: IFile,
      /** 
       * file sometimes have objectId undefined, that is why we need to parse documentId here. documentId we need because we will update the document for the file in firebase database
      */
      // documentId: string, // on the end i decided that file should and must have objectId that will hold the docId
      onAfterCategoriesChanged: () => void
    }
) {

  const {
    getLoggedUser,
    globalStateChanged
  } = useGlobalContext();
  const { width: widthWindow } = Dimensions.get('window');
  const navigation = useNavigation()

  /*const itemsCategories: ICategory[] = [
    category_work,
    category_health,
    category_travel,
    category_finance,
  ];*/
  const [itemsCategories, set_itemsCategories] = useState<ICategory[]>([]);
  const [itemsCategoriesPair, set_itemsCategoriesPair] = useState<ICategory[][]>([]);




  const __LoadTheCategories__ = async () => {

    console.log("DocumentCategorySelector:: __LoadTheCategories__ ");

    try {

      const result = await express_post_documents("LoadTheCategories", {
        userId: getLoggedUser().uid,
        sortByDateCreated: true
      }, getLoggedUser());

      console.log("Categories inside the file : ", result.categories);

      set_itemsCategories(result.categories as ICategory[]);

      const multiCategories: ICategory[][] = [];
      let indexMulti = 0;
      for (const _category_ of result.categories as ICategory[]) {
        if (multiCategories[indexMulti] === undefined) {
          multiCategories.push([]);
        }
        multiCategories[indexMulti].push(_category_);
        if (multiCategories[indexMulti].length === 2) {
          indexMulti++;
        }
      }
      // console.log("multiCategories:", multiCategories);

      set_itemsCategoriesPair(multiCategories);

      // console.log("result categories B:", result);
    }
    catch (error) {
      console.log("Erorr loading the categories 5555:", error);
    }
  }
  useEffect(() => {
    __LoadTheCategories__()
  }, [
    globalStateChanged
  ]);

  const AddCategoryToFile = async (file: IFile, categoryOut: ICategory, checkedOut: boolean) => {

    // console.log("categoryOut:", categoryOut)
    // console.log("file:", file);

    console.log(file, categoryOut, checkedOut);

    await express_post_documents("AddCategoryToDocument", {
      userId: getLoggedUser().uid,
      documentId: file.objectID,
      categoryId: categoryOut.objectID,
      AddOrRemove: checkedOut ? 'add' : 'remove'
    }, getLoggedUser());



    /*let categoriesTemp = file.categories;
    if (categoriesTemp === undefined) {
      categoriesTemp = [];
    }
    if (checkedOut && categoriesTemp.indexOf(categoryOut.type) === -1) {
      categoriesTemp.push(categoryOut.type);
    }
    if (!checkedOut && categoriesTemp.indexOf(categoryOut.type) !== -1) {
      categoriesTemp.splice(categoriesTemp.indexOf(categoryOut.type), 1);
    }
    const updatedData = {
      ...file,
      ...{
        categories: categoriesTemp
      }
    };
    // console.log("updatedData:", updatedData);

    try {

      const docRef = doc(
        firebase_db,
        `users/${getLoggedUser().uid}/documents`,
        file.objectID as string
      );

      await updateDoc(docRef, updatedData);

      onAfterCategoriesChanged()
    }
    catch (errorChangeCategory) {
      // console.log("errorChangeCategory:", errorChangeCategory);
    }*/

  }

  if (show !== true) return null;

  return <View style={[
    /*{
      position: 'absolute',
      left: 0,
      top: 0,
      width: '100%',
      zIndex: 100,
      backgroundColor: 'red'
    }*/
    ZDialogStyles.mainContainer,
    {
      // zIndex: 2000,
      top: PixelScalable(12),
      left: TScreenContainer.paddingHorizontal,
      width: PixelScalable(widthWindow - 2 * TScreenContainer.paddingHorizontal)
    }
  ]}>

    {/*<Text>
      {`globalStateChanged: ${globalStateChanged}`}
    </Text>*/}

    <View style={[
      {
        paddingInline: PixelScalable(18)
      }
    ]}>

      <View style={[
        {
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: PixelScalable(12)
        }
      ]}>
        <Image source={illustration_for_categories} style={[
          {
            width: PixelScalable(64),
            height: PixelScalable(63)
          }
        ]} />
      </View>

      <View style={[
        {
          maxWidth: PixelScalable(304),
          marginInline: 'auto'
        }
      ]}>
        <Text style={[
          ZDialogStyles.headingText
        ]}>Choose a category for your document</Text>
      </View>

    </View>


    <View style={[
      ZDialogStyles.divider
    ]} />

    <View style={{
      marginInline: PixelScalable(18)
    }}>

      <View style={[
        {
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          borderStyle: 'solid',
          // height: PixelScalable(200)
        }
      ]}>

        <View style={[
          {
            width: '100%',
            height: PixelScalable(245),
            // borderStyle: "solid", borderWidth: 3
          }
        ]}>

          <ScrollView style={[
            {
              // display: 'flex',
              // flexDirection: 'row'
            }
          ]}>
            {
              itemsCategoriesPair.map((categories: ICategory[], key: number) => {
                return <View
                  key={`x2-thumbnails-group-key-${key}`} style={[
                    {
                      display: 'flex',
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      marginBottom: PixelScalable(12),
                    }
                  ]}>
                  {
                    categories.map((category: ICategory, keyCat: number) => {
                      return <CategoryThumbnailCheck
                        category={category}
                        key={`thumbnail-key-${key}-${keyCat}`}
                        afterChanging={(categoryOut: ICategory, checkedOut: boolean) => {
                          // console.log("afterChanging event happened");
                          AddCategoryToFile(file, categoryOut, checkedOut);
                        }}
                        initChecked={
                          /**/
                          file.categories !== undefined
                          &&
                          file.categories.indexOf(category.objectID) !== -1
                          // true
                        }
                        style={{
                          // marginBottom: PixelScalable(12),
                          width: PixelScalable(.5 * (
                            widthWindow - 2 * TScreenContainer.paddingHorizontal
                            - 12 // margin between the 2 thumbs
                            - 2 * 18 // paddings inline the dialog
                          ))
                        }}
                      />
                    })
                  }
                </View>

              })
            }
          </ScrollView>

        </View>

        <ZButtonCreateCategory
          onPress={() => {
            // Alert.alert('12')
            navigation.navigate(
              'TabDocuments',
              {
                screen: 'DocumentCategoryCreate'
              }
            )
          }}
          style={{
            width: '100%',
          }} />

      </View>

    </View>


    <TouchableOpacity
      onPress={() => {
        showF(false)
      }}
      style={[
        {},
        ZDialogStyles.closeButton
      ]}>
      <ZIcon type="x-close" width={PixelScalable(18)} height={PixelScalable(18)} />
    </TouchableOpacity>

  </View>
}