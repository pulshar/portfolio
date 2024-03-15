import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import styles from "./style.module.scss";
import LogoStroke from "../../assets/svg/LogoStroke";

export default function StickyParagraph({ paragraph }) {
  const text = useRef(null);
  const { scrollYProgress } = useScroll({
    target: text,
    // offset: ["start 0.6", "end 1.1"],
    offset: ["start 0", "end 1.1"],
  });

  const dataOffsetDot = useTransform(scrollYProgress, [0, 1], [376, 0]);
  const dataOffsetLetter = useTransform(scrollYProgress, [0, 1], [2765, 0]);
  const words = paragraph.split(" ");
  return (
    <motion.div ref={text} className={styles.stickySection}>
      <div className={`container no-lines ${styles.paragraphWrapper}`}>
        <div className="grid full-height center">
          <div className={styles.paragraph}>
            {/* <motion.div
              className={styles.dot}
              style={{ scale, x: "-50%", y: "-50%" }}
            ></motion.div> */}
            <div className={styles.logoStroke}>
              <LogoStroke
                dataOffsetDot={dataOffsetDot}
                dataOffsetLetter={dataOffsetLetter}
              />
            </div>
            {words.map((word, i) => {
              const start = i / words.length;
              const end = start + 1 / words.length;
              return (
                <Word key={i} progress={scrollYProgress} range={[start, end]}>
                  {word}
                </Word>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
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
