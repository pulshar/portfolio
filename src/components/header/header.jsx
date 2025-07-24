import styles from "./header.module.scss";

import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
// import RoundedButton from "../common/roundedButton/RoundedButton";
import { useEffect, useRef, useState } from "react";
import BgOverlay from "./nav/bgOverlay/bgOverlay";
import Nav from "./nav/nav";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// import MagneticItem from "../common/magneticItem/MagneticItem";
import useTranslations from "../../hooks/useTranslations";
import MagneticRounded from "../common/magneticItem/MagneticRounded";
// import LogoSite from "../../assets/svg/LogoSite";

import ThemeToggle from "./themeToggle/ThemeToggle";
import { useScrollContext } from "../../contexts/scrollContext";
import LetterLogo from "../../assets/svg/Letter";
import useScreenSize from "../../hooks/useScreenSize";
import useContentful from "../../hooks/useContentful.js";
import ErrorMsg from "../errorMsg/ErrorMsg";

export default function Header() {
  const [navItems, setNavItems] = useState([]);
  const { i18n } = useTranslations();
  const currentLang = i18n.language.slice(0, 2);

  const { scroll } = useScrollContext();

  const { getNavigation } = useContentful();
  const [fetchError, setFetchError] = useState("");

  const { pathname } = useLocation();

  const path = pathname.startsWith("/playground") ? "/playground" : pathname;

  const buttonNav = useRef(null);

  const [isActive, setIsActive] = useState(false);
  const body = document.querySelector("body");

  const { width } = useScreenSize();
  const openSideNav = () => {
    body.classList.add("noScroll", "opacity");
    if (scroll.current) {
      scroll.current.stop();
    }
    setIsActive(true);
  };
  const closeSideNav = () => {
    body.classList.remove("noScroll", "opacity");
    if (scroll.current) {
      scroll.current.start();
    }
    setIsActive(false);
  };

  useGSAP(() => {
    let mm = gsap.matchMedia();

    // add a media query. When it matches, the associated function will run
    mm.add("(max-width: 59.99em)", () => {
      gsap.set(buttonNav.current, {
        scale: 0,
        opacity: 0,
      });
      gsap.to(buttonNav.current, {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        ease: "elastic.out(1,0.5)",
        delay: 0.9,
      });
    });
    mm.add("(min-width: 60em)", () => {
      gsap.registerPlugin(ScrollTrigger);
      gsap.to(buttonNav.current, {
        scrollTrigger: {
          trigger: document.documentElement,
          start: 0,
          end: window.innerHeight / 2,
          onLeave: () => {
            gsap.to(buttonNav.current, {
              scale: 1,
              opacity: 1,
              duration: 0.8,
              ease: "elastic.out(1,0.5)",
            });
          },
          onEnterBack: () => {
            gsap.to(
              buttonNav.current,
              { scale: 0, opacity: 0, duration: 0.6, ease: "back.inOut(3)" },
              setIsActive(false)
            );
          },
        },
      });
      let navLinks = gsap.utils.toArray(".anim");
      gsap.set(navLinks, {
        y: 20,
        opacity: 0,
      });
      gsap.to(navLinks, {
        y: 0,
        opacity: 1,
        delay: 0.9,
        ease: "power3",
        stagger: 0.03, // 0.1 seconds between when each ".box" element starts animating
      });
    });
    gsap.set(".animLogo", {
      y: 40,
      opacity: 0,
    });
    gsap.to(".animLogo", {
      y: 0,
      opacity: 1,
      delay: 0.8,
      ease: "power3",
    });
  });
  useEffect(() => {
    if (currentLang) {
      getNavigation(currentLang).then((response) => {
        if (response) {
          typeof response === "string"
            ? setFetchError(response)
            : setNavItems(response);
        }
      });
    }
  }, [currentLang, getNavigation]);

  useEffect(() => {
    //hack firefox
    if (width >= 960) {
      gsap.to(buttonNav.current, {
        scale: 0,
        opacity: 0,
        duration: 0.6,
        delay: 0.9,
        ease: "back.inOut(3)",
      });
    }

    //
    if (isActive) closeSideNav();
  }, [pathname, width]);

  return (
    <>
      {fetchError && <ErrorMsg message={fetchError} />}
      <div ref={buttonNav} className={styles.headerButtonContainer}>
        <MagneticRounded
          // bgColor="hsl(30 100% 50%)"
          className={styles.buttonCircle}
          isSticky
          onClick={() => {
            isActive ? closeSideNav() : openSideNav();
          }}
        >
          <div
            className={`${styles.burger} ${
              isActive ? styles.burgerActive : ""
            }`}
          ></div>
        </MagneticRounded>
      </div>
      <AnimatePresence mode="wait">
        {isActive && <Nav currentLang={currentLang} navItems={navItems} />}
      </AnimatePresence>
      <AnimatePresence mode="wait">
        {isActive && <BgOverlay closeSideNav={closeSideNav} />}
      </AnimatePresence>
      <header className={styles.header}>
        <Link
          to="/"
          aria-label="Link to Home Page"
          className={styles.logoContainer}
        >
          <div className={`animLogo ${styles.logo}`}>
            <LetterLogo />
          </div>
        </Link>
        <nav className={styles.nav}>
          <ul className={styles.list}>
            {/* slice(1)para que no aparezca "home" en el menu ppal */}
            {navItems.slice(1).map((item, index) => {
              return (
                <li
                  key={index}
                  className={`anim ${styles.navItem} ${
                    item.url === path ? styles.active : ""
                  }`}
                >
                  <div className={styles.wrapper}>
                    <Link to={item.url}>
                      <span className={styles.text1}>{item.name}</span>
                      <span className={styles.text2} aria-hidden="true">
                        {item.name}
                      </span>
                    </Link>
                    {item.url === path && (
                      <motion.span
                        layoutId="indicator"
                        transition={{
                          duration: 0.3,
                          ease: [0.17, 0.67, 0.22, 1],
                        }}
                        className={styles.indicator}
                      ></motion.span>
                    )}
                  </div>
                </li>
              );
            })}
            <li className="anim">
              <ThemeToggle />
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}
