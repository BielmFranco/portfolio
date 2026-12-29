import { ArrowDown } from "lucide-react";
import Section from "@/components/ui/Section";
import Tags from "@/components/ui/Tags";
import { experiences } from "@/data/portfolio";
import type { Content } from "@/data/content/types";

export default function Experience({ t }: { t: Content }) {
  return (
    <Section id="experience" t={t}>
      <ol className="border-b border-line">
        {experiences.map(({ id, company, current, project }) => {
          const item = t.experiences[id];
          return (
            <li key={id} className="reveal grid gap-4 border-t border-line py-8 md:grid-cols-[13rem_1fr] md:gap-8">
              <div className="font-mono text-sm text-muted">
                <p className={current ? "text-accent" : undefined}>{item.period}</p>
                {item.location && <p className="mt-1">{item.location}</p>}
              </div>
              <div>
                <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-lg font-bold">
                  {item.role}
                  {current && (
                    <span className="flex items-center gap-1.5 border border-line-strong px-2 py-0.5 text-xs font-medium text-accent">
                      <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                      {t.ui.current}
                    </span>
                  )}
                </h3>
                <p className="mt-1 font-mono text-sm text-accent">{company}</p>
                <p className="mb-5 mt-4 max-w-[68ch] leading-relaxed text-soft">{item.description}</p>
                <Tags items={item.tags} />
                {project && (
                  <a href={`#project-${project}`} className="link mt-4">
                    {t.ui.relatedProject}
                    <ArrowDown aria-hidden className="size-4" />
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
