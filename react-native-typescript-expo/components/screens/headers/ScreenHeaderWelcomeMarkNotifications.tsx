import { Image, Text, TouchableOpacity, View } from "react-native";
import { StyleHeaders } from "../../../assets/styles/StyleHeaders";
import { PixelScalable } from "../../../hooks/Template";
import { PlusJakartaSans_600 } from "../../../hooks/Texts";
import ZButton from "../../buttons/ZButton";
import ZIcon, { ZIconType } from "../../icons/icons";
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from "react";
import { express_post_notifications } from "../../../hooks/express";
import { useGlobalContext } from "../../../context/GlobalContext";

export const demoProfileImage = require('./../../../assets/images/mark-demoprofile.png');

export default function ScreenHeaderWelcomeMarkNotifications(
  {
    titleType,
    iconInsteadProfileImage,
    titleCustomText
  }
    :
    {
      titleType?: "welcome-back" | "full-name",
      iconInsteadProfileImage?: ZIconType,
      titleCustomText?: string
    }
) {

  const {
    getLoggedUser,
    getLoggedUserDetails,
    userDetails
  } = useGlobalContext();

  // console.log("getLoggedUser():", getLoggedUser());

  const navigation = useNavigation();

  const [iHaveUnreadedNotifications, set_iHaveUnreadedNotifications] = useState<boolean>(false);
  const __LoadCountUnreadedNotifications = async () => {
    const result = await express_post_notifications("GetCountNotReadedNotifications", {
      filter_userId: getLoggedUser().uid,
    }, getLoggedUser())
    // console.log("Unreaded notifications result : ", result);
    if (result.totalCount as number > 0) {
      set_iHaveUnreadedNotifications(true);
    }
  }
  useEffect(() => {
    __LoadCountUnreadedNotifications();
  }, []);


  useEffect(() => { }, [userDetails])

  // const [profileImage]
  const ProfileImageDetails = () => {
    // return { source: demoProfileImage };
    if (userDetails !== null && getLoggedUserDetails().profileImageURL !== undefined && getLoggedUserDetails().profileImageURL !== "") {
      return { src: getLoggedUserDetails().profileImageURL };
    }
    return { source: demoProfileImage };
  }

  return <View style={[
    StyleHeaders.mainContainer,
    {}
  ]}>
    <TouchableOpacity
      onPress={() => {

        navigation.navigate(
          'TabSettings',
          {
            screen: 'SettingsProfile',
            params: {
              // search: searchValue
            }
          })

      }}
      style={[
        {
          position: 'relative',
          width: PixelScalable(52),
          height: PixelScalable(52),
          overflow: 'hidden',
          borderRadius: PixelScalable(.5 * 52),
          alignItems: 'center',
          justifyContent: 'center'
          /*borderColor: 'red',
          borderWidth: 1,
          borderStyle: 'solid'*/
        },
        (iconInsteadProfileImage !== undefined ? {
          backgroundColor: '#FFFFFF',
          borderStyle: 'solid',
          borderWidth: 1,
          borderColor: "#E6E6EC"
        } : {})
      ]}>
      {
        iconInsteadProfileImage !== undefined ?
          <ZIcon type={iconInsteadProfileImage} width={PixelScalable(20)} height={PixelScalable(20)} />
          :
          <Image

            {...ProfileImageDetails()}

            style={[
              {
                position: 'absolute',
                left: 0,
                top: 0,
                width: '100%',
                height: '100%'
              }
            ]} />
      }
    </TouchableOpacity>
    <View style={[
      {
        flex: 1,
        paddingHorizontal: PixelScalable(12)
        // alignItems: 'center',
        // justifyContent: 'center'
      }
    ]}>
      {
        titleCustomText !== undefined ?
          <Text style={[
            {
              color: '#32302C',
              fontSize: PixelScalable(18),
              fontFamily: PlusJakartaSans_600
            }
          ]}>{titleCustomText}</Text>
          :
          <Text style={[
            {
              color: '#32302C',
              fontSize: PixelScalable(18),
              fontFamily: PlusJakartaSans_600
            }
          ]}>
            {
              titleType === "full-name"
                ?
                (userDetails !== null && getLoggedUserDetails().FirstName !== '' ? `${getLoggedUserDetails().FirstName} ${getLoggedUserDetails().LastName}` : getLoggedUser().email.split('@')[0])
                :
                `Welcome back, ${(userDetails !== null && getLoggedUserDetails().FirstName !== '' ? `${getLoggedUserDetails().FirstName}` : getLoggedUser().email.split('@')[0])}!`
            }
          </Text>
      }

    </View>
    <View style={[
      {
        width: PixelScalable(52),
        // height: PixelScalable(52),
      }
    ]}>
      <ZButton
        type="button-notification"
        color="outline-light"
        // iconZ="bell-red-circle"
        iconZ={iHaveUnreadedNotifications === true ? "bell-red-circle" : "bell"}
        onPress={() => {

          navigation.navigate(
            'TabNotifications',
            {
              screen: 'NotificationsHome',
              params: {
                // search: searchValue
              }
            });

        }}
      />


    </View>
  </View>
}