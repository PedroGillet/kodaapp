// import { Col, Container, Form, Row } from "react-bootstrap";

import { Button, Form } from "react-bootstrap";
import koda_logo from "./../../assets/Images/koda-logo.png";
import AuthWrap from "./AuthWrap";
import ZInput from "../../components/controls/ZInput";
import { Link } from "react-router-dom";

import google_logo from './../../assets/Images/icon-google.svg';
import apple_logo from './../../assets/Images/icon-apple.svg';
import ListChecksLoginForm from "../../components/ListChecks/ListChecksLoginForm";

export default function CreateYourAccount() {
  return <AuthWrap>
    <img className="koda-logo" src={koda_logo} />

    <div className="auth-heading">
      <h1>Create your account</h1>
      <p>Fill in the form to create your  Koda account.</p>
    </div>

    <Form>

      <div className="inputs-wrap">
        <ZInput title="Email" type="email" placeholder="Enter your email" />
        <ZInput title="Password" type="password" placeholder="Enter your password" />
      </div>

      <ListChecksLoginForm list={[
        {
          title: "Must not contain your name or email",
          checked: true,
        },
        {
          title: "At least 8 characters",
          checked: false,
        },
        {
          title: "Contains a symbol or a number",
          checked: false,
        },
      ]} />


      <div className="submit-button-wrap">
        <Button variant="dark">Continue</Button>
        <div className="question-below-submit-wrap">
          <span>Already have An account?</span>
          <Link to={"/Auth/Login"} className="link-forgot-password">Log in</Link>
        </div>
      </div>

      <div className="hr-title">
        <span>or</span>
      </div>

      <div className="login-group-social-buttons">
        <Button variant="light" className="btn-login-social">
          <img src={google_logo} alt="Log in with google" /> Sign up with google
        </Button>
        <Button variant="light" className="btn-login-social">
          <img src={apple_logo} alt="Log in with Apple" /> Sign up with Apple
        </Button>
      </div>

      <p className="terms-and-conditions-paragraph">
        By creating an account, you agree to our <Link to={"/Public/TemrsOfService"}>Terms of Service</Link> and <Link to={"/Public/PrivacyPolicy"}>Privacy Policy</Link>.
      </p>

    </Form>


  </AuthWrap>
}