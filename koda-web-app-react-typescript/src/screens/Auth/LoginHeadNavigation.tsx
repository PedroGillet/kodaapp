import { Link, useNavigate } from "react-router-dom";

import icon_narrow_left from './../../assets/Images/icon-arrow-narrow-left.svg';

export default function LoginHeadNavigation(
  {
    rightButtons
  }
    :
    {
      rightButtons?: React.ReactNode | React.ReactNode[],
    }
) {

  const navigate = useNavigate();
  // navigate()

  return <section className="login-head-navigation">
    <Link to={"/"} className="link-back" onClick={(event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
      event.preventDefault();
      // 3. Call navigate with -1 to go back one entry in the history stack
      navigate(-1);
    }}>
      <img src={icon_narrow_left} alt="Back" />  Back
    </Link>
    {
      rightButtons !== undefined
        ?
        <div className="right-buttons">{rightButtons}</div>
        :
        null
    }
  </section>
}