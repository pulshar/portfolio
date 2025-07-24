import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import styles from "./styles.module.scss";
import { ArrowUp } from "lucide-react";
import { useState } from "react";

const animation = {
  initial: { scale: 0, y: 200 },
  enter: {
    scale: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] },
  },
  closed: {
    scale: 0,
    y: 200,
    transition: { duration: 0.4, ease: [0.32, 0, 0.67, 0] },
  },
};

export default function BackToTopBtn() {
  const [isVisible, setIsVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(pathLength, "change", (latest) =>
    // setPercentage(Math.round(latest))
    setIsVisible(latest >= 0.2 ? true : false)
  );

  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <motion.figure
      className={styles.progress}
      variants={animation}
      initial="initial"
      animate={isVisible ? "enter" : "closed"}
    >
      <a
        onClick={goToTop}
        className={styles.backTopBtn}
        aria-label="Back to top"
      >
        <ArrowUp className={styles.icon} size={26} />
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" className={styles.bg} />
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            className={styles.indicator}
            style={{ pathLength }}
          />
        </svg>
      </a>
    </motion.figure>
  );
}
