//import { Button } from "@rneui/base";
import { PixelScalable } from "../../hooks/Template";
import { PlusJakartaSans_500 } from "../../hooks/Texts";
import {
  // Button, 
  GestureResponderEvent, Image, ImageSourcePropType,
  StyleProp, StyleSheet, Text, TouchableOpacity, View, ViewStyle
} from "react-native";
import ZIcon, { ZIconType } from "../icons/icons";

const the_stars = require('./../../assets/images/stars.png');
const BTN_BORDER_RADIUS: number = PixelScalable(14);
export const BUTTON_HEIGHT = PixelScalable(52);

export const ZButtonColors = {
  primary: 'primary',
  secondary: 'secondary',
  dark: 'dark',
  outline_google_login: 'outline-google-login',
  outline_light: 'outline-light',
  dark_stars: 'dark-stars',
} as const;
export type ZButtonColorType = typeof ZButtonColors[keyof typeof ZButtonColors];
export const ZTextColors = {
  danger: '#D92D20'
} as const;
export type ZTextColorsType = typeof ZTextColors[keyof typeof ZTextColors];

export default function ZButton(
  {
    color,
    colorText,
    marginBottom,
    title,
    iconSource,
    iconZ,
    onPress,
    disabled,
    type = 'button-default',
    style,
    specialType,
    loading
  }
    :
    {
      //color: 'primary' | 'secondary' | 'dark' | 'outline-google-login' | 'outline-light' | 'dark-stars',
      color: ZButtonColorType,
      colorText?: ZTextColorsType,
      marginBottom?: number,
      title?: string,
      iconSource?: ImageSourcePropType,
      iconZ?: ZIconType,
      onPress?: (event?: GestureResponderEvent) => void,
      disabled?: boolean,
      type?: 'button-default' | 'button-notification',
      style?: StyleProp<ViewStyle>,
      specialType?: 'default' | 'robot-find-something',
      loading?: boolean
    }
) {

  const borderRadius = (): number => {
    if (specialType === 'robot-find-something') return PixelScalable(.5 * 56);
    return BTN_BORDER_RADIUS;
  }

  const _ColorsDetails = () => {

    if (color === 'dark' || color === 'dark-stars') {
      return {
        c: colorText !== undefined ? colorText : '#ffffff',
        bg: '#181818', bc: '#181818'
      }
    }
    if (color === 'outline-google-login') {
      return {
        c: colorText !== undefined ? colorText : '#323232',
        bg: '#F5F5F5', bc: '#E6E6EC'
      }
    }
    if (color === 'outline-light') {
      return {
        c: colorText !== undefined ? colorText : '#323232',
        bg: '#FFFFFF', bc: '#E6E6EC'
      }
    }
    return null;
  }

  const ___text = (): string => {
    // return "2";
    return (title !== '' && title !== undefined ? `${title}${loading === true ? '...' : ''}` : '');
  }
  const ___icon = () => {
    if (iconSource !== undefined) return <View style={{
      paddingRight: title !== '' && title !== undefined ? PixelScalable(12) : 0,
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <Image source={iconSource} style={[
        {
          width: PixelScalable(24),
          height: PixelScalable(24),
          // objectFit: 'contain',
          // backgroundColor: 'red',
        }
      ]} />
    </View>;
    if (iconZ !== undefined) {
      return <View style={[
        {

          paddingRight: specialType === 'robot-find-something' ? 0 : PixelScalable(12),
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: specialType === 'robot-find-something' ? '#FFFFFF' : 'transparent',
          width: specialType === 'robot-find-something' ? PixelScalable(40) : 'auto',
          height: specialType === 'robot-find-something' ? PixelScalable(40) : 'auto',
          marginRight: specialType === 'robot-find-something' ? PixelScalable(12) : 0,
          borderRadius: '50%',
          // borderWidth: 1, borderColor: 'red'
        },
        (title === undefined || title === '' ? { paddingRight: 0 } : {})
      ]}>
        <ZIcon
          type={iconZ}
          width={PixelScalable(24)}
          height={PixelScalable(24)}
          color={_ColorsDetails()?.c}
          style={[
            {
            }
          ]}
        />
      </View>;
    }

    return null;
  }

  let iconProps = {};
  if (iconSource !== undefined) {
    iconProps = {
      icon: (
        <View style={{
          paddingRight: title !== '' && title !== undefined ? PixelScalable(12) : 0,
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Image source={iconSource} style={[
            {
              width: PixelScalable(24),
              height: PixelScalable(24),
              // objectFit: 'contain',
              // backgroundColor: 'red',
            }
          ]} />
        </View>
      )
    };
  }
  else if (iconZ !== undefined) {
    iconProps = {
      icon: (
        <View style={[
          {
            paddingRight: specialType === 'robot-find-something' ? 0 : PixelScalable(12),
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: specialType === 'robot-find-something' ? '#FFFFFF' : 'transparent',
            width: specialType === 'robot-find-something' ? PixelScalable(40) : 'auto',
            height: specialType === 'robot-find-something' ? PixelScalable(40) : 'auto',
            marginRight: specialType === 'robot-find-something' ? PixelScalable(12) : 0,
            borderRadius: '50%'
          },
          (title === undefined || title === '' ? { paddingRight: 0 } : {})
        ]}>
          <ZIcon
            type={iconZ}
            width={PixelScalable(24)}
            height={PixelScalable(24)}
            color={_ColorsDetails()?.c}
            style={[
              {
              }
            ]}
          />
        </View>
      )
    };
  }

  return <View style={[
    (marginBottom !== undefined ? { marginBottom: marginBottom } : null),
    {
      position: 'relative',
      // backgroundColor: 'red',
      // width:'100%',
      minWidth: PixelScalable(BUTTON_HEIGHT)
    },
    (style !== undefined ? style : {}),
    (specialType === 'robot-find-something' ? {
      marginBottom: PixelScalable(24)
    } : {})
  ]}>
    {
      // touchable opacity scripts start
    }
    <TouchableOpacity


      disabled={disabled === true}

      onPress={() => {
        if (onPress !== undefined) {
          onPress();
        }
      }}

      style={[

        {
          display: 'flex',
          borderRadius: borderRadius(),
          // padding: PixelScalable(14),
          borderStyle: 'solid',
          borderWidth: 1,
          // borderColor: 'red'
          // height: 100
          height: (() => {
            if (specialType === 'robot-find-something') return PixelScalable(56);
            return PixelScalable(BUTTON_HEIGHT);
          })(),
          // flexDirection: 'row',
          // flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',

        },
        (_ColorsDetails() !== null ? { backgroundColor: _ColorsDetails()?.bg } : null),
        (_ColorsDetails() !== null ? { borderColor: disabled !== true ? _ColorsDetails()?.bc : 'rgba(24, 24, 24, .2)' } : null),
        (
          type === 'button-notification'
            // || ( (title===undefined || title==="") && iconZ!==undefined )
            ? {
              padding: 0,
              width: PixelScalable(BUTTON_HEIGHT),
              height: PixelScalable(BUTTON_HEIGHT),
              borderRadius: '50%',
              alignItems: 'center',
              justifyContent: 'center'
            } : {}),

        {
          // when notifications button make them circles :)
          borderRadius: type === "button-notification"
            ?
            '50%'
            :
            borderRadius()
        },
        (disabled === true ? [
          {
            opacity: .7
          },
          (_ColorsDetails() !== null ? { backgroundColor: _ColorsDetails()?.bg } : null),
          (_ColorsDetails() !== null ? { borderColor: disabled !== true ? _ColorsDetails()?.bc : 'rgba(24, 24, 24, .2)' } : null)
        ] : {})
      ]}

    >
      <View style={[
        {
          width: '100%',
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
        }
      ]}>
        {___icon()}

        {
          ___text() !== "" ?
            <Text style={[

              {
                fontSize: PixelScalable(16),
                // lineHeight: PixelScalable(24),
                lineHeight: PixelScalable(18),
                fontFamily: PlusJakartaSans_500
              },
              (_ColorsDetails() !== null ? { color: _ColorsDetails()?.c, } : {}),
              (specialType === 'robot-find-something' ? {
                fontFamily: PlusJakartaSans_500,
                fontSize: PixelScalable(14)
              } : {})

            ]}>{___text()}</Text> :
            null
        }
      </View>
    </TouchableOpacity>


    {
      // touchable opacity scripts end
    }
    {
      // button scripts start
    }
    {/*<Button


      // icon={}

      disabled={disabled === true} // ok

      onPress={onPress} // ok

      title={title !== '' && title !== undefined ? `${title}${loading === true ? '...' : ''}` : ''}
      // color={''}

      containerStyle={[
        {
          // done
          // padding: PixelScalable(14),
          // alignItems: 'center',
          // justifyContent: 'center',
          // backgroundColor: 'red',
          borderRadius: type === "button-notification"
            ?
            '50%'
            :
            borderRadius()
        }
      ]} // okay
      style={[
        {
          // padding: PixelScalable(14)
          // marginBottom: PixelScalable(16)
          // width: '100%'
        },

      ]}
      disabledStyle={[
        // added
        {
          opacity: .7
        },
        (_ColorsDetails() !== null ? { backgroundColor: _ColorsDetails()?.bg } : null),
        (_ColorsDetails() !== null ? { borderColor: disabled !== true ? _ColorsDetails()?.bc : 'rgba(24, 24, 24, .2)' } : null)
      ]} // ok
      buttonStyle={[
        {
          borderRadius: borderRadius(),
          padding: PixelScalable(14),
          borderStyle: 'solid',
          borderWidth: 1,
          // borderColor: 'red'
          // height: 100
          height: (() => {
            if (specialType === 'robot-find-something') return PixelScalable(56);
            return PixelScalable(BUTTON_HEIGHT);
          })(),
          alignItems: 'center',

        },
        (_ColorsDetails() !== null ? { backgroundColor: _ColorsDetails()?.bg } : null),
        (_ColorsDetails() !== null ? { borderColor: disabled !== true ? _ColorsDetails()?.bc : 'rgba(24, 24, 24, .2)' } : null),
        (
          type === 'button-notification'
            // || ( (title===undefined || title==="") && iconZ!==undefined )
            ? {
              padding: 0,
              width: PixelScalable(BUTTON_HEIGHT),
              height: PixelScalable(BUTTON_HEIGHT),
              borderRadius: '50%',
              alignItems: 'center',
              justifyContent: 'center'
            } : {})
      ]} // okay
      titleStyle={[
        {
          fontSize: PixelScalable(16),
          // lineHeight: PixelScalable(24),
          lineHeight: PixelScalable(18),
          fontFamily: PlusJakartaSans_500
        },
        (_ColorsDetails() !== null ? { color: _ColorsDetails()?.c, } : {}),
        (specialType === 'robot-find-something' ? {
          fontFamily: PlusJakartaSans_500,
          fontSize: PixelScalable(14)
        } : {})
      ]} // okay
      // icon=""
      {...iconProps}
    />*/}
    {
      // button scripts end
    }

    {
      color === 'dark-stars' ?
        <View style={[
          {
            position: 'absolute',
            borderRadius: BTN_BORDER_RADIUS,
            overflow: 'hidden',
            left: 0,
            top: 0,
            width: '100%',
            height: '100%',
            // borderWidth: 3, borderColor: 'red', borderStyle: 'solid',
            pointerEvents: 'none'
          }
        ]}>
          <Image source={the_stars} style={[
            StyleSheetButtons.dark_color_stars
          ]} />
          <Image source={the_stars} style={[
            StyleSheetButtons.dark_color_stars,
            {
              left: "auto",
              right: 0,
              top: 0
            }
          ]} />
        </View>
        :
        null
    }
    {
      loading === true
        ?
        <View style={[
          {
            position: 'absolute',
            left: 0,
            top: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(255, 255, 255, .1)',
            borderRadius: borderRadius(),
            alignItems: 'center',
            justifyContent: 'center',
          }
        ]}>
          {
            // this will be the preloader
            // the designer should provide some 
          }
          {
            // <ZIcon type="icon-robot" width={PixelScalable(20)} height={PixelScalable(20)} />
          }
        </View>
        :
        null
    }
  </View>
}

export const StyleSheetButtons = StyleSheet.create({
  dark_color_stars: {
    pointerEvents: 'none',
    position: 'absolute',
    top: PixelScalable(9),
    left: 0 - PixelScalable(14),
    width: PixelScalable(164),
    height: PixelScalable(58),
    // borderWidth: 3, borderColor: 'red', borderStyle: 'solid'
  }
});