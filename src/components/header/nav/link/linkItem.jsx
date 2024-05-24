import styles from "./styles.module.scss";
import { motion } from "framer-motion";
import { slide, scale } from "../../anim";
import { Link, useLocation } from "react-router-dom";

export default function LinkItem({ data, url }) {
  const { title, index } = data;
  const href = url === "home" ? "" : url;
  const { pathname } = useLocation();
  const isActive =
    pathname.slice(1) === href ||
    (url === "playground" && pathname.startsWith("/playground"));

  return (
    <motion.div
      className={`${styles.link} ${isActive ? styles.linkActive : ""}`}
      custom={index}
      variants={slide}
      initial="initial"
      animate="enter"
      exit="exit"
    >
      <motion.div
        variants={scale}
        animate={isActive ? "open" : "closed"}
        className={styles.indicator}
      ></motion.div>
      <Link to={`/${href}`}>{title}</Link>
    </motion.div>
  );
}
