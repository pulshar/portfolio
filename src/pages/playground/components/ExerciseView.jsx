import { lazy, Suspense, useEffect, useState } from "react";
import styles from "./exerciseView.module.scss";

import { Link, useParams, useNavigate } from "react-router-dom";
import useTranslations from "../../../hooks/useTranslations";
// import { exercisesData } from "../data/exercises.js";
import { ArrowLeft } from "lucide-react";
import LoaderSpinner from "../../../components/loaderSpinner/LoaderSpinner";
import { AnimatePresence } from "framer-motion";
import useContentful from "../../../hooks/useContentful.js";
import ErrorMsg from "../../../components/errorMsg/ErrorMsg.jsx";
import SEO from "../../../components/SEO/SEO.jsx";
const MagneticButton = lazy(() => import("../exercises/magnetic-button"));
const MaskCursor = lazy(() => import("../exercises/mask-cursor"));
const TextAlongPath = lazy(() => import("../exercises/text-along-path"));
const PerspectiveText = lazy(() => import("../exercises/perspective-text"));
const CardsParallax = lazy(() => import("../exercises/cards-parallax"));
const AnimatedList = lazy(() => import("../exercises/animated-list"));
const StepWizard = lazy(() => import("../exercises/multi-step-wizard"));
const ReorderableList = lazy(() => import("../exercises/reorderable-list"));
const Perspective3D = lazy(() => import("../exercises/perspective-3d"));

const components = {
  MagneticButton: MagneticButton,
  MaskCursor: MaskCursor,
  TextAlongPath: TextAlongPath,
  PerspectiveText: PerspectiveText,
  CardsParallax: CardsParallax,
  AnimatedList: AnimatedList,
  StepWizard: StepWizard,
  ReorderableList: ReorderableList,
  Perspective3D: Perspective3D,
};

export default function ExerciseView() {
  const { t, i18n } = useTranslations();
  const currentLang = i18n.language.slice(0, 2);
  const navigate = useNavigate();
  const { itemId } = useParams();

  const { getExerciseById } = useContentful();
  const [fetchError, setFetchError] = useState("");

  const [exercise, setExercise] = useState({});

  useEffect(() => {
    if (currentLang) {
      getExerciseById(currentLang, itemId).then((response) => {
        if (response) {
          typeof response === "string"
            ? setFetchError(response)
            : setExercise(response);
        }
      });
    }
  }, [currentLang, getExerciseById, itemId]);

  const Component = components[exercise.component];
  return (
    <>
      {fetchError && <ErrorMsg message={fetchError} />}
      <SEO
        title={`Playground - ${exercise?.title}`}
        description={exercise?.description}
        name={`Playground - ${exercise?.title}`}
        type="website"
        url={`https://profile-aq.netlify.app/playground/${itemId}`}
      />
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
