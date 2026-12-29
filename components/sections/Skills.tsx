import Section from "@/components/ui/Section";
import { skillGroups } from "@/data/portfolio";
import type { Content } from "@/data/content/types";

export default function Skills({ t }: { t: Content }) {
  return (
    <Section id="skills" t={t}>
      <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
        {skillGroups.map(({ id, items }) => (
          <div key={id} className="reveal border-t border-line-strong pt-5">
            <h3 className="font-mono text-lg font-bold">{t.skillGroups[id].title}</h3>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-mono text-soft">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">
              <span aria-hidden className="font-mono text-accent">
                {"> "}
              </span>
              {t.skillGroups[id].evidence}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
