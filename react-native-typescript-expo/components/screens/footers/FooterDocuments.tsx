import { TouchableOpacity, View, Text } from "react-native";
import ZIcon, { ZIconType } from "../../icons/icons";
import { useNavigation, useRoute } from '@react-navigation/native';
import { PixelScalable } from "../../../hooks/Template";
import { PlusJakartaSans_600 } from "../../../hooks/Texts";
import BalloonNeedHelp from "../../balloons/BalloonNeedHelp";
import NotificationAfterAction from "../../balloons/NotificationAfterAction";
import NotificationAfterActionGroup from "../../balloons/NotificationAfterActionGroup";
import DialogNotifications from "../../balloons/DialogNotifications";




export default function FooterDocuments() {

  const items: {
    label: string,
    tab: string,
    root: string,
    icon: ZIconType,
    iconActive: ZIconType
  }[] = [
      { label: 'Documents', tab: 'TabDocuments', root: 'DocumentsHome', icon: 'folder-not-active', iconActive: 'folder-active' },
      { label: 'Chat', tab: 'TabChat', root: 'ChatHome', icon: 'message', iconActive: 'apple' },
      { label: 'Upload', tab: "TabUpload", root: 'UploadHome', icon: 'logout', iconActive: 'logout-active' },
      { label: 'Settings', tab: 'TabSettings', root: 'SettingsHome', icon: 'settings', iconActive: 'settings-active' },
    ];

  const route = useRoute();
  const navigation = useNavigation()

  return <View style={[
    {
      backgroundColor: '#F5F5F5',
      height: PixelScalable(95),
      alignItems: 'center',
      justifyContent: 'center',
      borderStyle: 'solid',
      borderColor: '#E5E5E5',
      borderWidth: 1,
      position: 'relative',

      borderTopLeftRadius: PixelScalable(20),
      borderTopRightRadius: PixelScalable(20),
      // marginTop: PixelScalable(20)
    }
  ]}>
    <View style={[
      {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingInline: PixelScalable(20),
        marginBottom: PixelScalable(10)
      }
    ]}>
      {
        items.map((obj, key: number) => {

          // // console.log(route.name, obj.root);

          return <TouchableOpacity

            style={[
              {
                width: '25%',
                maxWidth: PixelScalable(91),
                alignItems: 'center',
                justifyContent: 'center'
              }
            ]}
            key={`footer-navigation-item-${key}`}
            onPress={() => {
              navigation.navigate(obj.tab, { screen: obj.root });
            }}
          >
            <View style={[
              {
                marginBottom: PixelScalable(8)
              }
            ]}>
              <ZIcon type={
                route.name === obj.root ? // when route will be equal with the opened page
                  obj.iconActive
                  :
                  obj.icon
              }
                color={route.name === obj.root ? "#32302C" : "#6C6B6E"}
                /*style={[
                  {
                    width: PixelScalable(24),
                    height: PixelScalable(24)
                  }
                ]}*/
                width={PixelScalable(24)}
                height={PixelScalable(24)}
              />
            </View>
            <Text style={[
              {
                fontFamily: PlusJakartaSans_600,
                fontSize: PixelScalable(12),
                lineHeight: PixelScalable(14),
                color: route.name === obj.root ? "#32302C" : "#6C6B6E",
                width: '100%',
                textAlign: 'center'
              }
            ]}>
              {obj.label}
            </Text>
          </TouchableOpacity>
        })
      }
    </View>

    <BalloonNeedHelp />

    {
      // for now NotificationAfterActionGroup is showing 2 notifications demos alert and success
    }
    <NotificationAfterActionGroup />


    {
      // Dialog Notifications
      // This dialog is with title and button :)
    }
    <DialogNotifications />

  </View>
}