import { View, Text, TouchableOpacity, ScrollView, useWindowDimensions } from "react-native";
import { PixelScalable, TScreenContainer } from "../../hooks/Template";
import { PlusJakartaSans_700 } from "../../hooks/Texts";
import ThumbnailFile from "./ThumbnailFile";
import ZIcon from "../icons/icons";
import CategoryThumbnail, { ZCategories, ZCategoryType } from "./CategoryThumbnail";
import { useNavigation } from '@react-navigation/native';
import PastSearchThumbnail from "./PastSearchThumbnail";



export default function PastSearchesSlider(

  {
  }
    :
    {
    }

) {


  const navigation = useNavigation()

  const items = [
    { value: 'Try passport' },
    { value: 'Case study' },
    { value: 'Voice input' },
    { value: 'Text input' },
  ];



  const {
    width: deviceWidth
  } = useWindowDimensions();
  // console.log('deviceWidth:', deviceWidth);


  return <View style={{
    marginBottom: PixelScalable(24)
  }}>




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
          items.map((obj, key: number) => {
            return <PastSearchThumbnail
              key={`thumbnail-category-${key}`}
              searchValue={obj.value}
              orderNumber={key + 1}
              // category={obj.category}
              style={[
                {
                  marginRight: key <= items.length - 1 ? PixelScalable(6) : 0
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