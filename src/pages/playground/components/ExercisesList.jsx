import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import gsap from "gsap";
import useTranslations from "../../../hooks/useTranslations";

import ExerciseCard from "./ExerciseCard";
import styles from "./ExercisesList.module.scss";
import { exercisesData } from "../data/exercises.js";
import { useSearchParams } from "react-router-dom";

const scaleAnimation = {
  initial: { scale: 0, x: "-50%", y: "-50%" },
  enter: {
    scale: 1,
    x: "-50%",
    y: "-50%",
    transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] },
  },
  closed: {
    scale: 0,
    x: "-50%",
    y: "-50%",
    transition: { duration: 0.3, ease: [0.32, 0, 0.67, 0] },
  },
};

export default function ExercisesList() {
  const { i18n } = useTranslations();
  const currentLang = i18n.language.slice(0, 2);
  const [exercises, setExercises] = useState([]);
  const [filteredExercises, setFilteredExercises] = useState([]);
  const [filters, setFilters] = useState([]);
  const [numOfCategories, setNumOfCategories] = useState({});

  const [searchParams, setSearchParams] = useSearchParams();
  const filterParams = searchParams.get("type");

  const [isHovered, setIsHovered] = useState(false);
  const cursor = useRef(null);
  const cursorLabel = useRef(null);

  let xMoveCursor = useRef(null);
  let yMoveCursor = useRef(null);
  let xMoveCursorLabel = useRef(null);
  let yMoveCursorLabel = useRef(null);

  const moveItems = (x, y) => {
    xMoveCursor.current(x);
    yMoveCursor.current(y);
    xMoveCursorLabel.current(x);
    yMoveCursorLabel.current(y);
  };

  const manageCursor = (x, y) => {
    moveItems(x, y);
  };
  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  const handleFilter = (filter, e) => {
    e.target.closest("button").classList.add(styles.active);
    const showExercises = () => {
      if (filter) {
        const filteredExercises = exercises.filter(
          (exercise) => exercise.category === filter.toLowerCase()
        );
        setSearchParams({ type: filter });
        setFilteredExercises(filteredExercises);
        return;
      }
      setSearchParams({});
      setFilteredExercises(exercises);
    };
    if (window.scrollY > 0) {
      goToTop();
      setTimeout(() => {
        showExercises();
      }, 300);
    } else {
      showExercises();
    }
  };
  const countDuplicates = (arr) => {
    const counts = {};

    arr.forEach((item) => {
      if (!counts[item.category]) {
        counts[item.category] = 1;
      } else {
        counts[item.category]++;
      }
    });
    return counts;
  };

  useEffect(() => {
    //Move cursor
    xMoveCursor.current = gsap.quickTo(cursor.current, "left", {
      duration: 0.5,
      ease: "power3",
    });
    yMoveCursor.current = gsap.quickTo(cursor.current, "top", {
      duration: 0.5,
      ease: "power3",
    });
    //Move cursor label
    xMoveCursorLabel.current = gsap.quickTo(cursorLabel.current, "left", {
      duration: 0.45,
      ease: "power3",
    });
    yMoveCursorLabel.current = gsap.quickTo(cursorLabel.current, "top", {
      duration: 0.45,
      ease: "power3",
    });
  }, []);

  useEffect(() => {
    // If you're using Create React App and the file is in the public folder
    if (currentLang) {
      const origArray = exercisesData[currentLang].exercises;
      const sortedByName = [...origArray].sort((a, b) =>
        a.title.localeCompare(b.title)
      );
      setExercises(sortedByName);
      if (filterParams) {
        setFilteredExercises(
          sortedByName.filter(
            (exercise) => exercise.category === filterParams.toLowerCase()
          )
        );
      } else {
        setFilteredExercises(sortedByName);
      }
      const noDuplicateFilters = sortedByName.reduce((accumulator, item) => {
        if (!accumulator.includes(item.category)) {
          accumulator.push(item.category);
        }
        return accumulator;
      }, []);
      setFilters(noDuplicateFilters);
      setNumOfCategories(countDuplicates(sortedByName));
    }
  }, [currentLang, filterParams]);

  return (
    <>
      <div className={styles.categoryButtons}>
        <button
          onClick={(e) => handleFilter(null, e)}
          className={`${styles.btn} ${
            filterParams === null ? styles.active : ""
          }`}
        >
          <div className={styles.btnBgA}></div>
          <div className={styles.btnBgB}></div>
          <div className={styles.btnText}>
            <p>{currentLang === "es" ? "Todos" : "All"}</p>
          </div>
        </button>
        {filters.length > 0 &&
          filters.map((filter, index) => (
            <button
              key={index}
              onClick={(e) => handleFilter(filter, e)}
              className={`${styles.btn} ${
                filterParams === filter ? styles.active : ""
              }`}
            >
              <div className={styles.btnBgA}></div>
              <div className={styles.btnBgB}></div>
              <div className={styles.btnText}>
                <p>{filter}</p>
                <span className={styles.counter}>
                  {numOfCategories[filter]}
                </span>
              </div>
            </button>
          ))}
      </div>
      <motion.div
        ref={cursor}
        className={styles.cursor}
        variants={scaleAnimation}
        initial="initial"
        animate={isHovered ? "enter" : "closed"}
      ></motion.div>
      <motion.div
        ref={cursorLabel}
        className={styles.cursorLabel}
        variants={scaleAnimation}
        initial="initial"
        animate={isHovered ? "enter" : "closed"}
      >
        {currentLang === "es" ? "Ver" : "View"}
      </motion.div>
      <div
        className={styles.gridWrapper}
        onMouseMove={(e) => {
          moveItems(e.clientX, e.clientY);
        }}
        onMouseEnter={(e) => manageCursor(e.clientX, e.clientY)}
        onMouseLeave={(e) => manageCursor(e.clientX, e.clientY)}
      >
        <ul className={styles.exercisesGrid}>
          <LayoutGroup>
            <AnimatePresence>
              {filteredExercises.length > 0 &&
                filteredExercises.map((exercise) => (
                  <ExerciseCard
                    key={exercise.id}
                    data={exercise}
                    setIsHovered={setIsHovered}
                  />
                ))}
            </AnimatePresence>
          </LayoutGroup>
        </ul>
      </div>
    </>
  );
}
