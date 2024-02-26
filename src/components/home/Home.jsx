// import { useRef, useState, useEffect } from "react";

import styles from "./styles.module.scss";
import useTranslations from "../../hooks/useTranslations";
import SvgHome from "../../components/svgHome/SvgHome";
import Image from "../common/image/Image";
import IsInView from "../isInView/isInView";

export default function Home() {
  const { t } = useTranslations();

  // anim svg Home
  // const [isSvgVisible, setIsSvgVisible] = useState(true);
  // const svgSection = useRef(null);

  // useEffect(() => {
  //   const listenToScroll = () => {
  //     const heightToHideFrom = svgSection.current.offsetHeight;
  //     const winScroll =
  //       document.body.scrollTop || document.documentElement.scrollTop;
  //     setIsSvgVisible(winScroll);

  //     if (winScroll > heightToHideFrom) {
  //       isSvgVisible && setIsSvgVisible(false);
  //     } else {
  //       setIsSvgVisible(true);
  //     }
  //   };

  //   window.addEventListener("scroll", listenToScroll);

  //   return () => {
  //     window.removeEventListener("scroll", listenToScroll);
  //   };
  // }, []);
  return (
    // <section ref={svgSection} className={styles.sectionHome}>
    <section className={styles.sectionHome}>
      <div className="container">
        <div className="grid svh">
          <h1 className={`heading-big ${styles.mainTitle}`}>
            {t("page.home.mainTitle")}
          </h1>

          <div className={styles.imageContainer}>
            {/* {isSvgVisible && <SvgHome />} */}
            <SvgHome />
            <IsInView animFrom="bottom" delay={0.5}>
              <Image
                src="/images/me_pic.avif"
                fallback="/images/me_pic.png"
                alt="Picture of me"
                className={styles.picture}
              ></Image>
            </IsInView>
          </div>
          <div className={styles.textContainer}>
            <h2 className="heading-medium">{t("page.home.subtitle")}</h2>
            <p> {t("page.home.description")}</p>
            {/* <div className={styles.outlinedBox}>
              <p>
                “I've seen things you people wouldn't believe. All those moments
                will be lost in time, like tears in the rain."
              </p>
            <p>
                “He visto cosas que nunca creeríais. Todos esos momentos se
                perderán en el tiempo, como lágrimas en la lluvia"
              </p>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
