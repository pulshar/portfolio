import styles from "./homeSection00.module.scss";
import useTranslations from "../../hooks/useTranslations";
import SvgHome from "../svgHome/SvgHome";
import Image from "../common/image/Image";
import IsInView from "../isInView/isInView";
import { Link } from "react-router-dom";

export default function HomeSection00() {
  const { t } = useTranslations();

  return (
    <div className="container">
      <div className="grid">
        <h1 className={`heading-big ${styles.mainTitle}`}>
          {t("page.home.mainTitle")}
        </h1>
        <div className={styles.imageContainer}>
          {/* {isSvgVisible && <SvgHome />} */}
          <SvgHome />
          <IsInView animFrom="bottom" delay={0.5}>
            {/* src="https://res.cloudinary.com/da798fwax/image/upload/w_580/f_auto/me_pic_kpk0wl" */}
            <Image
              src="https://images.ctfassets.net/4uyjn751wq0h/6Z12SfyUxohx6uWqeDtVZQ/4740e02de8de0991dc3a4034c100088c/me_pic.png?fm=webp&w=580"
              fallback="https://images.ctfassets.net/4uyjn751wq0h/6Z12SfyUxohx6uWqeDtVZQ/4740e02de8de0991dc3a4034c100088c/me_pic.png?w=580"
              width={580}
              height={638}
              alt="Picture of me"
            />
          </IsInView>
        </div>
        <div className={styles.textContainer}>
          {/* <h2 className="heading-medium">{t("page.home.subtitle")}</h2> */}
          <p>{t("page.home.description01")}</p>
          <Link
            className={styles.btnGroup}
            to="/about"
            aria-label={t("page.home.aboutMe")}
          >
            <div className={styles.btnText}>
              <div className={styles.text}>{t("page.home.aboutMe")}</div>
            </div>
            <div className={styles.btnIcon}>
              <svg
                stroke="currentColor"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2.5 8H13.5"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
                <path
                  d="M9 3.5L13.5 8L9 12.5"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
              <svg
                stroke="currentColor"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2.5 8H13.5"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
                <path
                  d="M9 3.5L13.5 8L9 12.5"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
