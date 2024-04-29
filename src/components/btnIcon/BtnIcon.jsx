import styles from "./styles.module.scss";
import useOnClickOutside from "../../hooks/useClickOutside";
import { useRef } from "react";

import { motion } from "framer-motion";
export default function BtnIcon({ isOpen, setIsOpen }) {
  const ref = useRef(null);

  useOnClickOutside(ref, () => {
    setIsOpen(false);
  });
  return (
    <motion.button
      ref={ref}
      whileHover={{ scale: 1.35 }}
      whileTap={{ scale: 1.15 }}
      transition={{ type: "spring", stiffness: 600, damping: 12 }}
      className={styles.btnPop}
      onClick={() => setIsOpen(!isOpen)}
      aria-label="Button for further info about the project"
    >
      <svg viewBox="0 0 12 24">
        <path
          fill="currentColor"
          d="M7.6,0c1.9,0,3.5,1.5,3.5,3.5S9.5,6.9,7.6,6.9S4.1,5.4,4.1,3.5S5.7,0,7.6,0z M10.8,21.4c-0.2-0.6-0.8-1-1.4-0.8
	l-1.1,0.3l1.6-9.8c0.1-0.4-0.1-0.8-0.4-1.1C9.1,9.8,8.7,9.7,8.3,9.8L1.7,12c-0.6,0.2-0.9,0.9-0.7,1.5c0.2,0.6,0.9,0.9,1.5,0.7l2-0.6
	l-1.2,8.1c-0.2,1.4,1.1,2.7,2.5,2.3L7,23.6c0,0,0.1,0,0.1,0l0.5-0.2l0.1,0l0,0l2.3-0.6C10.6,22.6,10.9,22,10.8,21.4z"
        />
      </svg>
    </motion.button>
  );
}
