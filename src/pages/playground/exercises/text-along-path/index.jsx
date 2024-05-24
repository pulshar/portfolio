import { useEffect, useRef } from "react";
import { useScroll, motion } from "framer-motion";
import styles from "./styles.module.scss";

export default function TextAlongPath() {
  const container = useRef();
  const paths = useRef([]);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });

  useEffect(() => {
    scrollYProgress.on("change", (e) => {
      paths.current.forEach((path, i) => {
        path.setAttribute("startOffset", -68 + i * 68 + e * 68 + "%");
      });
    });
  }, []);

  return (
    <motion.div
      className={styles.exerciseWrapper}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
      <div className={styles.topDiv} />
      <div className={styles.container} ref={container}>
        <svg className={styles.svg} viewBox="0 0 250 90">
          <path
            fill="none"
            id="curve"
            d="m0,88.5c61.37,0,61.5-68,126.5-68,58,0,51,68,123,68"
          />
          <text className={styles.text}>
            {[...Array(3)].map((_, i) => {
              return (
                <textPath
                  key={i}
                  ref={(ref) => (paths.current[i] = ref)}
                  startOffset={i * 68 + "%"}
                  href="#curve"
                >
                  Lorem ipsum is simply dummy text.
                </textPath>
              );
            })}
          </text>
        </svg>
      </div>
      <div className={styles.bottomDiv} />
    </motion.div>
  );
}
