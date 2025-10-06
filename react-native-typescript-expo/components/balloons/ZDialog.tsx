// parent must be relative
import { Dimensions, StyleProp, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from "react-native";
import { PixelScalable, TScreenContainer } from "../../hooks/Template";
import CirclesIcon, { ZCirclesIconColorType } from "../icons/CirclesIcon";
import ZIcon, { ZIconType } from "../icons/icons";
import { PlusJakartaSans_500, PlusJakartaSans_700 } from "../../hooks/Texts";
import ZButton, { ZButtonColorType, ZTextColorsType } from "../buttons/ZButton";
import { useEffect } from "react";

export interface IZDialogButton {
  label: string,
  onPress: () => void,
  color: ZButtonColorType,
  colorText?: ZTextColorsType
}



export default function ZDialog(
  {
    position,
    style,
    circlesIconColor,
    iconType,
    buttonsDetails,
    show,
    showF,
    question
  }
    :
    {
      position: 'top' | 'bottom',
      style?: StyleProp<ViewStyle>,
      circlesIconColor: ZCirclesIconColorType,
      iconType: ZIconType,
      buttonsDetails: IZDialogButton[],
      show: boolean,
      showF: (v: boolean) => void,
      question: React.ReactNode
    }
) {

  const {
    width: windowWidth
  } = Dimensions.get('window');

  useEffect(() => {
  }, [show]);

  if (show !== true) return null;

  return <View style={[
    /*{
      position: "absolute",
      left: TScreenContainer.paddingHorizontal,
      top: position==='top' ? PixelScalable(25) : 'auto',
      bottom: position==='bottom' ? PixelScalable(25) : 'auto',
      width: PixelScalable( windowWidth - 2*TScreenContainer.paddingHorizontal ),
      backgroundColor: '#FFFFFF',
      borderStyle: 'solid',
      borderWidth: 1,
      borderColor: '#E6E6EC',
      zIndex: 10,
      borderRadius: PixelScalable(14),
      paddingBlock: PixelScalable(18),
      overflow: 'hidden'
    },*/
    ZDialogStyles.mainContainer,
    {
      width: PixelScalable(windowWidth - 2 * TScreenContainer.paddingHorizontal),
      top: position === 'top' ? PixelScalable(25) : 'auto',
      bottom: position === 'bottom' ? PixelScalable(25) : 'auto',
      left: TScreenContainer.paddingHorizontal,
    },
    (style !== undefined ? style : {}),
  ]}>

    {
      // heading start
    }
    <View style={{
      paddingInline: PixelScalable(18)
    }}>
      <View style={[
        {
          marginInline: 'auto',
          width: '100%',
          maxWidth: PixelScalable(304),
          // backgroundColor: 'red'
        }
      ]}>
        <View style={[
          {
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: PixelScalable(12)
          }
        ]}>
          <CirclesIcon size="44" iconType={iconType} colorType={circlesIconColor} />
        </View>
        <View>
          {question}
        </View>
      </View>
    </View>
    {
      // heading end
    }

    <View style={[
      /*{
        width: '100%',
        borderColor: 'transparent',
        borderBottomColor: '#E6E6EC',
        // height: 100,
        // backgroundColor: 'red',
        borderWidth: 1,
        borderStyle: 'solid',
        marginBlock: PixelScalable(18)
      }*/
      ZDialogStyles.divider
    ]} />


    <View style={[
      {
        paddingInline: PixelScalable(18)
      }
    ]}>
      {
        buttonsDetails.map((btnDet: IZDialogButton, key: number) => {
          return <ZButton
            key={`dialog-button-${key}`}
            color={btnDet.color}
            colorText={btnDet.colorText !== undefined ? btnDet.colorText : undefined}
            title={btnDet.label} onPress={() => {
              btnDet.onPress()
            }}
            style={{
              marginBottom: PixelScalable(8)
            }}
          />
        })
      }
      <ZButton title="Cancel" color="outline-google-login" onPress={() => {
        showF(false)
      }} />
    </View>

    <TouchableOpacity
      onPress={() => {
        showF(false)
      }}
      style={[
        /*{
          position: 'absolute',
          top: PixelScalable(12),
          right: PixelScalable(12),
          width: PixelScalable(30),
          height: PixelScalable(30),
          borderRadius: PixelScalable(.5*30),
          backgroundColor: '#FFFFFF',
          borderWidth: 1,
          borderColor: '#E6E6EC',
          borderStyle: 'solid',
          alignItems: 'center',
          justifyContent: 'center'
        }*/
        ZDialogStyles.closeButton
      ]}>
      <ZIcon type="x-close" width={PixelScalable(18)} height={PixelScalable(18)} />
    </TouchableOpacity>

  </View>
}

export const ZDialogStyles = StyleSheet.create({
  mainContainer: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#E6E6EC',
    zIndex: 10,
    borderRadius: PixelScalable(14),
    paddingBlock: PixelScalable(18),
    overflow: 'hidden'
  },
  closeButton: {
    position: 'absolute',
    top: PixelScalable(12),
    right: PixelScalable(12),
    width: PixelScalable(30),
    height: PixelScalable(30),
    borderRadius: PixelScalable(.5 * 30),
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6E6EC',
    borderStyle: 'solid',
    alignItems: 'center',
    justifyContent: 'center'
  },
  divider: {
    width: '100%',
    borderColor: 'transparent',
    borderBottomColor: '#E6E6EC',
    // height: 100,
    // backgroundColor: 'red',
    borderWidth: 1,
    borderStyle: 'solid',
    marginBlock: PixelScalable(18)
  },
  headingText: {
    fontSize: PixelScalable(16),
    lineHeight: PixelScalable(24),
    fontFamily: PlusJakartaSans_500,
    color: '#32302C',
    textAlign: 'center'
  }
});