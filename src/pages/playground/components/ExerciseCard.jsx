import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useInView } from "framer-motion";

import CardLoader from "./CardLoader";
import styles from "./ExerciseCard.module.scss";
import Image from "../../../components/common/image/Image";

export default function ExerciseCard({ data, setIsHovered }) {
  const [imgIsLoaded, setImgIsLoaded] = useState(false);
  const { id, title, category, image } = data;
  const { url } = image.fields.file;

  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.2,
  });

  return (
    <>
      <motion.li
        className={styles.exerciseCard}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        layout
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <Link to={`/playground/${id}`}>
          <div className={styles.imageWrapper} ref={ref}>
            <AnimatePresence>{!imgIsLoaded && <CardLoader />}</AnimatePresence>
            <div
              className={`${styles.imageContainer} ${
                isInView && imgIsLoaded ? styles.visible : ""
              }`}
            >
              <Image
                src={isInView && url ? `${url}?fm=webp&w=540&q=100` : ""}
                fallback={isInView && url ? `${url}?w=540&q=100` : ""}
                width={400}
                height={257}
                alt={title}
                loading="lazy"
                onLoad={() => {
                  setImgIsLoaded(true);
                }}
              />
            </div>
          </div>
          <div className={styles.title}>
            <h3>{title}</h3>
          </div>
          <div className={styles.category}>
            <p>{category}</p>
            {/* <span>{category}</span> */}
          </div>
        </Link>
      </motion.li>
    </>
  );
}
