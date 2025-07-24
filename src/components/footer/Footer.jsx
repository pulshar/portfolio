import { useRef } from "react";
import { Link } from "react-router-dom";

import { useScroll, motion, useTransform } from "framer-motion";

import useDateTime from "../../hooks/useDateTime";
import useTranslations from "../../hooks/useTranslations";

// import MagneticItem from "../common/magneticItem/MagneticItem";
// import RoundedButton from "../common/roundedButton/RoundedButton";
import avatar from "/images/small-avatar.png";
import styles from "./style.module.scss";
import MagneticRounded from "../common/magneticItem/MagneticRounded";

export default function Footer() {
  const { t } = useTranslations();

  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 1.2", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const y = useTransform(scrollYProgress, [0, 1], [-500, 0]);
  const yAvatar = useTransform(scrollYProgress, [0, 0.9], [110, 0]);
  const filterAvatar = useTransform(
    scrollYProgress,
    [0, 0.75, 0.9],
    ["saturate(0)", "saturate(0)", "saturate(1)"]
  );

  const time = useDateTime();

  return (
    <div className={styles.footer}>
      <motion.div
        style={{ y }}
        ref={container}
        className={`container no-lines ${styles.contact}`}
      >
        <div className={`grid full-height svh ${styles.body}`}>
          <div className={styles.title}>
            <span>
              <div className={styles.imageContainer}>
                <motion.img
                  style={{ y: yAvatar, filter: filterAvatar }}
                  alt="My Avatar"
                  width={130}
                  height={130}
                  src={avatar}
                />
              </div>
              <h2>{t("footer.mainTitle1")}</h2>
            </span>
            <h2>{t("footer.mainTitle2")}</h2>
            <motion.div style={{ x }} className={styles.buttonContainer}>
              <Link to="/contact">
                <MagneticRounded
                  bgColor="var(--clr-brand)"
                  bgColorHover="var(--clr-brand-hover)"
                  className={styles.buttonCircle}
                  isSticky
                >
                  {t("footer.btnText")}
                </MagneticRounded>
              </Link>
            </motion.div>
          </div>
          <div className={styles.nav}>
            <a href="mailto:alvaroq@gmail.com">
              <MagneticRounded>alvaroq@gmail.com</MagneticRounded>
            </a>
            <a href="tel:+34667743219">
              <MagneticRounded>+34 667 743 219</MagneticRounded>
            </a>
          </div>
          <div className={styles.info}>
            {/* <div> */}
            <span>
              <h5>{t("footer.version")}</h5>
              <p>{new Date().getFullYear()} © Quevedo</p>
            </span>
            <span>
              <h5>{t("footer.localTime")}</h5>
              <p>{time.time}</p>
            </span>

            {/* <div>
           <span>
             <h5>socials</h5>
             <MagneticItem>
               <p>Awwwards</p>
             </MagneticItem>
           </span>
           <MagneticItem>
             <p>Instagram</p>
           </MagneticItem>
           <MagneticItem>
             <p>Dribbble</p>
           </MagneticItem>
           <MagneticItem>
             <p>Linkedin</p>
           </MagneticItem>
         </div> */}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
