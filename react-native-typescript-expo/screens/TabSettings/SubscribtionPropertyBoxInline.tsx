import { Dimensions, Text, View } from "react-native";
import { PixelScalable, TScreenContainer } from "../../hooks/Template";
import ZIcon, { ZIconType } from "../../components/icons/icons";
import { PlusJakartaSans_500, PlusJakartaSans_600 } from "../../hooks/Texts";

/**
 * 
 * @param param0 
 * @returns element that say property for the plan, but for the plans list in the subscribtion page
 */
export default function SubscribtionPropertyBoxInline(
  {
    icon,
    value,
    valueYellow,
    description
  }
  :
  {
    icon:ZIconType,
    value?:string,
    valueYellow?: string,
    description: string
  }
){
  
  const {width: WindowWidth} = Dimensions.get('window');

  return <View style={[
    {
      // padding: PixelScalable(14),
      // width: PixelScalable( .5*WindowWidth - TScreenContainer.paddingHorizontal - .5*8 ),
      // backgroundColor: "#F5F5F5",
      // borderWidth: 1,
      // borderStyle: 'solid',
      // borderColor: "#E6E6EC",
      marginBottom: PixelScalable(8),
      // borderRadius: PixelScalable(18),
      // minHeight: PixelScalable(127),
      justifyContent: 'space-between',
      alignItems: "center",
      flexDirection: 'row',
      // backgroundColor: "green"
    }
  ]}>

    <View style={[
      {
        // width: PixelScalable(44),
        // height: PixelScalable(44),
        // borderRadius: PixelScalable(.5*44),
        // backgroundColor: "#FFFFFF",
        // marginInline: "auto",
        alignItems: 'center', 
        justifyContent: 'flex-start',
        flexDirection: 'row',
        // backgroundColor: 'yellow',
        // marginBottom: PixelScalable(24) // no need for margin :)
      }
    ]}>
      <ZIcon type={icon} width={PixelScalable(20)} height={PixelScalable(20)} color="#32302C" style={[
        {
          marginRight: PixelScalable(12)
        }
      ]} />

      <Text style={[
        {
          textAlign: 'center',
          color: "#6C6B6E",
          fontFamily: PlusJakartaSans_500,
          fontSize: PixelScalable(14),
          lineHeight: PixelScalable(1.1*14)
        }
      ]}>{description}</Text>

    </View>

    <View style={[
      {
        // backgroundColor: 'blue'
      }
    ]}>
      {
        value!==undefined && value!==""?
        <View style={[
          {
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: PixelScalable(6),
          }
        ]}>
          <Text style={[
            {
              textAlign: 'center',
              color: "#32302C",
              fontSize: PixelScalable(16),
              lineHeight: PixelScalable(1.4*16),
              fontFamily: PlusJakartaSans_600
            }
          ]}>{value}</Text>
          {
            valueYellow!==undefined && valueYellow!==""?
            <View style={[
              {
                paddingInline: PixelScalable(12),
                paddingBlock: PixelScalable(4),
                backgroundColor: "#FBBC04",
                borderRadius: PixelScalable(.5*22),
                marginLeft: PixelScalable(12)
              }
            ]}>
              <Text style={[
                {
                  fontSize: PixelScalable(12),
                  color: "#000000",
                  lineHeight: PixelScalable(1.4*12),
                  fontFamily: PlusJakartaSans_600
                }
              ]}>{valueYellow}</Text>
            </View>
            :
            null
          }
        </View>
        :
        null
      }
      
      
    </View>

  </View>
}