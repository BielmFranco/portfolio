import type { Content } from "./types";

export const es: Content = {
  meta: {
    title: "Gabriel Moraes Franco | Operations Analyst & Developer",
    description:
      "Analista Jr en Eletromidia e investigador de IA en Creative AIx. Desarrollo aplicaciones con Python, FastAPI, TypeScript y modelos de lenguaje para resolver problemas de operación.",
  },
  nav: {
    about: "Sobre mí",
    experience: "Experiencia",
    projects: "Proyectos",
    skills: "Skills",
    certifications: "Cursos",
    journey: "Trayectoria",
    contact: "Contactos",
  },
  ui: {
    skipToContent: "Saltar al contenido",
    openMenu: "Abrir menú",
    language: "Idioma",
    toggleTheme: "Alternar tema claro y oscuro",
    backToTop: "Volver arriba",
    home: "Inicio",
    newTab: "se abre en una pestaña nueva",
    current: "Actual",
    recent: "Nuevo",
    credentialId: "Credencial",
    viewCode: "Ver código",
    repository: "Repositorio",
    privateCode: "Código privado, bajo confidencialidad del cliente",
    relatedProject: "Ver el proyecto",
    verifyOnLinkedin: "Consultar certificados en LinkedIn",
    sourceCode: "Código de este sitio",
  },
  hero: {
    status: "Sistema en línea",
    identity: "identidad verificada",
    role: "Operations Analyst & Developer",
    affiliation: "Investigación en IA en Creative AIx",
    summary:
      "Convierto la rutina de operación en software: aplicaciones con Python, TypeScript e IA que funcionan, tienen pruebas y resuelven un problema concreto.",
    location: "Osasco, São Paulo, Brasil",
    projectsCta: "Ver proyectos",
    contactCta: "Ponerse en contacto",
  },
  sections: {
    about: { title: "Identidad", cmd: "cat ./identidad.log" },
    experience: { title: "Experiencia", cmd: "cat ./historial_profesional.log" },
    projects: { title: "Proyectos", cmd: "ls ./proyectos --sort=destacado" },
    skills: { title: "Skills", cmd: "ls -la ./skills/" },
    certifications: { title: "Certificaciones", cmd: "ls ./credenciales --por=institucion" },
    journey: { title: "Línea de tiempo", cmd: "git log --oneline ./carrera" },
    contact: { title: "Contactos", cmd: "cat ./contactos.txt" },
  },
  about: {
    photoAlt: "Gabriel Moraes Franco de perfil, con gafas y camiseta negra",
    paragraphs: [
      "Soy Analista Jr en Eletromidia e investigador y desarrollador en Creative AIx. Estudio Ciencias de la Computación en la UNIP y pasé por soporte a sistemas corporativos en Atrys Brasil y por desarrollo web en la Alcaldía de Osasco.",
      "Trabajo entre la operación y el código. Veo dónde se atasca el proceso y construyo la herramienta, de la API a la interfaz. En los proyectos con IA, el modelo sugiere y la persona decide.",
      "Desde pequeño desarmo aparatos y pruebo software por curiosidad. Hoy uso esa misma curiosidad para aprender una tecnología nueva en cada proyecto.",
    ],
    facts: [
      { label: "Ahora", value: "Eletromidia · Creative AIx" },
      { label: "Formación", value: "Ciencias de la Computación, UNIP" },
      { label: "Período", value: "2025 a 2028" },
      { label: "Base", value: "Osasco, Brasil" },
    ],
  },
  experiences: {
    "creative-aix": {
      role: "Investigador y Desarrollador",
      period: "Nov 2026 - hoy",
      location: "Autónomo",
      description:
        "Investigación y desarrollo en inteligencia artificial en Creative AIx, proyecto que llevo con mi hermano: un asistente para Windows que convierte pedidos en lenguaje natural en acciones planificadas y verificadas.",
      tags: ["Inteligencia artificial", "Investigación científica", "Agentes"],
    },
    eletromidia: {
      role: "Analista Jr",
      period: "Oct 2026 - hoy",
      location: "São Paulo, Brasil · Híbrido",
      description:
        "Análisis de operaciones. Desarrollé Eletromidia Workspace, una aplicación que lleva el seguimiento de instalaciones de las planillas a un tablero Kanban, una agenda de campo y un consultor con IA local.",
      tags: ["Operaciones", "Python", "IA local", "Automatización"],
    },
    atrys: {
      role: "Pasante Analista de Sistemas",
      period: "Abr 2026 - Ago 2026",
      location: "São Paulo, Brasil · Híbrido",
      description:
        "Soporte y mantenimiento de sistemas corporativos, con análisis, pruebas y documentación técnica. Investigación de incidentes, reproducción de errores y nuevas pruebas de bugs, con apoyo a la homologación junto a los usuarios finales.",
      tags: ["Análisis de sistemas", "Pruebas", "Homologación", "Documentación"],
    },
    osasco: {
      role: "Pasante Analista de Sistemas",
      period: "Abr 2025 - Abr 2026",
      location: "Osasco, Brasil",
      description:
        "Desarrollo y mantenimiento de aplicaciones web con HTML5, CSS3 y JavaScript, con foco en diseño responsivo, UX y accesibilidad. Monitoreo y actualización del portal participa.osasco.sp.gov.br.",
      tags: ["Front-end", "Accesibilidad", "UX", "Sector público"],
    },
  },
  projects: {
    "eletromidia-workspace": {
      role: "Autor",
      description:
        "Aplicación de escritorio que convierte planillas de instalación en Kanban, agenda semanal por instalador y un consultor que responde en portugués. Funciona sin conexión: el modelo de lenguaje corre en la propia máquina.",
      highlights: [
        "La IA solo propone. Nada se guarda sin la aprobación de una persona.",
        "Importa .xlsx y .csv sin duplicar ni borrar lo editado en la aplicación.",
        "611 pruebas automatizadas en CI: 525 en el backend y 86 en el frontend.",
      ],
      imageAlt: "Portada de Eletromidia Workspace en hoja de cuaderno, con el tablero Kanban y obras ficticias",
    },
    "bi-dashboard-agent": {
      role: "Autor",
      description:
        "Sube una planilla y recibe un dashboard con KPI, gráficos e insights. Pandas calcula los números; el modelo de lenguaje solo interpreta el resultado, para no inventar valores.",
      imageAlt: "Dashboard de BI Dashboard Agent con tarjetas de KPI y gráficos de barras",
    },
    "creative-aix": {
      role: "Proyecto propio, en colaboración con mi hermano",
      description:
        "Investigación científica y desarrollo en IA. El proyecto es un asistente para Windows que planifica y ejecuta tareas en el escritorio, el navegador y los archivos. Usa un modelo local por defecto y valida cada plan con reglas en código antes de actuar.",
      imageAlt: "Persona de espaldas en un campo de noche, frente a tres pantallas en el cielo y la frase Tú eres el creador, en portugués",
    },
    "investment-portal": {
      title: "Portal de Inversiones",
      role: "En dupla · cliente privado",
      description:
        "Plataforma web donde los clientes de una gestora de inversiones siguen su propia cuenta: saldo, rentabilidad, operaciones e informes. El gestor ve todas las cuentas en un solo panel.",
      highlights: [
        "La integración con el bróker es de solo lectura. El sistema no envía órdenes.",
        "Todo valor financiero se calcula en el backend con precisión decimal; la interfaz solo da formato.",
        "Un cliente nunca ve la cuenta de otro: la API autoriza cada consulta y la base de datos aplica una segunda barrera.",
        "Más de 150 pruebas automatizadas, que cubren las reglas de acceso y de cálculo.",
      ],
    },
    aiworkbench: {
      role: "En dupla",
      description:
        "Catálogo abierto con 15 skills para agentes de código, de la arquitectura a la revisión. Se instala en Claude Code y Codex e incluye casos de evaluación para cada skill.",
    },
    "cloudops-copilot": {
      role: "Colaborador",
      description:
        "Asistente web que genera planes de deploy, seguridad y troubleshooting para AWS, con pasos, comandos y estimación de costos.",
    },
    ecocity: {
      role: "Proyecto académico en grupo",
      description:
        "RPG de texto en Java sobre conciencia ambiental, con cinco niveles y 15 misiones. Trabajo de Programación Orientada a Objetos en la UNIP.",
    },
  },
  skillGroups: {
    ai: { title: "Inteligencia artificial", evidence: "Eletromidia Workspace, BI Dashboard Agent y Creative AIx" },
    backend: { title: "Back-end y datos", evidence: "Eletromidia Workspace, BI Dashboard Agent y EcoCity" },
    frontend: { title: "Front-end", evidence: "BI Dashboard Agent, Eletromidia Workspace y este sitio" },
    cloud: { title: "Cloud y herramientas", evidence: "certificaciones, CI de los proyectos y deploy de este sitio" },
  },
  journey: [
    {
      year: "2026",
      items: [
        { date: "Nov", title: "Creative AIx", description: "Inicio como investigador y desarrollador en IA." },
        { date: "Nov", title: "Eletromidia Workspace", description: "Primera versión de la aplicación con IA local." },
        { date: "Oct", title: "Eletromidia", description: "Inicio como Analista Jr." },
        { date: "Sep", title: "AIWorkbench", description: "Catálogo abierto de skills para agentes de código." },
        { date: "Jul", title: "BI Dashboard Agent", description: "De planilla a dashboard con insights por IA." },
        { date: "Jun", title: "IBM y EcoCity", description: "AI Fundamentals y entrega del proyecto en Java en la UNIP." },
        { date: "May", title: "Microsoft y Oracle", description: "Agentes de IA en Azure, GitHub y AI Foundations Associate." },
        { date: "Abr", title: "Atrys Brasil", description: "Pasantía en análisis de sistemas corporativos." },
        { date: "Mar", title: "FIAP", description: "Chatbots y, en abril, Big Data y Analytics." },
      ],
    },
    {
      year: "2025",
      items: [
        { date: "Abr", title: "Alcaldía de Osasco", description: "Primera pasantía en TI, con desarrollo web." },
        { date: "Ene", title: "Linux en SENAI", description: "Instalación y configuración de sistemas Linux." },
        { date: "2025", title: "UNIP", description: "Inicio de la carrera de Ciencias de la Computación." },
      ],
    },
    {
      year: "2024",
      items: [
        { date: "Jul", title: "Nube e IA", description: "Curso de AZ-900 en SENAI e Inteligencia Artificial en la USP." },
        { date: "Mar", title: "Informática Básica", description: "Primer certificado técnico, en SENAI." },
      ],
    },
  ],
  contact: {
    email: "Correo",
  },
  footer: "Fin de la transmisión",
};
