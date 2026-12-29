import { ArrowUpRight } from "lucide-react";
import Section from "@/components/ui/Section";
import { person } from "@/data/portfolio";
import type { Content } from "@/data/content/types";

export default function Contact({ t }: { t: Content }) {
  const channels = [
    { label: t.contact.email, value: person.email, href: `mailto:${person.email}` },
    { label: "LinkedIn", value: "gabriel-moraes-franco", href: person.linkedin },
    { label: "GitHub", value: person.handle, href: person.github },
  ];

  return (
    <Section id="contact" t={t}>
      <div className="grid gap-10 md:grid-cols-2">
        <div className="reveal">
          <h3 className="font-mono text-4xl font-bold sm:text-5xl">{t.contact.heading}</h3>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-soft">{t.contact.description}</p>
        </div>
        <ul className="reveal border-b border-line font-mono">
          {channels.map(({ label, value, href }) => {
            const external = !href.startsWith("mailto:");
            return (
              <li key={label}>
                <a
                  href={href}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  className="group flex items-center gap-4 border-t border-line py-5 transition-colors hover:bg-accent-soft hover:text-accent"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-muted">{label}</span>
                    <span className="block break-words">{value}</span>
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
      </div>
    </Section>
  );
}
