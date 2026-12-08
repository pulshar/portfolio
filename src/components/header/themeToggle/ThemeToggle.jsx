import { MoonStar, OrbitIcon, Sun } from "lucide-react";
import styles from "./styles.module.scss";
import { useLocalStorage } from "../../../hooks/useLocalStorage";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import useOnClickOutside from "../../../hooks/useClickOutside";
import useKeypress from "../../../hooks/useKeyPress";

const THEME_OPTIONS = [
  { value: "light", label: "Claro" },
  { value: "dark", label: "Oscuro" },
  { value: "system", label: "Sistema" },
];

function getSystemTheme() {
  return window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function ThemeDropdown({
  sidebarDropdown,
  icon,
  theme,
  animIcon,
  onSelectTheme,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef(null);

  useOnClickOutside(toggleRef, () => {
    if (isOpen) setIsOpen(false);
  });

  useKeypress("Escape", () => {
    if (isOpen) setIsOpen(false);
  });

  const handleItemClick = (value) => {
    onSelectTheme(value);
    setIsOpen(false);
  };

  return (
    <div
      className={`${styles.dropdown} ${sidebarDropdown ? styles.sidebar : ""}`}
      ref={toggleRef}
    >
      <motion.button
        type="button"
        aria-label="Cambiar tema de color"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className={styles.dropdownHeader}
        onClick={() => setIsOpen((prev) => !prev)}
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
      <div
        role="menu"
        className={`${styles.dropdownBody} ${isOpen ? styles.open : ""}`}
      >
        {THEME_OPTIONS.map((item) => (
          <button
            type="button"
            role="menuitemradio"
            aria-checked={item.value === theme}
            className={`${styles.dropdownItem} ${
              item.value === theme ? styles.selected : ""
            }`}
            key={item.value}
            onClick={() => handleItemClick(item.value)}
          >
            {item.value === "light" && <Sun size={16} aria-hidden="true" />}
            {item.value === "dark" && <MoonStar size={16} aria-hidden="true" />}
            {item.value === "system" && (
              <OrbitIcon size={16} aria-hidden="true" />
            )}
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ThemeToggle({ sidebarDropdown }) {
  const [theme, setTheme] = useLocalStorage("theme", "system");
  const [icon, setIcon] = useState(() =>
    theme === "system" || !theme ? getSystemTheme() : theme
  );
  const [animIcon, setAnimIcon] = useState(false);

  useEffect(() => {
    const activeTheme = theme || "system";
    document.documentElement.dataset.theme = activeTheme;
    setIcon(activeTheme === "system" ? getSystemTheme() : activeTheme);

    if (!animIcon) return;
    const timer = setTimeout(() => setAnimIcon(false), 500);
    return () => clearTimeout(timer);
  }, [theme, animIcon]);

  const handleSelectTheme = (value) => {
    setAnimIcon(true);
    setTheme(value);
  };

  return (
    <ThemeDropdown
      sidebarDropdown={sidebarDropdown}
      icon={icon}
      theme={theme || "system"}
      animIcon={animIcon}
      onSelectTheme={handleSelectTheme}
    />
  );
}
