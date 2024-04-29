// import { useRef, useState, useEffect } from "react";

import styles from "./homeSection02.module.scss";

import useTranslations from "../../hooks/useTranslations";
import Image from "../common/image/Image";
import Popover from "../popover/Popover";
import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import BtnIcon from "../btnIcon/BtnIcon";

export default function HomeSection02() {
  const { t } = useTranslations();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="container">
      <div className="grid height-auto">
        {/* <h1 className={`heading-big ${styles.mainTitle}`}>
              {t("page.home.mainTitle")}
            </h1> */}
        <div className={styles.imagesContainerVert}>
          {/* <div
            className={styles.imageContainer}
            data-scroll
            data-scroll-css-progress
          >
            <Image
              src="/images/fsm_full.avif"
              fallback="/images/fsm_full.png"
              alt="Field Service Management Software"
              className={styles.picture}
              style={{ width: "80%", marginInline: "auto" }}
            ></Image>
          </div> */}
          <div
            className={styles.imageContainer}
            data-scroll
            data-scroll-css-progress
          >
            <Image
              src="/images/fsm_tec.avif"
              fallback="/images/fsm_tec.png"
              alt="Technicians App"
              className={styles.picture}
            ></Image>
          </div>
          <div
            className={styles.imageContainer}
            data-scroll
            data-scroll-css-progress
          >
            <Image
              src="/images/fsm_encuesta.avif"
              fallback="/images/fsm_encuesta.png"
              alt="Technicians App"
              className={styles.picture}
            ></Image>
          </div>
        </div>
        <div
          className={`${styles.textContainer} sticky`}
          data-scroll
          data-scroll-class={styles.visible}
          // data-scroll-repeat
          data-scroll-offset="10%"
        >
          <h2 className="heading-medium">{t("page.home.subtitle03")}</h2>
          <p>{t("page.home.description03")}</p>
          {/* <div className={styles.outlinedBox}>
            <p>{t("page.home.description03Legend")}</p>
          </div> */}
          <BtnIcon isOpen={isOpen} setIsOpen={setIsOpen}></BtnIcon>

          <AnimatePresence>
            {isOpen && (
              <Popover
                text={t("page.home.description03Legend")}
                setIsOpen={setIsOpen}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
