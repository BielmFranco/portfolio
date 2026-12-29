import Image from "next/image";
import ExternalLink from "@/components/ui/ExternalLink";
import Section from "@/components/ui/Section";
import Tags from "@/components/ui/Tags";
import { projects, type Project } from "@/data/portfolio";
import type { Content } from "@/data/content/types";

const [featured, ...others] = projects;
const withImage = others.filter((project) => project.image);
const caseStudies = others.filter((project) => !project.repo);
const compact = others.filter((project) => !project.image && project.repo);

export default function Projects({ t }: { t: Content }) {
  return (
    <Section id="projects" t={t}>
      <div className="grid gap-5">
        <article id={`project-${featured.id}`} className="reveal hud scroll-mt-20">
          {/* Pede quase o dobro da largura exibida (1152px): o WebP guarda a cor em meia
              resolução, e a sobra deixa o texto colorido nítido também em telas comuns. */}
          <Cover project={featured} t={t} sizes="(min-width: 1024px) 2048px, 100vw" featured />
          <div className="grid gap-x-12 p-6 lg:grid-cols-2 lg:p-8">
            <div className="flex flex-col">
              <Body project={featured} t={t} featured splitHighlights />
            </div>
            <Highlights items={t.projects[featured.id].highlights} className="max-lg:mt-6 lg:self-center" />
          </div>
        </article>

        <div className="grid gap-5 md:grid-cols-2">
          {withImage.map((project) => (
            <article key={project.id} id={`project-${project.id}`} className="reveal hud flex scroll-mt-20 flex-col">
              <Cover project={project} t={t} sizes="(min-width: 768px) 560px, 100vw" />
              <div className="flex flex-1 flex-col p-6">
                <Body project={project} t={t} />
              </div>
            </article>
          ))}
        </div>

        {caseStudies.map((project) => (
          <article
            key={project.id}
            id={`project-${project.id}`}
            className="reveal hud grid scroll-mt-20 gap-x-12 p-6 lg:grid-cols-2 lg:p-8"
          >
            <div className="flex flex-col">
              <Body project={project} t={t} splitHighlights />
            </div>
            <Highlights items={t.projects[project.id].highlights} className="max-lg:mt-6 lg:self-center" />
          </article>
        ))}

        <div className="grid gap-5 md:grid-cols-3">
          {compact.map((project) => (
            <article key={project.id} id={`project-${project.id}`} className="reveal hud flex scroll-mt-20 flex-col p-6">
              <Body project={project} t={t} />
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}

type PartProps = { project: Project; t: Content; featured?: boolean };

function Cover({ project, t, sizes, featured }: PartProps & { sizes: string }) {
  if (!project.image) return null;
  return (
    <div className="border-b border-line">
      <Image
        {...project.image}
        alt={t.projects[project.id].imageAlt ?? ""}
        sizes={sizes}
        quality={featured ? 90 : 75}
        className={`aspect-video w-full object-cover ${featured ? "lg:aspect-[2/1]" : ""}`}
      />
    </div>
  );
}

function Highlights({ items, className }: { items?: string[]; className: string }) {
  if (!items) return null;
  return (
    <ul className={`grid gap-2 text-sm leading-relaxed text-soft ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span aria-hidden className="font-mono text-accent">
            +
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function Body({ project, t, featured, splitHighlights }: PartProps & { splitHighlights?: boolean }) {
  const text = t.projects[project.id];
  const title = text.title ?? project.title;
  return (
    <>
      <p className="font-mono text-xs text-muted">{text.role}</p>
      <h3 className={`mt-1 font-mono font-bold ${featured ? "text-2xl" : "text-lg"}`}>{title}</h3>
      <p className="mt-3 leading-relaxed text-soft">{text.description}</p>
      {!splitHighlights && <Highlights items={text.highlights} className="mt-4" />}
      <div className="mt-auto pt-6">
        <Tags items={project.stack} />
        {project.repo ? (
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
            <ExternalLink href={`https://github.com/${project.repo}`} newTabLabel={`${title}, ${t.ui.newTab}`}>
              {project.linkedin ? t.ui.repository : t.ui.viewCode}
            </ExternalLink>
            {project.linkedin && (
              <ExternalLink href={project.linkedin} newTabLabel={`${title}, ${t.ui.newTab}`}>
                LinkedIn
              </ExternalLink>
            )}
          </div>
        ) : (
          <p className="mt-4 font-mono text-xs text-muted">{t.ui.privateCode}</p>
        )}
      </div>
    </>
  );
}
