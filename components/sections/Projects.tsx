import Image from "next/image";
import ExternalLink from "@/components/ui/ExternalLink";
import Section from "@/components/ui/Section";
import Tags from "@/components/ui/Tags";
import { projects, type Project } from "@/data/portfolio";
import type { Content } from "@/data/content/types";

const [featured, ...others] = projects;
const withImage = others.filter((project) => project.image);
const compact = others.filter((project) => !project.image);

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

function Body({ project, t, featured }: PartProps) {
  const text = t.projects[project.id];
  return (
    <>
      <p className="font-mono text-xs text-muted">{text.role}</p>
      <h3 className={`mt-1 font-mono font-bold ${featured ? "text-2xl" : "text-lg"}`}>{project.title}</h3>
      <p className="mt-3 leading-relaxed text-soft">{text.description}</p>
      {text.highlights && (
        <ul className="mt-4 grid gap-2 text-sm leading-relaxed text-soft">
          {text.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2">
              <span aria-hidden className="font-mono text-accent">
                +
              </span>
              {highlight}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-auto pt-6">
        <Tags items={project.stack} />
        <ExternalLink
          href={`https://github.com/${project.repo}`}
          newTabLabel={`${project.title}, ${t.ui.newTab}`}
          className="link mt-4"
        >
          {t.ui.viewCode}
        </ExternalLink>
      </div>
    </>
  );
}
