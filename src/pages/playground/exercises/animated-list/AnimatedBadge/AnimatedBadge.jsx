import { motion } from "framer-motion";

export default function AnimatedBadge({ children }) {
  const variants = {
    initial: {
      opacity: 0,
      scale: 0,
    },
    enter: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        // bounce: 0.35,
        duration: 0.3,
        // delay: 0.1,
      },
    },
    leave: {
      opacity: 0,
      scale: 0,
      transition: {
        type: "spring",
        bounce: 0,
        duration: 0.15,
        // delay: 0.1,
      },
    },
  };
  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="enter"
      exit="leave"
      // layout
    >
      {children}
    </motion.div>
  );
}
