import { Button } from "@/components/ui/button";
import { ArrowLeft, Home as HomeIcon, Menu, X } from "lucide-react";
import { Link, useRoute } from "wouter";
import { useState } from "react";

const pages = {
  impressum: {
    title: "Impressum",
    content: `
      <h2>Impressum</h2>
      <p><strong>Angaben gemäß § 5 TMG</strong></p>
      
      <p><strong>Verantwortlich für den Inhalt:</strong></p>
      <p>
        Smarter Mieten<br/>
        [Ihr Name]<br/>
        [Ihre Adresse]<br/>
        [Ihre Stadt, PLZ]<br/>
        Deutschland
      </p>
      
      <p><strong>Kontaktinformationen:</strong></p>
      <p>
        E-Mail: info@smarter-mieten.de<br/>
        Telefon: [Ihre Telefonnummer]
      </p>
      
      <p><strong>Verantwortlich für journalistisch-redaktionelle Inhalte gemäß § 55 Abs. 2 RStV:</strong></p>
      <p>[Ihr Name]</p>
      
      <h3>Haftungsausschluss</h3>
      <p>
        Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität 
        der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene 
        Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich.
      </p>
    `
  },
  datenschutz: {
    title: "Datenschutzerklärung",
    content: `
      <h2>Datenschutzerklärung</h2>
      <p><strong>Geltungsbereich</strong></p>
      <p>
        Diese Datenschutzerklärung klärt Nutzer über die Art, den Umfang und Zwecke der Erhebung und Verwendung 
        personenbezogener Daten durch den Websitebetreiber auf.
      </p>
      
      <h3>Erfassung von Zugriffsdaten</h3>
      <p>
        Wir erfassen Daten über Zugriffe auf die Website (sogenannte Serverlogfiles). Die Serverlogfiles enthalten die Adresse 
        (URL) der aufgerufenen Webseite, Browser, Betriebssystem, die Referrer-URL und die IP-Adresse des Zugreifenden.
      </p>
      
      <h3>Cookies</h3>
      <p>
        Die Website verwendet Cookies. Dabei handelt es sich um kleine Dateien, die mit Hilfe des Browsers auf Ihrem Endgerät 
        abgelegt werden. Sie richten keinen Schaden an.
      </p>
      
      <h3>Newsletter</h3>
      <p>
        Wenn Sie sich zu unserem Newsletter anmelden, werden Ihre E-Mail-Adresse und weitere Daten gespeichert. 
        Sie können sich jederzeit abmelden.
      </p>
      
      <h3>Kontakt</h3>
      <p>
        Bei Fragen zum Datenschutz kontaktieren Sie uns unter: info@smarter-mieten.de
      </p>
    `
  },
  "uber-uns": {
    title: "Über uns",
    content: `
      <h2>Über Smarter Mieten</h2>
      <p>
        Willkommen bei Smarter Mieten – Ihrem Ratgeber für intelligente Technologie in der Mietwohnung!
      </p>
      
      <h3>Unsere Mission</h3>
      <p>
        Wir helfen Mietern, ihre Wohnungen mit smarter Technologie sicherer, komfortabler und moderner zu gestalten – 
        ohne dabei Mietrecht zu verletzen oder teure Umbauten vorzunehmen.
      </p>
      
      <h3>Wer wir sind</h3>
      <p>
        Smarter Mieten wurde gegründet, um ehrliche, unabhängige Bewertungen und Anleitungen für Smart-Home-Produkte 
        speziell für Mietwohnungen zu bieten. Wir testen alle Produkte selbst und geben nur Empfehlungen, die wir 
        wirklich für gut befinden.
      </p>
      
      <h3>Warum uns vertrauen?</h3>
      <ul>
        <li>✓ Unabhängige Tests und ehrliche Bewertungen</li>
        <li>✓ Fokus auf mietrecht-konforme Lösungen</li>
        <li>✓ Praktische Anleitungen und Tipps</li>
        <li>✓ Keine versteckten Provisionen</li>
      </ul>
    `
  },
  kontakt: {
    title: "Kontakt",
    content: `
      <h2>Kontakt</h2>
      <p>
        Haben Sie Fragen, Anregungen oder möchten Sie mit uns zusammenarbeiten? Wir freuen uns auf Ihre Nachricht!
      </p>
      
      <h3>Kontaktformular</h3>
      <p>
        <strong>Name:</strong><br/>
        <input type="text" style="width: 100%; padding: 8px; margin-bottom: 12px;" />
      </p>
      
      <p>
        <strong>E-Mail:</strong><br/>
        <input type="email" style="width: 100%; padding: 8px; margin-bottom: 12px;" />
      </p>
      
      <p>
        <strong>Nachricht:</strong><br/>
        <textarea style="width: 100%; padding: 8px; height: 150px; margin-bottom: 12px;"></textarea>
      </p>
      
      <button style="background-color: #1e40af; color: white; padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer;">
        Nachricht senden
      </button>
      
      <h3>Direkte Kontaktmöglichkeiten</h3>
      <p>
        <strong>E-Mail:</strong> info@smarter-mieten.de<br/>
        <strong>Telefon:</strong> [Ihre Telefonnummer]
      </p>
    `
  },
  disclaimer: {
    title: "Disclaimer",
    content: `
      <h2>Disclaimer</h2>
      <p><strong>Haftung für Inhalte</strong></p>
      <p>
        Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und 
        Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.
      </p>
      
      <p><strong>Affiliate-Links</strong></p>
      <p>
        Diese Website enthält Affiliate-Links zu Amazon. Wenn Sie über diese Links etwas kaufen, erhalten wir eine 
        kleine Provision. Dies hat keine Auswirkungen auf den Preis für Sie. Wir empfehlen nur Produkte, die wir 
        selbst für gut befinden.
      </p>
      
      <p><strong>Externe Links</strong></p>
      <p>
        Unsere Website enthält Links zu externen Websites. Für den Inhalt dieser externen Seiten sind wir nicht verantwortlich.
      </p>
      
      <p><strong>Urheberrecht</strong></p>
      <p>
        Die auf dieser Website veröffentlichten Inhalte und Werke unterliegen dem deutschen Urheberrecht. 
        Jede Art der Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen 
        des Urheberrechtes bedarf der schriftlichen Zustimmung des Autors oder Schöpfers.
      </p>
    `
  }
};

export default function LegalPage() {
  const [, params] = useRoute("/:page");
  const page = params?.page || "impressum";
  const content = pages[page as keyof typeof pages];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!content) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 bg-white border-b border-border">
          <nav className="container flex items-center justify-between h-16">
            <Link href="/" className="text-primary font-bold">Smarter Mieten</Link>
          </nav>
        </header>
        <div className="container py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Seite nicht gefunden</h1>
          <Link href="/"><Button>Zurück zur Startseite</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-primary border-b border-border">
        <nav className="container flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <HomeIcon className="w-8 h-8 text-accent" />
            <h1 className="font-bold text-lg text-white">Smarter Mieten</h1>
          </Link>
          <ul className="hidden md:flex items-center gap-8">
            <li><Link href="/kategorien/tuerklingel-tests" className="text-sm text-white hover:text-accent transition">Türklingel Tests</Link></li>
            <li><Link href="/kategorien/installations-tipps" className="text-sm text-white hover:text-accent transition">Installations Tipps</Link></li>
            <li><Link href="/kategorien/smart-home-mieter" className="text-sm text-white hover:text-accent transition">Smart Home</Link></li>
            <li><Link href="/kategorien/ratgeber-recht" className="text-sm text-white hover:text-accent transition">Ratgeber</Link></li>
          </ul>
          
          {/* Burger Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-primary border-t border-border">
            <ul className="container py-4 space-y-3">
              <li><Link href="/kategorien/tuerklingel-tests" className="block text-sm text-white hover:text-accent transition py-2" onClick={() => setMobileMenuOpen(false)}>Türklingel Tests</Link></li>
              <li><Link href="/kategorien/installations-tipps" className="block text-sm text-white hover:text-accent transition py-2" onClick={() => setMobileMenuOpen(false)}>Installations Tipps</Link></li>
              <li><Link href="/kategorien/smart-home-mieter" className="block text-sm text-white hover:text-accent transition py-2" onClick={() => setMobileMenuOpen(false)}>Smart Home</Link></li>
              <li><Link href="/kategorien/ratgeber-recht" className="block text-sm text-white hover:text-accent transition py-2" onClick={() => setMobileMenuOpen(false)}>Ratgeber</Link></li>
            </ul>
          </div>
        )}
      </header>

      {/* Back Button */}
      <div className="container py-6">
        <Link href="/" className="flex items-center gap-2 text-primary hover:text-secondary">
          <ArrowLeft className="w-4 h-4" />
          Zurück zur Startseite
        </Link>
      </div>

      {/* Content */}
      <article className="container py-12 max-w-3xl">
        <h1 className="text-4xl font-bold mb-8">{content.title}</h1>
        <div 
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: content.content }}
        />
      </article>

      {/* Footer */}
      <footer className="bg-primary text-white py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h5 className="font-bold mb-4">Kategorien</h5>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><Link href="/kategorien/tuerklingel-tests">Türklingel Tests</Link></li>
                <li><Link href="/kategorien/installations-tipps">Installations Tipps</Link></li>
                <li><Link href="/kategorien/smart-home-mieter">Smart Home</Link></li>
                <li><Link href="/kategorien/ratgeber-recht">Ratgeber</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-4">Über uns</h5>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><Link href="/uber-uns">Über Smarter Mieten</Link></li>
                <li><Link href="/kontakt">Kontakt</Link></li>
                <li><Link href="/disclaimer">Disclaimer</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-4">Rechtliches</h5>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><Link href="/impressum">Impressum</Link></li>
                <li><Link href="/datenschutz">Datenschutz</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8">
            <div className="text-center mb-6">
              <p className="text-sm text-gray-300 italic">Dein Ratgeber für Smart Home in der Mietwohnung</p>
            </div>
            <div className="text-center text-sm text-gray-400">
              <p>&copy; 2026 Smarter Mieten. Alle Rechte vorbehalten.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
