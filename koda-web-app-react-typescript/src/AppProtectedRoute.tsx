import { Navigate, Outlet } from "react-router-dom";
import { useAuthContext } from "./context/ContextAuth";

export default function AppProtectedRoute() {

  const {
    isLogged
  } = useAuthContext();

  return (
    isLogged() === true ? <Outlet /> : <Navigate to={"/Auth/Login"} replace />
  )
}