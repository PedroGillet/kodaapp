import { Button, Form } from "react-bootstrap";
import AuthWrap from "./AuthWrap";
import Zx6Inputs from "../../components/controls/Zx6Inputs";
import LoginHeadNavigation from "./LoginHeadNavigation";

export default function ScreenForgotPasswordEnterValidationCode() {
  return <AuthWrap headingElements={
    <LoginHeadNavigation />
  }>

    <div className="auth-heading">
      <h1>Enter the code</h1>
      <p>Enter the 6-digit code sent to your phone <strong>+1 ••• •••• 521</strong></p>
    </div>

    <Form>
      <div className="inputs-wrap">
        <Zx6Inputs title="Enter Code" />
        <div className="question-below-submit-wrap">
          <span>Didn’t get A code?</span>
          <p className="link-forgot-password">Resend in 00:14</p>
        </div>
      </div>
      <div className="submit-button-wrap">
        <Button variant="dark">Continue</Button>
      </div>
    </Form>

  </AuthWrap>
}