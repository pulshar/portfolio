import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import gsap from "gsap";
import useTranslations from "../../../hooks/useTranslations";

import ExerciseCard from "./ExerciseCard";
import Item from "./item/Item";
import Modal from "./modal/Modal";
import styles from "./ExercisesList.module.scss";

import { useSearchParams } from "react-router-dom";
import { useLocalStorage } from "../../../hooks/useLocalStorage.js";
import useContentful from "../../../hooks/useContentful.js";
import ErrorMsg from "../../../components/errorMsg/ErrorMsg";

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
  const [viewMode, setViewMode] = useLocalStorage("gallery", null);
  const [selectedViewMode, setSelectedViewMode] = useState("grid");

  const { getPlaygroundExercises } = useContentful();
  const [fetchError, setFetchError] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();
  const filterParams = searchParams.get("type");

  const [isHovered, setIsHovered] = useState(false);
  const [modal, setModal] = useState({ active: false, index: 0 });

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
  const handleView = (view) => {
    if (window.scrollY > 0) {
      goToTop();
      setTimeout(() => {
        setViewMode(view);
        setSelectedViewMode(view);
      }, 450);
    } else {
      setViewMode(view);
      setSelectedViewMode(view);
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
    if (viewMode === "grid") {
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
    }
  }, [viewMode]);

  useEffect(() => {
    if (currentLang) {
      getPlaygroundExercises(currentLang).then((response) => {
        if (response) {
          if (typeof response === "string") {
            setFetchError(response);
            return;
          }
          setExercises(response);

          const noDuplicateFilters = response.reduce((accumulator, item) => {
            if (!accumulator.includes(item.category)) {
              accumulator.push(item.category);
            }
            return accumulator;
          }, []);
          setFilters(noDuplicateFilters);
          setNumOfCategories(countDuplicates(response));
        }
      });
    }
  }, [currentLang, getPlaygroundExercises]);

  useEffect(() => {
    if (filterParams) {
      setFilteredExercises(
        exercises.filter(
          (exercise) => exercise.category === filterParams.toLowerCase()
        )
      );
    } else {
      setFilteredExercises(exercises);
    }
  }, [filterParams, exercises]);
  useEffect(() => {
    const currentView = localStorage.getItem("gallery") || "grid";
    setViewMode(currentView);
    setSelectedViewMode(currentView);
    function handleResize() {
      const width = window.innerWidth;
      if (width < 1024 && selectedViewMode === "list") {
        setViewMode("grid");
      }
      if (width >= 1024 && selectedViewMode === "list") {
        setViewMode("list");
      }
    }
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [selectedViewMode]);
  return (
    <>
      {fetchError && <ErrorMsg message={fetchError} />}
      <div className={styles.menuGallery}>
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
        <div className={styles.viewModeButtons}>
          <button
            onClick={() => {
              handleView("list");
            }}
            className={`${styles.btn} ${
              viewMode === "list" ? styles.active : ""
            }`}
          >
            <div className={styles.btnBgA}></div>
            <div className={styles.btnBgB}></div>
            <div className={styles.btnText}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="3" x2="21" y1="6" y2="6" />
                <line x1="3" x2="21" y1="12" y2="12" />
                <line x1="3" x2="21" y1="18" y2="18" />
              </svg>
            </div>
          </button>
          <button
            onClick={() => {
              handleView("grid");
            }}
            className={`${styles.btn} ${
              viewMode === "grid" ? styles.active : ""
            }`}
          >
            <div className={styles.btnBgA}></div>
            <div className={styles.btnBgB}></div>
            <div className={styles.btnText}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect width="7" height="7" x="3" y="3" rx="1" />
                <rect width="7" height="7" x="14" y="3" rx="1" />
                <rect width="7" height="7" x="14" y="14" rx="1" />
                <rect width="7" height="7" x="3" y="14" rx="1" />
              </svg>
            </div>
          </button>
        </div>
      </div>
      {viewMode === "grid" && (
        <>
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
        </>
      )}
      <div
        className={styles.gridWrapper}
        onMouseMove={(e) => {
          if (viewMode === "grid") moveItems(e.clientX, e.clientY);
        }}
        onMouseEnter={(e) => {
          if (viewMode === "grid") manageCursor(e.clientX, e.clientY);
        }}
        onMouseLeave={(e) => {
          if (viewMode === "grid") manageCursor(e.clientX, e.clientY);
        }}
      >
        {viewMode === "grid" && (
          <ul className={styles.exercisesGridView}>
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
        )}
        {viewMode === "list" && (
          <ul className={styles.exercisesListView}>
            <LayoutGroup>
              <AnimatePresence>
                {filteredExercises.length > 0 &&
                  filteredExercises.map((exercise, index) => (
                    <Item
                      key={exercise.id}
                      index={index}
                      data={exercise}
                      setModal={setModal}
                    />
                  ))}
              </AnimatePresence>
            </LayoutGroup>
            <Modal
              modal={modal}
              items={filteredExercises}
              currentLang={currentLang}
            />
          </ul>
        )}
      </div>
    </>
  );
}
