import IconCircles from "../../components/icons/IconCircles";
import AuthWrap from "./AuthWrap";

import icon_white_check from './../../assets/Images/icon-white-check.svg';
import LoginHeadNavigation from "./LoginHeadNavigation";

export default function ScreenSuccess() {
  return <AuthWrap headingElements={
    <LoginHeadNavigation />
  }>

    <div className="icon-centered-wrap">
      <IconCircles icon={<img src={icon_white_check} alt="Success" />} />
    </div>


    <div className="auth-heading">
      <h1>Congratulations!</h1>
      <p>Your password has been reset.</p>
    </div>
  </AuthWrap>
}