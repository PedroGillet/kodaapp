import { useNavigation } from "@react-navigation/core";
import ZButton from "../../../components/buttons/ZButton";
import HeadingParagraph from "../../../components/heading/HeadingParagraph";
import ZInput from "../../../components/inputs/ZInput";
import ListChecks, { IListCheckItem } from "../../../components/lists/ListChecks";
import FooterSubmitButtons from "../../../components/screens/footers/FooterSubmitButtons";
import ScreenHeaderTitleBack from "../../../components/screens/headers/ScreenHeaderTitleBack";
import ScreenContainer from "../../../components/screens/ScreenContainer";
import { useEffect, useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { firebase_auth } from "../../../firebaseConfig";

export interface IErrorAfterSignUp {
  code: "undefined" | "auth/invalid-email" | "auth/password-does-not-meet-requirements" | "auth/email-already-in-use",
  name: string,
  jsEngine: string
}
export interface IValidationSignuUp {
  emailIsValid: boolean,
  passowrdIsValid8Characters: boolean,
  passwordContainasSymbolAndNumber: boolean,

  /**
   * when thereIsNotDefinedError = true, that mean, the signup error
   * don't send us some error that is in our definitions :), but we must show that the error existing :)
   */
  thereIsNotDefinedError: boolean
}

export default function ScreenCreateYourAccount() {


  const navigation = useNavigation();

  const [email, set_email] = useState("");
  const [password, set_password] = useState("");
  const [loading, set_loading] = useState<boolean>(false);

  const [validation, set_validation] = useState<IValidationSignuUp>({
    emailIsValid: false,
    passowrdIsValid8Characters: false,
    passwordContainasSymbolAndNumber: false,
    thereIsNotDefinedError: false
  });
  const [listItemsChecks, set_listItemsChecks] = useState<IListCheckItem[]>([]);



  useEffect(() => {
    let _list_items_: IListCheckItem[] = [
      { title: 'Must not contain your name or email', valid: validation.emailIsValid },
      { title: 'At least 8 characters', valid: validation.passowrdIsValid8Characters },
      { title: 'Contains a symbol and a number', valid: validation.passwordContainasSymbolAndNumber },
    ];
    if (validation.thereIsNotDefinedError === true) {
      _list_items_.push({
        title: "Please enter valid email and password.", valid: false
      });
    }
    set_listItemsChecks(_list_items_);
  }, [validation]);

  const SignUpTheUser = async () => {
    let validationLocal: IValidationSignuUp = {
      emailIsValid: true,
      passowrdIsValid8Characters: true,
      passwordContainasSymbolAndNumber: true,
      thereIsNotDefinedError: false
    }
    set_loading(true);
    try {
      const {
        user,
        providerId,
        operationType
      } = await createUserWithEmailAndPassword(
        firebase_auth,
        email,
        password
      );

      // console.log(user,providerId,operationType);
      set_validation(validationLocal);
      set_loading(false);
    }
    catch (error: any) {
      const _error_: IErrorAfterSignUp = error as IErrorAfterSignUp;
      // // console.log('error:', error);
      for (let i in error) {
        // console.log( `${i}:`, error[i]);
      }
      if (_error_.code === "auth/invalid-email" || _error_.code === "auth/email-already-in-use") {
        validationLocal.emailIsValid = false;
      }
      else if (_error_.code === "auth/password-does-not-meet-requirements" && password.length < 8) {
        validationLocal.passowrdIsValid8Characters = false;
      }
      else if (_error_.code === "auth/password-does-not-meet-requirements") {
        validationLocal.passwordContainasSymbolAndNumber = false;
      }
      else {
        validation.thereIsNotDefinedError = true;
      }
      set_validation(validationLocal);
      set_loading(false);
    }
  }

  return <ScreenContainer
    header={<ScreenHeaderTitleBack title="Create Account" />}
    footer={<FooterSubmitButtons>
      <ZButton
        color="dark"
        loading={loading}
        title="Continue" onPress={() => {
          // wait now, it is going live hahaha :)
          // navigation.navigate('CreateYourAccountAuthentification');

          SignUpTheUser();

        }} />
    </FooterSubmitButtons>}
  >

    <HeadingParagraph title="Create Your Account" paragraph="Fill in the form to create your  Koda account." />

    <ZInput
      label="Email"
      placeholder="Enter your email"
      isEmail={true}
      valueOut={email}
      valueOutSet={set_email}
    />
    <ZInput
      label="Password"
      placeholder="******"
      isPassword={true}
      valueOut={password}
      valueOutSet={set_password}
    />

    <ListChecks
      list={listItemsChecks}
    />

  </ScreenContainer>
}