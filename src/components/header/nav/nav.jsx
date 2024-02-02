import styles from "./styles.module.scss";
import { motion } from "framer-motion";
import { menuSlide } from "../anim";
import LinkItem from "./link/linkItem";
import Curve from "./curve/curve";
import Footer from "./footer/footer";

export default function Nav({ currentLang, translations, closeSideNav }) {
  const navigationObject = translations("navigation");
  const textos = Object.values(navigationObject);
  const urls = Object.keys(navigationObject);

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
          {textos.map((title, index) => {
            return (
              <LinkItem
                key={title}
                data={{ title, index }}
                url={urls[index]}
              ></LinkItem>
            );
          })}
        </div>
        <Footer currentLang={currentLang} closeSideNav={closeSideNav} />
      </div>
      <Curve />
    </motion.div>
  );
}
