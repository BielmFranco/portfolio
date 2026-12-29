import MatrixImage from "@/components/ui/MatrixImage";
import Section from "@/components/ui/Section";
import { person } from "@/data/portfolio";
import type { Content } from "@/data/content/types";

export default function About({ t }: { t: Content }) {
  const [lead, ...rest] = t.about.paragraphs;

  return (
    <Section id="about" t={t}>
      <div className="grid items-start gap-10 md:grid-cols-[minmax(0,17rem)_1fr] lg:gap-16">
        <div className="reveal hud max-w-[17rem] p-2">
          <MatrixImage
            src={person.photo}
            alt={t.about.photoAlt}
            width={460}
            height={460}
            sizes="272px"
            className="aspect-square w-full object-cover"
          />
          <p aria-hidden className="flex justify-between px-1 pt-2 font-mono text-xs text-muted">
            <span>scan_01</span>
            <span className="text-accent">ok</span>
          </p>
        </div>

        <div className="reveal">
          <p className="text-xl leading-relaxed">{lead}</p>
          {rest.map((paragraph) => (
            <p key={paragraph} className="mt-5 max-w-[65ch] leading-relaxed text-soft">
              {paragraph}
            </p>
          ))}

          <dl className="mt-8 grid border-t border-line font-mono text-sm sm:grid-cols-2 sm:gap-x-10">
            {t.about.facts.map(({ label, value }) => (
              <div key={label} className="flex justify-between gap-4 border-b border-line py-3">
                <dt className="text-muted">{label}</dt>
                <dd className="text-right">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
