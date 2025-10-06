import { Text, TouchableOpacity, View } from "react-native";
import { PixelScalable } from "../../hooks/Template";
import { Image } from "react-native";
import { demoProfileImage } from "../screens/headers/ScreenHeaderWelcomeMarkNotifications";
import ZIcon from "../icons/icons";
import { PlusJakartaSans_500, PlusJakartaSans_600 } from "../../hooks/Texts";
import { useGlobalContext } from "../../context/GlobalContext";

export default function ZButtonProfile(
  {
    onPress
  }
    :
    {
      onPress?: () => void
    }
) {

  const {
    getLoggedUser,
    getLoggedUserDetails
  } = useGlobalContext();

  return <TouchableOpacity onPress={() => {
    if (onPress !== undefined) {
      onPress();
    }
  }} style={[
    {
      padding: PixelScalable(18),
      backgroundColor: '#F5F5F5',
      borderWidth: 1,
      borderStyle: 'solid',
      borderColor: '#E6E6EC',
      borderRadius: PixelScalable(20),
      marginBottom: PixelScalable(20),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center'
      // width: PixelScalable(52),
      // height: PixelScalable(52),
    }
  ]}>

    {
      // icon start
    }
    <View style={[
      {
        position: 'relative',
        width: PixelScalable(52),
        height: PixelScalable(52),
        marginRight: PixelScalable(16)
      }
    ]}>
      <View style={[
        {
          width: PixelScalable(52),
          height: PixelScalable(52),
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
          borderRadius: PixelScalable(.5 * 52)
        }
      ]}>
        {
          getLoggedUserDetails().profileImageURL.indexOf('https') !== -1 ?
            <Image src={getLoggedUserDetails().profileImageURL} style={[
              {
                objectFit: 'cover',
                position: 'absolute',
                left: 0,
                top: 0,
                width: '100%',
                height: '100%'
              }
            ]} />
            :
            <Image source={demoProfileImage} style={[
              {
                objectFit: 'cover',
                position: 'absolute',
                left: 0,
                top: 0,
                width: '100%',
                height: '100%'
              }
            ]} />
        }
      </View>
      <View style={[
        {
          width: PixelScalable(24),
          height: PixelScalable(24),
          borderRadius: PixelScalable(.5 * 24),
          backgroundColor: '#171717',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'absolute',
          right: PixelScalable(0 - 4),
          bottom: 0
        }
      ]}>
        <ZIcon type="plus" color="#FFFFFF" width={PixelScalable(14)} height={PixelScalable(14)} />
      </View>
    </View>
    {
      // icon end
    }


    {
      // text start
    }
    <View style={[
      {
        flex: 1,
        // backgroundColor: 'red'
      }
    ]}>
      <Text style={[
        {
          marginBottom: PixelScalable(4),
          fontSize: PixelScalable(18),
          lineHeight: PixelScalable(1.4 * 18),
          color: "#32302C",
          fontFamily: PlusJakartaSans_600
        }
      ]}>{
          getLoggedUserDetails().FirstName !== ''
            && getLoggedUserDetails().LastName !== ''
            && getLoggedUserDetails().FirstName !== undefined
            && getLoggedUserDetails().LastName !== undefined
            ? `${getLoggedUserDetails().FirstName} ${getLoggedUserDetails().LastName}` : getLoggedUser().email.split('@')[0]
        }</Text>
      <Text style={[
        {
          color: "#6C6B6E",
          fontFamily: PlusJakartaSans_500,
          fontSize: PixelScalable(14),
          lineHeight: PixelScalable(1.1 * 14)
        }
      ]}>{getLoggedUser().email}</Text>
    </View>
    {
      // text end
    }

  </TouchableOpacity>
}