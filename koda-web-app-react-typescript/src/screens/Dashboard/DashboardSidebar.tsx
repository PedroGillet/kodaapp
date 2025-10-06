
import koda_logo from './../../assets/Images/koda-logo-44x44.png';
import right_arrows from './../../assets/Images/caret-double-right.svg';
import { Link } from 'react-router-dom';
import icon_folder from './../../assets/Images/icon-folder.svg';
// import icon_folder_png from './../../assets/Images/icon-folder.png';
import demo_profile_image from './../../assets/Images/demo-profile-image.png';
import icon_message_folder from './../../assets/Images/icon-message-circle.svg';
import icon_logout from './../../assets/Images/icon-logout.svg';
import icon_bell_red_point from './../../assets/Images/icon-bell-read-point.svg';
import icon_settings from './../../assets/Images/icon-settings.svg';
import icon_signout from './../../assets/Images/icon-signout.svg';

export default function DashboardSidebar() {
  return <div className="dashboard-sidebar">
    <div className="top-navigation">
      <ul>
        <li className="logo-holder">
          <span className="item-content logo">
            <img src={koda_logo} alt="KODA" />
            <span className="text">
              <span className="inner">--here maybe some text--</span>
            </span>
          </span>
        </li>
        <li>
          <span className="item-content btn-arrows-right">
            <img src={right_arrows} alt="Shrink The Sidebar" />
            <span className="text">
              <span className="inner">--here maybe some text--</span>
            </span>
          </span>
        </li>
      </ul>
    </div>
    <div className="menu-navigation">
      <ul>
        <li>
          <Link to={"/"} className='item-content link-navigation'>
            <span className="icon">
              <img src={icon_folder} alt="Documents" />
            </span>
            <span className="text">
              <span className="inner">--here maybe some text--</span>
            </span>
          </Link>
        </li>
        <li>
          <Link to={"/"} className='item-content link-navigation'>
            <span className="icon">
              <img src={icon_message_folder} alt="KODA AI Chat" />
            </span>
            <span className="text">
              <span className="inner">--here maybe some text--</span>
            </span>
          </Link>
        </li>
        <li>
          <Link to={"/"} className='item-content link-navigation'>
            <span className="icon">
              <img src={icon_logout} alt="Documents" />
            </span>
            <span className="text">
              <span className="inner">--here maybe some text--</span>
            </span>
          </Link>
        </li>

      </ul>
    </div>
    <div className="bottom-navigation">
      <ul>

        <li>
          <Link to={"/"} className='item-content link-navigation'>
            <span className="icon">
              <img src={icon_bell_red_point} alt="Notifications" />
            </span>
            <span className="text">
              <span className="inner">--here maybe some text--</span>
            </span>
          </Link>
        </li>
        <li>
          <Link to={"/"} className='item-content link-navigation'>
            <span className="icon">
              <img src={icon_settings} alt="Settings" />
            </span>
            <span className="text">
              <span className="inner">--here maybe some text--</span>
            </span>
          </Link>
        </li>
        <li>
          <Link to={"/"} className='item-content link-navigation'>
            <span className="icon">
              <img src={icon_signout} alt="Signout" />
            </span>
            <span className="text">
              <span className="inner">--here maybe some text--</span>
            </span>
          </Link>
        </li>
        <li>
          <Link to={"/"} className='item-content link-content-profile'>
            <span className="icon">
              <img src={demo_profile_image} alt="Profile" />
            </span>
            <span className="text">
              <span className="inner">--here maybe some text--</span>
            </span>
          </Link>
        </li>
      </ul>
    </div>
  </div>
}