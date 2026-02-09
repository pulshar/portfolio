import styles from "./styles.module.scss";

import AnimatedPage from "../../components/animatedPage/AnimatedPage";
import Footer from "../../components/footer/Footer";
import SEO from "../../components/SEO/SEO";
import useTranslations from "../../hooks/useTranslations";
import MouseOverGallery from "./mouseOverGallery/mouseOverGallery";

const linksData = {
  es: [
    {
      id: "ai-aire-ecommerce",
      title: "Aire ecommerce",
      description: "",
      color: "var(--clr-text-20)",
      src: "aire-ecommerce-gray.png",
      link: "https://aq-aire-ecommerce.vercel.app/",
      tags: ["react", "gemini"],
    },
    {
      id: "ai-chatbot",
      title: "Chatbot",
      description: "",
      color: "var(--clr-text-20)",
      src: "chat-app-gray.png",
      link: "https://aq-ai-chatbot.vercel.app/",
      tags: ["react", "together.ai"],
    },
    {
      id: "descriptions-generator",
      title: "Descriptions generator",
      description: "",
      color: "var(--clr-text-20)",
      src: "desc-generator-app-gray.png",
      link: "https://aq-ai-description-generator.vercel.app/",
      tags: ["react", "together.ai"],
    },
    {
      id: "html-layouts",
      title: "Html templates",
      description: "",
      color: "var(--clr-text-20)",
      src: "layouts-gray.png",
      link: "https://aq-html-templates.netlify.app/",
      tags: ["html", "css", "javascript"],
    },
    {
      id: "tmdb-app",
      title: "TMDB movies app",
      description: "",
      color: "var(--clr-text-20)",
      src: "movies-app-gray.jpg",
      tags: ["next.js", "shadcn"],
      link: "https://aq-let-me-entertain-you.vercel.app/",
    },
    {
      id: "trip-generator",
      title: "Trips generator",
      description: "",
      color: "var(--clr-text-20)",
      src: "travel-app-gray.jpg",
      link: "https://aq-travel-dashboard.vercel.app/",
      tags: ["react", "gemini", "stripe"],
    },
    {
      id: "weather-app",
      title: "Weather app",
      description: "",
      color: "var(--clr-text-20)",
      src: "weather-app-gray.png",
      link: "https://aq-nextjs-weather.vercel.app/",
      tags: ["next.js", "shadcn"],
    },
    {
      id: "nave-euterpe",
      title: "WordPress theme",
      description: "",
      color: "var(--clr-text-20)",
      src: "euterpe-gray.png",
      link: "https://lanavedeuterpe.org/nuevaweb/",
      tags: ["wordpress", "css", "javascript"],
    },
  ],

  en: [
    {
      id: "ai-aire-ecommerce",
      title: "Aire ecommerce",
      description: "",
      color: "var(--clr-text-20)",
      src: "aire-ecommerce-gray.png",
      link: "https://aq-aire-ecommerce.vercel.app/",
      tags: ["react", "gemini"],
    },
    {
      id: "ai-chatbot",
      title: "Chatbot",
      description: "",
      color: "var(--clr-text-20)",
      src: "chat-app-gray.png",
      link: "https://aq-ai-chatbot.vercel.app/",
      tags: ["react", "together.ai"],
    },
    {
      id: "descriptions-generator",
      title: "Descriptions generator",
      description: "",
      color: "var(--clr-text-20)",
      src: "desc-generator-app-gray.png",
      link: "https://aq-ai-description-generator.vercel.app/",
      tags: ["react", "together.ai"],
    },
    {
      id: "html-layouts",
      title: "Html templates",
      description: "",
      color: "var(--clr-text-20)",
      src: "layouts-gray.png",
      link: "https://aq-html-templates.netlify.app/",
      tags: ["html", "css", "javascript"],
    },
    {
      id: "tmdb-app",
      title: "TMDB movies app",
      description: "",
      color: "var(--clr-text-20)",
      src: "movies-app-gray.jpg",
      tags: ["next.js", "shadcn"],
      link: "https://aq-let-me-entertain-you.vercel.app/",
    },
    {
      id: "trip-generator",
      title: "Trips generator",
      description: "",
      color: "var(--clr-text-20)",
      src: "travel-app-gray.jpg",
      link: "https://aq-travel-dashboard.vercel.app/",
      tags: ["react", "gemini", "stripe"],
    },
    {
      id: "weather-app",
      title: "Weather app",
      description: "",
      color: "var(--clr-text-20)",
      src: "weather-app-gray.png",
      link: "https://aq-nextjs-weather.vercel.app/",
      tags: ["next.js", "shadcn"],
    },
    {
      id: "nave-euterpe",
      title: "Wordress Theme",
      description: "",
      color: "var(--clr-text-20)",
      src: "euterpe-gray.png",
      link: "https://lanavedeuterpe.org/nuevaweb/",
      tags: ["wordpress", "css", "javascript"],
    },
  ],
};

export default function LinksPage() {
  const { t, i18n } = useTranslations();

  const currentLang = i18n.language.slice(0, 2);
  return (
    <AnimatedPage text={t("navigation.links")}>
      <SEO
        title={t("page.links.metaTitle")}
        description={t("page.links.metaDescription")}
        name={t("page.links.metaTitle")}
        type="website"
        url="https://profile-aq.netlify.app/links/"
      />
      <section className={`no-border ${styles.sectionLinks}`}>
        <div className="container">
          <div className="grid height-auto">
            <h1 className={`heading-big ${styles.mainTitle}`}>
              {t("page.links.mainTitle")}
            </h1>
            <div className={styles.textContainer}>
              <p>{t("page.links.description")}</p>
            </div>

            <div className={styles.linksBlock}>
              <MouseOverGallery currentLang={currentLang} data={linksData} />
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </AnimatedPage>
  );
}
