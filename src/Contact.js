import { motion } from "framer-motion";
import { useContext, useState, useEffect } from "react";
import { AppContext } from "./Context/AppContext";

function Contact() {
  const { user, setUser, setSiteMessage } = useContext(AppContext);
  const [name, setName] = useState(user);
  const [showInline, setShowInline] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = name.trim();
    setUser(trimmed || "Guest");
    setSiteMessage(
      `Hello ${trimmed || "Guest"}, thanks for visiting the contact page!`
    );
    setShowInline(true);
  };

  useEffect(() => {
    if (!showInline) return;
    const id = setTimeout(() => setShowInline(false), 2800);
    return () => clearTimeout(id);
  }, [showInline]);

  return (
    <motion.div
      className="page page-contact"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.35 }}
    >
      <h2>Contact</h2>
      <p>
        Current user: <strong>{user}</strong>
      </p>
      <form onSubmit={handleSubmit} className="contact-form">
        <label>
          Set your display name:
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="text-input"
            placeholder="Type your name"
          />
        </label>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <button type="submit" className="submit-button">
            Update
          </button>
          {showInline && <span className="inline-notice success">Successfully edited</span>}
        </div>
      </form>
      <p>After submitting the form, the Home page greeting will update automatically.</p>
    </motion.div>
  );
}
export default Contact;
