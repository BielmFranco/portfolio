/**
 * Dados que não mudam com o idioma: links, stack, datas e imagens.
 * Os textos ficam em data/content/{pt,en,es}.ts, amarrados pelas chaves daqui
 * (faltou traduzir um item, o TypeScript acusa).
 */

export const SITE_URL = "https://portfolio-orpin-ten-16.vercel.app";

export const person = {
  name: "Gabriel Moraes Franco",
  firstName: "Gabriel",
  middleName: "Moraes",
  lastName: "Franco",
  handle: "BielmFranco",
  email: "gabrielmoraesfrancoo@gmail.com",
  linkedin: "https://www.linkedin.com/in/gabriel-moraes-franco-935453352/",
  linkedinCerts:
    "https://www.linkedin.com/in/gabriel-moraes-franco-935453352/details/certifications/",
  github: "https://github.com/BielmFranco",
  source: "https://github.com/BielmFranco/portfolio",
  photo: "/img/gabriel.webp",
} as const;

export type ExperienceId = "creative-aix" | "eletromidia" | "atrys" | "osasco";

export const experiences: {
  id: ExperienceId;
  company: string;
  current: boolean;
  /** Projeto relacionado, para ligar a experiência ao que foi construído nela. */
  project?: ProjectId;
}[] = [
  { id: "creative-aix", company: "Creative AIx", current: true, project: "creative-aix" },
  { id: "eletromidia", company: "Eletromidia", current: true, project: "eletromidia-workspace" },
  { id: "atrys", company: "Atrys Brasil", current: false },
  { id: "osasco", company: "Prefeitura do Município de Osasco", current: false },
];

export type ProjectId =
  | "eletromidia-workspace"
  | "bi-dashboard-agent"
  | "creative-aix"
  | "investment-portal"
  | "aiworkbench"
  | "cloudops-copilot"
  | "ecocity";

export type Project = {
  id: ProjectId;
  title: string;
  /** Sem repo = projeto privado: o card mostra o aviso no lugar do link. */
  repo?: string;
  stack: string[];
  /** Página do projeto no LinkedIn, quando existe. */
  linkedin?: string;
  /** bright = tela de fundo claro (ver MatrixImage). */
  image?: { src: string; width: number; height: number; bright?: boolean };
};

/** Ordem = destaque. O primeiro abre a seção em tamanho grande. */
export const projects: Project[] = [
  {
    id: "eletromidia-workspace",
    title: "Eletromidia Workspace",
    repo: "BielmFranco/EletroMidia-WorkSpace-IA",
    stack: ["Python", "FastAPI", "Svelte 5", "SQLite", "SQLAlchemy", "llama.cpp", "GitHub Actions"],
    image: { src: "/projects/eletromidia-workspace-capa.webp", width: 1280, height: 720, bright: true },
  },
  {
    id: "bi-dashboard-agent",
    title: "BI Dashboard Agent",
    repo: "BielmFranco/bi-dashboard-agent",
    stack: ["Next.js", "TypeScript", "FastAPI", "Pandas", "Groq", "Gemini"],
    image: { src: "/projects/bi-dashboard-agent.webp", width: 1200, height: 675 },
  },
  {
    id: "creative-aix",
    title: "Creative AIx",
    repo: "Creative0AIx/CreativeAIx",
    linkedin: "https://www.linkedin.com/company/creative-aix/posts/",
    stack: ["Python", "PySide6", "React", "Ollama", "MCP"],
    image: { src: "/projects/creative-aix-criador.webp", width: 1600, height: 832 },
  },
  {
    // Cliente anônimo: não citar nome, corretora, domínio, números nem usar telas reais.
    id: "investment-portal",
    title: "Portal de Investimentos",
    stack: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "Supabase", "GitHub Actions"],
  },
  {
    id: "aiworkbench",
    title: "AIWorkbench",
    repo: "BielmFranco/AIWorkbench",
    stack: ["Agent Skills", "Python", "Evals", "PowerShell"],
  },
  {
    id: "cloudops-copilot",
    title: "CloudOps Copilot",
    repo: "ognistie/CloudOps-copilot",
    stack: ["FastAPI", "OpenAI", "JavaScript", "AWS"],
  },
  {
    id: "ecocity",
    title: "EcoCity",
    repo: "BielmFranco/EcoCity",
    stack: ["Java 21"],
  },
];

export type SkillGroupId = "ai" | "backend" | "frontend" | "cloud";

export const skillGroups: { id: SkillGroupId; items: string[] }[] = [
  { id: "ai", items: ["Azure AI Foundry", "llama.cpp", "Ollama", "Gemini", "Groq", "Agent Skills", "MCP"] },
  { id: "backend", items: ["Python", "FastAPI", "Pandas", "SQL", "SQLAlchemy", "Java", "pytest"] },
  { id: "frontend", items: ["TypeScript", "JavaScript", "React", "Next.js", "Svelte", "Tailwind CSS", "HTML & CSS"] },
  { id: "cloud", items: ["Azure", "Oracle Cloud", "Linux", "Git & GitHub", "GitHub Actions", "Vercel", "Power BI"] },
];

export type Certification = {
  title: string;
  /** Código público da credencial, como aparece no LinkedIn. */
  credential?: string;
  recent?: boolean;
};

export const certifications: { issuer: string; items: Certification[] }[] = [
  {
    issuer: "Microsoft Learning",
    items: [
      { title: "Introduction to AI applications and agents in Azure", recent: true },
      { title: "GitHub Fundamentals", recent: true },
    ],
  },
  {
    issuer: "Oracle",
    items: [
      { title: "Certified AI Foundations Associate", recent: true },
      { title: "Oracle AI Foundations" },
    ],
  },
  {
    issuer: "IBM",
    items: [
      {
        title: "Artificial Intelligence Fundamentals",
        credential: "0ac5231b-54f2-455d-89eb-340d46888122",
        recent: true,
      },
    ],
  },
  {
    issuer: "FIAP",
    items: [
      { title: "Big Data e Analytics", credential: "431CE270AF8086E8B3828B005D442F3C", recent: true },
      { title: "Chatbots", credential: "0449B85E8CA7A72AF4776C8D7904FAA8", recent: true },
      { title: "Python Development" },
    ],
  },
  { issuer: "USP", items: [{ title: "Inteligência Artificial" }] },
  {
    issuer: "SENAI",
    items: [
      { title: "Sistemas Operacionais Linux, Instalação e Configuração" },
      { title: "Implantação de Serviços em Nuvem - Microsoft AZ-900" },
      { title: "Informática Básica" },
    ],
  },
  { issuer: "Udemy", items: [{ title: "Power BI" }, { title: "Sistema Operacional Linux" }] },
];
