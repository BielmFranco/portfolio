import type { Content } from "./types";

export const en: Content = {
  meta: {
    title: "Gabriel Moraes Franco | Operations Analyst & Developer",
    description:
      "Junior Analyst at Eletromidia and AI researcher at Creative AIx. I build applications with Python, FastAPI, TypeScript and language models to solve operations problems.",
  },
  nav: {
    about: "About",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    certifications: "Courses",
    journey: "Journey",
    contact: "Contact",
  },
  ui: {
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    language: "Language",
    toggleTheme: "Toggle light and dark theme",
    backToTop: "Back to top",
    home: "Home",
    newTab: "opens in a new tab",
    current: "Current",
    recent: "New",
    credentialId: "Credential",
    viewCode: "View code",
    repository: "Repository",
    privateCode: "Private code, under client confidentiality",
    relatedProject: "See the project",
    verifyOnLinkedin: "Check certificates on LinkedIn",
    sourceCode: "This site's code",
  },
  hero: {
    status: "System online",
    identity: "identity verified",
    role: "Operations Analyst & Developer",
    affiliation: "AI Research at Creative AIx",
    summary:
      "I turn day-to-day operations into software: applications built with Python, TypeScript and AI that run, have tests and solve a concrete problem.",
    location: "Osasco, São Paulo, Brazil",
    projectsCta: "See projects",
    contactCta: "Get in touch",
  },
  sections: {
    about: { title: "Identity", cmd: "cat ./identity.log" },
    experience: { title: "Experience", cmd: "cat ./work_history.log" },
    projects: { title: "Projects", cmd: "ls ./projects --sort=featured" },
    skills: { title: "Skills", cmd: "ls -la ./skills/" },
    certifications: { title: "Credentials", cmd: "ls ./credentials --by=issuer" },
    journey: { title: "Timeline", cmd: "git log --oneline ./career" },
    contact: { title: "Contacts", cmd: "cat ./contacts.txt" },
  },
  about: {
    photoAlt: "Side profile of Gabriel Moraes Franco wearing glasses and a black T-shirt",
    paragraphs: [
      "I'm a Junior Analyst at Eletromidia and a researcher and developer at Creative AIx. I study Computer Science at UNIP, and previously supported corporate systems at Atrys Brasil and did web development for Osasco City Hall.",
      "I work between operations and code. I find where a process gets stuck and build the tool, from API to interface. In my AI projects, the model suggests and a person decides.",
      "I've been taking devices apart and testing software out of curiosity since I was a kid. Today that same curiosity has me learning a new technology with every project.",
    ],
    facts: [
      { label: "Now", value: "Eletromidia · Creative AIx" },
      { label: "Degree", value: "Computer Science, UNIP" },
      { label: "Period", value: "2025 to 2028" },
      { label: "Based in", value: "Osasco, Brazil" },
    ],
  },
  experiences: {
    "creative-aix": {
      role: "Researcher & Developer",
      period: "Nov 2026 - now",
      location: "Self-employed",
      description:
        "Artificial intelligence research and development on Creative AIx, a project I run in partnership with my brother: a Windows assistant that turns natural-language requests into planned, verified actions.",
      tags: ["Artificial intelligence", "Scientific research", "Agents"],
    },
    eletromidia: {
      role: "Junior Analyst",
      period: "Oct 2026 - now",
      location: "São Paulo, Brazil · Hybrid",
      description:
        "Operations analysis. I built Eletromidia Workspace, an application that moves installation tracking from spreadsheets to a Kanban board, a field schedule and an assistant running on local AI.",
      tags: ["Operations", "Python", "Local AI", "Automation"],
    },
    atrys: {
      role: "Systems Analyst Intern",
      period: "Apr 2026 - Aug 2026",
      location: "São Paulo, Brazil · Hybrid",
      description:
        "Support and maintenance of corporate systems, with analysis, testing and technical documentation. Incident investigation, error reproduction and bug retesting, supporting acceptance testing with end users.",
      tags: ["Systems analysis", "Testing", "Acceptance testing", "Documentation"],
    },
    osasco: {
      role: "Systems Analyst Intern",
      period: "Apr 2025 - Apr 2026",
      location: "Osasco, Brazil",
      description:
        "Development and maintenance of web applications with HTML5, CSS3 and JavaScript, focused on responsiveness, UX and accessibility. Monitoring and updates for the participa.osasco.sp.gov.br portal.",
      tags: ["Front-end", "Accessibility", "UX", "Public sector"],
    },
  },
  projects: {
    "eletromidia-workspace": {
      role: "Author",
      description:
        "Desktop application that turns installation spreadsheets into a Kanban board, a weekly schedule per installer and an assistant that answers in Portuguese. It works offline: the language model runs on the user's machine.",
      highlights: [
        "The AI only proposes. Nothing is saved until a person approves it.",
        "Imports .xlsx and .csv without duplicating or overwriting edits made in the app.",
        "611 automated tests in CI: 525 for the backend and 86 for the frontend.",
      ],
      imageAlt: "Eletromidia Workspace cover on notebook paper, showing the Kanban board with fictional buildings",
    },
    "bi-dashboard-agent": {
      role: "Author",
      description:
        "Upload a spreadsheet and get a dashboard with KPIs, charts and insights. Pandas calculates every number; the language model only interprets the result, so it doesn't make values up.",
      imageAlt: "BI Dashboard Agent dashboard with KPI cards and bar charts",
    },
    "creative-aix": {
      role: "My own project, in partnership with my brother",
      description:
        "Scientific research and development in AI. The project is a Windows assistant that plans and runs tasks on the desktop, in the browser and in files. It uses a local model by default and checks each plan against rules in code before acting.",
      imageAlt: "Person seen from behind in a field at night, facing three screens in the sky and the phrase You are the creator, in Portuguese",
    },
    "investment-portal": {
      title: "Investment Portal",
      role: "Two-person team · private client",
      description:
        "Web platform where the clients of an investment manager follow their own account: balance, returns, trades and reports. The manager sees every account in a single dashboard.",
      highlights: [
        "The broker integration is read-only. The system never sends orders.",
        "Every financial figure is computed in the backend with decimal precision; the interface only formats it.",
        "A client never sees another client's account: the API authorizes each query and the database adds a second barrier.",
        "More than 150 automated tests, covering access and calculation rules.",
      ],
    },
    aiworkbench: {
      role: "Built as a pair",
      description:
        "Open catalog of 15 skills for coding agents, from architecture to review. It installs into Claude Code and Codex and includes evaluation cases for each skill.",
    },
    "cloudops-copilot": {
      role: "Contributor",
      description:
        "Web assistant that generates deployment, security and troubleshooting plans for AWS, with steps, commands and cost estimates.",
    },
    ecocity: {
      role: "Academic team project",
      description:
        "Text-based RPG in Java about environmental awareness, with five levels and 15 missions. Object-Oriented Programming coursework at UNIP.",
    },
  },
  skillGroups: {
    ai: { title: "Artificial intelligence", evidence: "Eletromidia Workspace, BI Dashboard Agent and Creative AIx" },
    backend: { title: "Back-end and data", evidence: "Eletromidia Workspace, BI Dashboard Agent and EcoCity" },
    frontend: { title: "Front-end", evidence: "BI Dashboard Agent, Eletromidia Workspace and this site" },
    cloud: { title: "Cloud and tools", evidence: "certifications, project CI and this site's deployment" },
  },
  journey: [
    {
      year: "2026",
      items: [
        { date: "Nov", title: "Creative AIx", description: "Started as an AI researcher and developer." },
        { date: "Nov", title: "Eletromidia Workspace", description: "First version of the application with local AI." },
        { date: "Oct", title: "Eletromidia", description: "Started as a Junior Analyst." },
        { date: "Sep", title: "AIWorkbench", description: "Open catalog of skills for coding agents." },
        { date: "Jul", title: "BI Dashboard Agent", description: "From spreadsheet to dashboard with AI insights." },
        { date: "Jun", title: "IBM and EcoCity", description: "AI Fundamentals, plus the Java project delivered at UNIP." },
        { date: "May", title: "Microsoft and Oracle", description: "AI agents in Azure, GitHub and AI Foundations Associate." },
        { date: "Apr", title: "Atrys Brasil", description: "Corporate systems analysis internship." },
        { date: "Mar", title: "FIAP", description: "Chatbots, then Big Data and Analytics in April." },
      ],
    },
    {
      year: "2025",
      items: [
        { date: "Apr", title: "Osasco City Hall", description: "First IT internship, doing web development." },
        { date: "Jan", title: "Linux at SENAI", description: "Installing and configuring Linux systems." },
        { date: "2025", title: "UNIP", description: "Started a degree in Computer Science." },
      ],
    },
    {
      year: "2024",
      items: [
        { date: "Jul", title: "Cloud and AI", description: "AZ-900 course at SENAI and Artificial Intelligence at USP." },
        { date: "Mar", title: "Basic Computing", description: "First technical certificate, from SENAI." },
      ],
    },
  ],
  contact: {
    email: "Email",
  },
  footer: "End of transmission",
};
