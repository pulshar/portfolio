import { motion } from "framer-motion";

export default function AnimatedComponent({ children, variants }) {
  return (
    <motion.div
      variants={variants}
      initial={variants.initial}
      animate={variants.enter}
    >
      {children}
    </motion.div>
  );
}
