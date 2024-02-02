import styles from "./app.module.scss";
import { useTranslation } from "react-i18next";
import { bgImage, image, svg } from "./anim";
import AnimatedComponent from "./components/animatedComponent/AnimatedComponent";
import svgDetail from "./images/rounded-detail.svg";
import myPic from "./images/me_full.png";
import Header from "./components/header/header";

function App() {
  const { t } = useTranslation();
  return (
    <>
      <Header />
      <main className="container">
        <h1 className={`heading-big ${styles.mainTitle}`}>
          {t("page.home.mainTitle")}
        </h1>
        <div className={styles.content}>
          <AnimatedComponent variants={bgImage}>
            <div>
              <div className={styles.imageContainer}>
                <div className={styles.svgHome}>
                  <AnimatedComponent variants={svg}>
                    <img src={svgDetail} />
                  </AnimatedComponent>
                </div>

                <AnimatedComponent variants={image}>
                  <div>
                    <img
                      className={styles.picture}
                      src={myPic}
                      alt="Picture of me"
                      style={{
                        width: "100vw",
                        height: "auto",
                      }}
                    />
                  </div>
                </AnimatedComponent>
              </div>
            </div>
          </AnimatedComponent>
          <div className={styles.textContainer}>
            <h2 className="heading-medium">{t("page.home.subtitle")}</h2>
            <p> {t("page.home.description")}</p>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
