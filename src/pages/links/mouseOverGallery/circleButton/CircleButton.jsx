import { forwardRef } from "react";
import styles from "./styles.module.scss";
import { ExternalLinkIcon } from "lucide-react";

const CircleButton = forwardRef(function CircleButton(_, ref) {
  return (
    <div ref={ref} className={styles.circle}>
      <div className={styles.cursor}><ExternalLinkIcon/></div>
    </div>
  );
});

export default CircleButton;
