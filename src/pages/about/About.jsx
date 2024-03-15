import styles from "./About.module.scss";

import AnimatedPage from "../../components/animatedPage/AnimatedPage";

// import Paragraph from "../../components/paragraph/Paragraph";
import useTranslations from "../../hooks/useTranslations";
import Slider from "../../components/slider/Slider";
import Footer from "../../components/footer/Footer";
import Image from "../../components/common/image/Image";
import IsInView from "../../components/isInView/isInView";

import { useTransform, motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
// import VideoPlayer from "../../components/videoPlayer/VideoPlayer";

import StickyParagraph from "../../components/paragraph/StickyParagraph";
import Logo from "../../assets/svg/Logo";

export default function AboutPage({ scroll }) {
  const { t } = useTranslations();

  return (
    <AnimatedPage scroll={scroll} text={t("navigation.about")}>
      <section className={`${styles.sectionAbout01}`}>
        <div className="container right-side-lines">
          <div className="grid">
            <h1 className={`heading-big ${styles.mainTitle}`}>
              {t("page.about.mainTitle")}
            </h1>
            <div className={styles.textContainer}>
              <h2 className="heading-medium">{t("page.about.subtitle01")}</h2>
              <p>{t("page.about.description01")}</p>
            </div>
            <LogoContainer1 />
          </div>
        </div>
      </section>
      <section className={`pb-0 ${styles.sectionAbout02}`}>
        <div className="container">
          <div className="grid">
            {/* <h1 className={`heading-big ${styles.mainTitle}`}>
              {t("page.home.mainTitle")}
            </h1> */}
            <div className={`${styles.textContainer} ${styles.sticky}`}>
              <h2 className="heading-medium">{t("page.about.subtitle02")}</h2>
              <p>{t("page.about.description02")}</p>
              {/* <h2 className="heading-medium">{t("page.about.subtitle03")}</h2> */}
            </div>
            <LogoContainer2 />
          </div>
        </div>
      </section>

      <section>
        <StickyParagraph paragraph={t("page.about.animatedParagraph")} />
      </section>

      <Footer />
    </AnimatedPage>
  );
}

const LogoContainer1 = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["end end", "start start"],
  });

  const smoothProgress = useSpring(scrollYProgress, { mass: 0.1 });
  const y = useTransform(smoothProgress, [0, 1], ["0%", "110%"]);

  return (
    <motion.div ref={container} className={styles.logoContainer} style={{ y }}>
      <div className={styles.alignStart}>
        <Logo />
      </div>
    </motion.div>
  );
};

const LogoContainer2 = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end 1.1"],
  });

  const smoothProgress = useSpring(scrollYProgress, { mass: 0.1 });
  const y = useTransform(smoothProgress, [0, 1], ["-80%", "0%"]);

  return (
    <div ref={container} className={`${styles.logoContainer} ${styles.bg}`}>
      <motion.div style={{ y }}>
        <Logo />
      </motion.div>
    </div>
  );
};
