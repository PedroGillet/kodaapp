import { useEffect, useState } from "react";
import ZButton from "../../components/buttons/ZButton";
import ZInput from "../../components/inputs/ZInput";
import ListChecks from "../../components/lists/ListChecks";
import FooterSubmitButtons from "../../components/screens/footers/FooterSubmitButtons";
import ScreenHeaderTitleBack from "../../components/screens/headers/ScreenHeaderTitleBack";
import ScreenContainer from "../../components/screens/ScreenContainer";
import { useGlobalContext } from "../../context/GlobalContext";
import { EmailAuthProvider, reauthenticateWithCredential, updatePassword, User } from "firebase/auth";
import { IErrorAfterUpdatingPassword } from "../../interface/Auth";

export default function ScreenSettingsPassword() {

  const {
    getLoggedUserDetails,
    getLoggedUser,
    loggedUserFromFirebase
  } = useGlobalContext();

  const [currentPassword, set_currentPassword] = useState<string>('');
  const [newPassword, set_newPassword] = useState<string>('');
  const [confirmNewPassword, set_confirmNewPassword] = useState<string>('');

  const [loading, set_loading] = useState<boolean>(false);
  const [passwordDontMatch, set_passwordDontMatch] = useState<string>("");

  const [passwordErrorMessage, set_passwordErrorMessage] = useState<string>("");
  const [newPasswordError, set_newPasswordError] = useState<string>("");


  useEffect(() => {

  }, [
    currentPassword,
    newPassword,
    confirmNewPassword
  ]);

  const DoNotContainNameOrEmail = (): boolean => {
    if (newPassword.indexOf(getLoggedUser().email.split('@')[0]) !== -1)
      return false;
    if (newPassword.indexOf(getLoggedUserDetails().FirstName.split('@')[0]) !== -1)
      return false;
    if (newPassword.indexOf(getLoggedUserDetails().LastName.split('@')[0]) !== -1)
      return false;

    return true;
  }

  const UpdateThePassword = async () => {

    if (currentPassword === "") {
      set_passwordErrorMessage("Please Enter Your Current Password.");
    }
    if (newPassword === "") {
      set_newPasswordError("Please Enter New Password.");
      return;
    }
    if (newPassword !== confirmNewPassword) {
      console.log("Password don't match");
      set_passwordDontMatch("Confirm Password Don't Match With New Password.");
      return;
    }

    set_loading(true);

    try {
      let crediential;

      try {
        crediential = EmailAuthProvider.credential(getLoggedUser().email, currentPassword);
      }
      catch (error) {
        console.log("Error EmailAuthProvider.credential(getLoggedUser().email, currentPassword):", error);
      }

      console.log("loggedUserFromFirebase:", loggedUserFromFirebase);
      console.log("crediential:", crediential);

      await reauthenticateWithCredential(loggedUserFromFirebase as User, crediential);

      await updatePassword(loggedUserFromFirebase as User, newPassword);

    }
    catch (error) {
      console.log("error", error);
      for (let i in error) {
        console.log(`>>> error[${i}]: ${error[i]}}`);

      }
      const _error_: IErrorAfterUpdatingPassword = error as IErrorAfterUpdatingPassword;
      console.log(`[_error_.code:] : [${_error_.code === error.code}] [${_error_.code === "auth/missing-password"}] [${error.code}]===[auth/missing-password]`)
      if (_error_.code === "auth/missing-password") {
        console.log('_error_.errorcode === "auth/missing-password"');
        // set_passwordErrorMessage('The Password is missing, please enter password.');
        set_passwordErrorMessage("The Password is missing, please enter password.");
      }
      else if (_error_.code === 'auth/invalid-credential') {
        set_passwordErrorMessage("Invalid Credential, Please Enter Correct Current Password.");
      }
      else if (_error_.code === "auth/weak-password") {
        set_newPasswordError("Auth Weak Password, Please Enter Good Password.");
      }
      else {
        set_passwordErrorMessage("Not defined error");
      }
      console.log(">>>>");
    }

    set_loading(false);
  }

  return <ScreenContainer
    header={<ScreenHeaderTitleBack title="Password" />}
    footer={
      <FooterSubmitButtons children={<>
        <ZButton
          loading={loading}
          color="dark" title="Save Changes" onPress={() => {
            UpdateThePassword()
          }} />
      </>} />
    }
  >

    <ZInput
      errorMessage={passwordErrorMessage}
      valueOut={currentPassword}
      valueOutSet={(s: string) => {
        set_currentPassword(s);
        set_passwordErrorMessage("")
      }}
      label="Current Password" placeholder="******" isPassword={true} />
    <ZInput
      errorMessage={newPasswordError}
      valueOut={newPassword}
      valueOutSet={(s: string) => {
        set_newPassword(s);
        set_newPasswordError("");
      }}
      label="New Password" placeholder="******" isPassword={true} />
    <ZInput
      errorMessage={passwordDontMatch}
      valueOut={confirmNewPassword}
      valueOutSet={(s: string) => {
        set_confirmNewPassword(s);
        set_passwordDontMatch("");
      }}
      label="Confirm Password" placeholder="******" isPassword={true} />

    <ListChecks
      list={[
        { title: 'Must not contain your name or email', valid: DoNotContainNameOrEmail() },
        { title: 'At least 8 characters', valid: newPassword.length >= 8 },
        { title: 'Contains a symbol and a number' },
        // {title:'New Password'},
      ]}
    />

  </ScreenContainer>
}