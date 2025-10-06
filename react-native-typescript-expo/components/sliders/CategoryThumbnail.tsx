import { StyleProp, Text, TouchableOpacity, View, ViewStyle } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import { PlusJakartaSans_500 } from "../../hooks/Texts";
import { Image } from "react-native";
import { useNavigation } from '@react-navigation/native';
import { file_category_icon, FileCategoryTitle, ICategory } from "../../interface/Files";





/*export const icon_work = require('./../../assets/images/icon-category-work.png');
export const icon_health = require('./../../assets/images/icon-category-health.png');
export const icon_travel = require('./../../assets/images/icon-category-ariplane.png');
export const icon_finance = require('./../../assets/images/icon-category-financial.png');
export const icon_home = require('./../../assets/images/icon-house.png');
export const icon_pet = require('./../../assets/images/icon-pet.png');
export const icon_folders = require('./../../assets/images/icon-folders.png');
export const icon_letter = require('./../../assets/images/icon-letter.png');*/




export default function CategoryThumbnail(
  {
    style,
    category
  }
    :
    {
      style?: StyleProp<ViewStyle>,
      // category: ZCategoryType
      category: ICategory
    }
) {

  const navigation = useNavigation();

  return <TouchableOpacity

    onPress={() => {
      navigation.navigate(
        'TabDocuments',
        {
          screen: 'DocumentsPreviewByCategory',
          params: {
            category: category
          }
        })
    }}

    style={[
      (style !== undefined ? style : {}),
      {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingRight: PixelScalable(12),
        backgroundColor: '#F5F5F5',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: '#E6E6EC',
        borderRadius: PixelScalable(23)
      }
    ]}>
    <View style={[
      {
        width: PixelScalable(44),
        height: PixelScalable(44),
        borderRadius: PixelScalable(22),
        backgroundColor: '#FFFFFF',
        marginRight: PixelScalable(8),
        alignItems: 'center',
        justifyContent: 'center'
      }
    ]}>
      <Image source={file_category_icon(category.icon)} style={
        [
          {
            width: PixelScalable(20),
            height: PixelScalable(20)
          }
        ]
      } />
    </View>
    <Text style={[
      {
        fontFamily: PlusJakartaSans_500,
        fontSize: PixelScalable(14),
        lineHeight: (PixelScalable(14 * 20 / 14)),
        color: '#32302C'
      }
    ]}>{
        // FileCategoryTitle( category.type )
        category.label
      }</Text>
  </TouchableOpacity>
}