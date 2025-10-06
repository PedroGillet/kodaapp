// import { Col, Container, Form, Row } from "react-bootstrap";

import { Button, Form } from "react-bootstrap";
import koda_logo from "./../../assets/Images/koda-logo.png";
import AuthWrap from "./AuthWrap";
import ZInput from "../../components/controls/ZInput";
import ZCheckbox from "../../components/controls/ZCheckbox";
import { Link } from "react-router-dom";

import google_logo from './../../assets/Images/icon-google.svg';
import apple_logo from './../../assets/Images/icon-apple.svg';


export default function ScreenLogin() {
  return <AuthWrap>
    <img className="koda-logo" src={koda_logo} />

    <div className="auth-heading">
      <h1>Welcome Back!</h1>
      <p>Keep your files safe. Ask questions. Get instant answers—only you have access.</p>
    </div>

    <Form>
      <div className="inputs-wrap">
        <ZInput title="Email" type="email" placeholder="Enter your email" />
        <ZInput title="Password" type="password" placeholder="Enter your password" />
        <div className="check-link-group">
          <ZCheckbox />


          <Link to={"/Auth/ForgotPassword"} className="link-forgot-password">Forgot Password?</Link>

        </div>
      </div>
      <div className="submit-button-wrap">
        <Button variant="dark">Log In</Button>
        <div className="question-below-submit-wrap">
          <span>Don’t have An account?</span>
          <Link to={"/Auth/CreateYourAccount"} className="link-forgot-password">Sign Up</Link>
        </div>
      </div>

      <div className="hr-title">
        <span>or</span>
      </div>

      <div className="login-group-social-buttons">
        <Button variant="light" className="btn-login-social">
          <img src={google_logo} alt="Log in with google" /> Log in with google
        </Button>
        <Button variant="light" className="btn-login-social">
          <img src={apple_logo} alt="Log in with Apple" /> Log in with Apple
        </Button>
      </div>

    </Form>

  </AuthWrap>
}