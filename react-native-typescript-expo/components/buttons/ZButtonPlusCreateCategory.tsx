import { StyleProp, Text, TouchableOpacity, View, ViewStyle } from "react-native";
// import { file_category_icon, FileCategoryTitle, ZCategoryType } from "./CategoryThumbnail";
import { Image } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import ZCheckbox from "../inputs/ZCheckbox";
import { useState } from "react";
import { file_category_icon, FileCategoryTitle, ZCategoryType } from "../sliders/CategoryThumbnail";
import ZIcon from "../icons/icons";

export default function ZButtonCreateCategory(
  {
    style,
    onPress
    // category
  }
  :
  {
    style?: StyleProp<ViewStyle>,
    onPress: ()=>void
    // category: ZCategoryType
  }
){

  // const [checked, setChecked] = useState<boolean>(false);

  return <TouchableOpacity 
    onPress={()=>{
      // setChecked(!checked)
      onPress();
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
    ( style!==undefined ? style: {} ),
  ]}>
    <View style={[
      {
        marginBottom: PixelScalable(6),
        marginInline: 'auto',
        width: PixelScalable(44),
        height: PixelScalable(44),
        borderRadius: PixelScalable(.5*44),
        backgroundColor: '#F5F5F5',
        borderWidth: 1,
        borderColor: '#E6E6EC',
        borderStyle: 'solid',
        alignItems: 'center',
        justifyContent: 'center'
      }
    ]}>
      <ZIcon type="plus" width={PixelScalable(20)} height={PixelScalable(20)} color="#55534E" />
    </View>
    <Text style={[
      {
        textAlign: 'center',
        fontSize: PixelScalable(14),
        lineHeight: PixelScalable(20),
        color: '#32302C'
      }
    ]}>Create New</Text>


  </TouchableOpacity>
}