(() => {
  "use strict";

  /* =========================================================
     1. DICCIONARIO BILINGÜE (ES / EN)
     ========================================================= */
  const I18N = {
    es: {
      "nav.home": "Inicio",
      "nav.projects": "Proyectos",
      "nav.stack": "Stack",
      "nav.journey": "Trayectoria",
      "nav.contact": "Contacto",
      "nav.available": "Disponible",

      "hero.role": "Junior Full Stack & Backend",
      "hero.title": "Hola, soy Ezequiel Carcamo.",
      "hero.subtitle":
        "Técnico en Programación · Estudiante de Licenciatura en Sistemas de Información",
      "hero.lead":
        "Diseño y construyo aplicaciones web completas con foco en APIs REST, bases de datos relacionales SQL e interfaces limpias y precisas.",
      "hero.ctaProjects": "Explorar proyectos",
      "hero.ctaGithub": "Ver GitHub",
      "hero.ctaContact": "Contactar",

      "pillars.p1Tag": "Arquitectura & Datos",
      "pillars.p1Title": "APIs REST & SQL",
      "pillars.p1Desc":
        "Endpoints seguros, autenticación por tokens y modelado relacional en MySQL.",
      "pillars.p2Tag": "Certificación Internacional",
      "pillars.p2Title": "Inglés Nivel B2",
      "pillars.p2Desc":
        "Cambridge English Test. Comunicación técnica fluida y lectura de documentación.",
      "pillars.p3Tag": "Formación Continua",
      "pillars.p3Title": "Lic. en Sistemas (2.º año)",
      "pillars.p3Desc":
        "Universidad Champagnat · Egresado como Técnico en Programación.",

      "projects.kicker": "Selección de trabajos",
      "projects.title": "Proyectos Destacados",
      "projects.filterAll": "Todos",
      "projects.filterFull": "Full Stack",
      "projects.filterBack": "Backend & SQL",
      "projects.filterFront": "Frontend & IA",
      "projects.badgeLive": "● En vivo",
      "projects.badgeGallery": "⊞ Galería (5 fotos)",
      "projects.badgePreview": "◈ Vista previa",
      "projects.inspectHud": "Ver galería y arquitectura ↗",
      "projects.playDemo": "Jugar Demo",
      "projects.watchDemo": "Ver Demo",
      "projects.viewMore": "Ver más",
      "projects.code": "Código",
      "projects.codeFrontend": "Ver Frontend",
      "projects.codeBackend": "Ver Backend",

      "projects.sobremesa.cat": "Flagship · Juego Web & IA",
      "projects.sobremesa.title": "Sobremesa — Truco 1v1 contra IA",
      "projects.sobremesa.short":
        "Juego web de Truco argentino a 30 puntos sin dependencias, con motor de reglas propio y bot oponente impulsado por Monte Carlo y heurísticas.",

      "projects.gamedata.cat": "Backend & SQL",
      "projects.gamedata.title": "GameData — Plataforma de Videojuegos",
      "projects.gamedata.short":
        "Red social y catálogo interactivo de videojuegos con reseñas, listas personalizadas, autenticación por sesiones y roles de administración.",

      "projects.ecommerce.cat": "API REST & Liderazgo",
      "projects.ecommerce.title": "E-commerce — Integrador Full Stack",
      "projects.ecommerce.short":
        "Tienda online desarrollada en equipo de 4 integrantes. Implementé el 90% de la API REST (~10 endpoints), autenticación por tokens y carrito de compras.",

      "stack.kicker": "Ecosistema técnico",
      "stack.title": "Stack Tecnológico",
      "stack.interactiveHint":
        "Pasá el puntero o tocá una tecnología para inspeccionarla",
      "stack.backendTitle": "Backend & APIs",
      "stack.backendDesc":
        "Lógica de servidor, arquitectura MVT/REST, autenticación y rutas seguras.",
      "stack.dbTitle": "Bases de Datos",
      "stack.dbDesc":
        "Modelado entidad-relación, normalización, integridad referencial y consultas SQL.",
      "stack.frontTitle": "Frontend & UI",
      "stack.frontDesc":
        "Interfaces responsivas, consumo asíncrono de APIs y arquitectura modular.",
      "stack.toolsTitle": "Entorno & Lenguajes Base",
      "stack.toolsDesc":
        "Control de versiones, testing de APIs, Linux Fedora y fundamentos.",
      "stack.readyLabel": "22 tecnologías activas",

      "journey.kicker": "Formación & Antecedentes",
      "journey.title": "Trayectoria",
      "journey.tabAll": "Todo",
      "journey.tabExp": "Experiencia",
      "journey.tabEdu": "Educación",
      "journey.b1Label": "Grado Universitario",
      "journey.b1Status": "En curso",
      "journey.b1Value": "Lic. en Sistemas de Información",
      "journey.b1Sub": "Universidad Champagnat · 2.º año",
      "journey.b2Label": "Título Técnico",
      "journey.b2Status": "Egresado",
      "journey.b2Value": "Técnico en Programación",
      "journey.b2Sub": "Colegio Técnico Olga B. de Arko · 2018–2024",
      "journey.b3Label": "Certificación de Idioma",
      "journey.b3Status": "Verificado",
      "journey.b3Value": "Inglés B2 Upper-Intermediate",
      "journey.b3Sub": "Cambridge English Test · Español Nativo",
      "journey.compLabel": "Competencias Clave",
      "journey.c1": "Coordinación de equipos",
      "journey.c2": "Análisis de requerimientos",
      "journey.c3": "Diseño de APIs REST",
      "journey.c4": "Modelado relacional SQL",
      "journey.c5": "Resolución de problemas",

      "journey.badgeEdu": "Educación",
      "journey.badgeExp": "Experiencia",
      "journey.n1Date": "2026 — Actualidad · 2.º año",
      "journey.n1Title": "Licenciatura en Sistemas de Información",
      "journey.n1Desc":
        "Ingeniería de software, estructuras de datos, algoritmia avanzada y arquitectura de sistemas de información.",
      "journey.n1Tag1": "Algoritmia & Estructuras",
      "journey.n1Tag2": "Ingeniería de Software",
      "journey.n1Tag3": "Arquitectura de Sistemas",

      "journey.n2Date": "2024 · 6 meses",
      "journey.n2Title": "Pasante de Automatización y Mantenimiento Industrial",
      "journey.n2Org": "Empresa manufacturera",
      "journey.n2Desc":
        "Diagnóstico técnico y mantenimiento preventivo junto al equipo de ingeniería, trabajando con PLC, sensores y circuitos industriales.",
      "journey.n2Tag1": "PLC & Sensores",
      "journey.n2Tag2": "Diagnóstico Técnico",
      "journey.n2Tag3": "Trabajo con Ingeniería",

      "journey.n3Date": "2024 · Proyecto Formativo",
      "journey.n3Title": "Relevamiento de Requerimientos con Clientes",
      "journey.n3Org": "Institución educativa",
      "journey.n3Desc":
        "Entrevistas técnicas a cinco clientes particulares para traducir necesidades de negocio en especificaciones funcionales documentadas.",
      "journey.n3Tag1": "5 Clientes Reales",
      "journey.n3Tag2": "Análisis Funcional",
      "journey.n3Tag3": "Documentación Técnica",

      "journey.n4Date": "2024 · 6 meses",
      "journey.n4Title": "Atención al Cliente y Gestión Operativa",
      "journey.n4Desc":
        "Operación de ventas, cobros, control de inventario y coordinación en equipo bajo rotación de roles.",
      "journey.n4Tag1": "Gestión de Stock",
      "journey.n4Tag2": "Operación & Caja",
      "journey.n4Tag3": "Rotación de Roles",

      "journey.n5Title": "Técnico en Programación",
      "journey.n5Desc":
        "Formación técnica integral en desarrollo de software, bases de datos relacionales, redes y lógica computacional.",
      "journey.n5Tag1": "Desarrollo Web & SQL",
      "journey.n5Tag2": "Redes & Sistemas",
      "journey.n5Tag3": "Lógica Computacional",

      "contact.kicker": "Contacto directo",
      "contact.title": "Construyamos algo juntos.",
      "contact.desc":
        "Disponible para posiciones Junior Full Stack, Backend o Frontend y pasantías",
      "contact.emailLabel": "Correo electrónico",
      "contact.copy": "Copiar",
      "contact.copied": "¡Copiado!",

      "footer.note": "Diseñado y desarrollado con HTML5, CSS3 y JavaScript.",

      "modal.tabOverview": "Resumen",
      "modal.tabArch": "Arquitectura",
      "modal.tabMetrics": "Métricas",
      "modal.techLabel": "Stack utilizado",
      "modal.highlightsLabel": "Arquitectura e Ingeniería",
      "modal.demoSoon": "Demo en YouTube próximamente",
      "toast.copied": "Correo copiado al portapapeles",
    },

    en: {
      "nav.home": "Home",
      "nav.projects": "Projects",
      "nav.stack": "Stack",
      "nav.journey": "Journey",
      "nav.contact": "Contact",
      "nav.available": "Available",

      "hero.role": "Junior Full Stack & Backend",
      "hero.title": "Hi, I'm Ezequiel Carcamo.",
      "hero.subtitle":
        "Programming Technician · Information Systems Undergraduate",
      "hero.lead":
        "I design and build end-to-end web applications focused on REST APIs, relational SQL databases, and clean, responsive interfaces.",
      "hero.ctaProjects": "Explore projects",
      "hero.ctaGithub": "View GitHub",
      "hero.ctaContact": "Get in touch",

      "pillars.p1Tag": "Architecture & Data",
      "pillars.p1Title": "REST APIs & SQL",
      "pillars.p1Desc":
        "Secure endpoints, token authentication, and normalized relational modeling in MySQL.",
      "pillars.p2Tag": "International Certification",
      "pillars.p2Title": "English B2 Level",
      "pillars.p2Desc":
        "Cambridge English Test. Fluent technical communication and documentation reading.",
      "pillars.p3Tag": "Continuous Education",
      "pillars.p3Title": "B.Sc. in Information Systems (2nd yr)",
      "pillars.p3Desc":
        "Universidad Champagnat · Graduated as a Programming Technician.",

      "projects.kicker": "Selected work",
      "projects.title": "Featured Projects",
      "projects.filterAll": "All",
      "projects.filterFull": "Full Stack",
      "projects.filterBack": "Backend & SQL",
      "projects.filterFront": "Frontend & AI",
      "projects.badgeLive": "● Live",
      "projects.badgeGallery": "⊞ Gallery (5 photos)",
      "projects.badgePreview": "◈ Preview",
      "projects.inspectHud": "View gallery & architecture ↗",
      "projects.playDemo": "Play Demo",
      "projects.watchDemo": "Watch Demo",
      "projects.viewMore": "View details",
      "projects.code": "Code",
      "projects.codeFrontend": "View Frontend",
      "projects.codeBackend": "View Backend",

      "projects.sobremesa.cat": "Flagship · Web Game & AI",
      "projects.sobremesa.title": "Sobremesa — 1v1 Argentine Truco vs AI",
      "projects.sobremesa.short":
        "Zero-dependency 30-point Argentine Truco web game featuring a custom rules engine and an AI opponent powered by Monte Carlo simulations and heuristics.",

      "projects.gamedata.cat": "Backend & SQL",
      "projects.gamedata.title": "GameData — Video Game Platform",
      "projects.gamedata.short":
        "Interactive video game catalog and social platform with user reviews, custom lists, session authentication, and role-based admin controls.",

      "projects.ecommerce.cat": "REST API & Team Lead",
      "projects.ecommerce.title": "E-commerce — Full Stack Capstone",
      "projects.ecommerce.short":
        "Online store built in a 4-person team. I engineered 90% of the REST API (~10 endpoints), token authentication, and shopping cart logic.",

      "stack.kicker": "Technical ecosystem",
      "stack.title": "Tech Stack",
      "stack.interactiveHint": "Hover or tap any technology to inspect details",
      "stack.backendTitle": "Backend & APIs",
      "stack.backendDesc":
        "Server-side logic, MVT/REST architecture, authentication, and secure routing.",
      "stack.dbTitle": "Databases",
      "stack.dbDesc":
        "Entity-relationship modeling, normalization, referential integrity, and SQL queries.",
      "stack.frontTitle": "Frontend & UI",
      "stack.frontDesc":
        "Responsive interfaces, asynchronous API consumption, and modular architecture.",
      "stack.toolsTitle": "Environment & Core Languages",
      "stack.toolsDesc":
        "Version control, API testing, Linux Fedora, and low-level fundamentals.",
      "stack.readyLabel": "22 active technologies",

      "journey.kicker": "Education & Background",
      "journey.title": "Journey",
      "journey.tabAll": "All",
      "journey.tabExp": "Experience",
      "journey.tabEdu": "Education",
      "journey.b1Label": "University Degree",
      "journey.b1Status": "In progress",
      "journey.b1Value": "B.Sc. in Information Systems",
      "journey.b1Sub": "Universidad Champagnat · 2nd year",
      "journey.b2Label": "Technical Degree",
      "journey.b2Status": "Graduated",
      "journey.b2Value": "Programming Technician",
      "journey.b2Sub": "Olga B. de Arko Technical High School · 2018–2024",
      "journey.b3Label": "Language Certification",
      "journey.b3Status": "Verified",
      "journey.b3Value": "English B2 Upper-Intermediate",
      "journey.b3Sub": "Cambridge English Test · Native Spanish",
      "journey.compLabel": "Core Competencies",
      "journey.c1": "Team coordination",
      "journey.c2": "Requirements analysis",
      "journey.c3": "REST API design",
      "journey.c4": "SQL relational modeling",
      "journey.c5": "Problem solving",

      "journey.badgeEdu": "Education",
      "journey.badgeExp": "Experience",
      "journey.n1Date": "2026 — Present · 2nd year",
      "journey.n1Title": "B.Sc. in Information Systems",
      "journey.n1Desc":
        "Software engineering, data structures, advanced algorithms, and information systems architecture.",
      "journey.n1Tag1": "Algorithms & Data Structures",
      "journey.n1Tag2": "Software Engineering",
      "journey.n1Tag3": "Systems Architecture",

      "journey.n2Date": "2024 · 6 months",
      "journey.n2Title": "Industrial Automation & Maintenance Intern",
      "journey.n2Org": "Manufacturing company",
      "journey.n2Desc":
        "Technical diagnostics and preventive maintenance alongside the engineering team, working with PLCs, sensors, and industrial circuits.",
      "journey.n2Tag1": "PLCs & Sensors",
      "journey.n2Tag2": "Technical Diagnostics",
      "journey.n2Tag3": "Engineering Collaboration",

      "journey.n3Date": "2024 · Academic Project",
      "journey.n3Title": "Client Requirements Elicitation",
      "journey.n3Org": "Educational institution",
      "journey.n3Desc":
        "Conducted technical interviews with five independent clients to translate business needs into documented functional specifications.",
      "journey.n3Tag1": "5 Real Clients",
      "journey.n3Tag2": "Functional Analysis",
      "journey.n3Tag3": "Technical Documentation",

      "journey.n4Date": "2024 · 6 months",
      "journey.n4Title": "Customer Service & Store Operations",
      "journey.n4Desc":
        "Sales operations, point-of-sale checkout, inventory tracking, and team coordination across rotating roles.",
      "journey.n4Tag1": "Inventory Control",
      "journey.n4Tag2": "POS & Operations",
      "journey.n4Tag3": "Role Rotation",

      "journey.n5Title": "Programming Technician",
      "journey.n5Desc":
        "Comprehensive technical training in software development, relational databases, networking, and computational logic.",
      "journey.n5Tag1": "Web Dev & SQL",
      "journey.n5Tag2": "Networking & Systems",
      "journey.n5Tag3": "Computational Logic",

      "contact.kicker": "Direct contact",
      "contact.title": "Let's build something together.",
      "contact.desc":
        "Available for Junior Full Stack, Backend, or Frontend roles and internships",
      "contact.emailLabel": "Email address",
      "contact.copy": "Copy",
      "contact.copied": "Copied!",

      "footer.note": "Designed and built with HTML5, CSS3, and JavaScript.",

      "modal.tabOverview": "Overview",
      "modal.tabArch": "Architecture",
      "modal.tabMetrics": "Metrics",
      "modal.techLabel": "Tech stack",
      "modal.highlightsLabel": "Architecture & Engineering",
      "modal.demoSoon": "YouTube demo coming soon",
      "toast.copied": "Email copied to clipboard",
    },
  };

  /* =========================================================
     2. TELEMETRÍA DEL STACK TECNOLÓGICO
     ========================================================= */
  const TECH_DETAILS = {
    nodejs: {
      tag: "NODE.JS · RUNTIME",
      es: "Entorno de ejecución asíncrono orientado a eventos para APIs REST y servicios backend.",
      en: "Event-driven asynchronous runtime for scalable REST APIs and backend services.",
    },
    express: {
      tag: "EXPRESS · FRAMEWORK",
      es: "Enrutamiento modular, middlewares de validación, manejo de errores y autenticación JWT/tokens.",
      en: "Modular routing, validation middlewares, centralized error handling, and token auth.",
    },
    python: {
      tag: "PYTHON · BACKEND & LOGIC",
      es: "Desarrollo backend, automatización de tareas, estructuras de datos y lógica de negocio clara.",
      en: "Backend development, task automation, data structures, and clean business logic.",
    },
    django: {
      tag: "DJANGO · PYTHON",
      es: "Arquitectura MVT, ORM relacional, rutas seguras, panel administrativo y desarrollo backend escalable.",
      en: "MVT architecture, relational ORM, secure routing, admin panel, and scalable backend.",
    },
    php: {
      tag: "PHP · SERVER-SIDE",
      es: "Controladores backend, manejo seguro de sesiones, consultas preparadas PDO y lógica CRUD.",
      en: "Server-side controllers, secure session management, prepared PDO queries, and CRUD.",
    },
    rest: {
      tag: "REST APIS · HTTP/JSON",
      es: "Diseño de endpoints RESTful, códigos de estado semánticos, paginación y contratos JSON.",
      en: "RESTful endpoint design, semantic HTTP status codes, pagination, and JSON contracts.",
    },
    mysql: {
      tag: "MYSQL · RDBMS",
      es: "Diseño de esquemas relacionales, claves foráneas, índices, transacciones y consultas JOIN.",
      en: "Relational schema design, foreign keys, indexing, transactions, and JOIN queries.",
    },
    sql: {
      tag: "SQL · QUERIES & DDL/DML",
      es: "Consultas complejas, agregaciones, subconsultas, integridad referencial y optimización.",
      en: "Complex queries, aggregations, subqueries, referential integrity, and optimization.",
    },
    der: {
      tag: "MODELADO DER · DATA",
      es: "Transformación de reglas de negocio en diagramas entidad-relación claros y escalables.",
      en: "Translating business rules into clean, scalable Entity-Relationship Diagrams.",
    },
    orm: {
      tag: "ORM & 3NF · NORMALIZATION",
      es: "Normalización hasta Tercera Forma Normal (3NF) para evitar redundancia y anomalías de datos.",
      en: "Third Normal Form (3NF) database normalization to prevent redundancy and data anomalies.",
    },
    html5: {
      tag: "HTML5 · SEMÁNTICA",
      es: "Estructura semántica accesible (ARIA), SEO técnico y arquitectura limpia de documentos.",
      en: "Accessible semantic markup (ARIA), technical SEO, and clean document structure.",
    },
    css3: {
      tag: "CSS3 · LAYOUT & MOTION",
      es: "Grid, Flexbox, variables CSS, diseño responsive mobile-first y micro-interacciones fluidas.",
      en: "CSS Grid, Flexbox, custom properties, mobile-first responsive layouts, and smooth motion.",
    },
    javascript: {
      tag: "JAVASCRIPT ES6+ · CORE",
      es: "Programación asíncrona (Fetch/Async-Await), manipulación del DOM, módulos y lógica de estado.",
      en: "Asynchronous programming (Fetch/Async-Await), DOM manipulation, modules, and state logic.",
    },
    react: {
      tag: "REACT.JS · UI COMPONENTS",
      es: "Componentes reutilizables, hooks de estado/efecto y consumo reactivo de APIs REST.",
      en: "Reusable components, state/effect hooks, and reactive REST API integration.",
    },
    nextjs: {
      tag: "NEXT.JS · FULL STACK REACT",
      es: "Enrutamiento basado en archivos, renderizado híbrido y estructura escalable para web apps.",
      en: "File-based routing, hybrid rendering, and scalable architecture for modern web apps.",
    },
    responsive: {
      tag: "UI MODULAR · RESPONSIVE",
      es: "Interfaces adaptables desde móviles hasta monitores widescreen con separación de responsabilidades.",
      en: "Adaptive interfaces from mobile to widescreen monitors with clean separation of concerns.",
    },
    clang: {
      tag: "LENGUAJE C · FUNDAMENTALS",
      es: "Gestión de memoria, punteros, algoritmos y fundamentos sólidos de programación estructurada.",
      en: "Memory management, pointers, algorithms, and strong structured programming fundamentals.",
    },
    git: {
      tag: "GIT · VERSION CONTROL",
      es: "Flujos de ramas, commits atómicos, resolución de conflictos e historial limpio de cambios.",
      en: "Branching workflows, atomic commits, conflict resolution, and clean commit history.",
    },
    github: {
      tag: "GITHUB · COLLABORATION",
      es: "Pull requests, code reviews en equipo, documentación técnica y despliegue con GitHub Pages.",
      en: "Pull requests, team code reviews, technical documentation, and GitHub Pages deployment.",
    },
    linux: {
      tag: "LINUX FEDORA · DAILY OS",
      es: "Entorno diario de desarrollo en Fedora, administración de servicios, permisos y servidores locales.",
      en: "Daily development environment on Fedora, service management, permissions, and local servers.",
    },
    postman: {
      tag: "POSTMAN · API TESTING",
      es: "Colecciones de pruebas, validación de payloads JSON, headers de autorización y entornos.",
      en: "Test collections, JSON payload validation, authorization headers, and environment variables.",
    },
    cli: {
      tag: "BASH / CLI · TERMINAL",
      es: "Automatización en línea de comandos, scripting básico, SSH y flujo ágil sin fricción.",
      en: "Command-line automation, basic scripting, SSH, and frictionless terminal workflows.",
    },
  };

  /* =========================================================
     3. DATOS DE PROYECTOS (CARRUSELES, ARQUITECTURA Y MÉTRICAS)
     ========================================================= */
  const ECOMMERCE_PREVIEW_SVG =
    "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 450'%3E%3Cdefs%3E%3ClinearGradient id='bg' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%23090a10'/%3E%3Cstop offset='100%25' stop-color='%23111625'/%3E%3C/linearGradient%3E%3ClinearGradient id='acc' x1='0' y1='0' x2='1' y2='0'%3E%3Cstop offset='0%25' stop-color='%232997ff'/%3E%3Cstop offset='100%25' stop-color='%2364d2ff'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='450' fill='url(%23bg)'/%3E%3Cg stroke='%23ffffff' stroke-opacity='0.05' stroke-width='1'%3E%3Cline x1='0' y1='90' x2='800' y2='90'/%3E%3Cline x1='0' y1='180' x2='800' y2='180'/%3E%3Cline x1='0' y1='270' x2='800' y2='270'/%3E%3Cline x1='0' y1='360' x2='800' y2='360'/%3E%3Cline x1='160' y1='0' x2='160' y2='450'/%3E%3Cline x1='320' y1='0' x2='320' y2='450'/%3E%3Cline x1='480' y1='0' x2='480' y2='450'/%3E%3Cline x1='640' y1='0' x2='640' y2='450'/%3E%3C/g%3E%3Crect x='56' y='44' width='688' height='362' rx='18' fill='%2312141d' stroke='%23ffffff' stroke-opacity='0.12'/%3E%3Crect x='56' y='44' width='688' height='44' rx='18' fill='%23171a26'/%3E%3Ccircle cx='84' cy='66' r='5' fill='%232997ff'/%3E%3Ccircle cx='102' cy='66' r='5' fill='%23ffffff' fill-opacity='0.2'/%3E%3Ccircle cx='120' cy='66' r='5' fill='%23ffffff' fill-opacity='0.2'/%3E%3Crect x='590' y='56' width='132' height='20' rx='10' fill='%232997ff' fill-opacity='0.18' stroke='%232997ff' stroke-opacity='0.5'/%3E%3Ctext x='656' y='70' text-anchor='middle' fill='%2364d2ff' font-family='monospace' font-size='11' font-weight='bold'%3EREST API · 200 OK%3C/text%3E%3Crect x='84' y='112' width='196' height='124' rx='12' fill='%23191d2b' stroke='%23ffffff' stroke-opacity='0.08'/%3E%3Crect x='100' y='128' width='164' height='54' rx='8' fill='url(%23acc)' fill-opacity='0.18'/%3E%3Crect x='100' y='194' width='110' height='10' rx='5' fill='%23f5f5f7' fill-opacity='0.8'/%3E%3Crect x='100' y='212' width='72' height='8' rx='4' fill='%2364d2ff' fill-opacity='0.75'/%3E%3Crect x='302' y='112' width='196' height='124' rx='12' fill='%23191d2b' stroke='%23ffffff' stroke-opacity='0.08'/%3E%3Crect x='318' y='128' width='164' height='54' rx='8' fill='%232997ff' fill-opacity='0.14'/%3E%3Crect x='318' y='194' width='122' height='10' rx='5' fill='%23f5f5f7' fill-opacity='0.8'/%3E%3Crect x='318' y='212' width='64' height='8' rx='4' fill='%2364d2ff' fill-opacity='0.75'/%3E%3Crect x='520' y='112' width='196' height='124' rx='12' fill='%23191d2b' stroke='%23ffffff' stroke-opacity='0.08'/%3E%3Crect x='536' y='128' width='164' height='54' rx='8' fill='%2364d2ff' fill-opacity='0.14'/%3E%3Crect x='536' y='194' width='98' height='10' rx='5' fill='%23f5f5f7' fill-opacity='0.8'/%3E%3Crect x='536' y='212' width='80' height='8' rx='4' fill='%2364d2ff' fill-opacity='0.75'/%3E%3Crect x='84' y='258' width='632' height='120' rx='14' fill='%230d0f17' stroke='%232997ff' stroke-opacity='0.3'/%3E%3Ctext x='400' y='310' text-anchor='middle' fill='%23f5f5f7' font-family='sans-serif' font-size='20' font-weight='bold'%3EE-Commerce Full Stack · Node.js + React + MySQL%3C/text%3E%3Ctext x='400' y='338' text-anchor='middle' fill='%23a1a1aa' font-family='monospace' font-size='13'%3EVista previa temporal · Capturas próximamente%3C/text%3E%3C/svg%3E";

  const PROJECTS_DATA = {
    sobremesa: {
      kicker: {
        es: "Flagship · Juego Web & IA",
        en: "Flagship · Web Game & AI",
      },
      status: { es: "2026 · En vivo", en: "2026 · Live" },
      title: {
        es: "Sobremesa — Truco 1v1 contra IA",
        en: "Sobremesa — 1v1 Truco vs AI",
      },
      metaPills: {
        es: ["Rol: Creador & Arquitecto", "Zero Dependencias", "GitHub Pages"],
        en: ["Role: Creator & Architect", "Zero Dependencies", "GitHub Pages"],
      },
      fullDesc: {
        es: 'Aplicación web completa de Truco argentino 1v1 a 30 puntos (Buenas y Malas) frente a "Carpincho", un oponente virtual con personalidad y niveles de dificultad configurables. Desarrollada íntegramente en JavaScript modular sin frameworks ni librerías externas.',
        en: 'Full-featured 1v1 Argentine Truco web game up to 30 points against "Carpincho", an AI opponent with dynamic table banter and configurable difficulty levels. Built entirely in modular JavaScript with zero external libraries.',
      },
      tech: [
        "JavaScript ES6+",
        "HTML5",
        "CSS3",
        "Monte Carlo AI",
        "State Machine",
        "GitHub Pages",
      ],
      highlights: {
        es: [
          "Motor completo de reglas oficiales: Envido, Real Envido, Falta Envido, Truco, Retruco, Vale 4 y resolución de empardes.",
          "IA en 3 niveles de dificultad que combina simulaciones Monte Carlo con evaluación heurística de mano y posición.",
          "Arquitectura desacoplada entre estado de partida, motor de decisiones de IA y renderizado DOM animado.",
          "Sistema de diálogos contextuales y reacciones en mesa según el flujo de apuestas.",
        ],
        en: [
          "Complete official rules engine: Envido, Real Envido, Falta Envido, Truco, Retruco, Vale 4, and tie-break logic.",
          "3-tier AI opponent combining Monte Carlo simulations with heuristic hand and position evaluation.",
          "Decoupled architecture separating game state, AI decision engine, and animated DOM rendering.",
          "Contextual table banter system reacting dynamically to betting momentum.",
        ],
      },
      archLayers: {
        es: [
          {
            title: "Rules Engine",
            desc: "Máquina de estados finitos para turnos, cantos y puntajes.",
          },
          {
            title: "Carpincho AI",
            desc: "Simulaciones Monte Carlo + heurísticas de engaño y envido.",
          },
          {
            title: "UI & Animations",
            desc: "Mesa interactiva responsive con transiciones CSS3 fluidas.",
          },
          {
            title: "Next Milestone",
            desc: "Backend en Node.js con cuentas de usuario y ranking.",
          },
        ],
        en: [
          {
            title: "Rules Engine",
            desc: "Finite state machine governing turns, calls, and scoring.",
          },
          {
            title: "Carpincho AI",
            desc: "Monte Carlo simulations + bluffing and Envido heuristics.",
          },
          {
            title: "UI & Animations",
            desc: "Responsive interactive table with smooth CSS3 transitions.",
          },
          {
            title: "Next Milestone",
            desc: "Node.js backend with user accounts and leaderboards.",
          },
        ],
      },
      metrics: {
        es: [
          { val: "0 KB", lbl: "Dependencias externas" },
          { val: "3 Niveles", lbl: "Dificultad IA Monte Carlo" },
          { val: "100%", lbl: "Reglas oficiales 1v1" },
        ],
        en: [
          { val: "0 KB", lbl: "External dependencies" },
          { val: "3 Tiers", lbl: "Monte Carlo AI difficulty" },
          { val: "100%", lbl: "Official 1v1 ruleset" },
        ],
      },
      telemetryNote: {
        es: "Desplegado en producción estática en GitHub Pages con respuesta instantánea en cliente.",
        en: "Deployed in static production on GitHub Pages with instant client-side execution.",
      },
      slides: [
        {
          type: "image",
          src: "images/sobremesa_img.png",
          thumb: { es: "01 · Pantalla principal", en: "01 · Main screen" },
          caption: {
            es: "Pantalla inicial y configuración de partida 1v1 en Sobremesa.",
            en: "Main screen and 1v1 match setup in Sobremesa.",
          },
        },
        {
          type: "image",
          src: "images/enpartida1.png",
          thumb: { es: "02 · Mano en curso", en: "02 · Active hand" },
          caption: {
            es: "Desarrollo de mano en mesa con cantos activos y marcador en tiempo real.",
            en: "Active hand on table with live betting calls and scoreboard.",
          },
        },
        {
          type: "image",
          src: "images/enpartida2.png",
          thumb: { es: "03 · Decisiones IA", en: "03 · AI decisions" },
          caption: {
            es: "Respuesta táctica de Carpincho AI durante una ronda decisiva.",
            en: "Tactical response from Carpincho AI during a decisive round.",
          },
        },
        {
          type: "image",
          src: "images/enpartida3.png",
          thumb: { es: "03 · Decisiones IA", en: "03 · AI decisions" },
          caption: {
            es: "Respuesta táctica de Carpincho AI durante una ronda decisiva.",
            en: "Tactical response from Carpincho AI during a decisive round.",
          },
        },
        {
          type: "arch",
          thumb: { es: "05 · Arquitectura", en: "05 · Architecture" },
          caption: {
            es: "Diagrama modular del motor de reglas y simulación Monte Carlo.",
            en: "Modular diagram of the rules engine and Monte Carlo simulation.",
          },
          archTitle: {
            es: "Arquitectura desacoplada sin dependencias",
            en: "Zero-dependency decoupled architecture",
          },
          boxes: [
            {
              title: "GameState & Deck",
              desc: "Baraja española (40 cartas), jerarquía de valores y turnos.",
            },
            {
              title: "Betting FSM",
              desc: "Validación estricta de envido, truco y respuestas legales.",
            },
            {
              title: "Monte Carlo Bot",
              desc: "Muestreo de manos ocultas y cálculo de valor esperado.",
            },
            {
              title: "DOM Renderer",
              desc: "Actualización reactiva de cartas, puntaje y diálogos.",
            },
          ],
        },
      ],
      actions: [
        {
          type: "link",
          primary: true,
          href: "https://elese10.github.io/Sobremesa/public",
          labelKey: "projects.playDemo",
        },
        {
          type: "link",
          primary: false,
          href: "https://github.com/elese10/Sobremesa",
          labelKey: "projects.code",
        },
      ],
    },

    gamedata: {
      kicker: { es: "Backend & SQL", en: "Backend & SQL" },
      status: { es: "2026 · Full Stack", en: "2026 · Full Stack" },
      title: {
        es: "GameData — Plataforma de Videojuegos",
        en: "GameData — Video Game Platform",
      },
      metaPills: {
        es: [
          "Rol: Full Stack Developer",
          "Base Relacional MySQL",
          "Sesiones & Roles",
        ],
        en: [
          "Role: Full Stack Developer",
          "MySQL Relational DB",
          "Sessions & RBAC",
        ],
      },
      fullDesc: {
        es: "Plataforma web orientada a comunidades gamer que combina un catálogo estructurado de videojuegos con funciones sociales: publicación de reseñas, calificaciones, listas personalizadas por usuario y panel administrativo.",
        en: "Community-driven web platform combining a structured video game catalog with social features: user reviews, ratings, custom game lists, and an administrative management panel.",
      },
      tech: [
        "PHP",
        "MySQL",
        "SQL / 3NF",
        "JavaScript",
        "HTML5",
        "CSS3",
        "RBAC",
      ],
      highlights: {
        es: [
          "Esquema relacional normalizado en MySQL (usuarios, videojuegos, géneros, reseñas, listas y relaciones N:M).",
          "Autenticación basada en sesiones seguras en servidor con hash de contraseñas y control de acceso por roles (Admin / Usuario).",
          "Consultas SQL preparadas para prevenir inyección SQL y filtrar dinámicamente por género, plataforma y valoración.",
          "Interfaz dinámica con actualización asíncrona de interacciones y moderación de contenido.",
        ],
        en: [
          "Normalized relational schema in MySQL (users, games, genres, reviews, custom lists, and N:M junction tables).",
          "Server-side session authentication with password hashing and role-based access control (Admin / User).",
          "Prepared SQL statements preventing SQL injection while enabling dynamic filtering by genre, platform, and rating.",
          "Dynamic interface supporting asynchronous user interactions and content moderation.",
        ],
      },
      archLayers: {
        es: [
          {
            title: "Database Layer",
            desc: "MySQL normalizado con claves foráneas e integridad referencial.",
          },
          {
            title: "Auth & Security",
            desc: "Sesiones PHP, password_hash y protección contra SQLi/XSS.",
          },
          {
            title: "Catalog & Search",
            desc: "Filtrado multicriterio y cálculo de promedios de reseñas.",
          },
          {
            title: "Admin Panel",
            desc: "Gestión CRUD de títulos, categorías y moderación de usuarios.",
          },
        ],
        en: [
          {
            title: "Database Layer",
            desc: "Normalized MySQL schema with foreign keys and referential integrity.",
          },
          {
            title: "Auth & Security",
            desc: "PHP sessions, password hashing, and SQLi/XSS protection.",
          },
          {
            title: "Catalog & Search",
            desc: "Multi-criteria filtering and live review score aggregation.",
          },
          {
            title: "Admin Panel",
            desc: "CRUD management for titles, categories, and user moderation.",
          },
        ],
      },
      metrics: {
        es: [
          { val: "3NF", lbl: "Modelo relacional SQL" },
          { val: "RBAC", lbl: "Roles Usuario / Admin" },
          { val: "100%", lbl: "Consultas preparadas" },
        ],
        en: [
          { val: "3NF", lbl: "SQL relational model" },
          { val: "RBAC", lbl: "User / Admin roles" },
          { val: "100%", lbl: "Prepared statements" },
        ],
      },
      telemetryNote: {
        es: "Video demostrativo en preparación para YouTube; el código fuente completo está disponible en GitHub.",
        en: "Walkthrough demo video coming soon to YouTube; full source code is available on GitHub.",
      },
      // Ajustá los nombres de las fotos 02 a 05 si en tu carpeta images/ tienen otro nombre
      slides: [
        {
          type: "image",
          src: "images/gamedata_img.png",
          thumb: { es: "01 · Inicio", en: "01 · Home" },
          caption: {
            es: "Vista de bienvenida y destacados de la comunidad en GameData.",
            en: "Welcome screen and community highlights on GameData.",
          },
        },
        {
          type: "image",
          src: "images/gameDatacatalogo.png",
          thumb: { es: "02 · Catálogo", en: "02 · Catalog" },
          caption: {
            es: "Catálogo principal de videojuegos con filtros y tarjetas interactivas.",
            en: "Main video game catalog with filters and interactive cards.",
          },
        },
        {
          type: "image",
          src: "images/GameDataListas.png",
          thumb: { es: "03 · Ficha técnica", en: "03 · Game detail" },
          caption: {
            es: "Detalle individual de cada título con información, puntaje y acciones.",
            en: "Individual game detail view with metadata, rating, and actions.",
          },
        },
        {
          type: "image",
          src: "images/GameDataJuego.png",
          thumb: { es: "04 · Reseñas", en: "04 · Reviews" },
          caption: {
            es: "Sistema de reseñas y valoraciones publicadas por usuarios registrados.",
            en: "User review and rating system for registered members.",
          },
        },
        {
          type: "image",
          src: "images/GameDataPerfil.png",
          thumb: { es: "05 · Perfil y listas", en: "05 · Profile & lists" },
          caption: {
            es: "Perfil de usuario, colecciones personalizadas y gestión de cuenta.",
            en: "User profile, custom collections, and account management.",
          },
        },
        {
          type: "image",
          src: "images/GameDataPerfil2.png",
          thumb: { es: "06 · Perfil y listas", en: "06 · Profile & lists" },
          caption: {
            es: "Perfil de usuario, colecciones personalizadas y gestión de cuenta.",
            en: "User profile, custom collections, and account management.",
          },
        },
      ],
      actions: [
        { type: "disabled-demo", labelKey: "projects.watchDemo" },
        {
          type: "link",
          primary: true,
          href: "https://github.com/elese10/GameData",
          labelKey: "projects.code",
        },
      ],
    },

    ecommerce: {
      kicker: { es: "API REST & Liderazgo", en: "REST API & Team Lead" },
      status: {
        es: "2024 · Proyecto Integrador",
        en: "2024 · Capstone Project",
      },
      title: {
        es: "E-commerce — Integrador Full Stack",
        en: "E-commerce — Full Stack Capstone",
      },
      metaPills: {
        es: [
          "Equipo de 4 integrantes",
          "90% API REST propia",
          "Node.js + React + MySQL",
        ],
        en: ["4-person team", "90% custom REST API", "Node.js + React + MySQL"],
      },
      fullDesc: {
        es: "Aplicación de comercio electrónico desarrollada en un equipo de 4 personas. Asumí la arquitectura y el desarrollo del 90% del backend REST (~10 endpoints), la seguridad con autenticación por tokens, el modelado de base de datos y la coordinación técnica de integración con el frontend.",
        en: "Full-stack e-commerce application built by a 4-developer team. I architected and built 90% of the REST backend (~10 endpoints), token-based authentication, database modeling, and led frontend-backend integration.",
      },
      tech: [
        "Node.js",
        "Express",
        "MySQL",
        "React.js",
        "REST API",
        "Token Auth",
        "Postman",
      ],
      highlights: {
        es: [
          "Diseño e implementación de ~10 endpoints RESTful para productos, categorías, usuarios, autenticación y órdenes de compra.",
          "Autenticación stateless mediante tokens y middlewares de autorización para proteger rutas privadas.",
          "Modelado relacional en MySQL con control transaccional de stock y persistencia del carrito de compras.",
          "Documentación y testing integral de todos los flujos HTTP mediante colecciones de Postman.",
        ],
        en: [
          "Designed and implemented ~10 RESTful endpoints covering products, categories, users, auth, and purchase orders.",
          "Stateless token authentication and authorization middlewares protecting private routes.",
          "Relational MySQL modeling with transactional stock validation and shopping cart persistence.",
          "End-to-end API testing and documentation using Postman collections.",
        ],
      },
      archLayers: {
        es: [
          {
            title: "REST API (~10 Endpoints)",
            desc: "Controladores modulares en Express con respuestas JSON estándar.",
          },
          {
            title: "Token Auth Middleware",
            desc: "Verificación de identidad y protección de operaciones de compra.",
          },
          {
            title: "MySQL Persistence",
            desc: "Tablas relacionales para catálogo, carritos y detalle de pedidos.",
          },
          {
            title: "React Frontend",
            desc: "Consumo asíncrono de la API y flujo completo de checkout.",
          },
        ],
        en: [
          {
            title: "REST API (~10 Endpoints)",
            desc: "Modular Express controllers returning standardized JSON responses.",
          },
          {
            title: "Token Auth Middleware",
            desc: "Identity verification and protection of checkout operations.",
          },
          {
            title: "MySQL Persistence",
            desc: "Relational tables for catalog, carts, and order line items.",
          },
          {
            title: "React Frontend",
            desc: "Asynchronous API consumption and end-to-end checkout flow.",
          },
        ],
      },
      metrics: {
        es: [
          { val: "90%", lbl: "Desarrollo Backend / API" },
          { val: "~10", lbl: "Endpoints RESTful" },
          { val: "4 Devs", lbl: "Coordinación en equipo" },
        ],
        en: [
          { val: "90%", lbl: "Backend / API ownership" },
          { val: "~10", lbl: "RESTful endpoints" },
          { val: "4 Devs", lbl: "Team coordination" },
        ],
      },
      telemetryNote: {
        es: "Repositorios separados para Frontend y Backend disponibles desde el desplegable de código.",
        en: "Separate Frontend and Backend repositories are available from the code dropdown.",
      },
      slides: [
        {
          type: "image",
          src: ECOMMERCE_PREVIEW_SVG,
          thumb: { es: "01 · Vista previa", en: "01 · Preview" },
          caption: {
            es: "Vista previa temporal del E-commerce Full Stack (capturas reales próximamente).",
            en: "Temporary preview of the Full Stack E-commerce (real screenshots coming soon).",
          },
        },
        {
          type: "arch",
          thumb: { es: "02 · Arquitectura API", en: "02 · API Architecture" },
          caption: {
            es: "Flujo cliente-servidor entre React, API REST en Express y base de datos MySQL.",
            en: "Client-server flow between React, Express REST API, and MySQL database.",
          },
          archTitle: {
            es: "Arquitectura Cliente-Servidor desacoplada",
            en: "Decoupled Client-Server Architecture",
          },
          boxes: [
            {
              title: "React Client",
              desc: "Catálogo, filtros, estado de carrito y vistas protegidas.",
            },
            {
              title: "Express REST API",
              desc: "~10 endpoints con validación de datos y manejo de errores.",
            },
            {
              title: "Auth & Tokens",
              desc: "Registro, login y middleware de verificación por token.",
            },
            {
              title: "MySQL Database",
              desc: "Integridad referencial entre usuarios, productos y pedidos.",
            },
          ],
        },
      ],
      // Cambiá las URLs de frontendUrl y backendUrl cuando quieras enlazar los repos exactos
      actions: [
        { type: "disabled-demo", labelKey: "projects.watchDemo" },
        {
          type: "code-dropdown",
          frontendUrl: "https://github.com/BauduccoT/tpf-pp-frontend",
          backendUrl: "https://github.com/BauduccoT/tpi-backend",
        },
      ],
    },
  };

  let currentLang = "es";
  let activeProjectKey = null;
  let activeSlideIndex = 0;

  /* =========================================================
     4. ANIMACIÓN DE LÍNEAS / DATA BUS EN CANVAS (#busCanvas)
     ========================================================= */
  function initBusCanvas() {
    const canvas = document.getElementById("busCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let gridSpacing = 88;
    let pulses = [];
    let rafId = null;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gridSpacing = width < 720 ? 64 : 92;
      seedPulses();
      if (prefersReduced) drawFrame(true);
    }

    function createPulse() {
      const horizontal = Math.random() > 0.45;
      const cols = Math.max(2, Math.floor(width / gridSpacing));
      const rows = Math.max(2, Math.floor(height / gridSpacing));
      const speed =
        (1.1 + Math.random() * 1.45) * (Math.random() > 0.5 ? 1 : -1);

      if (horizontal) {
        const row = Math.floor(Math.random() * rows) + 1;
        return {
          horizontal: true,
          x: speed > 0 ? -120 : width + 120,
          y: row * gridSpacing,
          vx: speed,
          vy: 0,
          len: 75 + Math.random() * 95,
          cyan: Math.random() > 0.55,
        };
      } else {
        const col = Math.floor(Math.random() * cols) + 1;
        return {
          horizontal: false,
          x: col * gridSpacing,
          y: speed > 0 ? -120 : height + 120,
          vx: 0,
          vy: speed,
          len: 75 + Math.random() * 95,
          cyan: Math.random() > 0.55,
        };
      }
    }

    function seedPulses() {
      const count = width < 720 ? 8 : 15;
      pulses = Array.from({ length: count }, () => {
        const p = createPulse();
        if (p.horizontal) p.x = Math.random() * width;
        else p.y = Math.random() * height;
        return p;
      });
    }

    function drawFrame(staticOnly = false) {
      ctx.clearRect(0, 0, width, height);

      // Grilla ortogonal sutil
      ctx.strokeStyle = "rgba(255, 255, 255, 0.026)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = gridSpacing; x < width; x += gridSpacing) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = gridSpacing; y < height; y += gridSpacing) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Nodos de intersección muy tenues
      ctx.fillStyle = "rgba(100, 210, 255, 0.075)";
      for (let x = gridSpacing; x < width; x += gridSpacing * 2) {
        for (let y = gridSpacing; y < height; y += gridSpacing * 2) {
          ctx.fillRect(x - 1, y - 1, 2, 2);
        }
      }

      if (staticOnly) return;

      // Pulsos de datos viajando por las líneas
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        p.x += p.vx;
        p.y += p.vy;

        const outOfBounds =
          (p.horizontal &&
            ((p.vx > 0 && p.x - p.len > width) ||
              (p.vx < 0 && p.x + p.len < 0))) ||
          (!p.horizontal &&
            ((p.vy > 0 && p.y - p.len > height) ||
              (p.vy < 0 && p.y + p.len < 0)));

        if (outOfBounds) {
          pulses[i] = createPulse();
          continue;
        }

        const headX = p.x;
        const headY = p.y;
        const tailX = p.horizontal ? p.x - Math.sign(p.vx) * p.len : p.x;
        const tailY = !p.horizontal ? p.y - Math.sign(p.vy) * p.len : p.y;

        const grad = ctx.createLinearGradient(tailX, tailY, headX, headY);
        const rgb = p.cyan ? "100, 210, 255" : "41, 151, 255";
        grad.addColorStop(0, `rgba(${rgb}, 0)`);
        grad.addColorStop(0.75, `rgba(${rgb}, 0.28)`);
        grad.addColorStop(1, `rgba(${rgb}, 0.72)`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(headX, headY);
        ctx.stroke();

        // Punto luminoso en la cabeza del pulso
        ctx.fillStyle = `rgba(${rgb}, 0.85)`;
        ctx.beginPath();
        ctx.arc(headX, headY, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(() => drawFrame(false));
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    if (!prefersReduced) {
      rafId = requestAnimationFrame(() => drawFrame(false));
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !prefersReduced && !rafId) {
        rafId = requestAnimationFrame(() => drawFrame(false));
      }
    });
  }

  /* =========================================================
     5. TIPOGRAFÍA CINÉTICA & REVEAL AL HACER SCROLL
     ========================================================= */
  function buildSplitText(el) {
    const raw = (el.textContent || "").trim();
    if (!raw) return;
    const words = raw.split(/\s+/);
    el.innerHTML = words
      .map(
        (word, idx) =>
          `<span class="split-word-wrap"><span class="split-word" style="--word-index:${idx}">${word}</span></span>`,
      )
      .join(" ");
  }

  function initKineticAndReveal() {
    document.querySelectorAll("[data-split-text]").forEach(buildSplitText);

    // Hero visible inmediatamente al cargar
    const hero = document.querySelector(".hero");
    if (hero) {
      requestAnimationFrame(() => hero.classList.add("is-visible"));
    }

    const revealEls = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = Number(el.dataset.delay || 0);
          setTimeout(() => {
            el.classList.add("visible", "is-visible");
          }, delay);
          observer.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" },
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* =========================================================
     6. INTERNACIONALIZACIÓN (ES / EN)
     ========================================================= */
  function updateJsonTerminal(lang) {
    const jsonEl = document.getElementById("jsonDisplay");
    if (!jsonEl) return;

    if (lang === "en") {
      jsonEl.innerHTML = `<code><span class="j-punct">{</span>
  <span class="j-key">"name"</span><span class="j-punct">:</span> <span class="j-str">"Ezequiel Carcamo"</span><span class="j-punct">,</span>
  <span class="j-key">"role"</span><span class="j-punct">:</span> <span class="j-str">"Junior Full Stack / Backend"</span><span class="j-punct">,</span>
  <span class="j-key">"focus"</span><span class="j-punct">: [</span><span class="j-str">"REST APIs"</span><span class="j-punct">,</span> <span class="j-str">"SQL / MySQL"</span><span class="j-punct">,</span> <span class="j-str">"JavaScript"</span><span class="j-punct">],</span>
  <span class="j-key">"degree"</span><span class="j-punct">:</span> <span class="j-str">"Information Systems (2nd yr)"</span><span class="j-punct">,</span>
  <span class="j-key">"english"</span><span class="j-punct">:</span> <span class="j-str">"B2 · Cambridge Certified"</span><span class="j-punct">,</span>
  <span class="j-key">"available"</span><span class="j-punct">:</span> <span class="j-bool">true</span>
<span class="j-punct">}</span></code>`;
    } else {
      jsonEl.innerHTML = `<code><span class="j-punct">{</span>
  <span class="j-key">"nombre"</span><span class="j-punct">:</span> <span class="j-str">"Ezequiel Carcamo"</span><span class="j-punct">,</span>
  <span class="j-key">"perfil"</span><span class="j-punct">:</span> <span class="j-str">"Full Stack / Backend Junior"</span><span class="j-punct">,</span>
  <span class="j-key">"foco"</span><span class="j-punct">: [</span><span class="j-str">"APIs REST"</span><span class="j-punct">,</span> <span class="j-str">"SQL / MySQL"</span><span class="j-punct">,</span> <span class="j-str">"JavaScript"</span><span class="j-punct">],</span>
  <span class="j-key">"carrera"</span><span class="j-punct">:</span> <span class="j-str">"Lic. en Sistemas (2.º año)"</span><span class="j-punct">,</span>
  <span class="j-key">"ingles"</span><span class="j-punct">:</span> <span class="j-str">"B2 · Certificado Cambridge"</span><span class="j-punct">,</span>
  <span class="j-key">"disponible"</span><span class="j-punct">:</span> <span class="j-bool">true</span>
<span class="j-punct">}</span></code>`;
    }
  }

  function setLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;

    const langSwitch = document.querySelector(".lang-switch");
    if (langSwitch) langSwitch.dataset.active = lang;

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (!dict[key]) return;
      el.textContent = dict[key];
      if (el.hasAttribute("data-split-text")) {
        buildSplitText(el);
        const parentSection = el.closest(".hero, .reveal");
        if (
          parentSection &&
          (parentSection.classList.contains("is-visible") ||
            parentSection.classList.contains("visible"))
        ) {
          el.classList.add("is-visible");
        }
      }
    });

    const cliInput = document.getElementById("cliInput");
    if (cliInput) {
      cliInput.placeholder =
        lang === "en"
          ? "Try: whoami, stack, projects..."
          : "Probá: whoami, stack, proyectos...";
    }

    const cliWelcome = document.getElementById("cliWelcome");
    if (cliWelcome) {
      cliWelcome.innerHTML =
        lang === "en"
          ? 'Console ready. Type <span class="cmd-tag">help</span> to list commands.'
          : 'Consola lista. Escribí <span class="cmd-tag">help</span> para ver los comandos.';
    }

    updateJsonTerminal(lang);
    positionSegmentSlider();

    // Actualizar inspector de stack activo
    const selectedTechBtn = document.querySelector(".logo-item.is-selected");
    const techKey = selectedTechBtn ? selectedTechBtn.dataset.tech : "django";
    updateStackInspector(techKey, false);

    // Si hay un modal abierto, refrescar su contenido en el idioma seleccionado
    if (activeProjectKey) {
      renderModalContent(activeProjectKey, activeSlideIndex);
    }
  }

  function initLanguageSwitch() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.lang !== currentLang) {
          setLanguage(btn.dataset.lang);
        }
      });
    });
  }

  /* =========================================================
     7. NAVEGACIÓN, DRAWER MÓVIL, SCROLL PROGRESS & TIMELINE
     ========================================================= */
  function initNavigationAndScroll() {
    const navbar = document.getElementById("navbar");
    const scrollProgress = document.getElementById("scrollProgress");
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    const navBackdrop = document.getElementById("navBackdrop");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main section[id]");
    const timelineWrapper = document.getElementById("timelineWrapper");
    const timelineFill = document.getElementById("timelineFill");
    const timelineNodes = document.querySelectorAll(".timeline-node");

    function closeDrawer() {
      if (!navMenu || !menuToggle) return;
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      if (navBackdrop) navBackdrop.classList.remove("open");
      document.body.style.overflow = activeProjectKey ? "hidden" : "";
    }

    function toggleDrawer() {
      if (!navMenu || !menuToggle) return;
      const isOpen = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      if (navBackdrop) navBackdrop.classList.toggle("open", isOpen);
      document.body.style.overflow = isOpen ? "hidden" : "";
    }

    if (menuToggle) menuToggle.addEventListener("click", toggleDrawer);
    if (navBackdrop) navBackdrop.addEventListener("click", closeDrawer);
    navLinks.forEach((link) => link.addEventListener("click", closeDrawer));

    function onScroll() {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0
          ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100))
          : 0;

      if (scrollProgress) scrollProgress.style.width = `${pct}%`;
      if (navbar) navbar.classList.toggle("scrolled", scrollY > 18);

      // Scroll Spy de sección activa
      let currentId = "inicio";
      sections.forEach((sec) => {
        const top = sec.offsetTop - 160;
        if (scrollY >= top) currentId = sec.id;
      });
      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${currentId}`,
        );
      });

      // Progreso iluminado en la línea de trayectoria
      if (timelineWrapper && timelineFill) {
        const rect = timelineWrapper.getBoundingClientRect();
        const triggerY = window.innerHeight * 0.68;
        const progress = Math.min(
          1,
          Math.max(0, (triggerY - rect.top) / Math.max(1, rect.height)),
        );
        timelineFill.style.height = `${(progress * 100).toFixed(1)}%`;

        timelineNodes.forEach((node) => {
          if (node.classList.contains("hidden")) return;
          const nRect = node.getBoundingClientRect();
          node.classList.toggle("lit", nRect.top < triggerY);
        });
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDrawer();
        closeAllDropdowns();
      }
    });
  }

  /* =========================================================
     8. SPOTLIGHT ESPECULAR, TILT 3D Y BOTONES MAGNÉTICOS
     ========================================================= */
  function initPointerEffects() {
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;

    document.querySelectorAll(".spotlight-card").forEach((card) => {
      card.addEventListener(
        "mousemove",
        (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
          card.style.setProperty("--my", `${e.clientY - rect.top}px`);
        },
        { passive: true },
      );
    });

    if (isCoarse) return;

    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(1100px) rotateX(${(-ny * 3.2).toFixed(2)}deg) rotateY(${(nx * 3.2).toFixed(2)}deg) translateY(-3px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });

    document.querySelectorAll(".magnetic-btn").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });

      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* =========================================================
     9. TERMINAL INTERACTIVA (profile.json & CLI)
     ========================================================= */
  function initTerminal() {
    const tabs = document.querySelectorAll(".term-tab");
    const panels = document.querySelectorAll(".tab-panel");
    const cliForm = document.getElementById("cliForm");
    const cliInput = document.getElementById("cliInput");
    const cliOutput = document.getElementById("cliOutput");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.tab;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        panels.forEach((p) => {
          p.classList.toggle("active", p.id === `panel-${target}`);
        });
        if (target === "cli" && cliInput) cliInput.focus();
      });
    });

    if (!cliForm || !cliInput || !cliOutput) return;

    function appendLine(html, cls = "response") {
      const p = document.createElement("p");
      p.className = `cli-line ${cls}`;
      p.innerHTML = html;
      cliOutput.appendChild(p);
      cliOutput.scrollTop = cliOutput.scrollHeight;
    }

    cliForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const raw = cliInput.value.trim();
      if (!raw) return;

      appendLine(
        `<span class="cli-prompt">ezequiel@dev:~$</span> ${escapeHtml(raw)}`,
        "user",
      );
      cliInput.value = "";

      const cmd = raw.toLowerCase();
      const isEn = currentLang === "en";

      if (cmd === "help" || cmd === "ayuda") {
        appendLine(
          isEn
            ? 'Available commands: <span class="cmd-tag">whoami</span>, <span class="cmd-tag">stack</span>, <span class="cmd-tag">projects</span>, <span class="cmd-tag">contact</span>, <span class="cmd-tag">clear</span>'
            : 'Comandos disponibles: <span class="cmd-tag">whoami</span>, <span class="cmd-tag">stack</span>, <span class="cmd-tag">proyectos</span>, <span class="cmd-tag">contacto</span>, <span class="cmd-tag">clear</span>',
        );
      } else if (cmd === "whoami") {
        appendLine(
          isEn
            ? "Ezequiel Carcamo — Programming Technician & 2nd-year Information Systems student (Universidad Champagnat). Focused on Backend, REST APIs & SQL."
            : "Ezequiel Carcamo — Técnico en Programación y estudiante de 2.º año de Lic. en Sistemas (Universidad Champagnat). Foco en Backend, APIs REST y SQL.",
        );
      } else if (cmd === "stack") {
        appendLine(
          "Backend: Node.js, Express, Python, Django, PHP · DB: MySQL, SQL (3NF) · Frontend: JavaScript ES6+, React, Next.js, HTML5, CSS3 · OS: Linux Fedora",
        );
      } else if (cmd === "proyectos" || cmd === "projects") {
        appendLine(
          isEn
            ? "1) Sobremesa (1v1 Truco + Monte Carlo AI) · 2) GameData (PHP + MySQL) · 3) E-commerce (Node.js + Express + React)"
            : "1) Sobremesa (Truco 1v1 + IA Monte Carlo) · 2) GameData (PHP + MySQL) · 3) E-commerce (Node.js + Express + React)",
        );
      } else if (cmd === "contacto" || cmd === "contact") {
        appendLine(
          "Email: ezequielcarcamo49@gmail.com · GitHub: github.com/elese10",
        );
      } else if (cmd === "clear" || cmd === "cls") {
        cliOutput.innerHTML = "";
      } else {
        appendLine(
          isEn
            ? `Command not found: "${escapeHtml(raw)}". Type <span class="cmd-tag">help</span>.`
            : `Comando no reconocido: "${escapeHtml(raw)}". Escribí <span class="cmd-tag">help</span>.`,
        );
      }
    });
  }

  /* =========================================================
     10. FILTROS DE PROYECTOS, DESPLEGABLES Y MODAL + LIGHTBOX
     ========================================================= */
  function closeAllDropdowns(except = null) {
    document.querySelectorAll("[data-code-dropdown].open").forEach((dd) => {
      if (dd === except) return;
      dd.classList.remove("open");
      const toggle = dd.querySelector(".code-dropdown-toggle");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
      const parentCard = dd.closest(".project-card");
      if (parentCard) parentCard.classList.remove("has-open-dropdown");
    });
  }

  function initDropdowns() {
    document.addEventListener("click", (e) => {
      const toggleBtn = e.target.closest(".code-dropdown-toggle");
      if (toggleBtn) {
        e.stopPropagation();
        const dropdown = toggleBtn.closest("[data-code-dropdown]");
        if (!dropdown) return;
        const willOpen = !dropdown.classList.contains("open");
        closeAllDropdowns(dropdown);
        dropdown.classList.toggle("open", willOpen);
        toggleBtn.setAttribute("aria-expanded", String(willOpen));
        const parentCard = dropdown.closest(".project-card");
        if (parentCard)
          parentCard.classList.toggle("has-open-dropdown", willOpen);
        return;
      }

      if (!e.target.closest(".code-dropdown-menu")) {
        closeAllDropdowns();
      }
    });
  }

  function initProjectFiltersAndCards() {
    const filterChips = document.querySelectorAll(".filter-chip");
    const cards = document.querySelectorAll(".project-card");

    filterChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const filter = chip.dataset.filter;
        filterChips.forEach((c) => c.classList.toggle("active", c === chip));

        cards.forEach((card) => {
          const cats = (card.dataset.category || "").split(/\s+/);
          const match = filter === "all" || cats.includes(filter);
          card.classList.toggle("hidden", !match);
        });
      });
    });

    // Abrir modal al tocar cualquier parte de la tarjeta (excepto botones, enlaces o desplegables)
    document.addEventListener("click", (e) => {
      const explicitTrigger = e.target.closest("[data-open-modal]");
      if (explicitTrigger) {
        e.stopPropagation();
        const key = explicitTrigger.dataset.openModal;
        if (PROJECTS_DATA[key]) openProjectModal(key, 0);
        return;
      }

      if (e.target.closest("a, button, [data-code-dropdown]")) return;

      const card = e.target.closest("[data-project-card]");
      if (card) {
        const key = card.dataset.projectCard;
        if (PROJECTS_DATA[key]) openProjectModal(key, 0);
      }
    });
  }

  function positionModalTabSlider() {
    const slider = document.getElementById("modalTabSlider");
    const activeBtn = document.querySelector(".modal-tab-btn.active");
    if (!slider || !activeBtn) return;
    slider.style.width = `${activeBtn.offsetWidth}px`;
    slider.style.transform = `translateX(${activeBtn.offsetLeft - 3}px)`;
  }

  function setModalInspectorTab(tabName) {
    document.querySelectorAll(".modal-tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mtab === tabName);
    });
    document.querySelectorAll(".modal-pane").forEach((pane) => {
      pane.classList.toggle("active", pane.id === `mpane-${tabName}`);
    });
    positionModalTabSlider();
  }

  function renderCarouselSlide(project, index) {
    const stage = document.getElementById("carouselStage");
    const captionEl = document.getElementById("carouselCaption");
    const counterEl = document.getElementById("pmCounter");
    const progressFill = document.getElementById("carouselProgressFill");
    const zoomBtn = document.getElementById("carouselExpandBtn");
    const dotsContainer = document.getElementById("carouselDots");
    const thumbsContainer = document.getElementById("carouselThumbs");

    if (!stage || !project) return;

    const slides = project.slides;
    const total = slides.length;
    activeSlideIndex = ((index % total) + total) % total;
    const slide = slides[activeSlideIndex];

    if (counterEl) {
      counterEl.textContent = `${String(activeSlideIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    }
    if (progressFill) {
      progressFill.style.width = `${((activeSlideIndex + 1) / total) * 100}%`;
    }
    if (captionEl) {
      captionEl.textContent = slide.caption[currentLang] || "";
    }

    stage.innerHTML = "";
    const wrapper = document.createElement("div");
    wrapper.className = "slide-anim";

    if (slide.type === "image") {
      if (zoomBtn) zoomBtn.classList.remove("hidden");
      const img = document.createElement("img");
      img.src = slide.src;
      img.alt = slide.caption[currentLang] || project.title[currentLang];
      img.addEventListener("click", () =>
        openLightbox(slide.src, slide.caption[currentLang]),
      );
      img.addEventListener("error", () => {
        if (zoomBtn) zoomBtn.classList.add("hidden");
        wrapper.innerHTML = `
          <div class="placeholder-slide">
            <div class="placeholder-slide-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <rect x="3" y="3" width="18" height="18" rx="3"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>
            </div>
            <h4>${escapeHtml(slide.thumb[currentLang])}</h4>
            <p>${escapeHtml(slide.src)}</p>
          </div>
        `;
      });
      wrapper.appendChild(img);
    } else if (slide.type === "placeholder") {
      if (zoomBtn) zoomBtn.classList.add("hidden");
      wrapper.innerHTML = `
        <div class="placeholder-slide">
          <div class="placeholder-slide-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <rect x="3" y="3" width="18" height="18" rx="3"></rect>
              <line x1="12" y1="8" x2="12" y2="16"></line>
              <line x1="8" y1="12" x2="16" y2="12"></line>
            </svg>
          </div>
          <h4>${escapeHtml(slide.title[currentLang])}</h4>
          <p>${escapeHtml(slide.caption[currentLang])}</p>
        </div>
      `;
    } else if (slide.type === "arch") {
      if (zoomBtn) zoomBtn.classList.add("hidden");
      const boxesHtml = (slide.boxes || [])
        .map(
          (b) => `
          <div class="arch-box">
            <strong>${escapeHtml(b.title)}</strong>
            <span>${escapeHtml(b.desc)}</span>
          </div>`,
        )
        .join("");

      wrapper.innerHTML = `
        <div class="arch-slide">
          <span class="arch-slide-badge">SYSTEM ARCHITECTURE</span>
          <h4>${escapeHtml(slide.archTitle[currentLang])}</h4>
          <div class="arch-slide-grid">${boxesHtml}</div>
        </div>
      `;
    }

    stage.appendChild(wrapper);

    if (dotsContainer) {
      dotsContainer.innerHTML = slides
        .map(
          (_, i) =>
            `<button type="button" class="c-dot ${i === activeSlideIndex ? "active" : ""}" data-slide-idx="${i}" aria-label="Slide ${i + 1}"></button>`,
        )
        .join("");
    }

    if (thumbsContainer) {
      thumbsContainer.innerHTML = slides
        .map(
          (s, i) =>
            `<button type="button" class="c-thumb ${i === activeSlideIndex ? "active" : ""}" data-slide-idx="${i}">${escapeHtml(s.thumb[currentLang])}</button>`,
        )
        .join("");
    }
  }

  function renderModalContent(key, slideIdx = 0) {
    const project = PROJECTS_DATA[key];
    if (!project) return;

    const dict = I18N[currentLang];
    document.getElementById("pmKicker").textContent =
      project.kicker[currentLang];
    document.getElementById("pmStatusPill").textContent =
      project.status[currentLang];
    document.getElementById("pmTitle").textContent = project.title[currentLang];

    document.getElementById("pmMetaPills").innerHTML = project.metaPills[
      currentLang
    ]
      .map((pill) => `<span class="pm-meta-pill">${escapeHtml(pill)}</span>`)
      .join("");

    document.getElementById("pmFullDesc").textContent =
      project.fullDesc[currentLang];
    document.getElementById("pmTechLabel").textContent =
      dict["modal.techLabel"];
    document.getElementById("pmTech").innerHTML = project.tech
      .map((t) => `<span class="tech-chip">${escapeHtml(t)}</span>`)
      .join("");

    document.getElementById("pmHighlightsLabel").textContent =
      dict["modal.highlightsLabel"];
    document.getElementById("pmPoints").innerHTML = project.highlights[
      currentLang
    ]
      .map((pt) => `<li>${escapeHtml(pt)}</li>`)
      .join("");

    document.getElementById("pmArchLayers").innerHTML = project.archLayers[
      currentLang
    ]
      .map(
        (layer) => `
        <div class="arch-layer-item">
          <span>${escapeHtml(layer.title)}</span>
          <p>${escapeHtml(layer.desc)}</p>
        </div>`,
      )
      .join("");

    document.getElementById("pmMetricsGrid").innerHTML = project.metrics[
      currentLang
    ]
      .map(
        (m) => `
        <div class="metric-tile">
          <span class="metric-val">${escapeHtml(m.val)}</span>
          <span class="metric-lbl">${escapeHtml(m.lbl)}</span>
        </div>`,
      )
      .join("");

    document.getElementById("pmTelemetryNote").textContent =
      project.telemetryNote[currentLang];

    // Botones del footer del modal
    const actionsEl = document.getElementById("pmActions");
    actionsEl.innerHTML = project.actions
      .map((act) => {
        if (act.type === "link") {
          const cls = act.primary
            ? "btn btn-primary btn-sm"
            : "btn btn-glass btn-sm";
          return `<a href="${act.href}" target="_blank" rel="noopener noreferrer" class="${cls}">${escapeHtml(dict[act.labelKey])} ↗</a>`;
        }
        if (act.type === "disabled-demo") {
          return `<button type="button" class="btn btn-glass btn-sm is-disabled" disabled aria-disabled="true" title="${escapeHtml(dict["modal.demoSoon"])}">${escapeHtml(dict[act.labelKey])}</button>`;
        }
        if (act.type === "code-dropdown") {
          return `
            <div class="code-dropdown" data-code-dropdown>
              <button type="button" class="btn btn-primary btn-sm code-dropdown-toggle" aria-expanded="false" aria-haspopup="true">
                <span>${escapeHtml(dict["projects.code"])}</span>
                <svg class="dropdown-caret" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
              <div class="code-dropdown-menu" role="menu">
                <a href="${act.frontendUrl}" target="_blank" rel="noopener noreferrer" class="code-dropdown-item" role="menuitem">
                  <span class="repo-dot front" aria-hidden="true"></span>
                  <span>${escapeHtml(dict["projects.codeFrontend"])}</span>
                  <span class="repo-ext" aria-hidden="true">↗</span>
                </a>
                <a href="${act.backendUrl}" target="_blank" rel="noopener noreferrer" class="code-dropdown-item" role="menuitem">
                  <span class="repo-dot back" aria-hidden="true"></span>
                  <span>${escapeHtml(dict["projects.codeBackend"])}</span>
                  <span class="repo-ext" aria-hidden="true">↗</span>
                </a>
              </div>
            </div>`;
        }
        return "";
      })
      .join("");

    renderCarouselSlide(project, slideIdx);
  }

  function openProjectModal(key, slideIdx = 0) {
    const modal = document.getElementById("projectModal");
    if (!modal || !PROJECTS_DATA[key]) return;

    closeAllDropdowns();
    activeProjectKey = key;
    activeSlideIndex = slideIdx;

    renderModalContent(key, slideIdx);
    setModalInspectorTab("overview");

    modal.classList.remove("closing");
    modal.style.display = "flex";
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => {
      modal.classList.add("open");
      positionModalTabSlider();
    });
  }

  function closeProjectModal() {
    const modal = document.getElementById("projectModal");
    if (!modal || !activeProjectKey) return;

    closeAllDropdowns();
    modal.classList.add("closing");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");

    setTimeout(() => {
      modal.style.display = "none";
      modal.classList.remove("closing");
      activeProjectKey = null;
      document.body.style.overflow = "";
    }, 320);
  }

  function openLightbox(src, caption = "") {
    const lb = document.getElementById("imageLightbox");
    const lbImg = document.getElementById("lightboxImg");
    const lbCap = document.getElementById("lightboxCaption");
    if (!lb || !lbImg) return;

    lbImg.src = src;
    if (lbCap) lbCap.textContent = caption;
    lb.style.display = "flex";
    lb.setAttribute("aria-hidden", "false");
    requestAnimationFrame(() => lb.classList.add("open"));
  }

  function closeLightbox() {
    const lb = document.getElementById("imageLightbox");
    if (!lb || !lb.classList.contains("open")) return;
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    setTimeout(() => {
      lb.style.display = "none";
    }, 260);
  }

  function initModalAndCarousel() {
    const modal = document.getElementById("projectModal");
    const closeBtn = document.getElementById("closeProjectModal");
    const prevBtn = document.getElementById("carouselPrev");
    const nextBtn = document.getElementById("carouselNext");
    const zoomBtn = document.getElementById("carouselExpandBtn");
    const dotsContainer = document.getElementById("carouselDots");
    const thumbsContainer = document.getElementById("carouselThumbs");
    const stage = document.getElementById("carouselStage");
    const lb = document.getElementById("imageLightbox");
    const lbClose = document.getElementById("closeLightbox");

    if (closeBtn) closeBtn.addEventListener("click", closeProjectModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeProjectModal();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (!activeProjectKey) return;
        renderCarouselSlide(
          PROJECTS_DATA[activeProjectKey],
          activeSlideIndex - 1,
        );
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (!activeProjectKey) return;
        renderCarouselSlide(
          PROJECTS_DATA[activeProjectKey],
          activeSlideIndex + 1,
        );
      });
    }

    if (zoomBtn) {
      zoomBtn.addEventListener("click", () => {
        if (!activeProjectKey) return;
        const slide = PROJECTS_DATA[activeProjectKey].slides[activeSlideIndex];
        if (slide && slide.type === "image") {
          openLightbox(slide.src, slide.caption[currentLang]);
        }
      });
    }

    [dotsContainer, thumbsContainer].forEach((container) => {
      if (!container) return;
      container.addEventListener("click", (e) => {
        const target = e.target.closest("[data-slide-idx]");
        if (!target || !activeProjectKey) return;
        renderCarouselSlide(
          PROJECTS_DATA[activeProjectKey],
          Number(target.dataset.slideIdx),
        );
      });
    });

    // Swipe táctil en el carrusel para celulares
    if (stage) {
      let touchStartX = 0;
      stage.addEventListener(
        "touchstart",
        (e) => {
          touchStartX = e.changedTouches[0].clientX;
        },
        { passive: true },
      );
      stage.addEventListener(
        "touchend",
        (e) => {
          if (!activeProjectKey) return;
          const dx = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(dx) > 42) {
            renderCarouselSlide(
              PROJECTS_DATA[activeProjectKey],
              activeSlideIndex + (dx < 0 ? 1 : -1),
            );
          }
        },
        { passive: true },
      );
    }

    // Tabs del inspector técnico dentro del modal
    document.querySelectorAll(".modal-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () =>
        setModalInspectorTab(btn.dataset.mtab),
      );
    });

    // Lightbox fullscreen
    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lb) {
      lb.addEventListener("click", (e) => {
        if (e.target === lb) closeLightbox();
      });
    }

    // Teclado global (Escape, flechas izquierda/derecha)
    document.addEventListener("keydown", (e) => {
      if (lb && lb.classList.contains("open")) {
        if (e.key === "Escape") closeLightbox();
        return;
      }

      if (!activeProjectKey) return;
      if (e.key === "Escape") {
        closeProjectModal();
      } else if (e.key === "ArrowLeft") {
        renderCarouselSlide(
          PROJECTS_DATA[activeProjectKey],
          activeSlideIndex - 1,
        );
      } else if (e.key === "ArrowRight") {
        renderCarouselSlide(
          PROJECTS_DATA[activeProjectKey],
          activeSlideIndex + 1,
        );
      }
    });

    window.addEventListener("resize", positionModalTabSlider, {
      passive: true,
    });
  }

  /* =========================================================
     11. STACK INTERACTIVO (ACORDEÓN & DOCK DE TELEMETRÍA)
     ========================================================= */
  function updateStackInspector(techKey, animate = true) {
    const info = TECH_DETAILS[techKey];
    const tagEl = document.getElementById("inspectorTechTag");
    const descEl = document.getElementById("inspectorTechDesc");
    if (!info || !tagEl || !descEl) return;

    document.querySelectorAll(".logo-item").forEach((item) => {
      item.classList.toggle("is-selected", item.dataset.tech === techKey);
    });

    tagEl.textContent = info.tag;
    if (animate) {
      descEl.classList.add("updating");
      setTimeout(() => {
        descEl.textContent = info[currentLang] || info.es;
        descEl.classList.remove("updating");
      }, 120);
    } else {
      descEl.textContent = info[currentLang] || info.es;
    }
  }

  function initStackSection() {
    document.querySelectorAll(".stack-box-header").forEach((header) => {
      const toggleBox = () => {
        const box = header.closest(".stack-box");
        if (!box) return;
        const expanded = box.classList.toggle("is-expanded");
        header.setAttribute("aria-expanded", String(expanded));
      };

      header.addEventListener("click", toggleBox);
      header.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleBox();
        }
      });
    });

    document.querySelectorAll(".logo-item").forEach((btn) => {
      const key = btn.dataset.tech;
      btn.addEventListener("mouseenter", () => updateStackInspector(key, true));
      btn.addEventListener("click", () => updateStackInspector(key, true));
    });

    updateStackInspector("django", false);
  }

  /* =========================================================
     12. TRAYECTORIA (CONTROL SEGMENTADO) & COPIAR EMAIL
     ========================================================= */
  function positionSegmentSlider() {
    const slider = document.getElementById("segmentSlider");
    const activeBtn = document.querySelector(".segment-btn.active");
    if (!slider || !activeBtn) return;
    slider.style.width = `${activeBtn.offsetWidth}px`;
    slider.style.transform = `translateX(${activeBtn.offsetLeft - 3}px)`;
  }

  function initJourneyAndContact() {
    const segBtns = document.querySelectorAll(".segment-btn");
    const nodes = document.querySelectorAll(".timeline-node");

    segBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.tfilter;
        segBtns.forEach((b) => b.classList.toggle("active", b === btn));
        positionSegmentSlider();

        nodes.forEach((node) => {
          const match = filter === "all" || node.dataset.ttype === filter;
          node.classList.toggle("hidden", !match);
        });
      });
    });

    positionSegmentSlider();
    window.addEventListener("resize", positionSegmentSlider, { passive: true });

    // Copiar correo al portapapeles
    document.querySelectorAll(".copy-trigger").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.dataset.copy || "ezequielcarcamo49@gmail.com";
        try {
          await navigator.clipboard.writeText(value);
          btn.classList.add("copied");
          btn.textContent = I18N[currentLang]["contact.copied"];
          showToast(I18N[currentLang]["toast.copied"]);

          setTimeout(() => {
            btn.classList.remove("copied");
            btn.textContent = I18N[currentLang]["contact.copy"];
          }, 2200);
        } catch {
          showToast(value);
        }
      });
    });
  }

  /* =========================================================
     UTILIDADES Y ARRANQUE
     ========================================================= */
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initBusCanvas();
    initKineticAndReveal();
    initLanguageSwitch();
    initNavigationAndScroll();
    initPointerEffects();
    initTerminal();
    initDropdowns();
    initProjectFiltersAndCards();
    initModalAndCarousel();
    initStackSection();
    initJourneyAndContact();
  });
})();
