import styles from "./styles.module.scss";

import { MehIcon } from "lucide-react";

export default function ErrorMsg({ message }) {
  return (
    <div className={styles.errorMsg}>
      <span>
        <MehIcon size={20} />
      </span>
      <p>{message}</p>
    </div>
  );
}
