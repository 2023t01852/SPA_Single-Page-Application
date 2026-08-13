import { createContext, useState } from "react";

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [user, setUser] = useState("Guest");
  const [theme, setTheme] = useState("light");
  const [siteMessage, setSiteMessage] = useState(
    "This single page app uses React Router and shared state."
  );
  const [notification, setNotification] = useState({
    visible: false,
    message: "",
    type: "info",
  });

  const showNotification = (message, type = "info", timeout = 3000) => {
    setNotification({ visible: true, message, type });
    if (timeout > 0) {
      setTimeout(() => setNotification((prev) => ({ ...prev, visible: false })), timeout);
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        theme,
        setTheme,
        siteMessage,
        setSiteMessage,
        notification,
        setNotification,
        showNotification,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
