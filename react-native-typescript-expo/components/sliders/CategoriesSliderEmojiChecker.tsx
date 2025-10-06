import { View, Text, TouchableOpacity, ScrollView, useWindowDimensions } from "react-native";
import { PixelScalable, TScreenContainer } from "../../hooks/Template";
import { PlusJakartaSans_600, PlusJakartaSans_700 } from "../../hooks/Texts";
import ThumbnailFile from "./ThumbnailFile";
import ZIcon from "../icons/icons";
import CategoryThumbnail, {
  // file_category_icon, 
  // ZCategories, 
  // ZCategoryType 
} from "./CategoryThumbnail";
import {
  // ICategoryForList
} from "./CategoriesSlider";
import ZCheckEmoji from "../inputs/ZCheckEmoji";
import { useEffect, useState } from "react";
import { file_category_icon, ZCategories, ZCategoryType } from "../../interface/Files";


/**
 * 
 * @param param0 
 * @returns 
 * This element hold the icons of the categories, when we create category we need to check one of it
 */
export default function CategoriesSliderEmojiChecker(

  {
    onCheckedIcon
  }
    :
    {
      onCheckedIcon: (iconString: string) => void
    }

) {



  const categoryIcons: string[] = [
    ZCategories.work,
    ZCategories.health,
    ZCategories.travel,
    ZCategories.finance,
    ZCategories.home,
    ZCategories.pet,
    ZCategories.folders,
    ZCategories.letter
  ];



  const {
    width: deviceWidth
  } = useWindowDimensions();
  // console.log('deviceWidth:', deviceWidth);

  const [checkedCategory, set_checkedCategory] = useState<string>("");
  useEffect(() => {
    onCheckedIcon(checkedCategory);
  }, [checkedCategory]);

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
          fontFamily: PlusJakartaSans_600,
          fontSize: PixelScalable(14),
          lineHeight: PixelScalable(20)
        }
      ]}>Category Emoji</Text>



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
          categoryIcons.map((iconString: string, key: number) => {
            return <ZCheckEmoji
              checked={iconString === checkedCategory}
              key={`thumbnail-category-${key}`}
              onPress={() => {
                set_checkedCategory(iconString)
              }}
              // category={obj.category}
              icon={file_category_icon(iconString)}
              style={[
                {
                  marginRight: key <= categoryIcons.length - 1 ? PixelScalable(6) : 0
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