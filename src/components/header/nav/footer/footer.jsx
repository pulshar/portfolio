import styles from "./styles.module.scss";
import ThemeToggle from "../../themeToggle/ThemeToggle";

export default function Footer() {
  return (
    <div className={styles.footer}>
      <span className={styles.languages}>Apariencia</span>
      <div className={styles.toggleWrapper}>
        <ThemeToggle sidebarDropdown={true} />
      </div>
    </div>
  );
}
