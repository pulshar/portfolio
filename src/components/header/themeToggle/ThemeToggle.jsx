import { MoonStar, OrbitIcon, Sun } from "lucide-react";
import styles from "./styles.module.scss";
import { useLocalStorage } from "../../../hooks/useLocalStorage";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import useOnClickOutside from "../../../hooks/useClickOutside";
import useKeypress from "../../../hooks/useKeyPress";

export default function ThemeToggle({ sidebarDropdown }) {
  const [icon, setIcon] = useState(null);
  const [theme, setTheme] = useLocalStorage("theme", null);
  const [animIcon, setAnimIcon] = useState(false);

  useEffect(() => {
    const currentTheme = localStorage.getItem("theme");

    if (currentTheme) {
      document.querySelector("body").setAttribute("data-theme", currentTheme);
      setIcon(currentTheme);
    } else {
      const defaultIcon =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";

      setIcon(defaultIcon);
      setTheme("system");
    }
  }, []);
  useEffect(() => {
    if (theme === "system") {
      const defaultIcon =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";

      setIcon(defaultIcon);
    }
    setTimeout(() => {
      setAnimIcon(false);
    }, 500);
  }, [theme]);

  const dropDownData = [
    { label: "light" },
    { label: "dark" },
    { label: "system" },
  ];

  // TODO: refactor Dropdown
  const Dropdown = () => {
    const [isOpen, setOpen] = useState(false);

    const toggleRef = useRef(null);

    useOnClickOutside(toggleRef, () => {
      if (isOpen) {
        toggleDropdown();
      }
    });
    useKeypress("Escape", () => {
      if (isOpen) {
        toggleDropdown();
      }
    });

    const items = dropDownData;

    const toggleDropdown = () => {
      setOpen(!isOpen);
    };

    const handleItemClick = (item) => {
      document.querySelector("body").setAttribute("data-theme", item.label);
      // localStorage.setItem("theme", item);
      setAnimIcon(true);
      setIcon(item.label);
      setTheme(item.label);
      toggleDropdown();
    };

    return (
      <>
        <AnimatePresence>
          <div
            className={`${styles.dropdown} ${
              sidebarDropdown && styles.sidebar
            }`}
            ref={toggleRef}
          >
            <motion.button
              aria-label="Toggle button for light and dark mode"
              className={styles.dropdownHeader}
              onClick={toggleDropdown}
              initial={
                animIcon
                  ? { visibility: "hidden", rotate: 180 }
                  : { visibility: "hidden", rotate: 0 }
              }
              animate={{ visibility: "visible", rotate: 0 }}
              exit={{ visibility: "hidden", rotate: -180 }}
            >
              {icon === "light" ? (
                <Sun size={21} strokeWidth={1.5} />
              ) : (
                <MoonStar size={21} strokeWidth={1.5} />
              )}
            </motion.button>
            <div className={`${styles.dropdownBody} ${isOpen && styles.open}`}>
              {items.map((item) => (
                <div
                  className={`${styles.dropdownItem} ${
                    item.label === theme && styles.selected
                  }`}
                  key={item.label}
                  onClick={() => handleItemClick(item)}
                >
                  {item.label === "light" && <Sun size={16} />}
                  {item.label === "dark" && <MoonStar size={16} />}
                  {item.label === "system" && <OrbitIcon size={16} />}
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </AnimatePresence>
      </>
    );
  };
  return (
    // <button
    //   ref={refToggle}
    //   className={styles.themeToggleBtn}
    //   aria-label="Toggles light & dark"
    //   aria-live="polite"
    //   onClick={handleToggleClick}
    // >
    //   <span className={styles.icon1} aria-hidden="true">
    //     {theme === "light" ? <Sun size={20} /> : <MoonStar size={20} />}
    //   </span>
    //   <span className={styles.icon2} aria-hidden="true">
    //     {theme === "light" ? <MoonStar size={20} /> : <Sun size={20} />}
    //   </span>
    // </button>
    <Dropdown />
  );
}
