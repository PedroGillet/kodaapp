/*import {
  // color, 
  Input
} from "@rneui/base";*/
import {
  // NativeSyntheticEvent, 
  StyleProp, StyleSheet, Text,
  TextInput,
  // TextInputChangeEventData, 
  TouchableOpacity, View, ViewStyle
} from "react-native";
import { PixelScalable } from "../../hooks/Template";
import { PlusJakartaSans_400, PlusJakartaSans_600 } from "../../hooks/Texts";
import { useState } from "react";
import ZIcon, { ZIconType } from "../icons/icons";

export default function ZInput(
  {
    marginBottom,
    placeholder,
    isPassword,
    isEmail,
    isPhoneNumber,
    label,
    labelRight,
    isOnlyAText,
    valueOut,
    valueOutSet,
    isOnlyOneNumber,
    icon,
    rounded,
    style,
    inputContainerStyle,
    inputStyle,
    onFocus,
    onBlur,
    multiline,
    errorMessage,
    readOnly
  }
    :
    {
      marginBottom?: number,
      placeholder?: string,
      isPassword?: boolean,
      isEmail?: boolean,
      isPhoneNumber?: boolean,
      label?: string,
      labelRight?: string,
      isOnlyAText?: boolean,
      valueOut?: string,
      valueOutSet?: (s: string) => void
      isOnlyOneNumber?: boolean,
      icon?: ZIconType,
      rounded?: boolean,
      style?: StyleProp<ViewStyle>,
      inputContainerStyle?: StyleProp<ViewStyle>,
      inputStyle?: StyleProp<ViewStyle>
      onFocus?: () => void,
      onBlur?: () => void,
      multiline?: boolean,
      errorMessage?: string,
      readOnly?: boolean
    }
) {


  const [passwordIsVisible, set_passwordIsVisible] = useState<boolean>(false);

  const _iconsRightActions = () => {
    if (isPassword === true) {
      return <TouchableOpacity style={[
        {
          paddingHorizontal: PixelScalable(18),
          paddingVertical: PixelScalable(5),
          // backgroundColor: 'red'
          position: 'absolute',
          right: 0,
          top: '50%',
          transform: [{
            translateY: '-50%'
          }]
        }
      ]} onPress={() => {
        set_passwordIsVisible(!passwordIsVisible)
      }}>
        {
          errorMessage !== undefined && errorMessage !== "" ?
            <ZIcon color="#D92D20" type="alert-circle" width={PixelScalable(20)} height={PixelScalable(20)} />
            :
            <ZIcon type="eye-password-line" width={PixelScalable(20)} height={PixelScalable(20)} />
        }
      </TouchableOpacity>;
    }
    return null;
  }

  let PasswordProps = {}
  /*let PasswordIconProps = {};
  if (isPassword === true) {
    PasswordProps = {
      secureTextEntry: true
    };

    PasswordIconProps = {
      rightIcon: <TouchableOpacity style={[
        {
          paddingHorizontal: PixelScalable(18),
          paddingVertical: PixelScalable(5),
          // backgroundColor: 'red'
        }
      ]} onPress={() => {
        set_passwordIsVisible(!passwordIsVisible)
      }}>
        {
          errorMessage !== undefined && errorMessage !== "" ?
            <ZIcon color="#D92D20" type="alert-circle" width={PixelScalable(20)} height={PixelScalable(20)} />
            :
            <ZIcon type="eye-password-line" width={PixelScalable(20)} height={PixelScalable(20)} />
        }
      </TouchableOpacity>
    }
  }*/
  if (isPassword === true) {
    PasswordProps = {
      secureTextEntry: true
    };
  }
  if (isPassword && passwordIsVisible) {
    PasswordProps = {
      secureTextEntry: false,
      keyboardType: "visible-password"
    };
  }
  let EmailProps = {};
  if (isEmail === true) {
    EmailProps = {
      keyboardType: "email-address"
    }
  }

  let PhoneNumberProps = {};
  if (isPhoneNumber === true) {
    PhoneNumberProps = {
      keyboardType: "phone-pad",
    };
  }

  let ValueOutProps = {};
  if (valueOut !== undefined) {
    ValueOutProps = {
      value: valueOut
    }
  }
  let isOnlyATextProps = {};
  if (isOnlyAText === true) {
    isOnlyATextProps = {
      disabled: true
    };
  }

  let isOnlyOneNumberProps = {};
  if (isOnlyOneNumber === true) {
    isOnlyOneNumberProps = {
      keyboardType: "number-pad",
      maxLength: 1,
      // caretHidden: true
    };
  }

  let MultilineProps = {};
  if (multiline === true) {
    MultilineProps = {
      multiline: true
    }
  }

  let ErroInputHolderStyle = {};
  if (errorMessage !== undefined && errorMessage !== "") {
    ErroInputHolderStyle = {
      borderColor: "rgba(217, 45, 32, 0.4)",
      // color:
      // opacity: .1
    }
  }

  return <View style={[
    {
      marginBottom: PixelScalable(marginBottom !== undefined ? marginBottom : 20),
      position: 'relative'
    },
    (style !== undefined ? style : {})
  ]}>

    {
      icon !== undefined ?
        <View style={[
          {
            alignItems: 'flex-end',
            justifyContent: 'center',
            position: 'absolute',
            left: 0,
            top: 0,
            width: PixelScalable(44),
            height: '100%',
            zIndex: 3,
            paddingRight: PixelScalable(8)
            // backgroundColor: 'yellow'
          }
        ]}>
          <ZIcon type="search" width={PixelScalable(24)} height={PixelScalable(24)} />
        </View>
        : null
    }

    {
      (label !== undefined && label !== "")
        ||
        (labelRight !== undefined && labelRight !== "")
        ?
        <View style={{
          flexDirection: 'row',
          alignItems: 'flex-start',
          justifyContent: 'space-between'
        }}>

          {
            label !== undefined && label !== ""
              ?
              <Text style={[
                StyleForZInput.label
              ]}>{label}</Text>
              :
              null
          }
          {
            labelRight !== undefined && labelRight !== ""
              ?
              <Text style={[
                StyleForZInput.label
              ]}>{labelRight}</Text>
              :
              null
          }

        </View>
        :
        null
    }

    {
      // new input start
    }
    <View style={[
      {
        margin: 0,
        padding: 0,
        // borderBottomWidth: 0
        borderWidth: 1,
        borderColor: '#E6E6EC',
        borderStyle: 'solid',
        backgroundColor: '#F5F5F5',
        borderRadius: rounded === true ? PixelScalable(26) : PixelScalable(14),
        position: 'relative'
      },
      (isOnlyAText === true ? {
        backgroundColor: '#FFFFFF',
        borderColor: '#FFFFFF'
      } : null),
      (inputContainerStyle !== undefined ? inputContainerStyle : {}),
      (ErroInputHolderStyle)
    ]}>
      <TextInput
        placeholder={placeholder !== undefined ? placeholder : ''}
        caretHidden={readOnly === true}
        editable={readOnly !== true && isOnlyAText !== true}
        /*style={[
          {
            padding: 0,
          },
          (icon !== undefined ? { paddingLeft: PixelScalable(44) } : {}),
        ]}*/
        style={[
          {
            width: '100%',
            fontSize: PixelScalable(16),
            // lineHeight: PixelScalable(24),
            paddingVertical: PixelScalable(14),
            paddingHorizontal: isOnlyOneNumber === true ? 0 : PixelScalable(18),
            color: '#32302C',
            fontFamily: PlusJakartaSans_400,
            textAlign: isOnlyOneNumber === true ? 'center' : 'left'
          },
          (inputStyle !== undefined ? inputStyle : {}),
          (isOnlyAText === true ? { color: '#32302C', opacity: 1 } : {})
        ]}
        placeholderTextColor={'#6C6B6E'}
        onChangeText={(s: string) => {
          if (valueOutSet !== undefined)
            valueOutSet(s);
        }}
        onFocus={() => {
          if (onFocus !== undefined) {
            onFocus();
          }
        }}
        onBlur={() => {
          if (onBlur !== undefined) {
            onBlur();
          }
        }}
        {...MultilineProps}
        {...EmailProps}
        {...PasswordProps}
        {...PhoneNumberProps}
        {...ValueOutProps}
        {...isOnlyOneNumberProps}
      // secureTextEntry={isPassword === true && !passwordIsVisible}

      />

      {
        _iconsRightActions()
      }

    </View>
    {
      // new input ends
    }

    {
      // input start
      /*
    }
    <Input
      // keyboardType="phone-pad"
      placeholder={placeholder !== undefined ? placeholder : ''}
      caretHidden={readOnly === true}
      editable={readOnly !== true}
      style={[
        {
          padding: 0,
        },
        (icon !== undefined ? { paddingLeft: PixelScalable(44) } : {}),
      ]}
      placeholderTextColor={'#6C6B6E'}

      onChangeText={(s: string) => {
        if (valueOutSet !== undefined)
          valueOutSet(s);
      }}
      onFocus={() => {
        if (onFocus !== undefined) {
          onFocus();
        }
      }}
      onBlur={() => {
        if (onBlur !== undefined) {
          onBlur();
        }
      }}
      // caretHidden={true}
      // keyboardType="numeric"
      // multiline={true}
      {...MultilineProps}
      {...EmailProps}
      {...PasswordProps}
      {...PhoneNumberProps}
      {...ValueOutProps}
      {...isOnlyATextProps}
      {...isOnlyOneNumberProps}
      // autoFocus={true}
      // maxLength={}
      // keyboardType="name-phone-pad"
      disabledInputStyle={[
        (isOnlyAText === true ? { color: '#32302C', opacity: 1 } : {})
      ]}
      containerStyle={[
        {
          padding: 0,
          margin: 0,
          borderBottomWidth: 0,
          paddingHorizontal: 0,
          marginHorizontal: 0
        }

      ]}
      inputContainerStyle={
        [
          {
            margin: 0,
            padding: 0,
            // borderBottomWidth: 0
            borderWidth: 1,
            borderColor: '#E6E6EC',
            borderStyle: 'solid',
            backgroundColor: '#F5F5F5',
            borderRadius: rounded === true ? PixelScalable(26) : PixelScalable(14)
          },
          (isOnlyAText === true ? {
            backgroundColor: '#FFFFFF',
            borderColor: '#FFFFFF'
          } : null),
          (inputContainerStyle !== undefined ? inputContainerStyle : {}),
          (ErroInputHolderStyle)
        ]
      }
      inputStyle={[
        {
          fontSize: PixelScalable(16),
          // lineHeight: PixelScalable(24),
          paddingVertical: PixelScalable(14),
          paddingHorizontal: isOnlyOneNumber === true ? 0 : PixelScalable(18),
          color: '#32302C',
          fontFamily: PlusJakartaSans_400,
          textAlign: isOnlyOneNumber === true ? 'center' : 'left'
        },
        (inputStyle !== undefined ? inputStyle : {})
      ]}
      leftIconContainerStyle={[
        {
          // display: 'none'
        }
      ]}
      labelStyle={[
        {
          display: 'none'
        }
      ]}
      errorStyle={[
        {
          display: 'none'
        }
      ]}

      {...PasswordIconProps}



    />

    {
    */
      // input end
    }

    {
      errorMessage !== undefined && errorMessage !== '' ?
        <>
          <Text style={[
            {
              width: '100%',
              marginTop: PixelScalable(6),
              fontSize: PixelScalable(14),
              lineHeight: PixelScalable(20),
              color: "#D92D20",
              fontFamily: PlusJakartaSans_600
            }
          ]}>{errorMessage}</Text>
        </>
        :
        null
    }
  </View>
}


const StyleForZInput = StyleSheet.create({
  label: {
    marginBottom: PixelScalable(6),
    fontSize: PixelScalable(14),
    lineHeight: PixelScalable(20),
    fontFamily: PlusJakartaSans_600,
    color: '#32302C'
  }
});