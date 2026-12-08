export const PROJECT_FILTERS = [
  { id: "all", label: "Todos" },
  { id: "product", label: "Producto digital" },
  { id: "web", label: "Web y editorial" },
];

export const PROJECTS = [
  {
    id: "01",
    slug: "alviestetic",
    title: "Alviestetic",
    subtitle: "Portal de Clientes y Distribución Gráfica",
    categoryLabel: "Producto digital · Plataforma empresarial",
    filterGroup: "product",
    featured: true,
    homeLayout: "hero",
    role: "Diseño UX/UI y desarrollo completo",
    summary:
      "Portal corporativo privado para clientes de Grupo Alviestetic con acceso autenticado a material gráfico, formación sincronizada y gestión administrativa con auditoría.",
    visual: {
      pattern: "enterprise-grid",
      accent: "hsl(212 62% 48%)",
      surfaceLight: "hsl(214 24% 92%)",
      surfaceDark: "hsl(216 20% 16%)",
    },
    caseStudy: {
      context: {
        status: "confirmed",
        text: "Grupo Alviestetic necesitaba un entorno privado centralizado para que sus clientes accedieran de forma segura a recursos gráficos, material audiovisual, formación y comunicaciones corporativas sin depender de envíos dispersos.",
      },
      solution: {
        status: "confirmed",
        text: "Diseño de un portal corporativo estructurado por áreas funcionales, con acceso directo al repositorio documental, catálogo formativo y avisos en tiempo real mediante notificaciones Web Push.",
      },
      implementation: {
        status: "confirmed",
        text: "Integración de autenticación corporativa mediante Microsoft 365 / Entra ID, conexión con SharePoint Online para explorar y descargar activos gráficos y audiovisuales, sincronización de cursos desde WordPress / Tutor LMS, notificaciones Web Push y panel de administración con registro de auditoría respaldado por PostgreSQL.",
      },
      features: [
        "Autenticación corporativa con Microsoft 365 / Entra ID.",
        "Exploración y descarga de material gráfico y audiovisual conectado a SharePoint Online.",
        "Acceso a cursos sincronizados desde WordPress y Tutor LMS.",
        "Sistema de notificaciones Web Push.",
        "Administración y trazabilidad mediante auditoría en PostgreSQL.",
      ],
    },
    links: {
      liveUrl: null,
      repoUrl: null,
    },
    media: {
      cover: {
        src: null,
        alt: "Alviestetic — Portal de Clientes y Distribución Gráfica",
        aspectRatio: "16/9",
      },
      gallery: [
        {
          src: null,
          alt: "Alviestetic — Explorador de recursos en SharePoint Online",
          aspectRatio: "16/10",
          layout: "full",
        },
        {
          src: null,
          alt: "Alviestetic — Área de formación sincronizada",
          aspectRatio: "4/3",
          layout: "half",
        },
        {
          src: null,
          alt: "Alviestetic — Panel de administración y auditoría",
          aspectRatio: "4/3",
          layout: "half",
        },
      ],
    },
  },
  {
    id: "02",
    slug: "mosaico-studio",
    title: "Mosaico Studio",
    subtitle: "Configurador interactivo de mosaicos decorativos",
    categoryLabel: "Producto digital · Configurador interactivo",
    filterGroup: "product",
    featured: true,
    homeLayout: "wide",
    role: "Diseño UX/UI y desarrollo completo",
    summary:
      "Aplicación de diseño e interiorismo para personalizar mosaicos vítreos inspirados en la colección Petite de Hisbalit, simularlos en espacios reales y exportarlos en alta resolución.",
    visual: {
      pattern: "tessera-mosaic",
      accent: "hsl(26 88% 48%)",
      surfaceLight: "hsl(30 22% 91%)",
      surfaceDark: "hsl(28 16% 16%)",
    },
    caseStudy: {
      context: {
        status: "confirmed",
        text: "En proyectos de interiorismo y diseño con mosaico vítreo, resulta complejo visualizar combinaciones personalizadas de color, formato y patrón antes de pasar a producción o instalación.",
      },
      solution: {
        status: "confirmed",
        text: "Interfaz visual centrada en el lienzo de diseño, permitiendo seleccionar motivos base, editar colores tesela a tesela, alternar formatos y crear composiciones modulares con vista previa en espacios reales.",
      },
      implementation: {
        status: "confirmed",
        text: "Desarrollo de un editor interactivo de patrones modulares inspirados en la colección Petite de Hisbalit, motor de simulación sobre ambientes reales y exportación directa de los diseños generados en formato vectorial SVG y PNG 4K.",
      },
      features: [
        "Selección de motivos y cambio entre distintos formatos de mosaico.",
        "Edición cromática individual por tesela.",
        "Creación de composiciones modulares personalizadas.",
        "Simulación visual del mosaico aplicado en espacios reales.",
        "Exportación de diseños en SVG y PNG 4K.",
      ],
    },
    links: {
      liveUrl: null,
      repoUrl: null,
    },
    media: {
      cover: {
        src: null,
        alt: "Mosaico Studio — Configurador interactivo de mosaicos decorativos",
        aspectRatio: "4/3",
      },
      gallery: [
        {
          src: null,
          alt: "Mosaico Studio — Editor de teselas y paleta",
          aspectRatio: "16/10",
          layout: "full",
        },
        {
          src: null,
          alt: "Mosaico Studio — Simulación en espacio real",
          aspectRatio: "4/3",
          layout: "half",
        },
        {
          src: null,
          alt: "Mosaico Studio — Exportación SVG y PNG 4K",
          aspectRatio: "4/3",
          layout: "half",
        },
      ],
    },
  },
  {
    id: "03",
    slug: "jorge-fernandez-bolado",
    title: "Jorge Fernández Bolado",
    subtitle: "Portfolio y Archivo Fotográfico",
    categoryLabel: "Experiencia web · Diseño editorial",
    filterGroup: "web",
    featured: true,
    homeLayout: "compact",
    role: "Diseño UX/UI y desarrollo completo",
    summary:
      "Aplicación web minimalista dedicada a exhibir la obra del fotógrafo santanderino Jorge Fernández Bolado (1950) respetando las proporciones originales de cada fotografía.",
    visual: {
      pattern: "editorial-frame",
      accent: "hsl(0 0% 42%)",
      surfaceLight: "hsl(36 12% 91%)",
      surfaceDark: "hsl(0 0% 14%)",
    },
    caseStudy: {
      context: {
        status: "confirmed",
        text: "La obra fotográfica de Jorge Fernández Bolado (1950) requería un espacio digital sobrio donde las imágenes mantuvieran su protagonismo absoluto sin recortes arbitrarios ni distracciones visuales.",
      },
      solution: {
        status: "confirmed",
        text: "Diseño editorial minimalista organizado en seis colecciones temáticas, cuadrículas que respetan la relación de aspecto original de cada toma, biografía cuidada y lectura confortable en modo claro y oscuro.",
      },
      implementation: {
        status: "confirmed",
        text: "Construcción de una galería responsive con soporte completo para navegación por teclado y gestos táctiles, cambio fluido entre tema claro y oscuro y carga cuidada para preservar la fidelidad visual del archivo.",
      },
      features: [
        "Selección curada de fotografías organizada en seis colecciones temáticas.",
        "Vistas de cuadrícula que respetan las proporciones originales de cada obra.",
        "Sección de biografía con enfoque editorial.",
        "Modo claro y oscuro.",
        "Navegación fluida por teclado y gestos táctiles.",
      ],
    },
    links: {
      liveUrl: null,
      repoUrl: null,
    },
    media: {
      cover: {
        src: null,
        alt: "Jorge Fernández Bolado — Portfolio y Archivo Fotográfico",
        aspectRatio: "4/5",
      },
      gallery: [
        {
          src: null,
          alt: "Jorge Fernández Bolado — Cuadrícula de colecciones",
          aspectRatio: "16/10",
          layout: "full",
        },
        {
          src: null,
          alt: "Jorge Fernández Bolado — Vista individual en modo oscuro",
          aspectRatio: "4/3",
          layout: "half",
        },
        {
          src: null,
          alt: "Jorge Fernández Bolado — Biografía editorial",
          aspectRatio: "4/3",
          layout: "half",
        },
      ],
    },
  },
  {
    id: "04",
    slug: "cifra-educacion",
    title: "Cifra Educación",
    subtitle: "Portal de Familias",
    categoryLabel: "Producto digital · Plataforma educativa",
    filterGroup: "product",
    featured: true,
    homeLayout: "medium",
    role: "Diseño UX/UI y desarrollo completo",
    summary:
      "Plataforma educativa responsive para que las familias consulten calificaciones, asistencia, agenda, diarios de aula, comunicaciones, documentos, servicios escolares y facturación.",
    visual: {
      pattern: "modular-cards",
      accent: "hsl(166 54% 38%)",
      surfaceLight: "hsl(162 20% 91%)",
      surfaceDark: "hsl(168 16% 15%)",
    },
    caseStudy: {
      context: {
        status: "confirmed",
        text: "Las familias necesitan acceder de forma ágil desde cualquier dispositivo al seguimiento académico, administrativo y diario de sus hijos sin perderse en menús complejos.",
      },
      solution: {
        status: "confirmed",
        text: "Arquitectura de información clara y modular orientada al uso cotidiano desde móvil y escritorio, con interfaz multilingüe y adaptación automática a modos claro y oscuro.",
      },
      implementation: {
        status: "confirmed",
        text: "Desarrollo de una interfaz responsive que unifica calificaciones, control de asistencia, agenda escolar, diarios de aula, mensajería y avisos, repositorio documental, servicios escolares y consulta de facturación.",
      },
      features: [
        "Consulta de calificaciones, asistencia, agenda y diarios de aula.",
        "Comunicaciones y gestión de documentos escolares.",
        "Acceso a servicios escolares y facturación.",
        "Interfaz multilingüe y responsive.",
        "Modos claro y oscuro.",
      ],
    },
    links: {
      liveUrl: null,
      repoUrl: null,
    },
    media: {
      cover: {
        src: null,
        alt: "Cifra Educación — Portal de Familias",
        aspectRatio: "4/3",
      },
      gallery: [
        {
          src: null,
          alt: "Cifra Educación — Seguimiento académico y asistencia",
          aspectRatio: "16/10",
          layout: "full",
        },
        {
          src: null,
          alt: "Cifra Educación — Diarios de aula y comunicaciones",
          aspectRatio: "4/3",
          layout: "half",
        },
        {
          src: null,
          alt: "Cifra Educación — Versión móvil y modo oscuro",
          aspectRatio: "4/3",
          layout: "half",
        },
      ],
    },
  },
  {
    id: "05",
    slug: "logos-energia",
    title: "Logos Energía",
    subtitle: "Estimador de Factura Eléctrica",
    categoryLabel: "Producto digital · Herramienta interactiva",
    filterGroup: "product",
    featured: true,
    homeLayout: "wide",
    role: "Diseño UX/UI y desarrollo completo",
    summary:
      "Aplicación web para simular facturas eléctricas y estimar ahorros mediante introducción manual o extracción automática de datos desde facturas en PDF e imagen.",
    visual: {
      pattern: "energy-meter",
      accent: "hsl(142 52% 40%)",
      surfaceLight: "hsl(140 20% 91%)",
      surfaceDark: "hsl(144 16% 15%)",
    },
    caseStudy: {
      context: {
        status: "confirmed",
        text: "Comprender los conceptos de una factura eléctrica y comparar escenarios de ahorro suele requerir transcribir manualmente datos técnicos poco intuitivos.",
      },
      solution: {
        status: "confirmed",
        text: "Flujo guiado en dos vías: entrada manual simplificada o carga directa de una factura en PDF o imagen para rellenar automáticamente los parámetros principales de consumo, potencia e importes.",
      },
      implementation: {
        status: "confirmed",
        text: "Implementación del estimador de costes y ahorros junto con el módulo de procesamiento y extracción automática de información clave a partir de documentos PDF e imágenes.",
      },
      features: [
        "Simulación interactiva de facturas eléctricas y cálculo estimado de ahorros.",
        "Introducción manual de consumos, potencias e importes.",
        "Carga de facturas en formato PDF e imagen.",
        "Extracción automática de información relevante desde la factura subida.",
      ],
    },
    links: {
      liveUrl: null,
      repoUrl: null,
    },
    media: {
      cover: {
        src: null,
        alt: "Logos Energía — Estimador de Factura Eléctrica",
        aspectRatio: "16/10",
      },
      gallery: [
        {
          src: null,
          alt: "Logos Energía — Carga de factura PDF e imagen",
          aspectRatio: "16/10",
          layout: "full",
        },
        {
          src: null,
          alt: "Logos Energía — Desglose de consumos y potencias",
          aspectRatio: "4/3",
          layout: "half",
        },
        {
          src: null,
          alt: "Logos Energía — Resultados de estimación",
          aspectRatio: "4/3",
          layout: "half",
        },
      ],
    },
  },
  {
    id: "06",
    slug: "mosaik-studio",
    title: "Mosaik Studio",
    subtitle: "Simulador Arquitectónico de Mosaicos Vítreos",
    categoryLabel: "Producto digital · Simulación visual",
    filterGroup: "product",
    featured: false,
    homeLayout: "medium",
    role: "Diseño UX/UI y desarrollo completo",
    summary:
      "Aplicación interactiva para visualizar colecciones de mosaico vítreo sobre fotografías reales de piscinas y espacios arquitectónicos con comparador antes/después.",
    visual: {
      pattern: "split-compare",
      accent: "hsl(195 72% 44%)",
      surfaceLight: "hsl(196 24% 91%)",
      surfaceDark: "hsl(198 20% 15%)",
    },
    caseStudy: {
      context: {
        status: "confirmed",
        text: "La elección de acabados de mosaico vítreo para piscinas y arquitectura requiere comprobar cómo dialoga cada colección con la luz y el entorno real del proyecto.",
      },
      solution: {
        status: "confirmed",
        text: "Asistente paso a paso para seleccionar colecciones y acabados, cargar fotografías propias, aplicar la simulación visual y evaluar el resultado mediante un comparador antes/después.",
      },
      implementation: {
        status: "confirmed",
        text: "Desarrollo del flujo guiado de simulación visual sobre fotografías reales, herramientas de comparación interactiva antes/después, gestión de favoritos e historial de pruebas.",
      },
      features: [
        "Asistente guiado de selección de colecciones y acabados.",
        "Carga de fotografías reales de piscinas y espacios arquitectónicos.",
        "Simulación visual del revestimiento sobre la escena.",
        "Comparador interactivo antes/después.",
        "Guardado de favoritos e historial de simulaciones.",
      ],
    },
    links: {
      liveUrl: null,
      repoUrl: null,
    },
    media: {
      cover: {
        src: null,
        alt: "Mosaik Studio — Simulador Arquitectónico de Mosaicos Vítreos",
        aspectRatio: "16/10",
      },
      gallery: [
        {
          src: null,
          alt: "Mosaik Studio — Asistente y selección de colecciones",
          aspectRatio: "16/10",
          layout: "full",
        },
        {
          src: null,
          alt: "Mosaik Studio — Comparador antes y después",
          aspectRatio: "4/3",
          layout: "half",
        },
        {
          src: null,
          alt: "Mosaik Studio — Favoritos e historial",
          aspectRatio: "4/3",
          layout: "half",
        },
      ],
    },
  },
  {
    id: "07",
    slug: "autoescuela-pro",
    title: "AutoescuelaPro",
    subtitle: "Gestión y Reserva de Clases Prácticas",
    categoryLabel: "Producto digital · Gestión y reservas",
    filterGroup: "product",
    featured: false,
    homeLayout: "medium",
    role: "Diseño UX/UI y desarrollo completo",
    summary:
      "Plataforma web para reservar y administrar clases prácticas de conducir con disponibilidad en tiempo real, detección de conflictos y registro de auditoría.",
    visual: {
      pattern: "schedule-grid",
      accent: "hsl(38 86% 46%)",
      surfaceLight: "hsl(40 24% 91%)",
      surfaceDark: "hsl(36 16% 15%)",
    },
    caseStudy: {
      context: {
        status: "confirmed",
        text: "La coordinación diaria de clases prácticas entre alumnos, profesores y disponibilidad horaria suele generar solapamientos y fricción cuando se gestiona manualmente.",
      },
      solution: {
        status: "confirmed",
        text: "Plataforma operativa clara para consultar huecos en tiempo real, gestionar reservas y cancelaciones, organizar horarios y controlar bloqueos con alertas tempranas de conflicto.",
      },
      implementation: {
        status: "confirmed",
        text: "Implementación de lógica de disponibilidad en tiempo real, motor de reservas y cancelaciones con notificaciones, gestión de alumnos y profesores, control de horarios, bloqueos con detección de conflictos y auditoría de acciones.",
      },
      features: [
        "Consulta de disponibilidad en tiempo real.",
        "Reservas, cancelaciones y sistema de notificaciones.",
        "Gestión de alumnos, profesores y horarios.",
        "Bloqueos de agenda con detección automática de conflictos.",
        "Registro de auditoría.",
      ],
    },
    links: {
      liveUrl: null,
      repoUrl: null,
    },
    media: {
      cover: {
        src: null,
        alt: "AutoescuelaPro — Gestión y Reserva de Clases Prácticas",
        aspectRatio: "16/10",
      },
      gallery: [
        {
          src: null,
          alt: "AutoescuelaPro — Calendario de disponibilidad en tiempo real",
          aspectRatio: "16/10",
          layout: "full",
        },
        {
          src: null,
          alt: "AutoescuelaPro — Gestión de alumnos y profesores",
          aspectRatio: "4/3",
          layout: "half",
        },
        {
          src: null,
          alt: "AutoescuelaPro — Bloqueos y detección de conflictos",
          aspectRatio: "4/3",
          layout: "half",
        },
      ],
    },
  },
  {
    id: "08",
    slug: "portal-seiomm",
    title: "Portal Web SEIOMM",
    subtitle: "Sociedad Española de Investigación Ósea y del Metabolismo Mineral",
    categoryLabel: "Web corporativa · Plataforma institucional",
    filterGroup: "web",
    featured: false,
    homeLayout: "medium",
    role: "Diseño UX/UI y desarrollo completo",
    summary:
      "Plataforma web corporativa y científica orientada a profesionales sanitarios, investigadores y pacientes con navegación segmentada por perfiles.",
    visual: {
      pattern: "institutional-columns",
      accent: "hsl(204 56% 42%)",
      surfaceLight: "hsl(204 18% 92%)",
      surfaceDark: "hsl(206 18% 15%)",
    },
    caseStudy: {
      context: {
        status: "confirmed",
        text: "La SEIOMM debía atender en un mismo portal a audiencias con necesidades muy distintas: profesionales sanitarios, investigadores y pacientes.",
      },
      solution: {
        status: "confirmed",
        text: "Arquitectura de información segmentada por perfiles que ordena de forma clara la información institucional, el Congreso Nacional, la actualidad y las publicaciones científicas.",
      },
      implementation: {
        status: "confirmed",
        text: "Diseño y desarrollo del portal institucional completo con estructura de contenidos científicos, agenda del Congreso Nacional, sección de actualidad y recorridos diferenciados según perfil de usuario.",
      },
      features: [
        "Navegación segmentada para profesionales sanitarios, investigadores y pacientes.",
        "Información institucional de la sociedad científica.",
        "Área dedicada al Congreso Nacional.",
        "Actualidad y repositorio de publicaciones científicas.",
      ],
    },
    links: {
      liveUrl: null,
      repoUrl: null,
    },
    media: {
      cover: {
        src: null,
        alt: "Portal Web SEIOMM — Plataforma institucional y científica",
        aspectRatio: "16/10",
      },
      gallery: [
        {
          src: null,
          alt: "Portal Web SEIOMM — Navegación segmentada por perfiles",
          aspectRatio: "16/10",
          layout: "full",
        },
        {
          src: null,
          alt: "Portal Web SEIOMM — Congreso Nacional y actualidad",
          aspectRatio: "4/3",
          layout: "half",
        },
        {
          src: null,
          alt: "Portal Web SEIOMM — Publicaciones científicas",
          aspectRatio: "4/3",
          layout: "half",
        },
      ],
    },
  },
];

export function getFeaturedProjects() {
  return PROJECTS.filter((project) => project.featured);
}

export function getProjectBySlug(slug) {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getNextProject(currentSlug) {
  const index = PROJECTS.findIndex((project) => project.slug === currentSlug);
  if (index === -1) return PROJECTS[0];
  return PROJECTS[(index + 1) % PROJECTS.length];
}
