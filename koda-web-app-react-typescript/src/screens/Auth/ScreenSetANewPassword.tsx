import { Button, Form } from "react-bootstrap";
import AuthWrap from "./AuthWrap";
import LoginHeadNavigation from "./LoginHeadNavigation";
import ZInput from "../../components/controls/ZInput";

export default function ScreenSetANewPassword() {
  return <AuthWrap headingElements={
    <LoginHeadNavigation />
  }>

    <div className="auth-heading">
      <h1>Set a New Password</h1>
      <p>Set a new secure password.</p>
    </div>

    <Form>
      <div className="inputs-wrap">
        <ZInput title="New Password" type="password" placeholder="Enter new password" />
        <ZInput title="Confirm Password" type="password" placeholder="Enter same password" />
      </div>
      <div className="submit-button-wrap">
        <Button variant="dark">Save</Button>
      </div>
    </Form>

  </AuthWrap>
}