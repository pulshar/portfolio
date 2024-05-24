import styles from "./styles.module.scss";
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import useScreenSize from "../../../../hooks/useScreenSize";

export default function MaskCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isWrapperHovered, setisWrapperHovered] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const { width } = useScreenSize();
  const size = isHovered ? width / 3.5 : width / 35;
  const ref = useRef(null);

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + size / 2);
    const middleY = clientY - (top + size / 2);
    setPosition({ x: middleX, y: middleY });
    setisWrapperHovered(true);
  };

  const reset = () => {
    // setPosition({ x: 0, y: 0 });
    setisWrapperHovered(false);
  };

  const { x, y } = position;

  return (
    <motion.div
      className={styles.exerciseWrapper}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
      <div
        ref={ref}
        className={styles.container}
        onMouseMove={handleMouse}
        onMouseLeave={reset}
      >
        <motion.div
          className={styles.mask}
          animate={{
            WebkitMaskPosition: `${x}px ${y}px`,
            WebkitMaskSize: `${size}px`,
            opacity: isWrapperHovered ? 1 : 0,
          }}
          transition={{ type: "tween", ease: "backOut", duration: 0.5 }}
        >
          <p
            onMouseEnter={() => {
              setIsHovered(true);
            }}
            onMouseLeave={() => {
              setIsHovered(false);
            }}
          >
            This generated lorem ipsum is therefore always free from some
            repetition, injected humour, or non-characteristic words etc.
          </p>
        </motion.div>

        <div className={styles.body}>
          <p>
            There are <span>many variations</span> of passages of lorem ipsum
            text available, but the majority have suffered alteration in some
            form.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
