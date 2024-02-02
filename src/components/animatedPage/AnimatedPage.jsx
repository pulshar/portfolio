/* eslint-disable react/display-name */
import { motion } from "framer-motion";
import styles from "./styles.module.scss";
import { useEffect } from "react";
import { useLenis } from "@studio-freight/react-lenis";
import { Logo } from "../../assets/images/Logo";

const AnimatedPage = ({ children, text }) => {
  const lenisScroll = useLenis();
  // console.log(lenisScroll);
  const pageVariants = {
    initial: { y: 100, position: "relative", zIndex: 1 },
    enter: {
      y: 0,
      zIndex: "auto",
      transition: {
        delay: 0.3,
        duration: 1,
        ease: [0.76, 0, 0.24, 1],
        zIndex: { delay: 1.5 },
      },
    },
    leave: {
      y: -100,
      transition: {
        delay: 0.4,
        duration: 0.5,
        ease: [0.76, 0, 0.24, 1],
      },
    },
  };

  const goToTop = () => {
    window.scrollTo(0, 0);
  };
  useEffect(() => {
    goToTop();
    lenisScroll?.stop();
    // console.log("changed");
    // lenisScroll?.start();
    setTimeout(() => {
      lenisScroll?.start();
    }, 1000);
  }, [lenisScroll]);
  return (
    <>
      <motion.div
        className={styles.slideIn}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.5, ease: [0.7, 0, 0.3, 1], delay: 0.2 }}
      >
        <motion.div
          className={styles.loadingLogo}
          initial={{ opacity: 0, y: 200, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1], delay: 0.4 }}
        >
          {Logo}
        </motion.div>
      </motion.div>
      <motion.div
        className={styles.slideOut}
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 0 }}
        transition={{ duration: 0.5, ease: [0.7, 0, 0.3, 1], delay: 0.5 }}
      >
        <motion.h1
          className={styles.loadingLogo}
          initial={{ opacity: 1, y: 0, x: "-50%" }}
          animate={{ opacity: 0, y: -200, x: "-50%" }}
          exit={{ opacity: 0, y: -200 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1], delay: 0.4 }}
        >
          {Logo}
        </motion.h1>
      </motion.div>

      <motion.div
        variants={pageVariants}
        initial="initial"
        animate="enter"
        // exit="leave"
      >
        {children}
      </motion.div>
    </>
  );
};

export default AnimatedPage;
