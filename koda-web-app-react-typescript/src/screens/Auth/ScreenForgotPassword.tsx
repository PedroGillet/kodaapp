import { Button } from "react-bootstrap";
import AuthWrap from "./AuthWrap";

import icon_mail from './../../assets/Images/icon-mail.svg';
import icon_call from './../../assets/Images/icon-call.svg';
import LoginHeadNavigation from "./LoginHeadNavigation";

export default function ScreenForgotPassword() {
  return <AuthWrap headingElements={
    <LoginHeadNavigation />
  }>
    <div className="auth-heading">
      <h1>Forgot Password?</h1>
      <p>No worries, we’ll send you a code via email or message.</p>
    </div>

    <div className="login-group-social-buttons">
      <Button variant="light" className="btn-login-social">
        <img src={icon_mail} alt="Log in with google" /> Send Via Email
      </Button>
      <Button variant="light" className="btn-login-social">
        <img src={icon_call} alt="Log in with Apple" /> Send via Messages
      </Button>
    </div>

    <Button variant="dark">Continue</Button>

  </AuthWrap>
}