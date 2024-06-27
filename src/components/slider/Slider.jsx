import { useRef, useState, useEffect } from "react";

import { useTransform, useScroll, motion } from "framer-motion";

import styles from "./styles.module.scss";
import useTranslations from "../../hooks/useTranslations";
import Image from "../common/image/Image";
import useDetectDevice from "../../hooks/useDetectDevice";

export default function Slider() {
  const { t } = useTranslations();
  // anim slider horiz
  const [sliderWidth, setSliderWidth] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);

  const targetContainer = useRef(null);
  const targetSlider = useRef(null);
  const container = useRef(null);

  const device = useDetectDevice();

  const { scrollYProgress } = useScroll({
    target: targetContainer,
    offset:
      device === "desktop"
        ? ["start start", "end end"]
        : ["start start", "end 1.65"],
  });

  const xRange = useTransform(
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
        <div ref={container} className={`container ${styles.slider}`}>
          <div className="grid height-auto">
            <h1 className={`heading-big ${styles.mainTitle}`}>
              {t("page.home.mainTitle")}
            </h1>
          </div>
          <motion.div
            ref={targetSlider}
            style={{ x: xRange }}
            className={styles.imagesContainerHoriz}
          >
            <div className={styles.imageContainer}>
              <Image
                src="/images/apps_prof.webp"
                fallback="/images/apps_prof.png"
                alt="App for Companies"
                className={styles.picture}
              ></Image>
            </div>
            <div className={styles.imageContainer}>
              <Image
                src="/images/apps_cliente.webp"
                fallback="/images/apps_cliente.png"
                alt="App for Customers"
                className={styles.picture}
              ></Image>
            </div>
            <div className={styles.imageContainer}>
              <Image
                src="/images/apps_prof.webp"
                fallback="/images/apps_prof.png"
                alt="App for Companies"
                className={styles.picture}
              ></Image>
            </div>
            <div className={styles.imageContainer}>
              <Image
                src="/images/apps_cliente.webp"
                fallback="/images/apps_cliente.png"
                alt="App for Customers"
                className={styles.picture}
              ></Image>
            </div>
            <div className={styles.imageContainer}>
              <Image
                src="/images/apps_prof.webp"
                fallback="/images/apps_prof.png"
                alt="App for Companies"
                className={styles.picture}
              ></Image>
            </div>
            <div className={styles.imageContainer}>
              <Image
                src="/images/apps_cliente.webp"
                fallback="/images/apps_cliente.png"
                alt="App for Customers"
                className={styles.picture}
              ></Image>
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
