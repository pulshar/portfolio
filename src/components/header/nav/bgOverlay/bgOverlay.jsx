import styles from "./styles.module.scss";

import { motion } from "framer-motion";

export default function BgOverlay({ closeSideNav }) {
  return (
    <motion.div
      initial={{ opacity: 0, backdropFilter: "blur(0) grayscale(0)" }}
      animate={{ opacity: 1, backdropFilter: "blur(2px) grayscale(1)" }}
      exit={{ opacity: 0, backdropFilter: "blur(0) grayscale(0)" }}
      transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
      onClick={closeSideNav}
      className={styles.bgOverlay}
    ></motion.div>
  );
}
