import { motion } from "framer-motion";
import { LinkIcon } from "lucide-react";
import { createPortal } from "react-dom";
import styles from "./styles.module.scss";

const scaleAnimation = {
  initial: { scale: 0, x: "-50%", y: "-50%" },
  enter: {
    scale: 1,
    x: "-50%",
    y: "-50%",
    transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] },
  },
  closed: {
    scale: 0,
    x: "-50%",
    y: "-50%",
    transition: { duration: 0.4, ease: [0.32, 0, 0.67, 0] },
  },
};

export default function Modal({ modal, items, refs }) {
  const { active, index } = modal;

  return createPortal(
    <>
      <motion.div
        ref={refs.modalContainer}
        variants={scaleAnimation}
        initial="initial"
        animate={active ? "enter" : "closed"}
        className={styles.modalContainer}
      >
        <div style={{ top: index * -100 + "%" }} className={styles.modalSlider}>
          {items.map((item, index) => {
            const { src, color } = item;
            return (
              <div
                className={styles.modal}
                style={{ backgroundColor: color }}
                key={`modal_${index}`}
              >
                <img
                  src={`/images/links/${src}`}
                  width={380}
                  height={244}
                  alt="Project image"
                />
              </div>
            );
          })}
        </div>
      </motion.div>
      <motion.div
        ref={refs.cursor}
        className={styles.cursor}
        variants={scaleAnimation}
        initial="initial"
        animate={active ? "enter" : "closed"}
      ></motion.div>
      <motion.div
        ref={refs.cursorLabel}
        className={styles.cursorLabel}
        variants={scaleAnimation}
        initial="initial"
        animate={active ? "enter" : "closed"}
      >
        <LinkIcon />
      </motion.div>
    </>,
    document.getElementById("root")
  );
}
