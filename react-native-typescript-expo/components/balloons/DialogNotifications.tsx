import { Dimensions, Text, TouchableOpacity, View } from "react-native";
import { PixelScalable, TScreenContainer } from "../../hooks/Template";
import ZButton from "../buttons/ZButton";
import { PlusJakartaSans_500, PlusJakartaSans_700 } from "../../hooks/Texts";
import ZIcon from "../icons/icons";
import { useState } from "react";

import { useNavigation } from '@react-navigation/native';

export default function DialogNotifications(){

  const { width: WindowWidth } = Dimensions.get('window');
  const [visible, set_visible] = useState<boolean>(false);

  const navigation = useNavigation();


  if(visible===false)return null;

  return <View style={[
    {
      position: 'absolute',
      left: TScreenContainer.paddingHorizontal - 2,
      width: WindowWidth - 2*TScreenContainer.paddingHorizontal + 2*2,
      bottom: '100%',
      paddingBottom: PixelScalable(9)
    }
  ]}>
    <View style={[
      {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderStyle: 'solid',
        borderColor: "#E6E6EC",
        padding: PixelScalable(18),
        borderRadius: PixelScalable(14)
      }
    ]}>

      {
        // header start
      }
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: PixelScalable(18)
      }}>
        <View style={[
          {
            width: PixelScalable(30),
            height: PixelScalable(30),
            marginRight: PixelScalable(6)
          }
        ]} />
        <View style={[
          {
            flex: 1
          }
        ]}>
          <Text style={[
            {
              textAlign: 'center',
              color: "#32302C",
              fontFamily: PlusJakartaSans_700,
              fontSize: PixelScalable(16),
              lineHeight: PixelScalable(24)
            }
          ]}>Notifications</Text>
        </View>
        <TouchableOpacity onPress={()=>{
          set_visible( false );
        }} style={[
          {
            width: PixelScalable(30),
            height: PixelScalable(30),
            marginLeft: PixelScalable(6),
            borderRadius: PixelScalable(.5*30),
            backgroundColor: "#FFFFFF",
            borderColor: "#E6E6EC",
            borderWidth: 1,
            borderStyle: "solid",
            justifyContent: "center",
            alignItems: 'center'
          }
        ]} >
          <ZIcon 
            type="x-close" 
            color="#32302C" 
            width={PixelScalable(18)} 
            height={PixelScalable(18)} 
            // style={{backgroundColor: 'red'}}
            />
        </TouchableOpacity>
      </View>
      {
        // header ends
      }

      <View style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#F5F5F5',
          borderWidth: 1,
          borderColor: '#E6E6EC',
          borderStyle: 'solid',
          padding: PixelScalable(14),
          borderRadius: PixelScalable(18)
        }
      ]}>
        <View style={[
          {
            width: PixelScalable(52),
            marginRight: PixelScalable(12)
          }
        ]}>
          <ZIcon type="box-moon" width={PixelScalable(52)} height={PixelScalable(52)} />
        </View>
        <View style={[
          {
            flex: 1,

          }
        ]}>
          <Text style={[
            {
              color: '#000000',
              fontSize: PixelScalable(16),
              lineHeight: PixelScalable(24),
              fontFamily: PlusJakartaSans_700,
              marginBottom: PixelScalable(8)
            }
          ]}>Stay updated!</Text>
          <Text style={[
            {
              fontFamily: PlusJakartaSans_500,
              fontSize: PixelScalable(14),
              lineHeight: PixelScalable(1.4*14),
              color: '#6C6B6E'
            }
          ]}>Allow notifications and get updates.</Text>
        </View>
      </View>


      <View style={[
        {
          borderBottomColor: '#E6E6EC',
          borderBottomWidth: 1,
          borderStyle: 'solid',
          marginBlock: PixelScalable(18),
          position: 'relative',
          left: PixelScalable(-18),
          width: WindowWidth - 2*TScreenContainer.paddingHorizontal
        }
      ]} />

      <ZButton color="dark" title="Allow notifications" onPress={()=>{
        set_visible( false );
      }} />

    </View>
  </View>
}