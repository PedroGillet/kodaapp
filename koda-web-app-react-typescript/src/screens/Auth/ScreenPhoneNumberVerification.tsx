import { Button, Form } from "react-bootstrap";
import AuthWrap from "./AuthWrap";
import LoginHeadNavigation from "./LoginHeadNavigation";

import whatsapp_logo from './../../assets/Images/icon-whatsapp.svg';
import ZChangeExistingProp from "../../components/controls/ZChangeExistingProp";
import Zx6Inputs from "../../components/controls/Zx6Inputs";
import { Link } from "react-router-dom";

export default function ScreenPhoneNumberVerification() {
  return <AuthWrap headingElements={
    <LoginHeadNavigation />
  }>
    <div className="auth-heading">
      <h1>2-Step Verification</h1>
      <p>Keep your Koda account safe. Enter the 6-digit code sent to your phone.</p>
    </div>

    <Form>

      <div className="inputs-wrap">
        <ZChangeExistingProp />
      </div>
      <div className="inputs-wrap">
        <Zx6Inputs title="Enter Code" />
        <div className="question-below-submit-wrap">
          <span>Didn’t get A code?</span>
          <p className="link-forgot-password">Resend in 00:14</p>
        </div>
      </div>

      <div className="submit-button-wrap">
        <Button variant="dark">Verify & Continue</Button>
        {/*<div className="question-below-submit-wrap">
          <span>Don’t have An account?</span>
          <Link to={"/Auth/CreateYourAccount"} className="link-forgot-password">Sign Up</Link>
        </div>*/}
        <Button variant="light" className="btn-login-social">
          <img src={whatsapp_logo} alt="Send via WhatsApp instead" /> Send via WhatsApp instead
        </Button>
      </div>
    </Form>

  </AuthWrap>
}