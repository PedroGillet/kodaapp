import { Image, PixelRatio, TouchableOpacity, View } from "react-native";
import ScreenHeaderTitleBack from "../../components/screens/headers/ScreenHeaderTitleBack";
import ScreenContainer from "../../components/screens/ScreenContainer";
import { PixelScalable } from "../../hooks/Template";
import { demoProfileImage } from "../../components/screens/headers/ScreenHeaderWelcomeMarkNotifications";
import ZIcon from "../../components/icons/icons";
import ZInput from "../../components/inputs/ZInput";
import FooterSubmitButtons from "../../components/screens/footers/FooterSubmitButtons";
import ZButton from "../../components/buttons/ZButton";
import { useGlobalContext } from "../../context/GlobalContext";
import { useEffect, useState } from "react";
import { express_post_users } from "../../hooks/express";

import * as ImagePicker from 'expo-image-picker';
import NotificationAfterAction from "../../components/balloons/NotificationAfterAction";
import NotificationAfterActionGroup from "../../components/balloons/NotificationAfterActionGroup";
import { ENotificationType, INotification } from "../../interface/Notifications";

export default function ScreenSettingsProfile() {

  const {
    getLoggedUser,
    getLoggedUserDetails,
    userDetails,
    LoadTheUserDetails
  } = useGlobalContext();

  const [firstName, set_firstName] = useState<string>("");
  const [lastName, set_lastName] = useState<string>("");
  const [phoneNumber, set_phoneNumber] = useState<string>("");
  const [profileImageURL, set_profileImageURL] = useState<string>("");
  const [profilePhotoProps, set_profilePhotoProps] = useState<any>({});


  /**
   * {...(userDetails !== null && userDetails.profileImageURL !== '' && userDetails.profileImageURL !== undefined ? { src: userDetails.profileImageURL } : {source:{demoProfileImage} })}
   */


  useEffect(() => {

    if (userDetails !== undefined && userDetails !== null) {

      set_firstName(getLoggedUserDetails().FirstName);
      set_lastName(getLoggedUserDetails().LastName);
      set_phoneNumber(getLoggedUserDetails().PhoneNumber);

      set_profileImageURL(getLoggedUserDetails().profileImageURL);
      if (getLoggedUserDetails().profileImageURL !== "" && getLoggedUserDetails().profileImageURL !== undefined) {
        set_profilePhotoProps({ src: getLoggedUserDetails().profileImageURL })
      }
      else {
        set_profilePhotoProps({ source: demoProfileImage });
      }

    }

  }, [
    userDetails
  ]);

  const [profileImageDetails, set_profileImageDetails] = useState<{ uri: string, name: string, type: string } | null>(null);
  const pickImage = async () => {

    // const { status: cameraStatus } = await ImagePicker.requestCameraPermissionsAsync();


    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true, // Allows the user to crop or edit
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      // result.assets[0].uri is the local URI of the selected image
      // console.log("Selected picture: ", result.assets[0]);
      set_profileImageDetails({
        uri: result.assets[0].uri,
        name: result.assets[0].fileName as string,
        type: result.assets[0].mimeType as string
      });
      set_profilePhotoProps({ src: result.assets[0].uri })
      return result.assets[0].uri;
    }
    return null;
  };

  const [loading, set_loading] = useState<boolean>(false);
  const ___SaveTheChanges = async () => {




    set_loading(true);

    let NewNotification: INotification;


    try {

      let _ProfileImageDetails_ = {};
      if (profileImageDetails !== null) {
        _ProfileImageDetails_ = {
          file: profileImageDetails
        };
      }

      const detailsForUpdating = {
        ..._ProfileImageDetails_,
        userId: getLoggedUser().uid,
        details: JSON.stringify({
          FirstName: firstName,
          LastName: lastName,
          PhoneNumber: phoneNumber
        })
      };
      // console.log("Details For Updating: ", detailsForUpdating)
      await express_post_users("UpdateTheDetails", detailsForUpdating, getLoggedUser());

      LoadTheUserDetails()

      NewNotification = {
        type: ENotificationType.Success,
        message: "Your profile have been successfully updated."
      } as INotification;

    }
    catch (error) {
      // console.log("Error updating the user details: ", error);
      NewNotification = {
        type: ENotificationType.Error,
        message: "Error! Can't Update Your profile."
      } as INotification;
    }


    const notificationsTemp: INotification[] = [
      ...notifications,
      ...[NewNotification]
    ];
    // console.log("notificationsTemp:", notificationsTemp);
    set_notifications(
      notificationsTemp
    );

    set_loading(false)
  }

  const [notifications, set_notifications] = useState<INotification[]>([]);

  return <ScreenContainer header={
    <ScreenHeaderTitleBack title="Profile Settings" />
  }
    footer={
      <FooterSubmitButtons
        notifications={
          <>
            <NotificationAfterActionGroup notificationsOut={notifications} />
          </>
        }
        children={<>


          <ZButton color="dark" title="Save changes" loading={loading} onPress={() => {
            ___SaveTheChanges()
          }} />
        </>} />
    }
  >

    {
      // profile image button
    }
    <TouchableOpacity onPress={() => {

      pickImage()

    }} style={[
      {
        alignItems: 'center',
        justifyContent: 'center',
        marginInline: 'auto',
        marginBottom: PixelScalable(32),
        width: PixelScalable(120),
        height: PixelScalable(120),
        position: 'relative',
        borderRadius: PixelScalable(.5 * 120),
        // borderColor: 'red', borderWidth: 2, borderStyle: 'solid',
        // backgroundColor: '#32302C'
      }
    ]}>
      <View style={[
        {
          width: PixelScalable(120),
          height: PixelScalable(120),
          position: 'relative',
          borderRadius: PixelScalable(.5 * 120),
          overflow: 'hidden'
        }
      ]}>
        <Image

          {...profilePhotoProps}

          style={[
            {
              position: 'absolute',
              left: 0,
              top: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }
          ]} />
      </View>


      <View style={[
        {
          width: PixelScalable(44),
          height: PixelScalable(44),
          borderRadius: PixelScalable(.5 * 44),
          backgroundColor: '#171717',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'absolute',
          right: 0,
          bottom: 0
        }
      ]}>
        <ZIcon type="plus" color="#FFFFFF" width={PixelScalable(18)} height={PixelScalable(18)} />
      </View>
    </TouchableOpacity>
    {
      // profile image button
    }
    <ZInput placeholder="Enter your first name" label="First Name" valueOut={firstName} valueOutSet={set_firstName} />
    <ZInput placeholder="Enter your last name" label="Last Name" valueOut={lastName} valueOutSet={set_lastName} />
    <ZInput
      placeholder="Enter email"
      isEmail={true}
      label="Email"
      valueOut={getLoggedUser().email}
      isOnlyAText={true}
    />
    <ZInput
      placeholder="+ 112 1234 1234"
      // isEmail={true} 
      isPhoneNumber={true}
      label="Phone Number"
      valueOut={phoneNumber}
      valueOutSet={set_phoneNumber}
    />

  </ScreenContainer>
}