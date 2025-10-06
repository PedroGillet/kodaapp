import { View, Text, TouchableOpacity, ScrollView, useWindowDimensions } from "react-native";
import { PixelScalable, TScreenContainer } from "../../hooks/Template";
import { PlusJakartaSans_700 } from "../../hooks/Texts";
import ThumbnailFile from "./ThumbnailFile";
import ZIcon from "../icons/icons";
import CategoryThumbnail, {
  // ZCategories, 
  // ZCategoryType
} from "./CategoryThumbnail";
import { useNavigation } from '@react-navigation/native';
import {
  // category_finance, category_health, category_travel, category_work,
  ICategory
} from "../../interface/Files";
import { useEffect, useState } from "react";
import { express_post_documents } from "../../hooks/express";
import { useGlobalContext } from "../../context/GlobalContext";



export default function CategoriesSlider(

  {
  }
    :
    {
    }

) {


  const navigation = useNavigation()

  const {
    getLoggedUser
  } = useGlobalContext();

  /*const categoriesArray: ICategory[] = [
    category_work,
    category_health,
    category_travel,
    category_finance,
  ]*/



  const {
    width: deviceWidth
  } = useWindowDimensions();
  // console.log('deviceWidth:', deviceWidth);


  const [categories, set_categories] = useState<ICategory[]>([]);


  const __LoadTheCategories__ = async () => {

    try {
      const result = await express_post_documents("LoadTheCategories", {
        userId: getLoggedUser().uid
      }, getLoggedUser());

      // console.log("");


      set_categories(result.categories as ICategory[]);

      console.log("result categories B:", result);
    }
    catch (error) {
      console.log("Erorr loading the categories:", error);
    }
  }
  useEffect(() => {
    __LoadTheCategories__()
  }, []);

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
      ]}>Smart Category</Text>

      <TouchableOpacity
        style={[
          {
            width: PixelScalable(24),
            height: PixelScalable(24),
            borderRadius: PixelScalable(12),
            backgroundColor: '#171717',
            alignItems: 'center',
            justifyContent: 'center'
          }
        ]}
        onPress={() => {
          navigation.navigate('TabDocuments', { screen: 'DocumentCategoryCreate' })
        }}>
        <ZIcon type="plus" width={PixelScalable(14)} height={PixelScalable(14)} color="#FFFFFF" />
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
          categories.map((category: ICategory, key: number) => {
            return <CategoryThumbnail
              key={`thumbnail-category-${key}`}
              category={category}
              style={[
                {
                  marginRight: key <= categories.length - 1 ? PixelScalable(6) : 0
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