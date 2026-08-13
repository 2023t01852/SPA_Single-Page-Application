import { motion } from "framer-motion";
import { useContext } from "react";
import { AppContext } from "./Context/AppContext";

function Home() {
  const { user, siteMessage } = useContext(AppContext);

  return (
    <motion.div
      className="page page-home"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
    >
      <h2>Home</h2>
      <p>
        Welcome back, <strong>{user}</strong>!
      </p>
      <p>{siteMessage}</p>
      <p>Use the links above to navigate without a full page reload.</p>
    </motion.div>
  );
}
export default Home;

