import { Link } from "react-router-dom";
import styles from "./styles.module.scss";

export default function ItemHover({ index, title, tags, link, manageModal }) {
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
      <Link to={link} target="_blank" rel="noopener noreferrer">
        <div className={styles.title}>
          <h3>{title}</h3>
        </div>
        <div className={styles.badgeList}>
          {tags.map((tag, i) => (
            <span className={styles.badge} key={i}>
              {tag}
            </span>
          ))}
        </div>
      </Link>
    </li>
  );
}
