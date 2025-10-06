import { TouchableOpacity, View, Text, Dimensions } from "react-native";
import ZIcon, { ZIconType } from "../../icons/icons";
import { useRoute } from '@react-navigation/native';
import { PixelScalable, TScreenContainer } from "../../../hooks/Template";
import { PlusJakartaSans_600, PlusJakartaSans_700 } from "../../../hooks/Texts";
import BalloonNeedHelp from "../../balloons/BalloonNeedHelp";
import ZButton, { BUTTON_HEIGHT, ZTextColors } from "../../buttons/ZButton";
import NotificationAfterAction from "../../balloons/NotificationAfterAction";
import { useState } from "react";
import ZDialog, { ZDialogStyles } from "../../balloons/ZDialog";
import { useNavigation } from '@react-navigation/native';
import { ENotificationType, EnotificationTypeContent, INotification } from "../../../interface/Notifications";
import { Platform } from "react-native";
import { IFile } from "../../../interface/Files";
import { express_post_documents } from "../../../hooks/express";
import { useGlobalContext } from "../../../context/GlobalContext";
import { SendNotification } from "../../../hooks/notifications";
// import { documentId } from "firebase/firestore";

const logo_koda_whiteBG = require('./../../../assets/images/logo-koda-24x24.png');


export default function FooterDocumentPreview(
  { document }
    :
    { document: IFile }
) {

  const {
    getLoggedUser,
    setGlobalStateChanged
  } = useGlobalContext();

  const navigation = useNavigation();
  const route = useRoute();
  const { width: windowWidth } = Dimensions.get('window');

  const [labelNotificationShow, set_labelNotificationShow] = useState<boolean>(false);
  const [showDialogForDeleting, set_showDialogForDeleting] = useState<boolean>(false);

  const __DeleteDocument = async () => {
    // console.log('Deleting document');

    // console.log('document for deleting:', document);

    // return;

    const results = await express_post_documents(
      "DeleteDocument",
      {
        // for deleting the firebase document
        documentId: document.objectID,
        userId: getLoggedUser().uid,
        // for deleting the folder
        fileName: document.fileName
      },
      getLoggedUser()
    );
    // console.log("Result after deleting the file: ", results);
    SendNotification(
      {
        title: 'Deleting Document',
        message: `The document "${document.fileName}" is deleted.`,
        type: ENotificationType.Success,
        typeContent: EnotificationTypeContent.DocumentDeleted
      } as INotification,
      getLoggedUser()
    );

    /**
     * Updating the state so it will affect loading again the files
     */
    setGlobalStateChanged();
    //navigation.navigate('TabDocuments', { screen: 'DocumentsHome' })
    navigation.goBack()


  }

  return <View style={[
    {
      backgroundColor: '#F5F5F5',
      // minHeight: PixelScalable(95),
      // paddingBottom: PixelScalable(30),
      alignItems: 'center',
      justifyContent: 'center',
      borderStyle: 'solid',
      borderColor: '#E5E5E5',
      borderWidth: 1,
      position: 'relative',

      paddingTop: PixelScalable(10),
      paddingBottom: Platform.OS === "android" ? PixelScalable(40) : PixelScalable(30),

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
        // marginBottom: PixelScalable(10),
        // paddingBottom: PixelScalable(30),
        position: 'relative'
      }
    ]}>
      <View style={[
        {
          flexDirection: 'row',
          // width: '50%',
        }
      ]}>
        <ZButton color="outline-light" iconZ="trash" style={[
          {
            marginRight: PixelScalable(8)
          }
        ]} onPress={() => {
          set_showDialogForDeleting(true)
        }} />
        <ZButton
          color="outline-light"
          iconSource={logo_koda_whiteBG} onPress={() => {

            console.log("Navigating to KODA Chat Bot for document Id:", document.objectID);

            navigation.navigate("TabChat", {
              // I am adding random key to rerender
              screen: "ChatGenerating",
              params: {
                key: document.objectID,
                documentId: document.objectID,
                documentFileName: document.fileNameOriginal
              }
            });
          }} />
      </View>
      <View style={[
        {
          // width: '50%',
          // maxWidth: PixelScalable(264)
          width: PixelScalable(
            windowWidth
            - 2 * TScreenContainer.paddingHorizontal // the sides paddings
            - 2 * BUTTON_HEIGHT // the widths of the 2 whites buttons
            - 8 // the space between 2 white buttons
            - 24 // the space between the 2 white buttons and the black button
          )
        }
      ]}>
        <ZButton color="dark" title="Share" iconZ="logout-light" onPress={() => {
          set_labelNotificationShow(true)
        }} />
      </View>
    </View>

    {
      // <BalloonNeedHelp /> 
    }

    <NotificationAfterAction
      position="above-element"
      // label="Link Copied to clipboard" 
      show={labelNotificationShow}
      //showF={set_labelNotificationShow}
      set_show={set_labelNotificationShow}
      notification={{
        message: "Link Copied to clipboard",
        type: ENotificationType.Success
      } as INotification}
    />

    <ZDialog
      show={showDialogForDeleting}
      showF={set_showDialogForDeleting}
      position="bottom"
      circlesIconColor="red"
      iconType="trash-light"
      buttonsDetails={[
        {
          label: 'Delete',
          onPress: () => {

            __DeleteDocument()

          },
          color: 'outline-google-login',
          colorText: ZTextColors.danger
        }
      ]}
      question={
        <>
          <Text style={[
            ZDialogStyles.headingText
          ]}>Are you sure you want to delete</Text>
          <Text style={[
            ZDialogStyles.headingText,
            {
              fontFamily: PlusJakartaSans_700,
            }
          ]}>Insurance Card?</Text>
        </>
      }

    />

  </View>
}