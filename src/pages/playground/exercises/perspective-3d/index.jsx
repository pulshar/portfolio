import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import styles from "./styles.module.scss";

export default function Perspective3D() {
  document.querySelector("section .container").classList.add("no-lines");
  const container = useRef();
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 400px", "0.85 start"],
  });

  const opacity = useTransform(scrollYProgress, [0.2, 0.4], [0, 1]);
  const scale = useTransform(scrollYProgress, [0.2, 1], [0.5, 3]);
  const z = useTransform(scrollYProgress, [0.2, 1], [0, 180]);

  return (
    <div className={styles.exerciseWrapper} ref={container}>
      <div className={styles.body}>
        <Text
          progress={scrollYProgress}
          range={[0, 0.05, 0.15, 0.2]}
          valuesOpacity={[0, 1, 1, 0]}
          valuesScale={[1, 1, 1, 0.8]}
        >
          Stryds
        </Text>
        <Text
          progress={scrollYProgress}
          range={[0.25, 0.4, 0.5, 0.6]}
          valuesOpacity={[0, 1, 1, 0]}
          valuesScale={[0.8, 0.9, 1, 1]}
        >
          <span>A </span>social app
          <span>
            {" "}
            and
            <br />
          </span>
          health app
          <span> in one.</span>
        </Text>
        <Text
          progress={scrollYProgress}
          range={[0.65, 0.8, 0.9, 1]}
          valuesOpacity={[0, 1, 1, 0]}
          valuesScale={[0.8, 0.9, 1, 1]}
        >
          <span>
            Because healthy
            <br />
            habits stick{" "}
          </span>
          together<span>.</span>
        </Text>
        <div className={styles.carouselContainer}>
          <motion.div
            className={styles.carousel}
            style={{ opacity, scale, rotateZ: z }}
          >
            <div>
              <img
                src="/images/exercises/demos-images/3d-carousel/02.jpg"
                alt="image"
              />
            </div>
            <div>
              <img
                src="/images/exercises/demos-images/3d-carousel/01.jpg"
                alt="image"
              />
            </div>
            <div>
              <img
                src="/images/exercises/demos-images/3d-carousel/04.jpg"
                alt="image"
              />
            </div>
            <div>
              <img
                src="/images/exercises/demos-images/3d-carousel/03.jpg"
                alt="image"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

const Text = ({ children, progress, range, valuesOpacity, valuesScale }) => {
  const opacity = useTransform(progress, range, valuesOpacity);
  const scale = useTransform(progress, range, valuesScale);
  return (
    <div className={styles.textContainer}>
      <motion.p style={{ opacity, scale }}>{children}</motion.p>
    </div>
  );
};
