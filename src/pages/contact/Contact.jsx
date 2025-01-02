import AnimatedPage from "../../components/animatedPage/AnimatedPage";

import useDateTime from "../../hooks/useDateTime";
import useTranslations from "../../hooks/useTranslations";

import avatar from "/images/small-avatar.png";

import styles from "./Contact.module.scss";
import ContactForm from "../../components/contactForm/ContactForm";
import { ArrowRightIcon } from "lucide-react";
import SEO from "../../components/SEO/SEO";

export default function ContactPage() {
  const { t } = useTranslations();
  const time = useDateTime();

  return (
    <AnimatedPage text={t("navigation.contact")}>
      <SEO
        title={t("page.contact.metaTitle")}
        description={t("page.contact.metaDescription")}
        name={t("page.contact.metaTitle")}
        type="website"
        url="https://profile-aq.netlify.app/contact/"
      />
      <section className={styles.sectionContact}>
        <div className={`container no-lines ${styles.contact}`}>
          <div className={`grid ${styles.body}`}>
            <div className={styles.title}>
              <span>
                <div className={styles.imageContainer}>
                  <img alt="My Avatar" width={130} height={130} src={avatar} />
                </div>
                <h1>{t("page.contact.mainTitle1")}</h1>
              </span>
              <h1>{t("page.contact.mainTitle2")}</h1>
            </div>
            <div className={styles.formContainer}>
              <ContactForm />
            </div>
            <div className={styles.contactDetails}>
              <span>
                <ArrowRightIcon />
              </span>
              <h5>{t("page.contact.contactDetails")}</h5>
              <a className="link" href="mailto:alvaroq@gmail.com">
                alvaroq@gmail.com
              </a>
              <a className="link" href="tel:+34667743219">
                +34 667 743 219
              </a>
            </div>
            <div className={styles.info}>
              {/* <div> */}
              <span>
                <h5>{t("page.contact.version")}</h5>
                <p>{new Date().getFullYear()} © Quevedo</p>
              </span>
              <span>
                <h5>{t("page.contact.localTime")}</h5>
                <p>{time.time}</p>
              </span>
            </div>
          </div>
        </div>
      </section>
    </AnimatedPage>
  );
}
