import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import About from "@/components/sections/About";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Journey from "@/components/sections/Journey";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import { SITE_URL, person } from "@/data/portfolio";
import { SECTIONS, getContent, isLang, sectionNumber } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = getContent(lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    url: SITE_URL,
    image: `${SITE_URL}${person.photo}`,
    jobTitle: t.hero.role,
    description: t.meta.description,
    worksFor: [
      { "@type": "Organization", name: "Eletromidia" },
      { "@type": "Organization", name: "Creative AIx" },
    ],
    alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade Paulista" },
    address: { "@type": "PostalAddress", addressLocality: "Osasco", addressRegion: "SP", addressCountry: "BR" },
    sameAs: [person.linkedin, person.github],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a href="#main" className="skip-link">
        {t.ui.skipToContent}
      </a>
      <Navbar
        lang={lang}
        links={SECTIONS.map((id) => ({ id, number: sectionNumber(id), label: t.nav[id] }))}
        labels={{
          home: t.ui.home,
          menu: t.ui.openMenu,
          language: t.ui.language,
          theme: t.ui.toggleTheme,
        }}
      />
      <main id="main">
        <Hero t={t} />
        <About t={t} />
        <Experience t={t} />
        <Projects t={t} />
        <Skills t={t} />
        <Certifications t={t} />
        <Journey t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
