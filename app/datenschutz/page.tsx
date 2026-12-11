import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Datenschutz · Giorgi Sharashenidze", robots: { index: false } };

export default function Datenschutz() {
  return (
    <section className="wrap legal">
      <h1>Datenschutz</h1>

      <h2>Verantwortlicher</h2>
      <p>
        {site.name}, {site.address.slice(0, 2).join(", ")}
        <br />
        E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>

      <h2>Hosting & Server-Logs</h2>
      <p>
        Beim Aufruf dieser Website werden technisch notwendige Daten (z. B. IP-Adresse, Zeitpunkt, aufgerufene Seite)
        vom Hosting-Anbieter verarbeitet, um die Seite sicher bereitzustellen (Art. 6 Abs. 1 lit. f DSGVO). Es werden
        keine Tracking- oder Analyse-Cookies eingesetzt.
      </p>

      <h2>Kontaktformular</h2>
      <p>
        Wenn Sie das Kontaktformular nutzen, werden Name, E-Mail-Adresse und Nachricht zur Bearbeitung Ihrer Anfrage
        verarbeitet (Art. 6 Abs. 1 lit. b und f DSGVO). Der Versand erfolgt über den E-Mail-Dienst Resend (Resend,
        Inc., USA). Die Daten werden gelöscht, sobald Ihre Anfrage abschließend bearbeitet ist und keine gesetzlichen
        Aufbewahrungspflichten entgegenstehen.
      </p>

      <h2>Externe Dienste</h2>
      <p>
        Diese Seite verlinkt auf Calendly, WhatsApp, Facebook und Instagram. Daten werden erst übertragen, wenn Sie
        einen dieser Links anklicken; dann gelten die Datenschutzbestimmungen des jeweiligen Anbieters.
      </p>

      <h2>Ihre Rechte</h2>
      <p>
        Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit
        und Widerspruch sowie das Recht auf Beschwerde bei einer Datenschutz-Aufsichtsbehörde (z. B. dem
        Landesbeauftragten für Datenschutz Baden-Württemberg).
      </p>
    </section>
  );
}
