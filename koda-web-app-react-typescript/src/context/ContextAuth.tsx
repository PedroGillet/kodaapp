import { createContext, useContext, useState } from "react";
import type { IContextAuth } from "../interface/contextAuth";

const AuthContext = createContext<IContextAuth | undefined>(undefined);

export const useAuthContext = () => {

  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("Global context to have values should have Provider");
  }
  return context;

}

export default function AuthContextProvider(
  {
    children
  }
    :
    {
      children: React.ReactNode | React.ReactNode[]
    }
) {



  const [_is_logged_, set__is_logged_] = useState<boolean>(true);
  const isLogged = (): boolean => {
    return _is_logged_;
  }

  return <AuthContext.Provider value={{
    isLogged: isLogged
  }}>
    {children}
  </AuthContext.Provider>

}