import styles from "./styles.module.scss";

import { motion, AnimatePresence } from "framer-motion";

export default function BgOverlay({ closeSideNav }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        onClick={() => {
          closeSideNav();
        }}
        className={styles.bgOverlay}
      ></motion.div>
    </AnimatePresence>
  );
}
