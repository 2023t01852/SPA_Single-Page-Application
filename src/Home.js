import { motion } from "framer-motion";
import { useContext } from "react";
import { AppContext } from "./Context/AppContext";

function Home({ isInitialLoad = false }) {
  const { user, siteMessage } = useContext(AppContext);

  return (
    <motion.div
      className="page page-home"
      initial={isInitialLoad ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={isInitialLoad ? { duration: 0 } : { duration: 0.35 }}
    >
      {/* Hero Section with Decorative Banner */}
      <div className="hero-banner">
        <svg className="hero-illustration" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="gradientFill" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#61dafb" />
              <stop offset="100%" stopColor="#00d4ff" />
            </linearGradient>
          </defs>
          {/* Decorative Circles */}
          <circle cx="80" cy="50" r="40" fill="#61dafb" opacity="0.3" />
          <circle cx="320" cy="80" r="60" fill="#00d4ff" opacity="0.2" />
          <circle cx="200" cy="250" r="50" fill="#61dafb" opacity="0.25" />
          
          {/* Main Illustration - Rocket */}
          <g transform="translate(200, 120)">
            <rect x="-15" y="-50" width="30" height="60" fill="url(#gradientFill)" rx="5" />
            <circle cx="0" cy="-55" r="15" fill="#61dafb" />
            <polygon points="-15,10 -25,30 0,25 25,30 15,10" fill="#ff6b6b" />
            <polygon points="-20,20 -30,35 -15,30" fill="#ff5252" />
            <polygon points="20,20 30,35 15,30" fill="#ff5252" />
            <circle cx="-5" cy="5" r="3" fill="#fff" />
            <circle cx="5" cy="5" r="3" fill="#fff" />
          </g>

          {/* Stars */}
          {[...Array(8)].map((_, i) => (
            <circle key={i} cx={Math.random() * 400} cy={Math.random() * 100} r="2" fill="#61dafb" opacity="0.6" />
          ))}
        </svg>
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Your SPA!</h1>
          <p className="hero-subtitle">A modern, fast, and responsive single-page application</p>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="welcome-section">
        <div className="welcome-card">
          <div className="card-icon">👋</div>
          <h2>Welcome back, <strong>{user}</strong>!</h2>
          <p>{siteMessage}</p>
        </div>

        <div className="features-grid">
          <motion.div 
            className="feature-card"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <div className="feature-icon">⚡</div>
            <h3>Lightning Fast</h3>
            <p>Navigate without full page reloads</p>
          </motion.div>

          <motion.div 
            className="feature-card"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <div className="feature-icon">✨</div>
            <h3>Smooth Animations</h3>
            <p>Beautiful page transitions and effects</p>
          </motion.div>

          <motion.div 
            className="feature-card"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <div className="feature-icon">🎯</div>
            <h3>Responsive Design</h3>
            <p>Perfect on any device or screen size</p>
          </motion.div>

          <motion.div 
            className="feature-card"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <div className="feature-icon">🚀</div>
            <h3>Modern Tech</h3>
            <p>Built with React and cutting-edge tools</p>
          </motion.div>
        </div>
      </div>

      <div className="navigation-hint">
        <p>💡 Use the links above to navigate and explore different pages</p>
      </div>
    </motion.div>
  );
}
export default Home;

