import { PixelScalable } from "../../hooks/Template"
import { PlusJakartaSans_500 } from "../../hooks/Texts"
import { StyleProp, Text, TouchableOpacity, View, ViewStyle } from "react-native"
import ZIcon from "../icons/icons"



const ___iconCBChecked = (
  {
    checked,
    // label
  }: {
    checked: boolean,
    // label?: string
  }) => {
  return <View style={[
    {
      width: PixelScalable(20),
      height: PixelScalable(20),
      // backgroundColor: checked?"#181818":"#F5F5F5",
      backgroundColor: "#F5F5F5",
      borderWidth: 1,
      borderStyle: 'solid',
      borderColor: checked ? '#181818' : '#E6E6EC',
      borderRadius: PixelScalable(6),
      alignItems: 'center',
      justifyContent: 'center',
      // margin: 0
    }
  ]}>

    {
      checked === true ?
        <ZIcon type="check" width={PixelScalable(14)} height={PixelScalable(14)} color="#181818" />
        :
        null
    }
  </View>
}

export default function ZCheckbox(
  {
    checked,
    set_checked,
    label,
    style
  }
    :
    {
      checked: boolean,
      set_checked: (v: boolean) => void,
      label?: string,
      style?: StyleProp<ViewStyle>
    }
) {


  return <TouchableOpacity
    onPress={() => {
      set_checked(!checked)
    }}
    style={[
      {
        flexDirection: 'row',
        alignItems: 'center'
      },
      (style !== undefined ? style : {})
    ]}>
    {
      <___iconCBChecked checked={checked} />
    }
    {
      label !== undefined ?
        <Text style={[{
          fontSize: PixelScalable(16),
          // lineHeight: PixelScalable(24),
          lineHeight: PixelScalable(16),
          fontFamily: PlusJakartaSans_500,
          color: '#32302C',
          margin: 0,
          padding: 0,
          marginLeft: PixelScalable(8)
        }]}>{label}</Text>
        :
        null
    }
  </TouchableOpacity>
  /*return <CheckBox 
          checked={checked} 
          onPress={()=>{
            // set_rememberFor30days(!rememberFor30days)
            set_checked(!checked)
          }}
          
          title={label!==undefined?label:''}
          textStyle={[
            {
              fontSize: PixelScalable(16),
              // lineHeight: PixelScalable(24),
              lineHeight: PixelScalable(16),
              fontFamily: PlusJakartaSans_500,
              color: '#32302C',
              margin: 0,
              padding: 0,
              // backgroundColor: 'red'
              // display: label===undefined?'none': 'contents'
            }
          ]}
          wrapperStyle={[
            {
              padding: 0,
              margin: 0,
              // backgroundColor: 'red'
            }
          ]}
          containerStyle={[
            {
              padding: 0,
              margin: 0,
              // backgroundColor: 'red'
            }
          ]}
          style={[
            {
              padding: 0,
              margin: 0,
              // backgroundColor: 'red'
            }
          ]}
          checkedIcon={<___iconCBChecked checked={true} />}
          uncheckedIcon={<___iconCBChecked checked={false} />}
          
          />*/

}