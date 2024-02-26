import AnimatedPage from "../../components/animatedPage/AnimatedPage";

import useDateTime from "../../hooks/useDateTime";
import useTranslations from "../../hooks/useTranslations";

import avatar from "/images/small-avatar.png";

import styles from "./Contact.module.scss";
import ContactForm from "../../components/contactForm/ContactForm";

export default function ContactPage({ scroll }) {
  const { t } = useTranslations();
  const time = useDateTime();

  return (
    <AnimatedPage scroll={scroll} text={t("navigation.contact")}>
      <section className={styles.sectionContact}>
        <div className={`container no-lines ${styles.contact}`}>
          <div className={`grid ${styles.body}`}>
            <div className={styles.title}>
              <span>
                <div className={styles.imageContainer}>
                  <img alt="image" src={avatar} />
                </div>
                <h1>{t("page.contact.mainTitle1")}</h1>
              </span>
              <h1>{t("page.contact.mainTitle2")}</h1>
            </div>
            <div className={styles.formContainer}>
              <ContactForm />
            </div>

            <div className={styles.info}>
              {/* <div> */}
              <span>
                <h3>{t("page.contact.version")}</h3>
                <p>2024 © Quevedo</p>
              </span>
              <span>
                <h3>{t("page.contact.localTime")}</h3>
                <p>{time.time}</p>
              </span>
            </div>
          </div>
        </div>
      </section>
    </AnimatedPage>
  );
}
