import AnimatedPage from "../../components/animatedPage/AnimatedPage";
// import IsInView from "../../components/isInView/isInView";

import useTranslations from "../../hooks/useTranslations";
import SliderHome from "../../components/slider/SliderHome";
import StickyParagraph from "../../components/paragraph/StickyParagraph";
import Footer from "../../components/footer/Footer";

import HomeSection01 from "../../components/home/HomeSection01";
import HomeSection02 from "../../components/home/HomeSection02";
import HomeSection03 from "../../components/home/HomeSection03";
import HomeSection00 from "../../components/home/HomeSection00";
import ParallaxImages from "../../components/parallaxImages/ParallaxImages";

export default function HomePage() {
  const { t } = useTranslations();

  return (
    <AnimatedPage text={t("navigation.home")}>
      <section className="pb-0">
        <HomeSection00 />
      </section>

      <section className={`pb-0 bg-lines-right`}>
        <HomeSection01 />
      </section>
      <section>
        <HomeSection02 />
      </section>
      <section>
        <HomeSection03 />
      </section>
      <SliderHome />
      <section
        style={{
          paddingBlock: 0,
          borderBlockEnd: "1px solid var(--clr-text-08)",
        }}
        className="d-sm-none"
      >
        <ParallaxImages />
      </section>
      <section className="no-border" style={{ paddingBlock: 0 }}>
        <StickyParagraph paragraph={t("page.home.animatedParagraph")} />
      </section>
      <Footer />
    </AnimatedPage>
  );
}
