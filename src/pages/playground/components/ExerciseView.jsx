import { lazy, Suspense, useEffect, useState } from "react";
import styles from "./exerciseView.module.scss";

import { Link, useParams, useNavigate } from "react-router-dom";
import useTranslations from "../../../hooks/useTranslations";
import { ArrowLeft } from "lucide-react";
import LoaderSpinner from "../../../components/loaderSpinner/loaderSpinner";
import { AnimatePresence } from "framer-motion";
const MagneticButton = lazy(() => import("../exercises/magnetic-button"));
const MaskCursor = lazy(() => import("../exercises/mask-cursor"));
const TextAlongPath = lazy(() => import("../exercises/text-along-path"));
const PerspectiveText = lazy(() => import("../exercises/perspective-text"));
const CardsParallax = lazy(() => import("../exercises/cards-parallax"));
const AnimatedList = lazy(() => import("../exercises/animated-list"));

const components = {
  MagneticButton: MagneticButton,
  MaskCursor: MaskCursor,
  TextAlongPath: TextAlongPath,
  PerspectiveText: PerspectiveText,
  CardsParallax: CardsParallax,
  AnimatedList: AnimatedList,
};

export default function ExerciseView() {
  const { t, i18n } = useTranslations();
  const currentLang = i18n.language;
  const navigate = useNavigate();
  const { itemId } = useParams();

  const [exercise, setExercise] = useState({});

  useEffect(() => {
    // If you're using Create React App and the file is in the public folder
    if (currentLang) {
      fetch("/data/exercises.json")
        .then((response) => {
          if (!response.ok) {
            throw new Error("Network response was not ok");
          }
          return response.json();
        })
        .then((data) =>
          setExercise(
            data[currentLang].exercises.find(
              (exercise) => exercise.id === itemId
            )
          )
        )
        .catch((error) =>
          console.error(
            "There has been a problem with your fetch operation:",
            error
          )
        );
    }
  }, [currentLang, itemId]);

  const Component = components[exercise.component];
  return (
    <>
      <div className={styles.textContainer}>
        <h2 className="heading-medium">{exercise?.title}</h2>
        <p
          dangerouslySetInnerHTML={{
            __html: exercise?.description,
          }}
        />
      </div>
      {exercise?.component && (
        <Suspense fallback={<LoaderSpinner />}>
          <AnimatePresence>
            <Component />
          </AnimatePresence>
        </Suspense>
      )}
      <div className={styles.backBtnWrapper}>
        <Link
          className={styles.btnGroup}
          onClick={() => navigate(-1)}
          aria-label={t("page.playground.btnText")}
        >
          <div className={styles.btnText}>
            <p className={styles.text}>{t("page.playground.btnText")}</p>
            <div className={styles.icon}>
              <ArrowLeft
                size={18}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </div>
          </div>
        </Link>
      </div>
    </>
  );
}
