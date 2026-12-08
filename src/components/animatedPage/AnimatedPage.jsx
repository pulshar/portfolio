import { motion, useReducedMotion } from "framer-motion";
import { useEffect } from "react";
import { useScrollContext } from "../../contexts/scrollContext";
import styles from "./styles.module.scss";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
const EASE_MASK = [0.76, 0, 0.24, 1];

const AnimatedPage = ({ children }) => {
  const { scroll } = useScrollContext();
  const shouldReduceMotion = useReducedMotion();

  const pageVariants = shouldReduceMotion
    ? {
        initial: { opacity: 1 },
        enter: { opacity: 1 },
        exit: { opacity: 1 },
      }
    : {
        initial: { opacity: 0, y: 12 },
        enter: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.4,
            ease: EASE_EDITORIAL,
          },
        },
        exit: {
          opacity: 0,
          y: -8,
          transition: {
            duration: 0.24,
            ease: EASE_EDITORIAL,
          },
        },
      };

  useEffect(() => {
    window.scrollTo(0, 0);
    if (scroll.current) {
      scroll.current.start();
      const newContainer = document.getElementById("main");
      if (newContainer && scroll.current.addScrollElements) {
        scroll.current.addScrollElements(newContainer);
      }
    }
  }, [scroll]);

  return (
    <>
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          className={styles.editorialVeil}
          initial={{ scaleY: 1, transformOrigin: "top" }}
          animate={{
            scaleY: 0,
            transformOrigin: "top",
            transition: { duration: 0.38, ease: EASE_MASK },
          }}
          exit={{
            scaleY: 1,
            transformOrigin: "bottom",
            transition: { duration: 0.26, ease: EASE_MASK },
          }}
        />
      )}

      <motion.div
        variants={pageVariants}
        initial="initial"
        animate="enter"
        exit="exit"
        style={{ overflowX: "clip" }}
      >
        {children}
      </motion.div>
    </>
  );
};

export default AnimatedPage;
