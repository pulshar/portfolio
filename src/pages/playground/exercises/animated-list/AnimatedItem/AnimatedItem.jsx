import { motion } from "framer-motion";

export default function AnimatedItem({ children, cssClass }) {
  const variants = {
    initial: {
      opacity: 0,
      height: 0,
      y: -20,
    },
    enter: {
      opacity: 1,
      height: "auto",
      y: 0,
      transition: {
        type: "spring",
        bounce: 0.35,
        duration: 0.5,
        // delay: 0.1,
      },
    },
    leave: {
      opacity: 0,
      height: 0,
      y: -20,
      transition: {
        type: "spring",
        bounce: 0,
        duration: 0.3,
        // delay: 0.1,
      },
    },
  };
  return (
    <motion.li
      style={{ position: "relative" }}
      className={cssClass}
      variants={variants}
      initial="initial"
      animate="enter"
      exit="leave"
      // layout
    >
      {children}
    </motion.li>
  );
}
