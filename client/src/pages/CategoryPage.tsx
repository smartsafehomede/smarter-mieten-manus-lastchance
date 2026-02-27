import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Home as HomeIcon, Menu, X } from "lucide-react";
import { Link, useRoute } from "wouter";
import { useState } from "react";

interface Category {
  id: string;
  name: string;
  description: string;
  articles: Array<{
    id: string;
    title: string;
    excerpt: string;
    emoji: string;
    imageUrl: string;
  }>;
}

const categories: Record<string, Category> = {
  "tuerklingel-tests": {
    id: "tuerklingel-tests",
    name: "Türklingel Tests",
    description: "Die besten kabellosen Türklingeln für Mietwohnungen im Vergleich",
    articles: [
      {
        id: "die-5-besten-kabellosen-tuerklingeln",
        title: "Die 5 besten kabellosen Türklingeln für Mietwohnungen 2026",
        excerpt: "Vergleich der Top-Modelle mit Vor- und Nachteilen",
        emoji: "📹",
        imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663037657693/UsMiDyzMECJfMnRe.png"
      },
      {
        id: "ring-battery-plus-im-detail",
        title: "Ring Battery Plus im Detail: Die perfekte Klingel für Mieter?",
        excerpt: "Detaillierter Test und Bewertung der Ring Battery Plus",
        emoji: "🔴",
        imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663037657693/ZAMzbayMcjMwDZsi.png"
      }
    ]
  },
  "installations-tipps": {
    id: "installations-tipps",
    name: "Installation & Tipps",
    description: "Schritt-für-Schritt Anleitungen zur Installation und Nutzung",
    articles: [
      {
        id: "anleitung-tuerklingel-installation",
        title: "Anleitung: Eine kabellose Türklingel in 3 Minuten ohne Bohren installieren",
        excerpt: "Detaillierte Schritt-für-Schritt Anleitung für Anfänger",
        emoji: "🔧",
        imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663037657693/cHHRUSLXNHpaPYHu.png"
      }
    ]
  },
  "smart-home-mieter": {
    id: "smart-home-mieter",
    name: "Smart Home für Mieter",
    description: "Weitere smarte Lösungen für die Mietwohnung",
    articles: [
      {
        id: "smarte-tuerschloesser-mietwohnungen",
        title: "Smarte Türschlösser für Mietwohnungen. Diese 3 Modelle sind erlaubt",
        excerpt: "Welche smarten Schlösser sind mietrecht-konform?",
        emoji: "🔐",
        imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663037657693/TmXAIEfAfoxXtceK.png"
      }
    ]
  },
  "ratgeber-recht": {
    id: "ratgeber-recht",
    name: "Ratgeber & Recht",
    description: "Rechtliche Fragen und Sicherheitstipps für Mieter",
    articles: [
      {
        id: "ist-meine-mietwohnung-sicher",
        title: "Ist meine Mietwohnung sicher? 5 Schwachstellen, die jeder Mieter kennen sollte",
        excerpt: "Häufige Sicherheitslücken und wie man sie behebt",
        emoji: "🛡️",
        imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663037657693/sxJuTxWkCvLqQVQf.png"
      }
    ]
  }
};

export default function CategoryPage() {
  const [, params] = useRoute("/kategorien/:slug");
  const slug = params?.slug || "";
  const category = categories[slug];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!category) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 bg-white border-b border-border">
          <nav className="container flex items-center justify-between h-16">
            <Link href="/" className="text-primary font-bold">Smarter Mieten</Link>
          </nav>
        </header>
        <div className="container py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Kategorie nicht gefunden</h1>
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

      {/* Breadcrumb & Back Button */}
      <div className="container py-6">
        <Link href="/" className="flex items-center gap-2 text-primary hover:text-secondary mb-4">
          <ArrowLeft className="w-4 h-4" />
          Zurück zur Startseite
        </Link>
      </div>

      {/* Category Header */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white py-16">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{category.name}</h1>
          <p className="text-xl text-gray-200">{category.description}</p>
        </div>
      </section>

      {/* Articles */}
      <section className="container py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {category.articles.map((article) => (
            <Link key={article.id} href={`/artikel/${article.id}`}>
              <Card className="overflow-hidden cursor-pointer hover:shadow-lg transition h-full">
                <img src={article.imageUrl} alt={article.title} className="w-full h-40 object-cover" />
                <div className="p-4">
                  <h3 className="font-bold text-sm mb-2 line-clamp-2">{article.title}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">{article.excerpt}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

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
