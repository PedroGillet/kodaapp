import { Button, Form } from "react-bootstrap";
import AuthWrap from "./AuthWrap";
import LoginHeadNavigation from "./LoginHeadNavigation";
import ZInput from "../../components/controls/ZInput";

export default function ScreenEnterPhoneNumber() {
  return <AuthWrap headingElements={
    <LoginHeadNavigation />
  }>
    <div className="auth-heading">
      <h1>Enter Your Phone</h1>
      <p>Authenticate your account via SMS.</p>
    </div>

    <Form>
      <div className="inputs-wrap">
        <ZInput title="Phone Number" type="text" placeholder="Enter your phone" />
      </div>
      <div className="submit-button-wrap">
        <Button variant="dark">Send Code</Button>
      </div>
    </Form>


  </AuthWrap>
}