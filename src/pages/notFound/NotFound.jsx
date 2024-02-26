import styles from "./styles.module.scss";

import AnimatedPage from "../../components/animatedPage/AnimatedPage";
import useTranslations from "../../hooks/useTranslations";
import Footer from "../../components/footer/Footer";

export default function NotFoundPage({ scroll }) {
  const { t } = useTranslations();

  return (
    <AnimatedPage scroll={scroll} text="404">
      <section className={styles.section}>
        <div className="container">
          <div className="grid height-100 svh">
            <h1 className={`heading-big ${styles.mainTitle}`}>
              {t("page.notFound.mainTitle")}
            </h1>

            <div className={styles.textContainer}>
              <h2 className="heading-medium">{t("page.notFound.subtitle")}</h2>
              {/* <p> {t("page.notFound.description")}</p> */}
              {/* <p dangerouslySetInnerHTML> {t("page.notFound.description")}</p> */}
              <p
                dangerouslySetInnerHTML={{
                  __html: t("page.notFound.description"),
                }}
              />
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
