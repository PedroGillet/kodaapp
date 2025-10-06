import { ImageSourcePropType, Text, TouchableOpacity, View } from "react-native";
import { PixelScalable, TScreenContainer } from "../../../hooks/Template";
import ZIcon from "../../icons/icons";
import { useNavigation } from "@react-navigation/native";
import { PlusJakartaSans_600 } from "../../../hooks/Texts";
import { StyleHeaders } from "../../../assets/styles/StyleHeaders";
import { Image } from "react-native";




export default function ScreenHeaderTitleBack(
  {
    title,
    titleNode,
    iconSource,
    addSkip,
    skipTabRoute,
    skipTabScreenRoute,
    backRoute,
    backRouteScreen,
    // rightElementSize52x52 should be 52x52 pixels size
    rightElementSize52x52,
    bottomElement,
    isForCameraView
  }
  :
  {
    title?: string,
    titleNode?: React.ReactNode,
    iconSource?: ImageSourcePropType,
    addSkip?: boolean,
    skipTabRoute?: string,
    skipTabScreenRoute?: string,
    backRoute?: string,
    backRouteScreen?: string,
    rightElementSize52x52?: React.ReactNode,
    bottomElement?: React.ReactNode,
    isForCameraView?: boolean
  }
){


  const navigation = useNavigation();

  const ___Text = ()=>{
    if(iconSource===undefined && (title===undefined || title==='')){
      return null;
    }
    return <>
    {
        iconSource!==undefined
        ?
        <Image source={iconSource} width={PixelScalable(20)} height={PixelScalable(20)} style={[
          {
            marginRight: PixelScalable(8)
          }
        ]} />
        :
        null
      }
      <Text style={[
        {
          color: '#32302C',
          fontSize: PixelScalable(18),
          fontFamily: PlusJakartaSans_600,
          width: iconSource!==undefined ? 'auto' : '100%',
          textAlign: 'center'
          // fontWeight: '600'
        }
      ]}>{title}</Text>
    </>
  }

  const ___TitleNode = ()=>{
    if(titleNode===undefined) return null;
    return <>
      {titleNode}
    </>
  }

  return <View style={[
    /*{
      backgroundColor: '#ffffff',
      marginTop: PixelScalable(80),
      marginBottom: PixelScalable(38),
      paddingHorizontal: TScreenContainer.paddingHorizontal,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between'
    }*/
    StyleHeaders.mainContainer,
    {
      flexDirection: 'column'
    },
    (
      isForCameraView===true?
      {
        backgroundColor: "transparent"
      }
      :
      {}
    )
  ]}>
    <View style={[
      {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
      }
    ]}>
      <View style={[
        {
          width: PixelScalable(52),
          height: PixelScalable(52)
        }
      ]}>
        <TouchableOpacity onPress={()=>{
          if(backRoute!==undefined){
            if(backRouteScreen !== undefined && backRouteScreen !== ''){
              navigation.navigate( backRoute, {screen:backRouteScreen} )
            }
            else{
              navigation.navigate( backRoute )
            }
          }
          else
            navigation.goBack()
        }}>
          <View style={[
            {
              width: PixelScalable(52),
              height: PixelScalable(52),
              borderRadius: PixelScalable(.5*52),
              backgroundColor: '#ffffff',
              borderWidth: 1,
              borderStyle: 'solid', 
              borderColor: 'rgba(55, 53, 47, 0.09)',
              alignItems: 'center',
              justifyContent: 'center'
            }
          ]}>
            <ZIcon type="arrow-narrow-left" width={PixelScalable(20)} height={PixelScalable(20)} />
          </View>
        </TouchableOpacity>
      </View>
      <View style={[
        {
          minHeight: 30,
          minWidth: 30,
          // backgroundColor: 'red',
          flexShrink: 1,
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row'
        }
      ]}>
        {
          // it should be title or title node, not both of them :)
        }
        {
          ___Text()
        }
        {
          ___TitleNode()
        }
      </View>
      <View style={[
        {
          width: PixelScalable(52),
          height: PixelScalable(52),
          // backgroundColor: 'blue',
          alignItems: 'center',
          justifyContent: 'center'
        }
      ]}>
        {
          addSkip===true?
          <TouchableOpacity onPress={()=>{
            if(skipTabRoute!=='' && skipTabScreenRoute!==''){
              navigation.navigate(skipTabRoute, {screen:skipTabScreenRoute})
            }
          }}>
            <Text style={[
              {
                color: '#181818',
                fontSize: PixelScalable(16),
                lineHeight: PixelScalable(24),
                fontFamily: PlusJakartaSans_600
              }
            ]}>Skip</Text>
          </TouchableOpacity>
          :
          null
        }
        {
          rightElementSize52x52!==undefined
          ?
          rightElementSize52x52
          :
          null
        }
      </View>


    </View>
    
    {
      // <View style={{height: 40, backgroundColor: 'red', width: '100%'}}></View>
    }
    {
      bottomElement!==undefined?
      bottomElement
      :
      null
    }

  </View>
}