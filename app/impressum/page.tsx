import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Impressum · Giorgi Sharashenidze", robots: { index: false } };

export default function Impressum() {
  return (
    <section className="wrap legal">
      <h1>Impressum</h1>

      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        {site.name}
        <br />
        {site.role}
        <br />
        {site.address.map((l) => (
          <span key={l}>
            {l}
            <br />
          </span>
        ))}
      </p>

      <h2>Kontakt</h2>
      <p>
        Telefon: <a href={site.phoneHref}>{site.phone}</a>
        <br />
        WhatsApp: <a href={site.whatsapp}>{site.whatsappLabel}</a>
        <br />
        E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>

      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>
        {site.name}
        <br />
        {site.address.slice(0, 2).join(", ")}
      </p>

      <h2>Verbraucherstreitbeilegung</h2>
      <p>
        Ich bin nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
        teilzunehmen.
      </p>

      <h2>Haftung für Inhalte und Links</h2>
      <p>
        Die Inhalte dieser Seite wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und
        Aktualität kann ich jedoch keine Gewähr übernehmen. Für Inhalte externer Links sind ausschließlich deren
        Betreiber verantwortlich; zum Zeitpunkt der Verlinkung waren keine Rechtsverstöße erkennbar.
      </p>
    </section>
  );
}
