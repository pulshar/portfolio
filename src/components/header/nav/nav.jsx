import styles from "./styles.module.scss";
import { motion } from "framer-motion";
import { menuSlide } from "../anim";
import LinkItem from "./link/linkItem";
import Curve from "./curve/curve";
import Footer from "./footer/footer";

export default function Nav({ currentLang, navItems }) {
  return (
    <motion.div
      variants={menuSlide}
      initial="initial"
      animate="enter"
      exit="exit"
      className={styles.menu}
    >
      <div className={styles.body}>
        <div className={styles.nav}>
          {/* <div className={styles.header}>
            <p>{currentLang === "en" ? "Navigation" : "Navegación"}</p>
          </div> */}
          {navItems.map((item, index) => {
            const { name, url } = item;
            return (
              <LinkItem key={index} data={{ name, url, index }}></LinkItem>
            );
          })}
        </div>
        <Footer currentLang={currentLang} />
      </div>
      <Curve />
    </motion.div>
  );
}
