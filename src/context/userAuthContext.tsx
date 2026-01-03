import {
  GoogleAuthProvider,
  User,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../firebaseConfig";
import { ProfileInfo } from "@/types";

interface IUserAuthProviderProps {
  children: React.ReactNode;
}

type AuthContextData = {
  user: User | null;
  loading: boolean;
  logIn: typeof logIn;
  signUp: typeof signUp;
  logOut: typeof logOut;
  googleSignIn: typeof googleSignIn;
  updateProfileInfo: typeof updateProfileInfo;
};

const logIn = (email: string, password: string) => {
  return signInWithEmailAndPassword(auth, email, password);
};

const signUp = (email: string, password: string) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

const logOut = () => {
  signOut(auth);
};

const googleSignIn = () => {
  const googleAuthProvider = new GoogleAuthProvider();
  // Додаткові налаштування для Google Auth
  googleAuthProvider.setCustomParameters({
    prompt: 'select_account'
  });
  return signInWithPopup(auth, googleAuthProvider);
};

const updateProfileInfo = (profileInfo: ProfileInfo) => {
  console.log("The user profileInfo is : ", profileInfo);
  return updateProfile(profileInfo.user!, {
    displayName: profileInfo.displayName,
    photoURL: profileInfo.photoURL,
  });
};

export const userAuthContext = createContext<AuthContextData>({
  user: null,
  loading: true,
  logIn,
  signUp,
  logOut,
  googleSignIn,
  updateProfileInfo,
});

export const UserAuthProvider: React.FunctionComponent<IUserAuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // useEffect(() => {
  //   const unsubscribe = onAuthStateChanged(auth, (user) => {
  //     console.log("I am in useEffect and user is : ", user);
  //     if (user) {
  //       console.log("The logged in user state is : ", user);
  //       setUser(user);
  //     }
  //
  //     return () => {
  //       unsubscribe();
  //     };
  //   });
  // });

  useEffect(() => {
    // 🔹 Підписка на зміну стану авторизації у Firebase
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      console.log("Auth state changed. Current user:", currentUser);
      setUser(currentUser); // зберігає користувача або null
      setLoading(false); // встановлюємо loading на false після отримання користувача
    });

    // 🔹 Очистка при розмонтуванні компонента
    return unsubscribe;
  }, []); // ✅ порожній масив, щоб виконати лише один раз при монтуванні

  const value: AuthContextData = {
    user,
    loading,
    logIn,
    signUp,
    logOut,
    googleSignIn,
    updateProfileInfo,
  };
  return (
    <userAuthContext.Provider value={value}>
      {children}
    </userAuthContext.Provider>
  );
};

export const useUserAuth = () => {
  return useContext(userAuthContext);
};
