import styles from "./Home.module.scss";

import AnimatedPage from "../../components/animatedPage/AnimatedPage";
// import IsInView from "../../components/isInView/isInView";

import useTranslations from "../../hooks/useTranslations";
import Home from "../../components/home/Home";
import SliderHome from "../../components/slider/SliderHome";
import StickyParagraph from "../../components/paragraph/StickyParagraph";
import Footer from "../../components/footer/Footer";
import Image from "../../components/common/image/Image";
import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";
import useScreenSize from "../../hooks/useScreenSize";

export default function HomePage({ scroll }) {
  const { t } = useTranslations();
  const { width } = useScreenSize();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    // offset: ["start 0.6", "end 1.1"],
    offset: ["0.6 end", "start start"],
  });
  const xPos = width >= 1380 ? "15%" : "40%";
  const x = useTransform(scrollYProgress, [0, 1], ["0%", xPos]);

  return (
    <AnimatedPage scroll={scroll} text={t("navigation.home")}>
      <section className="pb-0">
        <Home />
      </section>

      <section className={`pb-0 ${styles.section01}`}>
        <div className="container right-side-lines">
          <div className="grid height-auto">
            <div className={styles.textContainer}>
              <h2 className="heading-medium">{t("page.home.subtitle02")}</h2>
              <p>{t("page.home.description02")}</p>
            </div>
            <div ref={ref} className={styles.imageContainer}>
              <motion.div
                className={styles.imageWrapper}
                style={{ x: width >= 1024 ? x : 0 }}
              >
                <Image
                  src="/images/fsm_left.avif"
                  fallback="/images/fsm_left.png"
                  alt="Field Service Management App"
                  className={styles.picture}
                ></Image>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      <section className={`pb-0 ${styles.section03}`}>
        <div className="container right-side-lines">
          <div className="grid height-auto">
            {/* <h1 className={`heading-big ${styles.mainTitle}`}>
              {t("page.home.mainTitle")}
            </h1> */}
            <div className={styles.imagesContainerVert}>
              <div className={styles.imageContainer}>
                <Image
                  src="/images/fsm_tec.avif"
                  fallback="/images/fsm_tec.png"
                  alt="Technicians App"
                  className={styles.picture}
                ></Image>
              </div>
              <div className={styles.imageContainer}>
                <Image
                  src="/images/fsm_location.avif"
                  fallback="/images/fsm_location.png"
                  alt="Customers App"
                  className={styles.picture}
                ></Image>
              </div>
            </div>
            <div className={`${styles.textContainer} sticky`}>
              <h2 className="heading-medium">{t("page.home.subtitle02")}</h2>
              <p>{t("page.home.description02")}</p>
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
      <section className={styles.section04}>
        <div className="container">
          <div className="grid">
            <h1 className={`heading-big ${styles.mainTitle}`}>
              {t("page.home.mainTitle")}
            </h1>
            <div className={styles.imagesContainerHoriz}>
              <div className={styles.imageContainer}>
                <Image
                  src="/images/apps_prof.avif"
                  fallback="/images/apps_prof.png"
                  alt="App for Companies"
                  className={styles.picture}
                ></Image>
              </div>
              <div className={styles.imageContainer}>
                <Image
                  src="/images/apps_cliente.avif"
                  fallback="/images/apps_cliente.png"
                  alt="App for Customers"
                  className={styles.picture}
                ></Image>
              </div>
            </div>
            <div className={styles.textContainer}>
              <h2 className="heading-medium">{t("page.home.subtitle02")}</h2>
              <p> {t("page.home.description02")}</p>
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
      <SliderHome />
      <section>
        <StickyParagraph paragraph={t("page.home.animatedParagraph")} />
      </section>
      <Footer />
    </AnimatedPage>
  );
}
