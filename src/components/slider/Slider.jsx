import { useRef, useState, useEffect } from "react";

import { useTransform, useScroll, motion } from "framer-motion";

import image6 from "../../assets/images/apps_prof.png";
import image7 from "../../assets/images/apps_cliente.png";
import styles from "./styles.module.scss";
import useTranslations from "../../hooks/useTranslations";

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

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -(sliderWidth - containerWidth)]
  );

  useEffect(() => {
    const resize = () => {
      setSliderWidth(targetSlider.current.offsetWidth);
      setContainerWidth(container.current.offsetWidth);
    };
    resize();

    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);

  // end anim slider horiz *****

  return (
    <section className={styles.sectionSlider}>
      <div ref={targetContainer} className={styles.sliderWrapper}>
        <div ref={container} className={`container ${styles.slider}`}>
          <div className="grid height-auto">
            <h1 className={`heading-big ${styles.mainTitle}`}>
              {t("page.home.mainTitle")}
            </h1>
          </div>
          <motion.div
            ref={targetSlider}
            style={{ x }}
            className={styles.imagesContainerHoriz}
          >
            <div className={styles.imageContainer}>
              <img
                className={styles.picture}
                src={image6}
                alt="Picture of me"
                style={{
                  width: "100vw",
                  height: "auto",
                }}
              />
            </div>
            <div className={styles.imageContainer}>
              <img
                className={styles.picture}
                src={image7}
                alt="Picture of me"
                style={{
                  width: "100vw",
                  height: "auto",
                }}
              />
            </div>
            <div className={styles.imageContainer}>
              <img
                className={styles.picture}
                src={image6}
                alt="Picture of me"
                style={{
                  width: "100vw",
                  height: "auto",
                }}
              />
            </div>
            <div className={styles.imageContainer}>
              <img
                className={styles.picture}
                src={image7}
                alt="Picture of me"
                style={{
                  width: "100vw",
                  height: "auto",
                }}
              />
            </div>
            <div className={styles.imageContainer}>
              <img
                className={styles.picture}
                src={image6}
                alt="Picture of me"
                style={{
                  width: "100vw",
                  height: "auto",
                }}
              />
            </div>
            <div className={styles.imageContainer}>
              <img
                className={styles.picture}
                src={image7}
                alt="Picture of me"
                style={{
                  width: "100vw",
                  height: "auto",
                }}
              />
            </div>
          </motion.div>
          <div className="grid height-auto">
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
      </div>
    </section>
  );
}
