import type { ExperienceId, ProjectId, SkillGroupId } from "@/data/portfolio";

export type SectionId =
  | "about"
  | "experience"
  | "projects"
  | "skills"
  | "certifications"
  | "journey"
  | "contact";

export type Content = {
  meta: { title: string; description: string };
  nav: Record<SectionId, string>;
  ui: {
    skipToContent: string;
    openMenu: string;
    language: string;
    toggleTheme: string;
    backToTop: string;
    home: string;
    newTab: string;
    current: string;
    recent: string;
    credentialId: string;
    viewCode: string;
    privateCode: string;
    relatedProject: string;
    verifyOnLinkedin: string;
    sourceCode: string;
  };
  hero: {
    status: string;
    identity: string;
    role: string;
    affiliation: string;
    summary: string;
    location: string;
    projectsCta: string;
    contactCta: string;
  };
  sections: Record<SectionId, { title: string; cmd: string }>;
  about: {
    photoAlt: string;
    paragraphs: string[];
    facts: { label: string; value: string }[];
  };
  experiences: Record<
    ExperienceId,
    { role: string; period: string; location?: string; description: string; tags: string[] }
  >;
  projects: Record<
    ProjectId,
    /** title só quando o nome do projeto muda com o idioma. */
    { title?: string; role: string; description: string; highlights?: string[]; imageAlt?: string }
  >;
  skillGroups: Record<SkillGroupId, { title: string; evidence: string }>;
  journey: { year: string; items: { date: string; title: string; description: string }[] }[];
  contact: { heading: string; description: string; email: string };
  footer: string;
};
