import { ImageSourcePropType, StyleProp, Text, TouchableOpacity, View, ViewStyle } from "react-native";
import { PixelScalable } from "../../hooks/Template";
// import { PlusJakartaSans_500 } from "../../hooks/Texts";
import { Image } from "react-native";
import { useNavigation } from '@react-navigation/native';
/*import { 
  file_category_icon, ZCategoryType 
} from "../sliders/CategoryThumbnail";*/



/*export const ZCategories = {
  work: 'work',
  health: 'health',
  travel: 'travel',
  finance: 'finance',
  custom: 'custom'
} as const;
export type ZCategoryType = typeof ZCategories[ keyof typeof ZCategories ];

export const icon_work = require('./../../assets/images/icon-category-work.png');
export const icon_health = require('./../../assets/images/icon-category-health.png');
export const icon_travel = require('./../../assets/images/icon-category-ariplane.png');
export const icon_finance = require('./../../assets/images/icon-category-financial.png');


export const FileCategoryTitle = (category: ZCategoryType)=>{
  if(category==='work') return 'Work';
  if(category==='finance') return 'Finance';
  if(category==='health') return 'Health';
  if(category==='travel') return 'Travel';
  return 'Undefined Category';
}*/

export default function ZCheckEmoji(
  {
    style,
    // category,
    checked,
    icon,
    onPress
  }
    :
    {
      style?: StyleProp<ViewStyle>,
      // category: ZCategoryType,
      checked: boolean,
      icon: ImageSourcePropType,
      onPress: () => void
    }
) {

  const navigation = useNavigation();

  return <TouchableOpacity

    onPress={() => {

      onPress()
    }}

    style={[
      (style !== undefined ? style : {}),
      {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        // paddingRight: PixelScalable(12),
        backgroundColor: checked === true ? '#171717' : '#F5F5F5',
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
        // backgroundColor: '#FFFFFF',
        // marginRight: PixelScalable(8),
        alignItems: 'center',
        justifyContent: 'center'
      }
    ]}>
      <Image
        // source={file_category_icon(category)} 
        source={icon}
        style={
          [
            {
              width: PixelScalable(20),
              height: PixelScalable(20)
            }
          ]
        } />
    </View>
    {/*<Text style={[
      {
        fontFamily: PlusJakartaSans_500,
        fontSize: PixelScalable(14),
        lineHeight: (PixelScalable(14 * 20/14)),
        color: '#32302C'
      }
    ]}>{
      FileCategoryTitle( category )
    }</Text>*/}
  </TouchableOpacity>
}