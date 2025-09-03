import { ArrowDown } from "lucide-react";
import styles from "./styles.module.scss";
import { Link } from "react-router-dom";

export default function ItemHover({
  index,
  title,
  subtitle,
  link,
  manageModal,
}) {
  return (
    <li
      onMouseEnter={(e) => {
        manageModal(true, index, e.pageX, e.pageY);
      }}
      onMouseLeave={(e) => {
        manageModal(false, index, e.pageX, e.pageY);
      }}
      className={styles.itemHover}
    >
      <Link to={`/downloads/${link}`} target="_blank" rel="noopener noreferrer">
        <div className={styles.title}>
          <h3>{title}</h3>
          <ArrowDown />
        </div>
        <p>{subtitle}</p>
      </Link>
    </li>
  );
}
