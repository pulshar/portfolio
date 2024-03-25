/* eslint-disable react/display-name */
import { motion } from "framer-motion";
import styles from "./styles.module.scss";
import { useEffect } from "react";
import Logo from "../../assets/svg/Logo";
import { useScrollContext } from "../../contexts/scrollContext";

const AnimatedPage = ({ children, text }) => {
  const { scroll } = useScrollContext();

  const body = document.querySelector("body");

  const pageVariants = {
    initial: { y: 100 },
    enter: {
      y: 0,
      transition: {
        delay: 0.3,
        duration: 1,
        ease: [0.76, 0, 0.24, 1],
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

  useEffect(() => {
    const goToTop = () => {
      window.scrollTo(0, 0);
      console.log("top");
    };
    goToTop();
    if (scroll && scroll.current) scroll.current.stop();

    body.classList.add("noScroll");
    setTimeout(() => {
      if (scroll && scroll.current) scroll.current.start();
      body.classList.remove("noScroll");
    }, 1000);

    const newContainer = document.getElementById("main");
    if (scroll && scroll.current) {
      // Call the method to add scroll elements from the new container
      scroll.current.addScrollElements(newContainer);
    }
  }, []);
  return (
    <>
      <motion.div
        className={styles.slideIn}
        initial={false}
        animate={{ y: "100%" }}
        exit={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.7, 0, 0.3, 1], delay: 0.3 }}
      >
        <motion.div
          className={styles.loadingLogo}
          initial={{ opacity: 0, y: 0, x: "-50%" }}
          animate={{ opacity: 1, y: 500, x: "-50%" }}
          exit={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1], delay: 0.35 }}
        >
          <Logo />
        </motion.div>
      </motion.div>
      <motion.div
        className={styles.slideOut}
        initial={{ y: 0 }}
        animate={{ y: "-100%" }}
        exit={{ y: "-100%" }}
        transition={{ duration: 0.5, ease: [0.7, 0, 0.3, 1], delay: 0.5 }}
      >
        <motion.h1
          className={styles.loadingLogo}
          initial={{ opacity: 1, y: 0, x: "-50%" }}
          animate={{ opacity: 0, y: -500, x: "-50%" }}
          exit={{ opacity: 0, y: -500 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1], delay: 0.3 }}
        >
          <Logo />
        </motion.h1>
      </motion.div>

      <motion.div
        variants={pageVariants}
        initial="initial"
        animate="enter"
        // exit="leave"
        style={{ overflowX: "clip" }}
      >
        {children}
      </motion.div>
    </>
  );
};

export default AnimatedPage;
