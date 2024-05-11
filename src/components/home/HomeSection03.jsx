// import { useRef, useState, useEffect } from "react";

import styles from "./homeSection03.module.scss";

import useTranslations from "../../hooks/useTranslations";
import Image from "../common/image/Image";
import BtnIcon from "../btnIcon/BtnIcon";
import { AnimatePresence } from "framer-motion";
import Popover from "../popover/Popover";
import { useState } from "react";
import InViewTextBlock from "../isInView/InViewTextBlock";

export default function HomeSection03() {
  const { t } = useTranslations();
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="container right-side-lines">
      <div className="grid height-auto">
        {/* <h1 className={`heading-big ${styles.mainTitle}`}>
              {t("page.home.mainTitle")}
            </h1> */}
        <div className={`${styles.textContainer} sticky`}>
          <InViewTextBlock>
            <h2 className="heading-medium">{t("page.home.subtitle04")}</h2>
            <p>{t("page.home.description04")}</p>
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
        <div className={styles.imagesContainerVert}>
          <InViewTextBlock once={false}>
            <div className={styles.imageContainer}>
              <Image
                src="/images/apps_cliente.avif"
                fallback="/images/apps_cliente.png"
                alt="App for Customers"
                className={styles.picture}
              ></Image>
            </div>
          </InViewTextBlock>
          <InViewTextBlock once={false}>
            <div className={styles.imageContainer}>
              <Image
                src="/images/apps_prof.avif"
                fallback="/images/apps_prof.png"
                alt="App for Companies"
                className={styles.picture}
              ></Image>
            </div>
          </InViewTextBlock>
        </div>
      </div>
    </div>
  );
}
