// @ts-nocheck
import { createContext, useContext, useEffect, useState } from "react";
import { getMe, loginUser, registerUser } from "../api";

const AuthContext = createContext(null);
const STORAGE_KEY = "todoapp-auth";


export function AuthProvider({ children }) {
  /*
    Live Coding Template: Auth state
  */
//   const [token, setToken] = useState("");
//   const [user, setUser] = useState(null);
//   const [isBooting, setIsBooting] = useState(true);

  useEffect(() => {
    async function restoreSession() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);

        if (!raw) {
          return;
        }

        const parsed = JSON.parse(raw);

        if (!parsed?.token) {
          return;
        }

        setToken(parsed.token);
        const me = await getMe(parsed.token);
        setUser(me.user);
      } catch (error) {
        localStorage.removeItem(STORAGE_KEY);
        setToken("");
        setUser(null);
      } finally {
        setIsBooting(false);
      }
    }

    restoreSession();
  }, []);

  useEffect(() => {
    if (!token || !user) {
      localStorage.removeItem(STORAGE_KEY);
      return;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify({ token, user }));
  }, [token, user]);

  async function login(payload) {
    /*
      Live Coding Template: Login flow
    */
    // const result = await loginUser(payload);
    // setToken(result.token);
    // setUser(result.user);
    // return result;
  }

  async function register(payload) {
    /*
      Live Coding Template: Register flow
      
    */
    // const result = await registerUser(payload);
    // setToken(result.token);
    // setUser(result.user);
    // return result;
  }

  function logout() {
    /*
      Live Coding Template: Logout flow
     
    */
    // setToken("");
    // setUser(null);
    // localStorage.removeItem(STORAGE_KEY);
  }

  // Class TODO (live coding sample):

//   const value = {
//     token,
//     user,
//     isAuthenticated: Boolean(token && user),
//     isBooting,
//     login,
//     register,
//     logout,
//   };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
