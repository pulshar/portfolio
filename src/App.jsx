import styles from "./app.module.scss";
import { useTranslation } from "react-i18next";
import { bgImage, image, svg } from "./anim";
import AnimatedComponent from "./components/animatedComponent/AnimatedComponent";
import SvgIcon from "./assets/svg/rounded-detail";
import myPic from "/images/me_pic.png";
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
                    <SvgIcon />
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
            <h2 className="heading-medium">{t("page.home.subtitle01")}</h2>
            <p>{t("page.home.description01")}</p>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
