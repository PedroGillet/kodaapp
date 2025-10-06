import { Link } from "react-router-dom";

export default function ZChangeExistingProp() {
  return <div className="z-input">
    <div className="z-input-heading">
      <p className="label">Phone</p>
      <Link to={""} className="link">Change number</Link>
    </div>
    <div className="value">+1 ••• •••• 521</div>
  </div>
}