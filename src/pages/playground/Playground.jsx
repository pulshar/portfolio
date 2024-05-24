import useTranslations from "../../hooks/useTranslations";

import AnimatedPage from "../../components/animatedPage/AnimatedPage";
import Footer from "../../components/footer/Footer";
import styles from "./playground.module.scss";
import { Outlet, useLocation } from "react-router-dom";

export default function PlaygroundPage() {
  const { t } = useTranslations();
  const { pathname } = useLocation();
  const exercisesList = pathname === "/playground" ? true : false;

  return (
    <AnimatedPage text={t("navigation.playground")}>
      <section className={styles.sectionPlayground}>
        <div className="container">
          <div className="grid height-auto">
            <h1 className={`heading-big ${styles.mainTitle}`}>
              {t("page.playground.mainTitle")}
            </h1>
            {exercisesList && (
              <div className={styles.textContainer}>
                <p>{t("page.playground.description")}</p>
              </div>
            )}
            <Outlet />
          </div>
        </div>
      </section>

      <Footer />
    </AnimatedPage>
  );
}
