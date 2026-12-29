import { ArrowDown, MapPin } from "lucide-react";
import DecryptText from "@/components/DecryptText";
import MatrixRain from "@/components/MatrixRain";
import ExternalLink from "@/components/ui/ExternalLink";
import { person } from "@/data/portfolio";
import type { Content } from "@/data/content/types";

export default function Hero({ t }: { t: Content }) {
  const { hero, ui } = t;

  return (
    <section id="hero" className="cyber-grid relative flex min-h-svh items-center overflow-hidden px-6 pb-16 pt-24">
      <MatrixRain />

      <div className="relative mx-auto w-full max-w-6xl">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm text-accent">
          <span aria-hidden className="pulse-dot" />
          {hero.status}
          <span className="text-muted">{"// "}{hero.identity}</span>
        </p>

        <p aria-hidden className="mt-8 font-mono text-sm text-muted">
          <span className="text-accent">root@bielmfranco</span>:~$ ./decrypt <span className="inline-block">--target=identity</span>
        </p>

        <h1
          aria-label={person.name}
          className="mt-3 font-mono text-[clamp(2.5rem,10vw,6.5rem)] font-black uppercase leading-none tracking-tighter"
        >
          <DecryptText text={person.firstName} />
          <br />
          <span className="text-accent">
            <DecryptText text={person.middleName} delay={180} />
          </span>{" "}
          <DecryptText text={person.lastName} delay={360} />
        </h1>

        <p className="mt-6 font-mono text-base sm:text-xl">
          {hero.role}
          <span className="block text-muted sm:inline">
            <span aria-hidden className="hidden text-accent sm:inline">{" :: "}</span>
            {hero.affiliation}
          </span>
        </p>

        <p className="mt-5 max-w-xl text-lg leading-relaxed text-soft">{hero.summary}</p>

        <p className="mt-5 flex items-center gap-2 font-mono text-sm text-muted">
          <MapPin aria-hidden className="size-4 text-accent" />
          {hero.location}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href="#projects" className="btn btn-primary">
            {hero.projectsCta}
            <ArrowDown aria-hidden className="size-4" />
          </a>
          <a href="#contact" className="btn bg-background">
            {hero.contactCta}
          </a>
          <div className="flex gap-5">
            <ExternalLink href={person.linkedin} newTabLabel={ui.newTab}>
              LinkedIn
            </ExternalLink>
            <ExternalLink href={person.github} newTabLabel={ui.newTab}>
              GitHub
            </ExternalLink>
          </div>
        </div>

        <p aria-hidden className="mt-12 font-mono text-sm text-muted">
          <span className="text-accent">root@bielmfranco</span>:~$
          <span className="cursor" />
        </p>
      </div>
    </section>
  );
}
