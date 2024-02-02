import styles from "./Home.module.scss";

import image2 from "../../assets/images/fsm_left.png";
import image3 from "../../assets/images/fsm.png";
import image4 from "../../assets/images/fsm_tec.png";
import image5 from "../../assets/images/fsm_location.png";
// import image5a from "../../assets/images/fsm_encuesta.png";
import image6 from "../../assets/images/apps_prof.png";
import image7 from "../../assets/images/apps_cliente.png";

import AnimatedPage from "../../components/animatedPage/animatedPage";
// import IsInView from "../../components/isInView/isInView";

import useTranslations from "../../hooks/useTranslations";
import Home from "../../components/home/Home";
import Slider from "../../components/slider/Slider";
import StickyParagraph from "../../components/paragraph/StickyParagraph";

export default function HomePage() {
  const { t } = useTranslations();

  return (
    <AnimatedPage text={t("navigation.home")}>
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
              <img
                className={styles.picture}
                src={image2}
                alt="Picture of me"
                style={{
                  width: "100vw",
                  height: "auto",
                }}
              />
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
              <img
                className={styles.picture}
                src={image3}
                alt="Picture of me"
                style={{
                  width: "100vw",
                  height: "auto",
                }}
              />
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
                <img
                  className={styles.picture}
                  src={image4}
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
                  src={image5}
                  alt="Picture of me"
                  style={{
                    width: "100vw",
                    height: "auto",
                  }}
                />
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
    </AnimatedPage>
  );
}
