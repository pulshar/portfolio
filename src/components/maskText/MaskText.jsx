import { motion, useInView } from "framer-motion";
import styles from "./styles.module.scss";
import { useRef } from "react";

const phrases = [
  "When I step away from digital work, I dive into my hobbies",
  "with gusto. Biking, trumpeting, and mountain exploration are",
  "my joys. They not only relax me but also ignite creativity and ",
  "provide a necessary escape from the daily grind.",
];

export default function MaskText() {
  return <Text />;
}

export function Text() {
  const animation = {
    initial: { y: "100%" },
    enter: (i) => ({
      y: "0",
      transition: {
        duration: 0.75,
        ease: [0.33, 1, 0.68, 1],
        delay: 0.075 * i,
      },
    }),
  };

  const ref = useRef(null);
  const inView = useInView(ref, {
    once: false,
    amount: 0.25,
  });

  return (
    <div className={styles.paragraph} ref={ref}>
      {phrases.map((phrase, index) => {
        return (
          <div key={index} className={styles.lineMask}>
            <motion.p
              custom={index}
              variants={animation}
              initial="initial"
              animate={inView ? "enter" : ""}
            >
              {phrase}
            </motion.p>
          </div>
        );
      })}
    </div>
  );
}
