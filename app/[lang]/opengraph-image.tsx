import { ImageResponse } from "next/og";
import { person } from "@/data/portfolio";
import { LANG_CODES, getContent, isLang } from "@/lib/i18n";

export const alt = `${person.name} | Operations Analyst & Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return LANG_CODES.map((lang) => ({ lang }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getContent(isLang(lang) ? lang : "pt");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#050807",
          backgroundImage:
            "linear-gradient(rgba(0,255,65,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,65,0.07) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          color: "#d4f5d4",
          fontSize: 30,
        }}
      >
        <div style={{ display: "flex", color: "#6fae76" }}>root@bielmfranco:~$ whoami</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 108, lineHeight: 1, textTransform: "uppercase" }}>
            {person.firstName}
          </div>
          <div style={{ display: "flex", fontSize: 108, lineHeight: 1.05, textTransform: "uppercase" }}>
            <span style={{ color: "#00ff41", marginRight: 30 }}>{person.middleName}</span>
            <span>{person.lastName}</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", color: "#00ff41", fontSize: 38 }}>{t.hero.role}</div>
          <div style={{ display: "flex", marginTop: 8 }}>{t.hero.affiliation}</div>
        </div>
      </div>
    ),
    size,
  );
}
