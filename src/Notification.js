import { useContext, useEffect } from "react";
import { AppContext } from "./Context/AppContext";

function Notification() {
  const { notification, setNotification } = useContext(AppContext);

  useEffect(() => {
    if (!notification || !notification.visible) return;
    const id = setTimeout(() => {
      setNotification((prev) => ({ ...prev, visible: false }));
    }, 3000);
    return () => clearTimeout(id);
  }, [notification, setNotification]);

  if (!notification || !notification.visible) return null;

  return (
    <div className={`notification ${notification.type || "info"}`} role="status">
      {notification.message}
    </div>
  );
}

export default Notification;
