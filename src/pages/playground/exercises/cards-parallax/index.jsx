import styles from "./styles.module.scss";
import { projects } from "./data/data";
import Card from "./components/Card";
import { useScroll } from "framer-motion";
import { useRef } from "react";

export default function CardsParallax() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });
  return (
    <div ref={container} className={styles.exerciseWrapper}>
      {projects.map((project, i) => {
        const targetScale = 1 - (projects.length - i) * 0.05;
        // console.log(targetScale);
        return (
          <Card
            key={`p_${i}`}
            i={i}
            {...project}
            progress={scrollYProgress}
            range={[i * 0.25, 1]}
            targetScale={targetScale}
          />
        );
      })}
    </div>
  );
}
