import styles from "./styles.module.scss";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Item({ index, data, setModal }) {
  const { id, title, category } = data;
  return (
    <motion.li
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      layout
      onMouseEnter={() => {
        setModal({ active: true, index });
      }}
      onMouseLeave={() => {
        setModal({ active: false, index });
      }}
      className={styles.item}
    >
      <Link to={`/playground/${id}`}>
        <div className={styles.title}>
          <h3>{title}</h3>
        </div>
        <p>{category}</p>
      </Link>
    </motion.li>
  );
}
