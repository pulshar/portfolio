import { useEffect, useRef, useState } from "react";
import useTranslations from "../../hooks/useTranslations";

import { AnimatePresence, motion } from "framer-motion";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "./customSwiper.scss";
import { Keyboard, Pagination } from "swiper/modules";

import AnimatedPage from "../../components/animatedPage/AnimatedPage";
import Footer from "../../components/footer/Footer";
import styles from "./Experience.module.scss";
import usePreviousValue from "../../hooks/usePreviousValue";

import CustomCursor from "../../components/common/customCursor/CustomCursor";

import MouseOverGallery from "./gallery/mouseOverGallery";
import useContentful from "../../hooks/useContentful";
import ErrorMsg from "../../components/errorMsg/ErrorMsg";
import SEO from "../../components/SEO/SEO";

export default function ExperiencePage() {
  const { t, i18n } = useTranslations();

  const currentLang = i18n.language.slice(0, 2);
  const [jobs, setJobs] = useState([]);
  const [customcursor, setCustomcursor] = useState({ active: false });
  const firstRender = useRef(true);
  const [years, setYears] = useState("2022-2012");
  const [activeSlide, setActiveSlide] = useState(0);
  const prevSlide = usePreviousValue(activeSlide);

  const { getJobs } = useContentful();
  const [fetchError, setFetchError] = useState("");

  const manageYear = (index) => {
    if (index === 0) setYears("2022-2012");
    if (index === 1) setYears("2012-2009");
    if (index === 2) setYears("2009-2007");
    if (index === 3) setYears("2007-2003");
    if (index === 4) setYears("2003-2001");
    setActiveSlide(index);
  };
  useEffect(() => {
    if (currentLang) {
      getJobs(currentLang).then((response) => {
        if (response) {
          typeof response === "string"
            ? setFetchError(response)
            : setJobs(response);
        }
      });
    }
  }, [currentLang, getJobs]);

  return (
    <AnimatedPage text={t("navigation.experience")}>
      {fetchError && <ErrorMsg message={fetchError} />}
      <SEO
        title={t("page.experience.metaTitle")}
        description={t("page.experience.metaDescription")}
        name={t("page.experience.metaTitle")}
        type="website"
        url="https://profile-aq.netlify.app/experience/"
      />
      <section className={`no-border ${styles.sectionCV}`}>
        <div className="container">
          <div className="grid height-auto">
            <h1 className={`heading-big ${styles.mainTitle}`}>
              {t("page.experience.mainTitle")}
            </h1>
            <div className={styles.textContainer}>
              <p>{t("page.home.description01")}</p>
            </div>
            <div className={styles.cvBlock}>
              {/* <h2 className={styles.title}>Downloads</h2> */}
              <MouseOverGallery currentLang={currentLang} />
            </div>
          </div>
        </div>
      </section>
      <section className={`no-border ${styles.sectionExperience}`}>
        <div className="container right-side-lines sm-no-lines">
          <div className={`grid height-auto ${styles.gridSlider}`}>
            <CustomCursor
              customcursor={customcursor}
              setCustomcursor={setCustomcursor}
              firstRender={firstRender}
            >
              <Swiper
                pagination={{ clickable: true }}
                modules={[Keyboard, Pagination]}
                keyboard={{
                  enabled: true,
                }}
                grabCursor={true}
                spaceBetween={300}
                autoHeight={true}
                longSwipesRatio={0.1}
                className={styles.slider}
                onSlideChange={(swipper) => manageYear(swipper.activeIndex)}
                onSliderMove={() => {
                  firstRender.current = false;
                  setCustomcursor({ active: false });
                }}
                onChangeDirection={(swipper) => console.log(swipper)}
              >
                {jobs.length > 0 &&
                  jobs.map((job) => (
                    <SwiperSlide key={job.company}>
                      <div className="work">
                        <div className={styles.header}>
                          <p className={styles.companyName}>{job.company}</p>
                          <p className={styles.position}>{job.position}</p>
                          <span className={styles.yearsTag}>{job.years}</span>
                        </div>
                        <ul className={styles.roles}>
                          {job.roles.split("|").map((rol, i) => (
                            <li key={i}>{rol}</li>
                          ))}
                        </ul>
                      </div>
                    </SwiperSlide>
                  ))}
              </Swiper>
            </CustomCursor>
          </div>
        </div>
        <AnimatePresence mode="popLayout">
          <motion.div
            key={years}
            className={styles.yearsWrapper}
            initial={{ x: prevSlide <= activeSlide ? 500 : -500, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: prevSlide <= activeSlide ? -500 : 500, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className={styles.years}>{years}</span>
          </motion.div>
        </AnimatePresence>
      </section>

      <Footer />
    </AnimatedPage>
  );
}
