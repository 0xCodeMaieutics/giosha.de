import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { ArrowUpRight, Calendar, Facebook, Instagram, Mail, Phone, WhatsApp } from "@/components/icons";
import { site } from "@/lib/site";
import photo from "@/public/giorgi.jpg";

const services = [
  {
    title: "Kandidatensuche",
    text: "Ich finde qualifizierte Fachkräfte außerhalb der EU – passend zu Ihrer Stelle, Ihrem Team und Ihren Anforderungen.",
  },
  {
    title: "Anerkennung & Visum",
    text: "Ich begleite die Anerkennung von Abschlüssen, die Arbeitserlaubnis und den Visumsantrag – Schritt für Schritt.",
  },
  {
    title: "Ankommen & Integration",
    text: "Unterstützung bei Einreise, Behördengängen und den ersten Wochen – damit aus einer Einstellung eine langfristige Zusammenarbeit wird.",
  },
];

const steps = [
  ["Kennenlernen", "Kurzes Gespräch: Welche Stelle, welches Profil, welcher Zeitrahmen?"],
  ["Auswahl", "Ich stelle Ihnen vorgeprüfte Kandidatinnen und Kandidaten vor – Sie entscheiden."],
  ["Verfahren", "Anerkennung, Arbeitserlaubnis und Visum – ich kümmere mich um den Papierkram."],
  ["Start", "Einreise, Anmeldung, erster Arbeitstag. Ich bleibe Ansprechpartner für beide Seiten."],
];

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <div>
          <p className="eyebrow">Personalvermittlung</p>
          <h1>{site.name}</h1>
          <p className="lead">
            Ich vermittle Fachkräfte aus Ländern außerhalb der EU und verbinde Unternehmen in Deutschland mit motivierten
            Talenten aus dem Ausland – unkompliziert, persönlich und zuverlässig.
          </p>
          <p className="muted">Standort: {site.city}, Deutschland</p>
          <div className="hero-actions">
            <a className="btn" href="#kontakt">
              Anfrage senden
            </a>
            <a className="btn ghost" href={site.calendly} target="_blank" rel="noopener noreferrer">
              12-Min-Gespräch buchen <ArrowUpRight />
            </a>
          </div>
        </div>
        <div className="portrait">
          <Image src={photo} alt={`Porträt von ${site.name}`} priority fill placeholder="blur" sizes="(max-width: 820px) 360px, 420px" />
        </div>
      </section>

      <section id="leistungen" className="wrap">
        <p className="eyebrow">Leistungen</p>
        <h2>Was ich für Sie tue</h2>
        <div className="grid">
          {services.map((s, i) => (
            <div key={s.title}>
              <span className="num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="ablauf" className="wrap">
        <p className="eyebrow">Ablauf</p>
        <h2>So läuft es ab</h2>
        <ol className="steps">
          {steps.map(([title, text], i) => (
            <li key={title}>
              <span className="step-num">{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="kontakt" className="wrap">
        <p className="eyebrow">Kontakt</p>
        <h2>Lassen Sie uns sprechen</h2>
        <div className="contact">
          <div>
            <p className="lead">
              Sie suchen Fachkräfte, haben eine Frage oder möchten einfach wissen, ob das für Ihr Unternehmen passt?
              Schreiben Sie mir – ich antworte in der Regel innerhalb von zwei Tagen.
            </p>
          </div>
          <div>
            <ContactForm />
            <p className="eyebrow" style={{ marginTop: 48 }}>Oder direkt erreichen</p>
            <ul className="links">
              <li>
                <a href={`mailto:${site.email}`}>
                  <span className="icon"><Mail /></span>
                  <span>{site.email}</span>
                </a>
              </li>
              <li>
                <a href={site.calendly} target="_blank" rel="noopener noreferrer">
                  <span className="icon"><Calendar /></span>
                  <span>12-Min-Gespräch buchen</span>
                </a>
              </li>
              <li>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                  <span className="icon"><WhatsApp /></span>
                  <span>WhatsApp Business</span>
                </a>
              </li>
              <li>
                <a href={site.phoneHref}>
                  <span className="icon"><Phone /></span>
                  <span>{site.phone}</span>
                </a>
              </li>
              {site.facebook.map((f) => (
                <li key={f.href}>
                  <a href={f.href} target="_blank" rel="noopener noreferrer">
                    <span className="icon"><Facebook /></span>
                    <span>{f.label}</span>
                  </a>
                </li>
              ))}
              <li>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                  <span className="icon"><Instagram /></span>
                  <span>@ggshraa</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
