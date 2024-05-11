import { motion, useInView } from "framer-motion";
import styles from "./style.module.scss";
import { useRef } from "react";

export default function MaskWords({ paragraph }) {
  return <Text paragraph={paragraph} />;
}

export function Text({ paragraph }) {
  const animation = {
    initial: { y: "100%" },
    enter: (i) => ({
      y: "0",
      transition: {
        duration: 0.75,
        ease: [0.33, 1, 0.68, 1],
        delay: 0.01 * i,
      },
    }),
  };
  const words = paragraph.split(" ");
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: false,
    amount: 0.25,
  });

  return (
    <div className={styles.paragraph} ref={ref}>
      {words.map((word, index) => {
        return (
          <div key={index} className={styles.lineMask}>
            <motion.p
              custom={index}
              variants={animation}
              initial="initial"
              animate={inView ? "enter" : ""}
            >
              {word}
            </motion.p>
          </div>
        );
      })}
    </div>
  );
}
