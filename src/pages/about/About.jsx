import styles from "./About.module.scss";

import AnimatedPage from "../../components/animatedPage/AnimatedPage";

import Paragraph from "../../components/paragraph/Paragraph";
import useTranslations from "../../hooks/useTranslations";
import Slider from "../../components/slider/Slider";
import Footer from "../../components/footer/Footer";
import Image from "../../components/common/image/Image";
import IsInView from "../../components/isInView/isInView";

import { useTransform, motion, useScroll } from "framer-motion";
import { useRef } from "react";
import VideoPlayer from "../../components/videoPlayer/VideoPlayer";

export default function AboutPage({ scroll }) {
  const { t } = useTranslations();

  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end 0.8"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-80%", "0%"]);

  return (
    <AnimatedPage scroll={scroll} text={t("navigation.about")}>
      <section className={`pb-0 ${styles.sectionAbout}`}>
        <div className="container right-side-lines">
          <div className="grid svh">
            <h1 className={`heading-big ${styles.mainTitle}`}>
              {t("page.about.mainTitle")}
            </h1>
            <div className={styles.textContainer}>
              <h2 className="heading-medium">{t("page.about.subtitle")}</h2>
              <p> {t("page.about.description")}</p>
              <br />
              <p> {t("page.about.description")}</p>
            </div>
            <div className={styles.videoContainer}>
              <div
                className={styles.blendMode}
                data-scroll
                data-scroll-speed={-0.5}
              >
                <VideoPlayer />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={`pb-0 ${styles.section01}`}>
        <div className="container right-side-lines">
          <div className="grid">
            <h1 className={`heading-big ${styles.mainTitle}`}>
              {t("page.home.mainTitle")}
            </h1>
            <div className={styles.textContainer}>
              <h2 className="heading-medium">{t("page.home.subtitle")}</h2>
              <p> {t("page.home.description")}</p>
            </div>
            {/* <div
              className={styles.imageContainer}
              data-scroll
              data-scroll-speed={-0.1}
              ref={container}
            >
              <motion.div style={{ y }}>
                <Image
                  src="/images/fsm_left.avif"
                  fallback="/images/fsm_left.png"
                  alt="Field Service Management App"
                  className={styles.picture}
                  style={{ y }}
                ></Image>
              </motion.div>
            </div> */}
            <div
              ref={container}
              className={`${styles.videoContainer} ${styles.bg}`}
              // data-scroll
              // data-scroll-speed={0.2}
            >
              <motion.div className={styles.blendMode} style={{ y }}>
                <VideoPlayer />
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      <section className={styles.section02}>
        <div className="container">
          <div className="grid">
            <h1 className={`heading-big ${styles.mainTitle}`}>
              {t("page.about.mainTitle")}
            </h1>
            <IsInView className={styles.imageContainer} animFrom="bottom">
              <Image
                src="/images/fsm.avif"
                fallback="/images/fsm.png"
                alt="Field Service Management App"
                className={styles.picture}
              ></Image>
            </IsInView>
            <div className={styles.textContainer}>
              <h2 className="heading-medium">{t("page.about.subtitle")}</h2>
              <p> {t("page.about.description")}</p>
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
      <section className={styles.section03}>
        <div className="container">
          <div className="grid">
            <h1 className={`heading-big ${styles.mainTitle}`}>
              {t("page.about.mainTitle")}
            </h1>
            <div className={styles.imagesContainerVert}>
              <IsInView className={styles.imageContainer} animFrom="right">
                <Image
                  src="/images/fsm_tec.avif"
                  fallback="/images/fsm_tec.png"
                  alt="Technicians App"
                  className={styles.picture}
                ></Image>
              </IsInView>
              <IsInView className={styles.imageContainer} animFrom="left">
                <Image
                  src="/images/fsm_location.avif"
                  fallback="/images/fsm_location.png"
                  alt="Customers App"
                  className={styles.picture}
                ></Image>
              </IsInView>
            </div>
            <div className={styles.textContainer}>
              <h2 className="heading-medium">{t("page.about.subtitle")}</h2>
              <p> {t("page.about.description")}</p>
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
      <Slider />
      <section>
        <Paragraph paragraph={t("page.about.animatedParagraph")} />
      </section>
      <section className={styles.section04}>
        <div className="container">
          <div className="grid">
            <h1 className={`heading-big ${styles.mainTitle}`}>
              {t("page.about.mainTitle")}
            </h1>
            <div className={styles.imagesContainerHoriz}>
              <IsInView className={styles.imageContainer} animFrom="left">
                <Image
                  src="/images/apps_prof.avif"
                  fallback="/images/apps_prof.png"
                  alt="App for Companies"
                  className={styles.picture}
                ></Image>
              </IsInView>
              <IsInView className={styles.imageContainer} animFrom="right">
                <Image
                  src="/images/apps_cliente.avif"
                  fallback="/images/apps_cliente.png"
                  alt="App for Customers"
                  className={styles.picture}
                ></Image>
              </IsInView>
            </div>
            <div className={styles.textContainer}>
              <h2 className="heading-medium">{t("page.about.subtitle")}</h2>
              <p> {t("page.about.description")}</p>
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
      <Footer />
    </AnimatedPage>
  );
}
