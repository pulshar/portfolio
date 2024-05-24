import styles from "./styles.module.scss";
export default function LoaderSpinner() {
  return (
    <div className={styles.loaderWrapper}>
      <div className={styles.loaderBg}>
        <div className={styles.loader} />
      </div>
    </div>
  );
}
2;
