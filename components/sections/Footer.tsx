import ExternalLink from "@/components/ui/ExternalLink";
import { person } from "@/data/portfolio";
import type { Content } from "@/data/content/types";

export default function Footer({ t }: { t: Content }) {
  return (
    <footer className="border-t border-line px-6 py-8 font-mono text-sm text-muted">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <p>
          <span className="text-accent">[ {t.footer} ]</span> © {new Date().getFullYear()} {person.name}
        </p>
        <div className="flex flex-wrap gap-x-6">
          <ExternalLink href={person.source} newTabLabel={t.ui.newTab}>
            {t.ui.sourceCode}
          </ExternalLink>
          <a href="#hero" className="link">
            {t.ui.backToTop} <span aria-hidden>↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
