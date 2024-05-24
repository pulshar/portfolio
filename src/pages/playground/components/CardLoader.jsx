import styles from "./cardLoader.module.scss";
import { motion } from "framer-motion";

export default function CardLoader() {
  return (
    <motion.div
      className={styles.loaderWrapper}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className={styles.loader} />
    </motion.div>
  );
}
