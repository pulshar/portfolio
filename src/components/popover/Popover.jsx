import useKeypress from "../../hooks/useKeyPress";
import { motion } from "framer-motion";

import styles from "./styles.module.scss";

export default function Popover({ text, setIsOpen }) {
  useKeypress("Escape", () => {
    setIsOpen(false);
  });

  return (
    <div className={styles.popoverWrapper}>
      <motion.div
        // className={`${styles.popover}`}
        className={`${styles.popover}`}
        initial={{ y: -5, opacity: 0 }}
        animate={{
          y: 0,
          opacity: 1,
          transition: { duration: 0.35, ease: "backOut" },
        }}
        exit={{
          scale: 0.95,
          opacity: 0,
          transition: { duration: 0.2, ease: "backOut" },
        }}
      >
        {text}
      </motion.div>
    </div>
  );
}
