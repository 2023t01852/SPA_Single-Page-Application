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
      {/* Contact Header with Illustration */}
      <div className="contact-header">
        <div className="contact-illustration">
          <svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="contactGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#61dafb" />
                <stop offset="100%" stopColor="#00d4ff" />
              </linearGradient>
            </defs>
            {/* Envelope icon */}
            <rect x="50" y="80" width="200" height="120" fill="none" stroke="url(#contactGradient)" strokeWidth="3" rx="10" />
            <line x1="50" y1="80" x2="150" y2="150" stroke="#61dafb" strokeWidth="2.5" />
            <line x1="250" y1="80" x2="150" y2="150" stroke="#61dafb" strokeWidth="2.5" />
            
            {/* Decorative dots */}
            <circle cx="100" cy="220" r="6" fill="#61dafb" opacity="0.7" />
            <circle cx="150" cy="230" r="6" fill="#00d4ff" opacity="0.7" />
            <circle cx="200" cy="220" r="6" fill="#61dafb" opacity="0.7" />
            
            {/* Decorative circles */}
            <circle cx="150" cy="150" r="80" fill="none" stroke="#61dafb" strokeWidth="1.5" opacity="0.3" />
            <circle cx="150" cy="150" r="100" fill="none" stroke="#00d4ff" strokeWidth="1" opacity="0.2" />
          </svg>
        </div>
        <div className="contact-text">
          <h1>Get In Touch</h1>
          <p className="intro-text">Update your profile information and stay connected</p>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="contact-content">
        <motion.div 
          className="form-container"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="current-user-info">
            <div className="user-avatar">👤</div>
            <div className="user-details">
              <span className="label">Current User</span>
              <span className="user-name">{user}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="display-name" className="form-label">
                <span className="label-text">Update Your Display Name</span>
                <span className="label-icon">✏️</span>
              </label>
              <input
                id="display-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="text-input"
                placeholder="Enter your new name..."
                type="text"
              />
            </div>

            <motion.button 
              type="submit" 
              className="submit-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>✓ Update Profile</span>
            </motion.button>

            {showInline && (
              <motion.div 
                className="success-message"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <span className="success-icon">✓</span>
                Successfully updated!
              </motion.div>
            )}
          </form>

          <p className="form-hint">💡 After submitting, the Home page greeting will update automatically.</p>
        </motion.div>

        {/* Info Cards */}
        <motion.div 
          className="info-cards"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="info-card">
            <div className="card-icon">🌐</div>
            <h3>Online</h3>
            <p>Stay connected with real-time updates</p>
          </div>

          <div className="info-card">
            <div className="card-icon">🔒</div>
            <h3>Secure</h3>
            <p>Your data is safe with us</p>
          </div>

          <div className="info-card">
            <div className="card-icon">📱</div>
            <h3>Responsive</h3>
            <p>Perfect on all devices</p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
export default Contact;
