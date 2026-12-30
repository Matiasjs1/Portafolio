// i18n sencillo para el portafolio: inglés y español con detección por región.
// `translations[lang]` se consume directo (ej: t.nav.home). Si falta un lang, cae a `en`.

export const translations = {
  en: {
    nav: { home: 'Home', about: 'About', projects: 'Projects', contact: 'Contact' },
    theme: { toLight: 'Switch to light theme', toDark: 'Switch to dark theme' },
    home: {
      eyebrow: 'Full Stack Developer · UTN FRBA',
      name: 'Matías Sesto',
      role: 'Production full stack web apps with React, Node.js and MongoDB',
      tagline:
        'Computer Technician and Systems Engineering student. I build web platforms, APIs and smart contracts focused on solving real-world problems.',
      downloadCv: 'Download CV',
      viewProjects: 'View projects',
      featuredTitlePrefix: 'Featured',
      featuredTitleAccent: 'Projects',
      featuredSubtitle: 'Selected work across production full stack apps, real-time audio and smart contracts.',
      seeAllProjects: 'View all projects',
    },
    about: {
      title: 'About Me',
      lead:
        'I\u2019m a Computer Technician studying Information Systems Engineering at UTN FRBA. I focus on full stack web development (React, Node.js, Express, MongoDB), smart contracts in Solidity, private web development tutoring, and custom PC building and optimization through Neumann PC. I care about understanding the real problem first and shipping clean, maintainable solutions.',
      values: [
        'Clean, readable code',
        'Understand the problem first',
        'Iterate until it feels right',
        'Always learning',
      ],
      facts: [
        { label: 'Full Name', value: 'Matías Joel Sesto' },
        { label: 'Location', value: 'CABA, Argentina' },
        { label: 'Availability', value: 'Open to opportunities' },
        { label: 'Languages', value: 'Spanish (Native), English (B1)' },
      ],
      skillsTitle: 'My Skills',
      skillGroups: [
        {
          label: 'Frontend',
          items: [
            { name: 'HTML', img: 'html.png' },
            { name: 'CSS', img: 'css.png' },
            { name: 'JavaScript', img: 'javascript.png' },
            { name: 'React', img: 'react.png' },
            { name: 'Vite', img: 'vite.svg' },
          ],
        },
        {
          label: 'Backend',
          items: [
            { name: 'Node.js', img: 'nodedotjs.svg' },
            { name: 'Express', img: 'express.svg', invertDark: true },
            { name: 'PHP', img: 'php.png' },
            { name: 'Java', img: 'java.png' },
            { name: 'Python', img: 'python.png' },
            { name: 'Solidity', img: 'solidity.png', invertDark: true },
            { name: 'C++', img: 'cplusplus.svg' },
          ],
        },
        {
          label: 'Databases',
          compact: true,
          items: [
            { name: 'MySQL', img: 'mysql.png' },
            { name: 'MongoDB', img: 'mongodb.svg' },
          ],
        },
        {
          label: 'Tools & Hardware',
          compact: true,
          items: [
            { name: 'Git', img: 'git.png' },
            { name: 'Arduino', img: 'arduino.png' },
          ],
        },
      ],
      educationTitle: 'My Education',
      education: [
        {
          title: 'Information Systems Engineering',
          org: 'UTN Regional Buenos Aires (FRBA)',
          dates: 'Mar 2026 · present',
          note: 'First year in progress · GPA: > 9/10.',
        },
        {
          title: 'Computer Technician',
          org: 'Escuela Técnica N°36 DE 15 "Alte. Guillermo Brown", CABA',
          dates: '2020 · 2025',
          note: 'GPA: 9.25/10 · "Plant IT" project: Samsung Solve for Tomorrow semifinalist.',
        },
      ],
      experienceTitle: 'My Experience',
      experience: [
        {
          title: 'Private Programming & Math Tutor',
          org: 'Private tutoring',
          dates: '2025 · present',
          bullets: [
            'One-on-one web development lessons (HTML, CSS and React).',
            'Mathematics tutoring for primary and secondary school students.',
          ],
        },
        {
          title: 'PC building, cleaning and optimization',
          org: 'Neumann PC (own business)',
          dates: 'Jan 2024 · present',
          bullets: [
            'Custom PC assembly based on each client\u2019s needs.',
            'Deep hardware cleaning and preventive maintenance.',
            'Software optimization to improve machine performance.',
          ],
        },
        {
          title: 'Blockchain intern',
          org: 'ETH KIPU',
          dates: 'Aug 2024 · Nov 2024',
          bullets: [
            'Designed and developed smart contracts in Solidity.',
            '50-hour professional practicum certified by the CABA Technical Schools Directorate.',
          ],
        },
      ],
      coursesTitle: 'Courses & Certifications',
      viewCert: 'View certificate',
      certOnRequest: 'Certificate available upon request',
      // Cuando subas un PDF a client/public/pdf/certs/, completá el campo `cert` con su ruta (ej: '/pdf/certs/fullstack-web-dev-jr.pdf').
      courses: [
        { id: 'fullstack-web-dev-jr', title: 'Full Stack Web Development Jr.', provider: 'Generación T / Streambe', hours: '240 hs', year: '2024', cert: '' },
        { id: 'ai-with-python', title: 'AI with Python', provider: 'Talento Tech, GCBA', hours: '40 hs', year: '2025', cert: '' },
        { id: 'ethereum-development', title: 'Ethereum Development', provider: 'ETH KIPU', hours: '50 hs', year: '2024', cert: '' },
        { id: 'database-fundamentals', title: 'Database Fundamentals', provider: 'Platzi', year: '2025', cert: '' },
        { id: 'rest-apis-javascript', title: 'REST APIs with JavaScript', provider: 'Platzi', year: '2025', cert: '' },
        { id: 'responsive-web-design', title: 'Responsive Web Design', provider: 'freeCodeCamp', year: '2025', cert: '' },
        { id: 'unity-game-dev', title: 'Unity Game Development', provider: 'Aprendé Programando, GCBA', year: '2023', cert: '' },
      ],
    },
    projects: {
      title: 'My Projects',
      subtitle: 'Curated work highlighting full stack apps in production, real clients, blockchain and IoT.',
      filterFeatured: 'Featured',
      filterFullstack: 'Full Stack',
      filterBlockchain: 'Blockchain & IoT',
      filterAll: 'All',
      liveBadge: 'Live',
      teamBadge: 'Team',
      error: 'Error',
      details: 'Case study',
      liveDemo: 'Live demo',
      close: 'Close',
      aboutLabel: 'Overview',
      roleLabel: 'My role & technical decisions',
      stackLabel: 'Tech stack',
      challengeLabel: 'The problem',
      impactLabel: 'Result & impact',
      repository: 'GitHub repo',
      thumbAlt: 'preview',
      tabGallery: 'Screenshots',
      tabVideo: 'Demo video',
      prevSlide: 'Previous image',
      nextSlide: 'Next image',
      goToImage: 'Go to image',
      imageOf: 'of',
    },
    contact: {
      titlePrefix: 'Contact',
      titleAccent: 'Me',
      lead:
        'Open to junior developer roles, internships and collaborations. Copy my email in one click or reach out on LinkedIn.',
      email: 'Email',
      copyEmail: 'Copy',
      copied: 'Copied!',
      sendEmail: 'Send',
      openProfile: 'Open profile',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      location: 'CABA (Saavedra), Argentina · Available for remote or hybrid work',
    },
    footer: { line: 'Full Stack Developer' },
    notFound: { title: 'Page not found.' },
    cert: {
      loading: 'Loading certificate…',
      unavailableTitle: 'Certificate available upon request',
      unavailableBody: 'Contact me by email or LinkedIn if you need a copy of this certificate.',
      download: 'Download',
      open: 'Open in new tab',
    },
  },

  es: {
    nav: { home: 'Inicio', about: 'Sobre mí', projects: 'Proyectos', contact: 'Contacto' },
    theme: { toLight: 'Cambiar a tema claro', toDark: 'Cambiar a tema oscuro' },
    home: {
      eyebrow: 'Desarrollador Full Stack · UTN FRBA',
      name: 'Matías Sesto',
      role: 'Aplicaciones web full stack en producción con React, Node.js y MongoDB',
      tagline:
        'Técnico en Computación y estudiante de Ing. en Sistemas. Diseño plataformas web, APIs y contratos inteligentes orientados a resolver problemas reales.',
      downloadCv: 'Descargar CV',
      viewProjects: 'Ver proyectos',
      featuredTitlePrefix: 'Proyectos',
      featuredTitleAccent: 'destacados',
      featuredSubtitle: 'Selección de proyectos en producción: full stack MERN, audio en tiempo real y smart contracts.',
      seeAllProjects: 'Ver todos los proyectos',
    },
    about: {
      title: 'Sobre mí',
      lead:
        'Soy Técnico en Computación y estudio Ingeniería en Sistemas de Información en la UTN FRBA. Trabajo principalmente en desarrollo web full stack (React, Node.js, Express, MongoDB), contratos inteligentes en Solidity, clases particulares de desarrollo web y el armado y optimización de PCs a través de Neumann PC. Priorizo entender bien el problema antes de programar para entregar soluciones limpias y mantenibles.',
      values: [
        'Código limpio y legible',
        'Entender el problema primero',
        'Iterar hasta que se sienta bien',
        'Aprender siempre',
      ],
      facts: [
        { label: 'Nombre completo', value: 'Matías Joel Sesto' },
        { label: 'Ubicación', value: 'CABA, Argentina' },
        { label: 'Disponibilidad', value: 'Abierto a oportunidades' },
        { label: 'Idiomas', value: 'Español (Nativo), Inglés (B1)' },
      ],
      skillsTitle: 'Mis habilidades',
      skillGroups: [
        {
          label: 'Frontend',
          items: [
            { name: 'HTML', img: 'html.png' },
            { name: 'CSS', img: 'css.png' },
            { name: 'JavaScript', img: 'javascript.png' },
            { name: 'React', img: 'react.png' },
            { name: 'Vite', img: 'vite.svg' },
          ],
        },
        {
          label: 'Backend',
          items: [
            { name: 'Node.js', img: 'nodedotjs.svg' },
            { name: 'Express', img: 'express.svg', invertDark: true },
            { name: 'PHP', img: 'php.png' },
            { name: 'Java', img: 'java.png' },
            { name: 'Python', img: 'python.png' },
            { name: 'Solidity', img: 'solidity.png', invertDark: true },
            { name: 'C++', img: 'cplusplus.svg' },
          ],
        },
        {
          label: 'Bases de Datos',
          compact: true,
          items: [
            { name: 'MySQL', img: 'mysql.png' },
            { name: 'MongoDB', img: 'mongodb.svg' },
          ],
        },
        {
          label: 'Herramientas y hardware',
          compact: true,
          items: [
            { name: 'Git', img: 'git.png' },
            { name: 'Arduino', img: 'arduino.png' },
          ],
        },
      ],
      educationTitle: 'Mi educación',
      education: [
        {
          title: 'Ingeniería en Sistemas de Información',
          org: 'UTN Regional Buenos Aires (FRBA)',
          dates: 'Mar 2026 · presente',
          note: 'Primer año en curso · Promedio: > 9.',
        },
        {
          title: 'Técnico en Computación',
          org: 'Escuela Técnica N°36 DE 15 "Alte. Guillermo Brown", CABA',
          dates: '2020 · 2025',
          note: 'Promedio: 9,25 · Proyecto "Plant IT": semifinalistas de Samsung Solve for Tomorrow.',
        },
      ],
      experienceTitle: 'Mi experiencia',
      experience: [
        {
          title: 'Profesor particular de Programación y Matemática',
          org: 'Clases particulares',
          dates: '2025 · presente',
          bullets: [
            'Clases de desarrollo web (HTML, CSS y React).',
            'Apoyo escolar en Matemática (nivel primario y secundario).',
          ],
        },
        {
          title: 'Armado, limpieza y optimización de PCs',
          org: 'Neumann PC (emprendimiento propio)',
          dates: 'Ene 2024 · presente',
          bullets: [
            'Ensamblaje de computadoras a medida según cada cliente.',
            'Limpieza profunda de componentes y mantenimiento preventivo.',
            'Optimización de software para mejorar el rendimiento.',
          ],
        },
        {
          title: 'Pasante blockchain',
          org: 'ETH KIPU',
          dates: 'Ago 2024 · Nov 2024',
          bullets: [
            'Diseño y desarrollo de contratos inteligentes en Solidity.',
            'Práctica profesionalizante de 50 horas certificada por la Dirección de Escuelas Técnicas de CABA.',
          ],
        },
      ],
      coursesTitle: 'Cursos y certificaciones',
      viewCert: 'Ver certificado',
      certOnRequest: 'Certificado disponible a solicitud',
      // Cuando subas un PDF a client/public/pdf/certs/, completá el campo `cert` con su ruta (ej: '/pdf/certs/fullstack-web-dev-jr.pdf').
      courses: [
        { id: 'fullstack-web-dev-jr', title: 'Desarrollo Web Full Stack Jr.', provider: 'Generación T / Streambe', hours: '240 hs', year: '2024', cert: '' },
        { id: 'ai-with-python', title: 'IA con Python', provider: 'Talento Tech, GCBA', hours: '40 hs', year: '2025', cert: '' },
        { id: 'ethereum-development', title: 'Desarrollo en Ethereum', provider: 'ETH KIPU', hours: '50 hs', year: '2024', cert: '' },
        { id: 'database-fundamentals', title: 'Fundamentos de Bases de Datos', provider: 'Platzi', year: '2025', cert: '' },
        { id: 'rest-apis-javascript', title: 'API REST con JavaScript', provider: 'Platzi', year: '2025', cert: '' },
        { id: 'responsive-web-design', title: 'Responsive Web Design', provider: 'freeCodeCamp', year: '2025', cert: '' },
        { id: 'unity-game-dev', title: 'Desarrollo de videojuegos con Unity', provider: 'Aprendé Programando, GCBA', year: '2023', cert: '' },
      ],
    },
    projects: {
      title: 'Mis proyectos',
      subtitle: 'Selección curada de proyectos en producción, clientes reales, blockchain e IoT.',
      filterFeatured: 'Destacados',
      filterFullstack: 'Full Stack',
      filterBlockchain: 'Blockchain e IoT',
      filterAll: 'Todos',
      liveBadge: 'Online',
      teamBadge: 'Equipo',
      error: 'Error',
      details: 'Ver caso',
      liveDemo: 'Demo en vivo',
      close: 'Cerrar',
      aboutLabel: 'Resumen',
      roleLabel: 'Mi rol y decisiones técnicas',
      stackLabel: 'Stack tecnológico',
      challengeLabel: 'El problema',
      impactLabel: 'Resultado e impacto',
      repository: 'Repositorio GitHub',
      thumbAlt: 'vista previa',
      tabGallery: 'Capturas',
      tabVideo: 'Video demo',
      prevSlide: 'Imagen anterior',
      nextSlide: 'Imagen siguiente',
      goToImage: 'Ir a la imagen',
      imageOf: 'de',
    },
    contact: {
      titlePrefix: 'Ponete en',
      titleAccent: 'contacto',
      lead:
        'Abierto a oportunidades como desarrollador junior, pasantías y colaboraciones. Copiá mi email en un clic o escribime por LinkedIn.',
      email: 'Email',
      copyEmail: 'Copiar',
      copied: '¡Copiado!',
      sendEmail: 'Enviar',
      openProfile: 'Abrir perfil',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      location: 'CABA (Saavedra), Argentina · Disponible para trabajo remoto o híbrido',
    },
    footer: { line: 'Desarrollador Full Stack' },
    notFound: { title: 'Página no encontrada.' },
    cert: {
      loading: 'Cargando certificado…',
      unavailableTitle: 'Certificado disponible a solicitud',
      unavailableBody: 'Escribime por email o LinkedIn si necesitás una copia de este certificado.',
      download: 'Descargar',
      open: 'Abrir en nueva pestaña',
    },
  },
}

export const supportedLangs = ['en', 'es']

// Resúmenes cortos pensados específicamente para tarjetas (2 líneas limpias sin cortes bruscos).
export const projectDesc = {
  en: {
    'Animedle': 'Daily anime guessing platform in production with 6 game modes and real-time VS rooms.',
    'Deb8': 'Formal text and voice debate platform for 2–4 participants with moderation and stats.',
    'Paintball': 'Online booking platform for a real paintball venue replacing phone reservations.',
    'Coppay': 'On-chain donation and voting smart contracts for school cooperatives (ETH Kipu).',
    'Plant It': 'ESP32 plant-monitoring sensor connected to a MERN web app (Samsung semifinalist).',
    'First Chatbot': 'Streaming LLM chat app powered by Streamlit and Groq API with model switching.',
    'JBrain': 'Educational desktop quiz system with teacher/student roles and MySQL persistence.',
    'MAYCO': 'Logistics CRUD web app for drivers, dispatches, delivery tracking and returns.',
  },
  es: {
    'Animedle': 'Plataforma diaria de adivinanzas de anime en producción con 6 modos y salas VS.',
    'Deb8': 'Plataforma de debates formales por texto y voz (2 a 4 personas) con moderación.',
    'Paintball': 'Sistema de reservas online para un campo de paintball real con pago integrado.',
    'Coppay': 'Contratos inteligentes de donaciones y votación para cooperadoras (ETH Kipu).',
    'Plant It': 'Sensor de plantas con Arduino ESP32 y app web MERN (semifinalista Samsung).',
    'First Chatbot': 'App de chat con streaming LLM usando Streamlit y la API de Groq.',
    'JBrain': 'Juego educativo de preguntas con roles docente/alumno y resultados en MySQL.',
    'MAYCO': 'Sistema web de logística para choferes, despachos, entregas y devoluciones.',
  },
}

// Caso de estudio estructurado para el modal: problema, rol/decisiones técnicas y resultado (sin texto repetido).
export const projectMeta = {
  en: {
    'Animedle': {
      challenge: 'Anime fans lacked a daily guessing game covering both series and characters with varied mechanics beyond basic text clues.',
      role: 'Solo full stack developer. Built the React + Vite frontend and Express REST/real-time backend with MongoDB collections for anime and character datasets, daily rotation logic, and real-time multiplayer rooms.',
      impact: 'Live in production at animedle.lat with 6 modes (Classic proximity table, Emoji, Audio Opening, Pixel, Silhouette and real-time VS rooms), ES/EN/PT localization, streaks, stats and an in-app updates panel.',
    },
    'Deb8': {
      challenge: 'Online discussions frequently turn chaotic and unstructured; users needed a moderated space designed specifically for respectful, time-bounded debates.',
      role: 'Team project (2025 capstone). Contributed to the MERN full stack architecture—building React views, room flows, and Node.js/Express + MongoDB persistence for users, debates, voting sanctions and personal stats.',
      impact: 'Deployed live on Render with real-time text and voice rooms for 2–4 participants, structured moderation, unanimous kick voting, sanctions tracking and user performance history.',
    },
    'Paintball': {
      challenge: 'A real paintball venue (operating since 2010) booked its 3 courts manually by phone, leading to double bookings and scheduling conflicts on busy weekends.',
      role: 'Full stack developer. Modeled relational scheduling tables in MySQL and built server-side PHP validation to prevent overlapping court slots, capacity-based pricing, user accounts and online checkout.',
      impact: 'Replaced manual phone scheduling with a self-service reservation flow covering per-court availability, automated clash prevention, dynamic pricing and admin management.',
    },
    'Coppay': {
      challenge: 'School cooperative funds in CABA lacked transparency and community participation in deciding how family donations are spent.',
      role: 'Team project during my 50-hour ETH Kipu practicum. Specifically authored the FirstRound Solidity 0.8.26 contract—implementing proposal creation, a 7-day voting window, 50% approval threshold and double-vote prevention—tested with Foundry and OpenZeppelin.',
      impact: 'Delivered a 4-contract on-chain architecture (AccessControl, FirstRound, SecondRound, Vault) enabling verifiable donations, quadratic voting and locked budget execution.',
    },
    'Plant It': {
      challenge: 'Caring for indoor plants without live sensor readings relies on guesswork, making sustainable daily habits harder to maintain.',
      role: 'Team project combining hardware and web. Worked across the MERN stack integration receiving real-time WiFi telemetry from the ESP32 node (temperature, humidity, light and soil moisture) and storing plant profiles in MongoDB.',
      impact: 'Selected as semifinalist in Samsung Solve for Tomorrow with a working ESP32 hardware prototype streaming live readings to the web application.',
    },
    'First Chatbot': {
      challenge: 'Quickly comparing and chatting with open-weight LLMs from the browser without heavy local setup.',
      role: 'Solo developer. Built a lightweight Python + Streamlit interface integrated with Groq\u2019s streaming API, sidebar model switcher (Llama 3.3 70B, Llama 3.1 8B, Gemma 2) and session history.',
      impact: 'Deployed live on Streamlit Cloud with low-latency streaming responses and instant model switching.',
    },
    'JBrain': {
      challenge: 'Teachers needed a customizable classroom quiz tool separating teacher authoring controls from student gameplay and score tracking.',
      role: 'Team academic project. Implemented Java Swing interfaces and MySQL queries for user accounts, role permissions and persistent quiz results.',
      impact: 'Functional desktop quiz application supporting teacher/student roles, customizable question sets and stored score histories.',
    },
    'MAYCO': {
      challenge: 'A shipping company tracked drivers, dispatches and returns on paper with no centralized record or role separation.',
      role: 'Solo developer. Designed the MySQL schema and PHP + vanilla JavaScript CRUD modules for driver management (ID, DNI, salary), dispatch workflows, tracking and returns.',
      impact: 'Centralized logistics operations into role-based PHP pages eliminating manual paper tracking.',
    },
  },
  es: {
    'Animedle': {
      challenge: 'Los fans del anime no tenían un juego diario de adivinanzas que cubriera tanto series como personajes con mecánicas variadas más allá del texto clásico.',
      role: 'Desarrollador full stack individual. Construí el frontend en React + Vite y el backend en Express con MongoDB para los catálogos de animes y personajes, lógica de desafíos diarios y salas multijugador en tiempo real.',
      impact: 'En producción en animedle.lat con 6 modos (Classic con tabla de proximidad, Emoji, Opening con audio, Pixel, Silueta y salas VS en tiempo real), soporte ES/EN/PT, rachas, estadísticas y panel de novedades.',
    },
    'Deb8': {
      challenge: 'Las discusiones online suelen volverse caóticas y agresivas; faltaba un espacio moderado pensado para debatir con reglas claras y respeto.',
      role: 'Proyecto en equipo (integrador 2025). Participé en el desarrollo full stack MERN: vistas en React, flujos de salas y backend en Node.js/Express + MongoDB para usuarios, debates, votaciones de sanción y estadísticas.',
      impact: 'Desplegado en Render con salas de texto y voz para 2 a 4 personas, moderación estructurada, votación unánime de expulsión, registro de sanciones e historial personal.',
    },
    'Paintball': {
      challenge: 'Un campo de paintball real (en actividad desde 2010) tomaba reservas de sus 3 canchas por teléfono, provocando superposiciones y desorden los fines de semana.',
      role: 'Desarrollador full stack. Diseñé el modelo relacional en MySQL y la lógica backend en PHP para validar disponibilidad por cancha/horario sin duplicados, precios por capacidad, cuentas de usuario y pago online.',
      impact: 'Reemplazó las reservas telefónicas manuales por una plataforma web con agenda por cancha, prevención automática de solapamientos y panel administrativo.',
    },
    'Coppay': {
      challenge: 'Los fondos de las cooperadoras escolares de CABA suelen ser opacos y sin participación directa de las familias sobre cómo se asigna el presupuesto.',
      role: 'Proyecto en equipo durante mi práctica profesionalizante de 50 hs en ETH Kipu. Desarrollé específicamente el contrato FirstRound en Solidity 0.8.26 (creación de propuestas, ventana de votación de 7 días, umbral del 50% y prevención de doble voto) con Foundry y OpenZeppelin.',
      impact: 'Arquitectura on-chain de 4 contratos (AccessControl, FirstRound, SecondRound, Vault) para donaciones auditables, votación cuadrática y bloqueo transparente de fondos.',
    },
    'Plant It': {
      challenge: 'Cuidar plantas sin datos reales de humedad, luz o temperatura se vuelve prueba y error, dificultando sostener hábitos sustentables.',
      role: 'Proyecto en equipo combinando hardware IoT y web. Participé en la integración del stack MERN recibiendo telemetría por WiFi desde el nodo Arduino ESP32 y gestionando los registros en MongoDB.',
      impact: 'Seleccionado como semifinalista en Samsung Solve for Tomorrow con prototipo físico funcional enviando lecturas en tiempo real a la app web.',
    },
    'First Chatbot': {
      challenge: 'Probar y chatear con distintos modelos LLM abiertos desde el navegador sin configuraciones locales pesadas.',
      role: 'Desarrollador individual. Construí la interfaz en Python + Streamlit integrada con la API de streaming de Groq, selector lateral de modelos (Llama 3.3 70B, Llama 3.1 8B, Gemma 2) e historial en sesión.',
      impact: 'Desplegado en Streamlit Cloud con respuestas en streaming de baja latencia y cambio instantáneo de modelo.',
    },
    'JBrain': {
      challenge: 'Docentes necesitaban una herramienta de cuestionarios personalizables que separara la gestión de preguntas del modo alumno con puntaje persistente.',
      role: 'Proyecto académico en equipo. Desarrollé pantallas en Java Swing y consultas MySQL para cuentas de usuario, roles y almacenamiento de resultados.',
      impact: 'Aplicación de escritorio funcional con roles diferenciados de docente y alumno, cuestionarios editables e historial en base de datos.',
    },
    'MAYCO': {
      challenge: 'Una empresa de envíos registraba choferes, despachos y devoluciones en papel, sin un sistema centralizado ni control por rol.',
      role: 'Desarrollador individual. Diseñé la base MySQL y los módulos CRUD en PHP y JavaScript vanilla para registro de choferes (DNI, sueldo), despachos, seguimiento y devoluciones.',
      impact: 'Centralizó la operación logística en vistas web por rol, reemplazando el seguimiento manual en papel.',
    },
  },
}

export function getProjectDesc(lang, name, fallback) {
  return (projectDesc[lang] && projectDesc[lang][name]) || (projectDesc.en && projectDesc.en[name]) || fallback
}

export function getProjectMeta(lang, name) {
  return (projectMeta[lang] && projectMeta[lang][name]) || (projectMeta.en && projectMeta.en[name]) || null
}

// Detecta el idioma: primero el guardado, luego la región del navegador.
export function detectLang() {
  if (typeof window === 'undefined') return 'en'
  const saved = localStorage.getItem('lang')
  if (saved && supportedLangs.includes(saved)) return saved
  const nav = (navigator.language || 'en').toLowerCase()
  return nav.startsWith('es') ? 'es' : 'en'
}

export function applyLang(lang) {
  if (typeof document === 'undefined') return
  document.documentElement.lang = lang
  localStorage.setItem('lang', lang)
}
