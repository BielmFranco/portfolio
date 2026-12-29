import { ArrowUpRight } from "lucide-react";
import Section from "@/components/ui/Section";
import { person } from "@/data/portfolio";
import type { Content } from "@/data/content/types";

export default function Contact({ t }: { t: Content }) {
  const channels = [
    { label: t.contact.email, value: person.email, href: `mailto:${person.email}` },
    { label: "GitHub", value: person.handle, href: person.github },
    { label: "LinkedIn", value: "gabriel-moraes-franco", href: person.linkedin },
  ];

  return (
    <Section id="contact" t={t}>
      <ul className="grid grid-cols-1 gap-5 font-mono lg:grid-cols-[1.35fr_1fr_1fr]">
        {channels.map(({ label, value, href }) => {
          const external = !href.startsWith("mailto:");
          return (
            <li key={label} className="reveal">
              <a
                href={href}
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                className="hud group flex h-full items-center gap-2 p-4 hover:text-accent sm:gap-4 sm:p-6"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-muted">{label}</span>
                  <span className="mt-1 block break-words text-sm tracking-tight sm:text-base sm:tracking-normal">{value}</span>
                  {external && <span className="sr-only"> ({t.ui.newTab})</span>}
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="size-5 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
