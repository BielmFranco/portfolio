import type { ReactNode } from "react";
import type { Content, SectionId } from "@/data/content/types";
import { sectionNumber } from "@/lib/i18n";

export default function Section({ id, t, children }: { id: SectionId; t: Content; children: ReactNode }) {
  const { title, cmd } = t.sections[id];
  const headingId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={headingId} className="scroll-mt-14 px-6 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <header className="reveal mb-10 font-mono">
          <div className="flex items-center gap-3">
            <span aria-hidden className="text-sm text-accent">
              [{sectionNumber(id)}]
            </span>
            <h2 id={headingId} className="text-2xl font-bold uppercase tracking-wide sm:text-3xl">
              {title}
            </h2>
            <span aria-hidden className="h-px flex-1 bg-linear-to-r from-accent to-transparent" />
          </div>
          <p aria-hidden className="mt-2 text-sm text-muted">
            <span className="text-accent">$</span> {cmd}
          </p>
        </header>
        {children}
      </div>
    </section>
  );
}
