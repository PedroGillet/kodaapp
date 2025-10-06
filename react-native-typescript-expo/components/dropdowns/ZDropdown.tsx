import { 
  Image,
  Pressable,
  Text,
  // PixelRatio, 
  TouchableOpacity, TouchableWithoutFeedback, View 
} from "react-native";
import ZIcon, { ZIconType } from "../icons/icons";
import { PixelScalable } from "../../hooks/Template";
import { useState } from "react";

const koda_logo_text = require('./../../assets/images/koda-logo-text.png');

export interface IDropdownItem{
  label: string,
  onClick: ()=>void,
  icon: ZIconType,
  color?: string
}

export default function ZDropdown(
  {
    items,
    iconHamburg,
    iconHamburgOpened,
    kodaDropdown,
    align
  }
  :
  {
    items:IDropdownItem[],
    iconHamburg?: ZIconType,
    iconHamburgOpened?: ZIconType,
    kodaDropdown?: boolean,
    align?: 'right-bottom' | 'center-bottom'
  }
){

  const [isOpened, set_isOpened] = useState<boolean>(false);
  const icon = ():ZIconType=>{
    if(iconHamburg!==undefined && !isOpened)return iconHamburg;
    if(iconHamburgOpened!==undefined && isOpened)return iconHamburgOpened;
    return 'x3-dots-vertical';
  }

  const _hamburg = ()=>{
    if(kodaDropdown)
      return <Pressable 
        
      onPress={()=>{
        set_isOpened(!isOpened)
      }}
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center'
        }
      ]}>
        <Image source={koda_logo_text} style={[
          {
            width: PixelScalable(92.41),
            height: PixelScalable(36),
            marginRight: PixelScalable(8)
          }
        ]} />

        <ZIcon 
          type="chevron" 
          width={PixelScalable(20)} height={PixelScalable(20)}
          style={{
            transformOrigin: 'center'
          }}
          rotateAnimation={isOpened?.5:0}
          // opacityAnimation={isOpened?0:1}
          />

      </Pressable>
    else 
      return <Pressable 
      onPress={()=>{
        set_isOpened( !isOpened );
      }}
      style={[
      {
        width: PixelScalable(52),
        height: PixelScalable(52),
        borderRadius: PixelScalable(.5*52),
        backgroundColor: isOpened===true?'#F5F5F5':'#FFFFFF',
        borderWidth: 1,
        borderColor: '#E6E6EC',
        borderStyle: 'solid',
        alignItems: 'center',
        justifyContent: 'center'
      }
    ]}>
      <ZIcon type={icon()} width={PixelScalable(20)} height={PixelScalable(20)} />
    </Pressable>
  }

  return <View style={[
    {
      position: 'relative'
    }
  ]}>
    
    {_hamburg()}

    <View style={
      [
        {
          position: "absolute",
          right: 0,
          top: '100%',
          paddingTop: PixelScalable(8),
          // height:10
          zIndex: 10,
          display: isOpened?'flex':'none'
        },
        (align==='center-bottom'?{
          right: 'auto',
          left: '50%',
          transform:[{
            translateX: '-50%'
          }]
        }:{})
      ]
    }>
      <View style={[
        {
          width: PixelScalable(204),
          paddingInline: PixelScalable(6),
          paddingBlock: PixelScalable(4),
          // backgroundColor: 'red',
          borderRadius: PixelScalable(14),
          backgroundColor: '#FFFFFF',
          borderWidth: 1,
          borderColor: '#E6E6EC',
          borderStyle: 'solid',

          shadowColor: '#000',     // Shadow color
          shadowOffset: { width: PixelScalable(5), height: PixelScalable(5) }, // Offset (x, y)
          shadowOpacity: 0.1,     // Opacity (0 to 1)
          shadowRadius: PixelScalable(5),         // Blur radius
          // for android for shadow:
          elevation: PixelScalable(5)

        }
      ]}>
        {
          items.map((obj: IDropdownItem, key:number)=>{
            return <TouchableOpacity 
            key={`dropdown-item-${key}`}
            onPress={()=>{
              obj.onClick();
              set_isOpened( false );
            }}  
            style={[
              {
                flexDirection: 'row',
                paddingBlock: PixelScalable(8),
                paddingInline: PixelScalable(8),
                alignItems: 'center'
              }
            ]}>
              <ZIcon 
                type={obj.icon} 
                width={PixelScalable(16)} 
                color={obj.color!==undefined?obj.color: '#32302C'}
                height={PixelScalable(16)} style={[
                {
                  marginRight: PixelScalable(6)
                }
              ]} />
              <Text style={{
                display: 'flex',
                flex: 1,
                // backgroundColor: 'red'
                color: obj.color!==undefined? obj.color: '#32302C',
                fontSize: PixelScalable(14),
                lineHeight: PixelScalable(20)
              }}>{obj.label}</Text>
            </TouchableOpacity>
          })
        }
      </View>
    </View>

  </View>
}