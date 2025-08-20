import styles from "./About.module.scss";

import AnimatedPage from "../../components/animatedPage/AnimatedPage";

// import Paragraph from "../../components/paragraph/Paragraph";
import Footer from "../../components/footer/Footer";
import useTranslations from "../../hooks/useTranslations";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
// import VideoPlayer from "../../components/videoPlayer/VideoPlayer";

import Logo from "../../assets/svg/Logo";
// import LogosMarquee from "../../components/logosMarquee/LogosMarquee";
import LogosMarqueeScroll from "../../components/logosMarquee/LogosMarqueeScroll";
import StickyParagraph from "../../components/paragraph/StickyParagraph";

import InViewTextBlock from "../../components/isInView/InViewTextBlock";
import SEO from "../../components/SEO/SEO";

export default function AboutPage() {
  const { t } = useTranslations();

  return (
    <AnimatedPage text={t("navigation.about")}>
      <SEO
        title={t("page.about.metaTitle")}
        description={t("page.about.metaDescription")}
        name={t("page.about.metaTitle")}
        type="website"
        url="https://profile-aq.netlify.app/about/"
      />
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
      <section className={`${styles.sectionAbout02}`}>
        <div className="container">
          <div className="grid">
            {/* <h1 className={`heading-big ${styles.mainTitle}`}>
              {t("page.home.mainTitle")}
            </h1> */}
            <div className={`${styles.textContainer} ${styles.sticky}`}>
              <InViewTextBlock>
                <h2 className="heading-medium">{t("page.about.subtitle02")}</h2>
                <p className="preserve-linebreaks">
                  {t("page.about.description02")}
                </p>
                {/* <h2 className="heading-medium">{t("page.about.subtitle03")}</h2> */}
              </InViewTextBlock>
            </div>

            <LogoContainer2 />
          </div>
        </div>
      </section>
      <section className={`bg-lines-right ${styles.sectionAbout03}`}>
        <div className="grid container no-lines height-auto">
          <div className={styles.textContainer}>
            <InViewTextBlock>
              <h2 className="heading-medium">{t("page.about.subtitle03")}</h2>
              <p>{t("page.about.description03")}</p>
            </InViewTextBlock>
          </div>
        </div>

        <LogosMarqueeScroll />
      </section>
      <section style={{ paddingBlock: 0 }}>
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
