// import { useRef, useState, useEffect } from "react";

import styles from "./homeSection01.module.scss";
import { useRef } from "react";

import useTranslations from "../../hooks/useTranslations";
import Image from "../common/image/Image";

import { useScroll, useTransform, motion, useSpring } from "framer-motion";
import useScreenSize from "../../hooks/useScreenSize";

export default function HomeSection01() {
  const { t } = useTranslations();
  const { width } = useScreenSize();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    // offset: ["start 0.6", "end 1.1"],
    offset: ["0.5 end", "start start"],
  });

  const smoothProgress = useSpring(scrollYProgress, { mass: 0.1 });

  const xPos = width >= 1536 ? "30%" : "45%";
  const x = useTransform(smoothProgress, [0, 1], ["0%", xPos]);

  return (
    <>
      <div className="container no-lines grid height-auto sticky">
        <div
          className={styles.textContainer}
          data-scroll
          data-scroll-class={styles.visible}
          // data-scroll-repeat
          data-scroll-offset="10%"
        >
          <h2 className="heading-medium">
            <span>{t("page.home.subtitle02")}</span>
          </h2>
          <p>
            <span>{t("page.home.description02")}</span>
          </p>
        </div>
      </div>
      <div ref={ref} className={styles.imageContainer}>
        <motion.div
          className={styles.imageWrapper}
          style={{ x: width >= 768 ? x : 0 }}
        >
          <Image
            src="/images/fsm_left00.avif"
            fallback="/images/fsm_left00.png"
            alt="Field Service Management App"
            className={styles.picture}
          ></Image>
        </motion.div>
      </div>
    </>
  );
}
