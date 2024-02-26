import styles from "./Home.module.scss";

import AnimatedPage from "../../components/animatedPage/AnimatedPage";
// import IsInView from "../../components/isInView/isInView";

import useTranslations from "../../hooks/useTranslations";
import Home from "../../components/home/Home";
import Slider from "../../components/slider/Slider";
import StickyParagraph from "../../components/paragraph/StickyParagraph";
import Footer from "../../components/footer/Footer";
import Image from "../../components/common/image/Image";

export default function HomePage({ scroll }) {
  const { t } = useTranslations();

  return (
    <AnimatedPage scroll={scroll} text={t("navigation.home")}>
      <Home />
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
            <div className={styles.imageContainer}>
              <Image
                src="/images/fsm_left.avif"
                fallback="/images/fsm_left.png"
                alt="Field Service Management App"
                className={styles.picture}
              ></Image>
            </div>
          </div>
        </div>
      </section>
      <section className={styles.section02}>
        <div className="container">
          <div className="grid">
            <h1 className={`heading-big ${styles.mainTitle}`}>
              {t("page.home.mainTitle")}
            </h1>
            <div className={styles.imageContainer}>
              <Image
                src="/images/fsm.avif"
                fallback="/images/fsm.png"
                alt="Field Service Management App"
                className={styles.picture}
              ></Image>
            </div>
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
      </section>
      <section className={styles.section03}>
        <div className="container">
          <div className="grid">
            <h1 className={`heading-big ${styles.mainTitle}`}>
              {t("page.home.mainTitle")}
            </h1>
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
      </section>
      <Slider />
      <section>
        <StickyParagraph paragraph={t("page.home.animatedParagraph")} />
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
      </section>
      <Footer />
    </AnimatedPage>
  );
}
