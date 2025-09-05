import { LinkIcon } from "lucide-react";
import { forwardRef } from "react";
import styles from "./styles.module.scss";

const CircleButton = forwardRef(function CircleButton(_, ref) {
  return (
    <div ref={ref} className={styles.circle}>
      <div className={styles.cursor}>
        <LinkIcon size={21} />
      </div>
    </div>
  );
});

export default CircleButton;
