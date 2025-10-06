import { useEffect, useRef, useState } from "react";
import ZButton from "../../components/buttons/ZButton";
import ZInput from "../../components/inputs/ZInput";
import ListChecks from "../../components/lists/ListChecks";
import FooterSubmitButtons from "../../components/screens/footers/FooterSubmitButtons";
import ScreenHeaderTitleBack from "../../components/screens/headers/ScreenHeaderTitleBack";
import ScreenContainer from "../../components/screens/ScreenContainer";
import ItemNotificationsWithSwitch from "./ItemNotificationsWithSwitch";
import { useGlobalContext } from "../../context/GlobalContext";
import { IUserDetails } from "../../interface/Auth";
import { express_post_users } from "../../hooks/express";

export default function ScreenSettingsNotifications() {

  const {
    getLoggedUserDetails,
    getLoggedUser
  } = useGlobalContext();

  const [loading, set_loading] = useState<boolean>(false);

  const ___SaveTheUserDetails___Notifications___ = async () => {
    set_loading(true);

    const currentDetails: IUserDetails = refNotificationsSettings.current as IUserDetails;

    try {
      console.log("refNotificationsSettings.current:", refNotificationsSettings.current);

      const result = await express_post_users("UpdateTheDetails", {
        userId: getLoggedUser().uid,
        details: JSON.stringify({
          notifications_important_updates_about_accounts: currentDetails.notifications_important_updates_about_accounts === true,

          notifications_security_alerts_and_recovery_phrase_reminders: currentDetails.notifications_security_alerts_and_recovery_phrase_reminders === true,

          notifications_chat_responses_updated_with_document_links: currentDetails.notifications_chat_responses_updated_with_document_links === true,

          notifications_upload_confirmations: currentDetails.notifications_upload_confirmations === true,

          notifications_document_encryption_success_fail_alerts: currentDetails.notifications_document_encryption_success_fail_alerts === true,

          notifications_new_feature_announcements: currentDetails.notifications_new_feature_announcements === true,

        }),
      }, getLoggedUser());
      console.log("Result after updating the details about notifications:", result);

    }
    catch (error) {
      console.log("Saving the notifications settings have error:", error);
    }

    set_loading(false);
  }

  const refNotificationsSettings = useRef<IUserDetails | null>(null);
  useEffect(() => {
    refNotificationsSettings.current = {
      ...getLoggedUserDetails()
    } as IUserDetails;
  }, []);

  return <ScreenContainer
    header={<ScreenHeaderTitleBack title="Notifications" />}
    footer={
      <FooterSubmitButtons children={<>
        <ZButton color="dark" title="Save Changes" loading={loading} onPress={() => {
          ___SaveTheUserDetails___Notifications___()
        }} />
      </>} />
    }
  >

    <ItemNotificationsWithSwitch
      text="Important updates about your account"
      isChecked={getLoggedUserDetails().notifications_important_updates_about_accounts === true}
      onSwitchChanged={(v: boolean) => {
        if (refNotificationsSettings.current !== null) {
          refNotificationsSettings.current.notifications_important_updates_about_accounts = v;
        }
      }}
    />
    <ItemNotificationsWithSwitch
      text="Security alerts and recovery phrase reminders"
      isChecked={getLoggedUserDetails().notifications_security_alerts_and_recovery_phrase_reminders === true}
      onSwitchChanged={(v: boolean) => {
        if (refNotificationsSettings.current !== null) {
          refNotificationsSettings.current.notifications_security_alerts_and_recovery_phrase_reminders = v;
        }
      }}
    />
    <ItemNotificationsWithSwitch
      text="Chat responses updated with document links"
      isChecked={getLoggedUserDetails().notifications_chat_responses_updated_with_document_links === true}
      onSwitchChanged={(v: boolean) => {
        if (refNotificationsSettings.current !== null) {
          refNotificationsSettings.current.notifications_chat_responses_updated_with_document_links = v;
        }
      }}
    />
    <ItemNotificationsWithSwitch
      text="Upload confirmations"
      isChecked={getLoggedUserDetails().notifications_upload_confirmations === true}
      onSwitchChanged={(v: boolean) => {
        if (refNotificationsSettings.current !== null) {
          refNotificationsSettings.current.notifications_upload_confirmations = v;
        }
      }}
    />
    <ItemNotificationsWithSwitch
      text="Document encryption success/fail alerts"
      isChecked={getLoggedUserDetails().notifications_document_encryption_success_fail_alerts === true}
      onSwitchChanged={(v: boolean) => {
        if (refNotificationsSettings.current !== null) {
          refNotificationsSettings.current.notifications_document_encryption_success_fail_alerts = v;
        }
      }}
    />
    {
      // 
    }
    <ItemNotificationsWithSwitch
      text="New feature announcements"
      isChecked={getLoggedUserDetails().notifications_new_feature_announcements === true}
      onSwitchChanged={(v: boolean) => {
        if (refNotificationsSettings.current !== null) {
          refNotificationsSettings.current.notifications_new_feature_announcements = v;
        }
      }}
      style={[
        {
          borderBottomColor: 'transparent'
        }
      ]} />


  </ScreenContainer>
}