import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function IsInView({
  children,
  animFrom = "bottom",
  delay = 0,
  ...attributes
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.2,
  });

  let fromValue;

  if (animFrom === "top" || animFrom === "left") {
    fromValue = "-100%";
  }
  if (animFrom === "bottom" || animFrom === "right") {
    fromValue = "100%";
  }

  return (
    <div ref={ref} {...attributes}>
      {animFrom === "top" || animFrom === "bottom" ? (
        <motion.div
          initial={animFrom === "top" ? { y: "-100%" } : { y: "100%" }}
          animate={
            isInView
              ? {
                  y: 0,
                  transition: {
                    duration: 1,
                    ease: [0.16, 1, 0.3, 1],
                    delay: delay,
                  },
                }
              : { y: fromValue }
          }
        >
          {children}
        </motion.div>
      ) : (
        <motion.div
          initial={animFrom === "left" ? { x: "-100%" } : { x: "100%" }}
          animate={
            isInView
              ? {
                  x: 0,
                  transition: {
                    duration: 1,
                    ease: [0.16, 1, 0.3, 1],
                    delay: delay,
                  },
                }
              : { x: fromValue }
          }
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
