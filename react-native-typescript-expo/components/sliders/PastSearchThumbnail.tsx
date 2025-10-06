import { StyleProp, Text, TouchableOpacity, View, ViewStyle } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import { PlusJakartaSans_500 } from "../../hooks/Texts";
import { Image } from "react-native";
import { useNavigation } from '@react-navigation/native';



export default function PastSearchThumbnail(
  {
    style,
    // category,
    searchValue,
    orderNumber
  }
  :
  {
    style?: StyleProp<ViewStyle>,
    // category: ZCategoryType,
    searchValue: string,
    orderNumber: number
  }
){

  const navigation = useNavigation();

  return <TouchableOpacity 
    
    onPress={()=>{
      navigation.navigate(
        'TabDocuments', 
        { 
          screen: 'DocumentsQuickPreview',
          params: {
            search: searchValue
          }
        })
    }}

    style={[
    (style!==undefined?style:{}),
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
        backgroundColor: '#171717',
        marginRight: PixelScalable(8),
        alignItems: 'center',
        justifyContent: 'center'
      }
    ]}>
      <Text style={[
        {
          color: '#FFFFFF',
          fontSize: PixelScalable(16),
          fontFamily: PlusJakartaSans_500,
          lineHeight: PixelScalable(24),

        }
      ]}>#{orderNumber}</Text>
    </View>
    <Text style={[
      {
        fontFamily: PlusJakartaSans_500,
        fontSize: PixelScalable(14),
        lineHeight: (PixelScalable(14 * 20/14)),
        color: '#32302C'
      }
    ]}>{
      // FileCategoryTitle( category )
      searchValue
    }</Text>
  </TouchableOpacity>
}