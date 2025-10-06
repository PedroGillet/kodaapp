import {
  onAuthStateChanged,
  User,
  // refreshUserData
} from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import { firebase_auth } from "../firebaseConfig";
import { IFirebase_UserAuth, IUserDetails } from "../interface/Auth";
import { IFile } from "../interface/Files";
import { express_post_users } from "../hooks/express";
import { IPlan } from "../interface/subscription";
// import { getDoc, setDoc } from "@react-native-firebase/firestore";





interface IGlobalContext {

  loggedUser: IFirebase_UserAuth | null,
  isLogged: () => boolean,
  getLoggedUser: () => IFirebase_UserAuth,
  loggedUserFromFirebase: User | null,

  userDetails: IUserDetails | null,
  getLoggedUserDetails: () => IUserDetails,
  LoadTheUserDetails: () => void,

  subscriptions: IPlan[],
  subscription: IPlan,
  getSubscription: () => IPlan,
  set_subscription: (newPlan: IPlan) => void,

  loading: boolean,
  // attachedImages: 
  attachedFiles: IFile[],
  set_attachedFiles: (files: IFile[]) => void,
  /**
   * when globalStateChanged change, in useEffects will use globalStateChanged and will load details and different things
   */
  globalStateChanged: number,
  setGlobalStateChanged: () => void
}


const GlobalContext = createContext<IGlobalContext | undefined>(undefined);
export const useGlobalContext = () => {
  const context = useContext(GlobalContext);

  if (context === undefined) {
    throw new Error("Global context to have values should have Provider");
  }

  return context;
}

export default function GlobalContextProvider(
  {
    children
  }
    :
    {
      children: React.ReactNode | React.ReactNode[]
    }
) {

  // it will be used for any kind of action
  const [loading, set_loading] = useState<boolean>(true);
  const [loggedUser, set_loggedUser] = useState<IFirebase_UserAuth | null>(null);
  const getLoggedUser = (): IFirebase_UserAuth => {
    return loggedUser as IFirebase_UserAuth;
  }
  const isLogged = (): boolean => {
    // // console.log('is logged loggedUser:', loggedUser);Radius
    return (loggedUser !== null);
  }
  const [loggedUserFromFirebase, set_loggedUserFromFirebase] = useState<User | null>(null);


  const [userDetails, set_userDetails] = useState<IUserDetails | null>(null);
  const getLoggedUserDetails = (): IUserDetails => {
    if (userDetails === null || userDetails === undefined) {
      return {} as IUserDetails;
    }
    return userDetails as IUserDetails;
  }

  /**
   * When attaching files this array will have data,
   * after that data in the documents screen will show like uploading with progress bars :)
   */
  const [attachedFiles, set_attachedFiles] = useState<IFile[]>([]);


  const [globalStateChanged, set_globalStateChanged] = useState<number>(0);
  const setGlobalStateChanged = () => {
    set_globalStateChanged(globalStateChanged + 1);
  }


  /**
   * Details about the subscription
   */
  const [subscription, set_subscription] = useState<IPlan>({} as IPlan);
  const [subscriptions, set_subscriptions] = useState<IPlan[]>([]);
  const getSubscription = (): IPlan => {
    return subscription;
  }

  useEffect(() => {

    /**
     * On each auth state change, we will set the logged user
     */
    const unsubscribeEvent = onAuthStateChanged(firebase_auth, async (firebaseUser) => {

      // firebaseUser?.getIdToken()


      //// console.log("onAuthStateChanged init:: ", firebaseUser);
      console.log("onAuthStateChanged init::");
      if (firebaseUser) {
        try {
          console.log("Event after logged in, firebaseUser:");
          console.log("firebaseUser:", firebaseUser);
          // so actually when application load, onAuthStateChanged fire and check if there is user, if it is, then we set it
          // set_userAfterLogin( firebaseUser as User )
          // getDoc()
          // const _logged_user_:IFirebase_UserAuth = ;
          // LoadTheUserDetails()
          const NewLoggedUser: IFirebase_UserAuth = firebaseUser as IFirebase_UserAuth;
          const loadedUserDetailsSubScritionsEts = await GetUserDetails(NewLoggedUser);
          console.log("loadedUserDetailsSubScritionsEts:", loadedUserDetailsSubScritionsEts);
          SetUserDetailsBasedOnTheLoadedData(loadedUserDetailsSubScritionsEts)
          // console.log("loggedUserDetails:", loggedUserDetails);
          // set_userDetails(loggedUserDetails);
          set_loggedUser(NewLoggedUser);
          set_loggedUserFromFirebase(firebaseUser);
          // getDoc()
          // await refreshUserData();

          console.log("After refreshUserData");
        }
        catch (errorAfterAuth) {
          console.log("errorAfterAuth:", errorAfterAuth);
        }
      }
      else {
        // console.log('Event when no firebaseUser:', firebaseUser);
        // set_userAfterLogin( null );
        set_loggedUser(null);
        set_userDetails(null);
      }

      if (loading === true) {
        set_loading(false)
      }

      console.log("After finishing the auth event");

    });




    return () => {
      unsubscribeEvent();
    }

  }, [

    // in this effect we set the loggedUser, if we include here can become a loop :)
    // loggedUser

  ]);

  /**
   * GetUserDetails will load the details for the user, the current subscrition plan and other details if need
   * @param authUser 
   * @returns 
   */
  const GetUserDetails = async (authUser: IFirebase_UserAuth) => {
    console.log("authUser for getting the user Details:", authUser);
    const results = await express_post_users("GetUserDetails", {
      userId: authUser.uid,
      userEmail: authUser.email
    }, authUser);
    // return results.userDetails as IUserDetails;
    return results;
  }
  const LoadTheUserDetails = async () => {
    const result = await GetUserDetails(getLoggedUser());
    SetUserDetailsBasedOnTheLoadedData(result);
  }
  const SetUserDetailsBasedOnTheLoadedData = (loadedData) => {
    // const userDetailsFor: IUserDetails = loadedData.userDetails;
    set_userDetails(loadedData.userDetails as IUserDetails);
    set_subscriptions(loadedData.subscritions as IPlan[]);
    set_subscription(loadedData.userSubscription as IPlan)

  }

  /*useEffect(() => {
    if (loggedUser !== "not-set") {
      set_loading(false)
    }

    // if userDetails is null we need to load the details for the user
    if (loggedUser !== null && userDetails === null) {
      LoadTheUserDetails()
    }

  }, [
    // here should go all properties that are related to loading the application, from logged user to properties for the application and simillar things, for now we have only loggedUser that should be loaded null or value :)
    loggedUser
  ]);*/

  return <GlobalContext.Provider value={{
    loggedUser: loggedUser,
    getLoggedUser: getLoggedUser,
    isLogged: isLogged,
    loading: loading,
    loggedUserFromFirebase,

    userDetails: userDetails,
    getLoggedUserDetails: getLoggedUserDetails,
    LoadTheUserDetails,

    subscription,
    set_subscription,
    subscriptions,
    getSubscription,

    // functions for attaching files :)
    attachedFiles: attachedFiles,
    set_attachedFiles: set_attachedFiles,

    globalStateChanged,
    setGlobalStateChanged
  }}>
    {children}
  </GlobalContext.Provider>

}