// import { useRef, useState, useEffect } from "react";

import styles from "./HomeSection03.module.scss";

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
              {/* src="https://res.cloudinary.com/da798fwax/image/upload/w_600/f_auto/apps_cliente_iyvcok" */}
              <Image
                src="https://images.ctfassets.net/4uyjn751wq0h/4jIHUiDkQ0nzN7m7HBET2p/02a94946b05697965da99d4d975e160e/apps_cliente.png?fm=webp&w=600"
                fallback="https://images.ctfassets.net/4uyjn751wq0h/4jIHUiDkQ0nzN7m7HBET2p/02a94946b05697965da99d4d975e160e/apps_cliente.png?w=600"
                width={480}
                height={355}
                alt="App for Customers"
              />
            </div>
          </InViewTextBlock>
          <InViewTextBlock once={false}>
            <div className={styles.imageContainer}>
              {/* src="https://res.cloudinary.com/da798fwax/image/upload/w_600/f_auto/apps_prof_rtwozx" */}
              <Image
                src="https://images.ctfassets.net/4uyjn751wq0h/5B1t2h3MWW9Yti4qpnmsRT/e517b2e6bd8b720e1ed65ddee9073ae2/apps_prof.png?fm=webp&w=600"
                fallback="https://images.ctfassets.net/4uyjn751wq0h/5B1t2h3MWW9Yti4qpnmsRT/e517b2e6bd8b720e1ed65ddee9073ae2/apps_prof.png?w=600"
                width={480}
                height={355}
                alt="App for Companies"
              />
            </div>
          </InViewTextBlock>
        </div>
      </div>
    </div>
  );
}
