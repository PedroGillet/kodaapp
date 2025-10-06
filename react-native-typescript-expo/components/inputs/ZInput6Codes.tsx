import { Text, TouchableOpacity, View } from "react-native";
import ZInput from "./ZInput";
import { PixelScalable } from "../../hooks/Template";
import { useState } from "react";
import { useNavigation } from "@react-navigation/core";
import { PlusJakartaSans_500 } from "../../hooks/Texts";

export default function ZInput6Codes(){

  const [code, set_code] = useState<string[]>(['', '', '', '', '', '']);
  const [activeInput, set_activeInput] = useState<number>(0);

  const navigation = useNavigation();

  return <View>
    <View style={{
      marginInline: 'auto',
      maxWidth: PixelScalable(400),
      marginBottom: PixelScalable(18)
    }}>
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%'
        
      }}>
        {
          [1,2,3,4,5,6].map((o, key:number)=>{
            return <View key={`input-number-${key}`} style={[
              {
                width: `${(100/6)-3}%`
              }
            ]}>
              <ZInput 
                marginBottom={0} 
                isOnlyOneNumber={true} 
                // valueOut={code[key]} 
                
                />
            </View>
          })
        }
      </View>
    </View>

    <View style={{
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <Text style={[
        {
          marginRight: PixelScalable(10),
          fontSize: PixelScalable(16),
          lineHeight: PixelScalable(24),
          fontFamily: PlusJakartaSans_500,
          color: '#6C6B6E'
        }
      ]}>Didn’t get a code?</Text> 
      <TouchableOpacity onPress={()=>{
        // navigation.navigate('ScanDocument', {screen:'ScanDocumentUploadFirstDocument'});
      }}>
        <Text style={[
          {
            marginRight: PixelScalable(10),
            fontSize: PixelScalable(16),
            lineHeight: PixelScalable(24),
            fontFamily: PlusJakartaSans_500,
            color: '#181818'
          }
        ]}>Resend in 00:14</Text>
      </TouchableOpacity>
    </View>

  </View>
}