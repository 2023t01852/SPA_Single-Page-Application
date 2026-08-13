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
      <h2>About</h2>
      <p>
        This project demonstrates a React SPA with <strong>React Router</strong>, shared state,
        and smooth page transitions.
      </p>
      <p>Current theme is <strong>{theme}</strong>.</p>
      <p>The app remains fast and responsive during navigation.</p>
    </motion.div>
  );
}
export default About;
