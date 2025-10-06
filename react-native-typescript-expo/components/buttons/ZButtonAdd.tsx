import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native";
import { PixelScalable, TScreenContainer } from "../../hooks/Template";
import ZIcon from "../icons/icons";
import { PlusJakartaSans_400, PlusJakartaSans_600, PlusJakartaSans_700 } from "../../hooks/Texts";
import { icon_crown, icon_fire, icon_tornado } from "../icons/RequiredIcons";

const background_gradient_stars = require('./../../assets/images/gradient-stars.jpg');
const background_gradient_tornado = require('./../../assets/images/tornado-background.jpg');
const background_gradient_fire = require('./../../assets/images/background-gradient-when-fire.jpg');

export default function ZButtonAdd(

  {
    icon,
    orientation,
    title,
    subtitle,
  }
  :
  {
    icon: 'x2-stars' | 'tornado' | 'fire' | 'king',
    orientation?: 'icon-content' | 'content-icon' | 'icon-content-full-width',
    title?: string,
    subtitle?: string,
  }

){

  const { width: windowWidth } = Dimensions.get('window');

  const _content = ()=>{
    return <View style={[
        {
          flex: 1,
          position: 'relative'
        }
      ]}>
        <Text style={[
          {
            maxWidth: PixelScalable(245),
            fontSize: PixelScalable(18),
            lineHeight: 1.2*PixelScalable(18),
            marginBottom: PixelScalable(8),
            fontFamily: PlusJakartaSans_700,
            color: '#ffffff'
          }
        ]}>{title!==undefined && title!==''?title:'Get premium to manage documents easily.'}</Text>
        <Text style={[
          {
            maxWidth: PixelScalable(245),
            fontSize: PixelScalable(16),
            lineHeight: PixelScalable(16),
            // marginBottom: PixelScalable(8),
            fontFamily: PlusJakartaSans_400,
            color: '#ffffff'
          }
        ]}>{subtitle!==undefined && subtitle!==''?subtitle:'Pay less get more, 88% off.'}</Text>
      </View>;
  }
  const _icon = ()=>{
    return <View style={[
        {
          position: 'relative',
          // width: PixelScalable(60),
          // height: PixelScalable(60),
          // backgroundColor: 'red',
          marginLeft: orientation!=='icon-content'?PixelScalable(12):0,
          marginRight: orientation==='icon-content'?PixelScalable(12):0,
        }
      ]}>
        {
          (()=>{
            if(icon==='x2-stars')
              return <>
                <ZIcon type="stars" width={PixelScalable(60)} height={PixelScalable(60)} color="#FFFFFF" />
                <ZIcon 
                  type="stars" 
                  width={PixelScalable(14)} 
                  height={PixelScalable(14)}
                  color="#FFFFFF"
                  styleContainer={[
                    {
                      position: 'absolute',
                      right: PixelScalable(5),
                      top: PixelScalable(5),
                      // top: 30,
                      opacity: .7
                    }
                  ]}
                  />
              </>;
            else if(icon==='tornado')
              return <Image source={icon_tornado} style={[
                {
                  width: PixelScalable(60),
                  height: PixelScalable(60),
                  objectFit: 'contain',
                }
              ]} />
            else if(icon==='fire')
              return <Image source={icon_fire} style={[
                {
                  width: PixelScalable(50),
                  height: PixelScalable(50),
                  objectFit: 'contain',
                }
              ]} />
            else if(icon==='king')
              return <View style={[
                {
                  backgroundColor: 'rgba(224, 224, 224, 0.3)',
                  width: orientation==='icon-content-full-width' ? PixelScalable(50) : PixelScalable(80),
                  height: orientation==='icon-content-full-width' ? PixelScalable(50) : PixelScalable(80),
                  marginRight: orientation==='icon-content' || orientation==='icon-content-full-width'? PixelScalable(12) : 0,
                  borderWidth: 1,
                  borderStyle: 'solid',
                  borderColor: '#FFFFFF',
                  borderRadius: PixelScalable(16),
                  alignItems: 'center',
                  justifyContent: 'center'
                }
              ]}>
                <Image source={icon_crown} style={[
                  {
                    width: orientation==='icon-content-full-width'?PixelScalable(30) : PixelScalable(50),
                    height: orientation==='icon-content-full-width'?PixelScalable(25) : PixelScalable(45),
                    objectFit: 'contain',
                  }
                ]} />
              </View>
            return null;
          })()
        }
      </View>;
  }

  return <TouchableOpacity style={[
    {
      marginBottom: PixelScalable(24),
      marginInline: orientation==='icon-content-full-width'? PixelScalable(0 - TScreenContainer.paddingHorizontal) : 'auto',
      width: orientation==='icon-content-full-width'? windowWidth : '100%',
      // backgroundColor: 'black',
      position: 'relative',
    }
  ]}>
    <View style={[
      {
        position: 'absolute',
        left: 0,
        top: 0,
        width: '100%',
        height: '100%',
        borderRadius: orientation==='icon-content-full-width' ? 0 : PixelScalable(20),
        overflow: 'hidden'
      }
    ]}>
      {
        (()=>{
          if(icon==='tornado'){
            return <Image style={[
              {
                position: 'absolute',
                left: 0,
                top: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                // opacity: 0
              }
            ]} source={background_gradient_tornado} />;
          }
          if(icon==='fire'){
            return <Image style={[
              {
                position: 'absolute',
                left: 0,
                top: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                // opacity: 0
              }
            ]} source={background_gradient_fire} />;
          }
          if(icon==='x2-stars' || icon==='king'){
            return <Image style={[
              {
                position: 'absolute',
                left: 0,
                top: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                // opacity: 0
              }
            ]} source={background_gradient_stars} />;
          }
          return null;
        })()
      }
    </View>
    <View style={[
      {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        padding: PixelScalable(18)
      }
    ]}>

      {
        <>
        {orientation==='icon-content' || orientation==='icon-content-full-width'?null:_content()}
        {_icon()}
        {orientation==='icon-content' || orientation==='icon-content-full-width'?_content():null}
        </>  
      }
    </View>
      
  </TouchableOpacity>
}