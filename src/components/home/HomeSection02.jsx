import styles from "./HomeSection02.module.scss";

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
              {/* src="https://res.cloudinary.com/da798fwax/image/upload/w_900/f_auto/fsm_tec_ucwphl" */}
              <Image
                src="https://images.ctfassets.net/4uyjn751wq0h/6ctT55tsq9psfMgPwLjQ3M/f92e35b0d74a57ff6c26075897fbae52/fsm_tec.png?fm=webp&w=900"
                fallback="https://images.ctfassets.net/4uyjn751wq0h/6ctT55tsq9psfMgPwLjQ3M/f92e35b0d74a57ff6c26075897fbae52/fsm_tec.png?w=900"
                width={600}
                height={400}
                alt="Technicians App"
              />
            </ImageOnScroll>
          </div>
          <div className={styles.imageContainer}>
            <ImageOnScroll>
              {/* src="https://res.cloudinary.com/da798fwax/image/upload/w_900/f_auto/fsm_encuesta_wmefku" */}
              <Image
                src="https://images.ctfassets.net/4uyjn751wq0h/3HPzJEefhJ1aYyS5gV06Ja/db476682619629d2e509d8f72df8800f/fsm_encuesta.png?fm=webp&w=900"
                fallback="https://images.ctfassets.net/4uyjn751wq0h/3HPzJEefhJ1aYyS5gV06Ja/db476682619629d2e509d8f72df8800f/fsm_encuesta.png?w=900"
                width={600}
                height={400}
                alt="Customers App"
              />
            </ImageOnScroll>
          </div>
        </div>
        <div className={`${styles.textContainer} sticky`}>
          <InViewTextBlock>
            <h2 className="heading-medium">{t("page.home.subtitle03")}</h2>
            <p>{t("page.home.description03")}</p>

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
