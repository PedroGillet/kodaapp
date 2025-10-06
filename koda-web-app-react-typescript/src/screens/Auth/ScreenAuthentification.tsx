import { Button } from "react-bootstrap";
import AuthWrap from "./AuthWrap";

import icon_mail from './../../assets/Images/icon-mail.svg';
import icon_call from './../../assets/Images/icon-call.svg';
import LoginHeadNavigation from "./LoginHeadNavigation";

export default function ScreenAuthentification() {
  return <AuthWrap headingElements={
    <LoginHeadNavigation />
  }>

    <div className="auth-heading">
      <h1>Authentification</h1>
      <p>Choose a method to authenticate your account.</p>
    </div>

    <div className="login-group-social-buttons">
      <Button variant="light" className="btn-login-social">
        <img src={icon_mail} alt="Log in with google" /> Continue with Email
      </Button>
      <Button variant="light" className="btn-login-social">
        <img src={icon_call} alt="Log in with Apple" /> Continue with Phone
      </Button>
    </div>

    <Button variant="dark">Send Code</Button>

  </AuthWrap>
}