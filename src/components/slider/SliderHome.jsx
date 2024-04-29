import { useRef, useState, useEffect } from "react";

import { useTransform, useScroll, motion } from "framer-motion";

import styles from "./sliderHome.module.scss";
import useTranslations from "../../hooks/useTranslations";

import MasMovil from "../../assets/svg/MasMovil";
import Orange from "../../assets/svg/Orange";
import Telefonica from "../../assets/svg/Telefonica";
import Santander from "../../assets/svg/Santander";
import Euskaltel from "../../assets/svg/Euskaltel";
import Hyundai from "../../assets/svg/Hyundai";
import Occident from "../../assets/svg/Occident";
import Mediaset from "../../assets/svg/Mediaset";
import Ibersys from "../../assets/svg/Ibersys";
import Puerto from "../../assets/svg/Puerto";

const logos = [
  MasMovil,
  Orange,
  Telefonica,
  Euskaltel,
  Santander,
  Hyundai,
  Occident,
  Mediaset,
  Ibersys,
  Puerto,
];

export default function Slider() {
  const { t } = useTranslations();
  // anim slider horiz
  const [sliderWidth, setSliderWidth] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);

  const targetContainer = useRef(null);
  const targetSlider = useRef(null);
  const container = useRef(null);

  const { scrollYProgress } = useScroll({
    target: targetContainer,
    offset: ["start start", "end end"],
  });

  const xRange = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -(sliderWidth - containerWidth)]
  );

  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const resize = () => {
      setSliderWidth(targetSlider.current.offsetWidth);
      setContainerWidth(container.current.offsetWidth);
    };
    resize();

    const listenToScroll = () => {
      //make sure we get the correct container width in slow connections
      const threshold = 1500;
      const winScroll =
        document.body.scrollTop || document.documentElement.scrollTop;

      if (winScroll > threshold) {
        resize();
        window.removeEventListener("scroll", listenToScroll);
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", listenToScroll);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", listenToScroll);
    };
  }, []);

  // end anim slider horiz *****

  return (
    <section className={styles.sectionSlider}>
      <div ref={targetContainer} className={styles.sliderWrapper}>
        <div
          ref={container}
          className={`${styles.bgLinesLeft} ${styles.slider}`}
        >
          <div className="grid container no-lines height-auto">
            <div
              className={styles.textContainer}
              data-scroll
              data-scroll-class={styles.visible}
              // data-scroll-repeat
              data-scroll-offset="10%"
            >
              <h2 className="heading-medium">
                {t("page.home.subtitleClientes")}
              </h2>
              <p>{t("page.home.descriptionClientes")}</p>
            </div>
          </div>

          <motion.div
            ref={targetSlider}
            style={{ x: xRange }}
            className={styles.imagesContainerHoriz}
          >
            <motion.div
              className={styles.progress}
              style={{ scaleX: progress }}
            ></motion.div>
            {logos.map((Logo, index) => (
              <div key={index} className={styles.svgContainer}>
                <motion.div
                  className={`${styles.logoWrapper} ${
                    index === 1 ? styles.logoOrange : ""
                  }`}
                >
                  <Logo />
                </motion.div>
              </div>
            ))}
          </motion.div>
          {/* <motion.div
            className={`${styles.progress} ${styles.fromRight}`}
            style={{ scaleX: progress }}
          ></motion.div> */}
        </div>
      </div>
    </section>
  );
}
