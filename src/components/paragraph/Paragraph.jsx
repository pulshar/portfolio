import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import styles from "./style.module.scss";

export default function Paragraph({ paragraph }) {
  const text = useRef(null);
  const { scrollYProgress } = useScroll({
    target: text,
    offset: ["start 0.9", "start 0.2"],
  });

  // const scale = useTransform(scrollYProgress, [0, 1], [0.6, 1]);
  const words = paragraph.split(" ");
  return (
    <div className="container">
      <div className="grid flex-center height-60">
        <motion.p ref={text} className={styles.paragraph}>
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            return (
              <Word key={i} progress={scrollYProgress} range={[start, end]}>
                {word}
              </Word>
            );
          })}
        </motion.p>
      </div>
    </div>
  );
}

const Word = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <span className={styles.word}>
      <span className={styles.shadow}>{children}</span>
      <motion.span style={{ opacity: opacity }}>{children}</motion.span>
    </span>
  );
};
