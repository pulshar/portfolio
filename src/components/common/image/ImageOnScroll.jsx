import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ImageOnScroll({ children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const value = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div ref={ref} style={{ "--progress": value }}>
      {children}
    </motion.div>
  );
}
