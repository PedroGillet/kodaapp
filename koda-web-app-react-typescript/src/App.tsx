// import { useState } from 'react';
// import reactLogo from './assets/react.svg';
// import viteLogo from '/vite.svg';
// import './App.css';
import './GoogleFonts.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import "./assets/Style/Style.css";
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ScreenLogin from './screens/Auth/ScreenLogin';
import AppProtectedRoute from './AppProtectedRoute';
import AuthContextProvider from './context/ContextAuth';
import CreateYourAccount from './screens/Auth/ScreenCreateYourAccount';
import ScreenAuthentification from './screens/Auth/ScreenAuthentification';
import ScreenEnterPhoneNumber from './screens/Auth/ScreenEnterPhoneNumber';
import ScreenPhoneNumberVerification from './screens/Auth/ScreenPhoneNumberVerification';
import ScreenForgotPassword from './screens/Auth/ScreenForgotPassword';
import ScreenForgotPasswordEnterValidationCode from './screens/Auth/ScreenForgotPasswordEnterValidationCode';
import ScreenSetANewPassword from './screens/Auth/ScreenSetANewPassword';
import ScreenSuccess from './screens/Auth/ScreenSuccess';
import ScreenUploadYourFirstDocuments from './screens/documents/ScreenUploadYourFirstDocuments';
import ScreenDashboard from './screens/Dashboard/ScreenDashboard';

function App() {

  // const [count, setCount] = useState<number>(0)


  // const RoutesWhenLogged = () => { }
  // const RoutesWhenNoLogged = () => { }

  return <AuthContextProvider>
    <BrowserRouter>
      <Routes>


        {
          // public routes:
        }
        <Route path="/Auth/Login" element={<ScreenLogin />} />
        <Route path="/Auth/CreateYourAccount" element={<CreateYourAccount />} />
        <Route path="/Auth/Authentification" element={<ScreenAuthentification />} />
        <Route path="/Auth/Authentification/EnterPhoneNumber" element={<ScreenEnterPhoneNumber />} />
        <Route path="/Auth/Authentification/PhoneNumberVerification" element={<ScreenPhoneNumberVerification />} />
        <Route path="/Auth/ForgotPassword" element={<ScreenForgotPassword />} />
        <Route path="/Auth/ForgotPassword/EnterValidationCode" element={<ScreenForgotPasswordEnterValidationCode />} />
        <Route path="/Auth/SetANewPassword" element={<ScreenSetANewPassword />} />
        <Route path="/Auth/Success" element={<ScreenSuccess />} />


        {
          // protected routes
        }
        <Route element={<AppProtectedRoute />}>



          <Route path="/" element={(() => { return <div>Home Page</div> })()} />
          <Route path="/Dashboard" element={<ScreenDashboard />} />


          <Route path="/UploadYourFirstDocuments" element={<ScreenUploadYourFirstDocuments />} />

        </Route>

        <Route path="*" element={<div>404 - Page Not Found</div>} />

      </Routes>
    </BrowserRouter>
  </AuthContextProvider>

}

export default App
