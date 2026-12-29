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
        <article id={`project-${featured.id}`} className="reveal hud scroll-mt-20 lg:grid lg:grid-cols-[7fr_5fr]">
          <Cover project={featured} t={t} sizes="(min-width: 1024px) 660px, 100vw" featured />
          <div className="flex flex-col p-6 lg:p-8">
            <Body project={featured} t={t} featured />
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
    <div className={`overflow-hidden border-line ${featured ? "border-b lg:border-b-0 lg:border-r" : "border-b"}`}>
      <Image
        {...project.image}
        alt={t.projects[project.id].imageAlt ?? ""}
        sizes={sizes}
        className={`aspect-video w-full object-cover object-left-top ${featured ? "lg:aspect-auto lg:h-full" : ""}`}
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
          <ExternalLink
            href={`https://github.com/${project.repo}`}
            newTabLabel={`${title}, ${t.ui.newTab}`}
            className="link mt-4"
          >
            {t.ui.viewCode}
          </ExternalLink>
        ) : (
          <p className="mt-4 font-mono text-xs text-muted">{t.ui.privateCode}</p>
        )}
      </div>
    </>
  );
}
