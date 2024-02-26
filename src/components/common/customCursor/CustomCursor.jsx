import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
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
    transition: { duration: 0.3, ease: [0.32, 0, 0.67, 0] },
  },
};

export default function CustomCursor({
  children,
  customcursor,
  setCustomcursor,
}) {
  // const [customcursor, setCustomcursor] = useState({ active: false });
  const { active } = customcursor;

  const cursor = useRef(null);
  const cursorLabel = useRef(null);

  let xMoveCursor = useRef(null);
  let yMoveCursor = useRef(null);
  let xMoveCursorLabel = useRef(null);
  let yMoveCursorLabel = useRef(null);

  const moveItems = (x, y) => {
    xMoveCursor.current(x);
    yMoveCursor.current(y);
    xMoveCursorLabel.current(x);
    yMoveCursorLabel.current(y);
  };

  const manageCursor = (active, x, y) => {
    moveItems(x, y);
    setCustomcursor({ active });
  };

  useEffect(() => {
    //Move cursor
    xMoveCursor.current = gsap.quickTo(cursor.current, "left", {
      duration: 0.5,
      ease: "power3",
    });
    yMoveCursor.current = gsap.quickTo(cursor.current, "top", {
      duration: 0.5,
      ease: "power3",
    });
    //Move cursor label
    xMoveCursorLabel.current = gsap.quickTo(cursorLabel.current, "left", {
      duration: 0.45,
      ease: "power3",
    });
    yMoveCursorLabel.current = gsap.quickTo(cursorLabel.current, "top", {
      duration: 0.45,
      ease: "power3",
    });
  }, []);
  return (
    <>
      <motion.div
        ref={cursor}
        className={styles.cursor}
        variants={scaleAnimation}
        initial="initial"
        animate={active ? "enter" : "closed"}
      ></motion.div>
      <motion.div
        ref={cursorLabel}
        className={styles.cursorLabel}
        variants={scaleAnimation}
        initial="initial"
        animate={active ? "enter" : "closed"}
      >
        Click & Drag
        {/* <div className={styles.swipe}>
            <div className={styles.path}></div>
            <div className={styles.handIcon}></div>
          </div> */}
      </motion.div>
      <div
        className={styles.activeArea}
        onMouseMove={(e) => {
          moveItems(e.clientX, e.clientY);
        }}
        onMouseEnter={(e) => manageCursor(true, e.clientX, e.clientY)}
        onMouseLeave={(e) => manageCursor(false, e.clientX, e.clientY)}
      >
        {children}
      </div>
    </>
  );
}
