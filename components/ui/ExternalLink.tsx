import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

/** Link para fora do site: nova aba, aviso para leitor de tela e seta. */
export default function ExternalLink({
  href,
  newTabLabel,
  className = "link",
  arrow = true,
  children,
}: {
  href: string;
  newTabLabel: string;
  className?: string;
  arrow?: boolean;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`group ${className}`}>
      {children}
      <span className="sr-only"> ({newTabLabel})</span>
      {arrow && (
        <ArrowUpRight
          aria-hidden
          className="size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </a>
  );
}
