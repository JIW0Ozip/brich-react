import { useState } from "react";
import { fetchUserInfo } from "../http/user/userFetch";
import { UserContext } from "./UserContext.jsx";

export default function UserContextProvider({ children }) {
  const [user, setUser] = useState();
  const contextActions = {
    user,
    login() {
      (async () => {
        const userInfo = await fetchUserInfo();
        setUser(userInfo);
      })();
    },
    logout() {
      setUser(null);
      localStorage.removeItem("_token_");
    },
  };
  return (
    <UserContext.Provider value={contextActions}>
      {children}
    </UserContext.Provider>
  );
}
