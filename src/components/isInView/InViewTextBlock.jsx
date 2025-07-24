import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import styles from "./inViewTextBlock.module.scss";

export default function InViewTextBlock({ children, once = true }) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: once,
    amount: 0.2,
  });

  return (
    <motion.div
      ref={ref}
      className={`${styles.anim} ${isInView ? styles.visible : ""}`}
    >
      {children}
    </motion.div>
  );
}
