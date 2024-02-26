import styles from "./styles.module.scss";

import { LucideGlobe } from "lucide-react";

import i18n from "../../../../i18n";
import ThemeToggle from "../../themeToggle/ThemeToggle";
// import { withNamespaces } from "react-i18next";

export default function Footer({ currentLang }) {
  const changeLang = (lang) => {
    i18n.changeLanguage(lang);
    // closeSideNav();
  };
  return (
    <div className={styles.footer}>
      <div className={styles.icon}>
        <LucideGlobe strokeWidth={1.5} size={20} />
      </div>
      <div className={styles.languages}>
        <button
          type="submit"
          className={`${styles.link} ${
            currentLang === "en" ? styles.linkActive : ""
          }`}
          onClick={() => changeLang("en")}
        >
          {currentLang === "en" ? "English" : "Inglés"}
        </button>
        <span className={styles.separator}>/</span>
        <button
          type="submit"
          className={`${styles.link} ${
            currentLang === "es" ? styles.linkActive : ""
          }`}
          onClick={() => changeLang("es")}
        >
          {currentLang === "en" ? "Spanish" : "Castellano"}
        </button>
      </div>
      <div className={styles.toggleWrapper}>
        <ThemeToggle sidebarDropdown={true} />
      </div>
    </div>
  );
}
