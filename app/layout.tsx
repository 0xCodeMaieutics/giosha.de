import type { Metadata } from "next";
import { Titillium_Web } from "next/font/google";
import Link from "next/link";
import { site } from "@/lib/site";
import "./globals.css";

const sans = Titillium_Web({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL("https://gioshara.de"),
  title: `${site.name} · ${site.role}`,
  description:
    "Ich vermittle qualifizierte Fachkräfte aus Drittstaaten an Unternehmen in Deutschland – von der Suche bis zur Einreise.",
  openGraph: { images: ["/giorgi.jpg"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={sans.variable}>
      <body>
        <header className="wrap nav">
          <Link href="/" className="logo">
            {site.name}
          </Link>
          <nav>
            <Link href="/#leistungen">Leistungen</Link>
            <Link href="/#ablauf">Ablauf</Link>
            <Link href="/#kontakt">Kontakt</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="wrap footer">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span className="footer-links">
            <Link href="/impressum">Impressum</Link>
            <Link href="/datenschutz">Datenschutz</Link>
          </span>
        </footer>
      </body>
    </html>
  );
}
