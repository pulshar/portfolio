import AnimatedPage from "../../components/animatedPage/AnimatedPage";

import useTranslations from "../../hooks/useTranslations";
import SliderHome from "../../components/slider/SliderHome";
import Footer from "../../components/footer/Footer";

import HomeSection01 from "../../components/home/HomeSection01";
import HomeSection02 from "../../components/home/HomeSection02";
import HomeSection03 from "../../components/home/HomeSection03";
import HomeSection00 from "../../components/home/HomeSection00";
import ParallaxImages from "../../components/parallaxImages/ParallaxImages";
import MaskWords from "../../components/maskText/MaskWords";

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
          // borderBlockEnd: "1px solid var(--clr-text-08)",
        }}
        className="d-sm-none"
      >
        <ParallaxImages />
      </section>
      <section>
        <div className="grid container right-side-lines">
          <MaskWords paragraph={t("page.home.animatedParagraph")} />
        </div>
      </section>
      <Footer />
    </AnimatedPage>
  );
}
