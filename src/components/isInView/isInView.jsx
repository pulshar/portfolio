import { useInView } from "framer-motion";
import { useRef } from "react";
import styles from "./styles.module.scss";

export default function IsInView({ children, classname }) {
  const ref = useRef();
  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });
  return (
    <div ref={ref} className={`${classname} ${isInView ? styles.visible : ""}`}>
      {children}
    </div>
  );
}
