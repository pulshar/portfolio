import styles from "./HomeSection01.module.scss";
import { useRef } from "react";

import useTranslations from "../../hooks/useTranslations";
import { useScroll, useTransform, motion, useSpring } from "framer-motion";
import useScreenSize from "../../hooks/useScreenSize";
import InViewTextBlock from "../isInView/InViewTextBlock";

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
        <div className={styles.textContainer}>
          <InViewTextBlock>
            <h2 className="heading-medium">
              <span>{t("page.home.subtitle02")}</span>
            </h2>
            <p>
              <span>{t("page.home.description02")}</span>
            </p>
          </InViewTextBlock>
        </div>
      </div>
      <div ref={ref} className={styles.imageContainer}>
        <motion.div
          className={styles.imageWrapper}
          style={{ x: width >= 768 ? x : 0 }}
        >
          {/* src="https://res.cloudinary.com/da798fwax/image/upload/f_auto/fsm_left00_n9lcbq" */}
          <picture>
            <source
              media="(max-width: 767px)"
              srcSet="https://images.ctfassets.net/4uyjn751wq0h/3s4CjKDa6jzlYNCd5Uwp3v/5abf3125b1ba4b33465bcf516d5e7235/fsm_left00.png?fm=webp&w=680"
            />
            <source
              media="(min-width: 800px)"
              srcSet="https://images.ctfassets.net/4uyjn751wq0h/3s4CjKDa6jzlYNCd5Uwp3v/5abf3125b1ba4b33465bcf516d5e7235/fsm_left00.png?fm=webp"
            />
            <img
              loading="lazy"
              decoding="async"
              src="https://images.ctfassets.net/4uyjn751wq0h/3s4CjKDa6jzlYNCd5Uwp3v/5abf3125b1ba4b33465bcf516d5e7235/fsm_left00.png"
              width={1265}
              height={1019}
              alt="Field Service Management App"
            />
          </picture>
          {/* <Image
            src="https://images.ctfassets.net/4uyjn751wq0h/3s4CjKDa6jzlYNCd5Uwp3v/5abf3125b1ba4b33465bcf516d5e7235/fsm_left00.png?fm=webp"
            fallback="https://images.ctfassets.net/4uyjn751wq0h/3s4CjKDa6jzlYNCd5Uwp3v/5abf3125b1ba4b33465bcf516d5e7235/fsm_left00.png"
            alt="Field Service Management App"
          /> */}
        </motion.div>
      </div>
    </>
  );
}
