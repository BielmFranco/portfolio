import ExternalLink from "@/components/ui/ExternalLink";
import Section from "@/components/ui/Section";
import { certifications, person } from "@/data/portfolio";
import type { Content } from "@/data/content/types";

export default function Certifications({ t }: { t: Content }) {
  return (
    <Section id="certifications" t={t}>
      <dl className="border-b border-line">
        {certifications.map(({ issuer, items }) => (
          <div key={issuer} className="reveal grid gap-3 border-t border-line py-5 md:grid-cols-[13rem_1fr] md:gap-8">
            <dt className="font-mono text-sm font-bold text-accent">{issuer}</dt>
            <dd>
              <ul className="grid gap-3">
                {items.map(({ title, credential, recent }) => (
                  <li key={title}>
                    {title}
                    {recent && (
                      <span className="ml-3 border border-line px-1.5 py-0.5 font-mono text-xs text-accent">
                        {t.ui.recent}
                      </span>
                    )}
                    {credential && (
                      <span className="mt-1 block break-all font-mono text-xs text-muted">
                        {t.ui.credentialId} {credential}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
      <ExternalLink href={person.linkedinCerts} newTabLabel={t.ui.newTab} className="link mt-6">
        {t.ui.verifyOnLinkedin}
      </ExternalLink>
    </Section>
  );
}
