import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import CardLoader from "./cardLoader";
import styles from "./ExerciseCard.module.scss";
import Image from "../../../components/common/image/Image";

export default function ExerciseCard({ data, setIsHovered }) {
  const { id, title, src, category } = data;
  const [imgIsLoaded, setImgIsLoaded] = useState(false);

  return (
    <>
      <motion.li
        className={styles.exerciseCard}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        layout
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
      >
        <Link to={`/playground/${id}`}>
          <div className={styles.imageWrapper}>
            <AnimatePresence>{!imgIsLoaded && <CardLoader />}</AnimatePresence>
            <Image
              src={`/images/exercises/${src}.avif`}
              fallback={`/images/exercises/${src}.jpg`}
              alt={title}
              width="560"
              height="360"
              onLoad={() => {
                setImgIsLoaded(true);
              }}
            ></Image>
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
