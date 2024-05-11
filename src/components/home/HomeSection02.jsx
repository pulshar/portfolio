// import { useRef, useState, useEffect } from "react";

import styles from "./homeSection02.module.scss";

import useTranslations from "../../hooks/useTranslations";
import Image from "../common/image/Image";
import Popover from "../popover/Popover";
import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import BtnIcon from "../btnIcon/BtnIcon";
import InViewTextBlock from "../isInView/InViewTextBlock";
import ImageOnScroll from "../common/image/ImageOnScroll";

export default function HomeSection02() {
  const { t } = useTranslations();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="container">
      <div className="grid height-auto">
        <div className={styles.imagesContainerVert}>
          <div className={styles.imageContainer}>
            <ImageOnScroll>
              <Image
                src="/images/fsm_tec.avif"
                fallback="/images/fsm_tec.png"
                alt="Technicians App"
                className={styles.picture}
              ></Image>
            </ImageOnScroll>
          </div>
          <div className={styles.imageContainer}>
            <ImageOnScroll>
              <Image
                src="/images/fsm_encuesta.avif"
                fallback="/images/fsm_encuesta.png"
                alt="Technicians App"
                className={styles.picture}
              ></Image>
            </ImageOnScroll>
          </div>
        </div>
        <div className={`${styles.textContainer} sticky`}>
          <InViewTextBlock>
            <h2 className="heading-medium">{t("page.home.subtitle03")}</h2>
            <p>{t("page.home.description03")}</p>
            {/* <div className={styles.outlinedBox}>
            <p>{t("page.home.description03Legend")}</p>
          </div> */}
            <BtnIcon isOpen={isOpen} setIsOpen={setIsOpen}></BtnIcon>
          </InViewTextBlock>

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
