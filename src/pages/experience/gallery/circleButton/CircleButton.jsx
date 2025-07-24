import { forwardRef } from "react";
import styles from "./styles.module.scss";

const CircleButton = forwardRef(function CircleButton(_, ref) {
  return (
    <div ref={ref} className={styles.circle}>
      <div className={styles.cursor}>.PDF</div>
    </div>
  );
});

export default CircleButton;
