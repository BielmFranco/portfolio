import Section from "@/components/ui/Section";
import type { Content } from "@/data/content/types";

export default function Journey({ t }: { t: Content }) {
  return (
    <Section id="journey" t={t}>
      <div className="grid gap-12">
        {t.journey.map(({ year, items }) => (
          <div key={year} className="grid gap-4 md:grid-cols-[13rem_1fr] md:gap-8">
            <h3 className="font-mono text-4xl font-bold text-accent md:sticky md:top-20 md:self-start">{year}</h3>
            <ol className="border-l border-line-strong">
              {items.map(({ date, title, description }) => (
                <li key={title} className="reveal relative pb-6 pl-6 last:pb-0">
                  <span aria-hidden className="absolute -left-1 top-2 size-[7px] bg-accent" />
                  <p className="font-mono">
                    <span className="mr-3 text-sm text-muted">{date}</span>
                    <span className="font-bold">{title}</span>
                  </p>
                  <p className="mt-1 text-soft">{description}</p>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </Section>
  );
}
