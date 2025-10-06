import { StyleProp, Text, TouchableOpacity, View, ViewStyle } from "react-native";
// import { file_category_icon, FileCategoryTitle, ZCategoryType } from "./CategoryThumbnail";
import { Image } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import ZCheckbox from "../inputs/ZCheckbox";
import { useEffect, useState } from "react";
import { file_category_icon, ICategory } from "../../interface/Files";

export default function CategoryThumbnailCheck(
  {
    style,
    category,
    initChecked,
    afterChanging
  }
    :
    {
      style?: StyleProp<ViewStyle>,
      category: ICategory,
      initChecked?: boolean,
      afterChanging?: (category: ICategory, checked: boolean) => void
    }
) {

  const [checked, setChecked] = useState<boolean>(initChecked === true);
  const [initValueIsAdded, set_initValueIsAdded] = useState<boolean>(false);

  useEffect(() => {
    /*if(initChecked!==undefined){
      setChecked(initChecked)
    }*/
  }, []);

  useEffect(() => {
    if (!initValueIsAdded) {
      set_initValueIsAdded(true);
      return;
    }
    // console.log("Category is checked:", checked);


    /**
     * Parsing event that will say if the category is checked or not :)
     */
    if (afterChanging !== undefined) {
      afterChanging(
        category,
        checked
      )
    }


  }, [checked]);

  return <TouchableOpacity
    onPress={() => {
      setChecked(!checked)
    }}
    style={[
      {
        justifyContent: 'center',
        alignContent: 'center',
        padding: PixelScalable(18),
        backgroundColor: '#FFFFFF',
        borderRadius: PixelScalable(14),
        borderWidth: 1,
        borderStyle: 'solid',
        borderColor: '#E6E6EC',
        position: 'relative'
      },
      (style !== undefined ? style : {}),
    ]}>
    <View style={[
      {
        marginBottom: PixelScalable(6),
        marginInline: 'auto',
        width: PixelScalable(44),
        height: PixelScalable(44),
        borderRadius: PixelScalable(.5 * 44),
        backgroundColor: '#F5F5F5',
        borderWidth: 1,
        borderColor: '#E6E6EC',
        borderStyle: 'solid',
        alignItems: 'center',
        justifyContent: 'center'
      }
    ]}>
      <Image source={file_category_icon(category.icon)} style={{
        objectFit: 'contain',
        width: PixelScalable(20),
        height: PixelScalable(20)
      }} />
    </View>
    <Text style={[
      {
        textAlign: 'center',
        fontSize: PixelScalable(14),
        lineHeight: PixelScalable(20),
        color: '#32302C'
      }
    ]}>{category.label}</Text>

    <View style={[
      {
        position: 'absolute',
        // backgroundColor: 'red',
        // width: PixelScalable(20),
        height: PixelScalable(20),
        top: PixelScalable(10),
        right: PixelScalable(10),
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row'
      }
    ]}>
      <ZCheckbox
        checked={checked}
        set_checked={setChecked}
        style={{
          pointerEvents: 'none'
        }}
      // label="aha"
      />
    </View>

  </TouchableOpacity>
}