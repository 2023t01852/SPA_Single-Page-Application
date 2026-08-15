import { motion } from "framer-motion";
import { useContext } from "react";
import { AppContext } from "./Context/AppContext";

function About() {
  const { theme } = useContext(AppContext);

  return (
    <motion.div
      className="page page-about"
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.35 }}
    >
      {/* About Header with Illustration */}
      <div className="about-header">
        <div className="about-illustration">
          <svg viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="aboutGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#61dafb" />
                <stop offset="100%" stopColor="#00d4ff" />
              </linearGradient>
            </defs>
            {/* Brain/Tech Icon */}
            <circle cx="150" cy="80" r="50" fill="url(#aboutGradient)" opacity="0.3" />
            <circle cx="150" cy="80" r="35" fill="none" stroke="#61dafb" strokeWidth="2" />
            
            {/* Brain lobes */}
            <circle cx="130" cy="65" r="12" fill="#61dafb" />
            <circle cx="170" cy="65" r="12" fill="#61dafb" />
            <circle cx="130" cy="95" r="12" fill="#00d4ff" />
            <circle cx="170" cy="95" r="12" fill="#00d4ff" />
            
            {/* Connecting lines */}
            <line x1="130" y1="65" x2="170" y2="65" stroke="#61dafb" strokeWidth="2" />
            <line x1="130" y1="95" x2="170" y2="95" stroke="#00d4ff" strokeWidth="2" />
            <line x1="130" y1="65" x2="130" y2="95" stroke="#61dafb" strokeWidth="2" />
            <line x1="170" y1="65" x2="170" y2="95" stroke="#00d4ff" strokeWidth="2" />

            {/* Decorative elements */}
            <rect x="60" y="180" width="180" height="80" fill="none" stroke="#61dafb" strokeWidth="2" rx="10" />
            <line x1="80" y1="180" x2="80" y2="260" stroke="#00d4ff" strokeWidth="1.5" />
            <line x1="120" y1="180" x2="120" y2="260" stroke="#61dafb" strokeWidth="1.5" />
            <line x1="160" y1="180" x2="160" y2="260" stroke="#00d4ff" strokeWidth="1.5" />
            <line x1="200" y1="180" x2="200" y2="260" stroke="#61dafb" strokeWidth="1.5" />
            <line x1="240" y1="180" x2="240" y2="260" stroke="#00d4ff" strokeWidth="1.5" />
          </svg>
        </div>
        <div className="about-text">
          <h1>About This Project</h1>
          <p className="intro-text">
            A modern React Single Page Application showcasing cutting-edge web technologies and best practices.
          </p>
        </div>
      </div>

      {/* Features Section */}
      <div className="about-features">
        <motion.div 
          className="about-feature-item"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="feature-number">01</div>
          <h3>React Router</h3>
          <p>Client-side routing for smooth, lightning-fast navigation between pages without full page reloads.</p>
        </motion.div>

        <motion.div 
          className="about-feature-item"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <div className="feature-number">02</div>
          <h3>Shared State</h3>
          <p>Global context API for managing application state across different components efficiently.</p>
        </motion.div>

        <motion.div 
          className="about-feature-item"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="feature-number">03</div>
          <h3>Smooth Animations</h3>
          <p>Beautiful page transitions using Framer Motion for an enhanced user experience.</p>
        </motion.div>

        <motion.div 
          className="about-feature-item"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="feature-number">04</div>
          <h3>Responsive Design</h3>
          <p>Optimized layouts that look perfect and function flawlessly on all screen sizes.</p>
        </motion.div>

        <motion.div 
          className="about-feature-item"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <div className="feature-number">05</div>
          <h3>Current Theme</h3>
          <p><strong>{theme}</strong> - A sleek, modern dark theme with glassmorphism effects.</p>
        </motion.div>

        <motion.div 
          className="about-feature-item"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="feature-number">06</div>
          <h3>Performance First</h3>
          <p>Built for speed with optimized code splitting and lazy loading of components.</p>
        </motion.div>
      </div>

      {/* Stats Section */}
      <div className="stats-section">
        <div className="stat-card">
          <div className="stat-number">3</div>
          <div className="stat-label">Pages</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">∞</div>
          <div className="stat-label">Possibilities</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">100%</div>
          <div className="stat-label">Responsive</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">⚡</div>
          <div className="stat-label">Fast</div>
        </div>
      </div>
    </motion.div>
  );
}
export default About;
