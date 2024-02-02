import { useRef, useState, useEffect } from "react";

import myPic from "../../assets/images/me_pic.png";
import styles from "./styles.module.scss";
import useTranslations from "../../hooks/useTranslations";
import SvgHome from "../../components/svgHome/SvgHome";

export default function Home() {
  const { t } = useTranslations();

  // anim svg Home
  const [isSvgVisible, setIsSvgVisible] = useState(true);
  const svgSection = useRef(null);

  useEffect(() => {
    const listenToScroll = () => {
      const heightToHideFrom = svgSection.current.offsetHeight;
      const winScroll =
        document.body.scrollTop || document.documentElement.scrollTop;
      setIsSvgVisible(winScroll);

      if (winScroll > heightToHideFrom) {
        isSvgVisible && setIsSvgVisible(false);
      } else {
        setIsSvgVisible(true);
      }
    };

    window.addEventListener("scroll", listenToScroll);

    return () => {
      window.removeEventListener("scroll", listenToScroll);
    };
  }, []);
  return (
    <section ref={svgSection} className={styles.sectionHome}>
      <div className="container">
        <div className="grid">
          <h1 className={`heading-big ${styles.mainTitle}`}>
            {t("page.home.mainTitle")}
          </h1>

          <div className={styles.imageContainer}>
            {isSvgVisible && <SvgHome />}

            <img className={styles.picture} src={myPic} alt="Picture of me" />
          </div>
          <div className={styles.textContainer}>
            <h2 className="heading-medium">{t("page.home.subtitle")}</h2>
            <p> {t("page.home.description")}</p>
            {/* <div className={styles.outlinedBox}>
              <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text
              </p>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
