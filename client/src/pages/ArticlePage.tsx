import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, ThumbsUp, Share2, Home as HomeIcon, Menu, X } from "lucide-react";
import { Link, useRoute } from "wouter";
import { useState } from "react";

interface Article {
  id: string;
  title: string;
  category: string;
  categoryName: string;
  excerpt: string;
  emoji: string;
  readTime: number;
  imageUrl: string;
}

const articles: Record<string, Article> = {
  "die-5-besten-kabellosen-tuerklingeln": {
    id: "die-5-besten-kabellosen-tuerklingeln",
    title: "Die 5 besten kabellosen Türklingeln für Mietwohnungen 2026",
    category: "tuerklingel-tests",
    categoryName: "Türklingel Tests",
    excerpt: "Vergleich der Top-Modelle mit Vor- und Nachteilen",
    emoji: "📹",
    readTime: 8,
    imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663037657693/UsMiDyzMECJfMnRe.png"
  },
  "ring-battery-plus-im-detail": {
    id: "ring-battery-plus-im-detail",
    title: "Ring Battery Plus im Detail: Die perfekte Klingel für Mieter?",
    category: "tuerklingel-tests",
    categoryName: "Türklingel Tests",
    excerpt: "Detaillierter Test und Bewertung der Ring Battery Plus",
    emoji: "🔴",
    readTime: 6,
    imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663037657693/ZAMzbayMcjMwDZsi.png"
  },
  "anleitung-tuerklingel-installation": {
    id: "anleitung-tuerklingel-installation",
    title: "Anleitung: Eine kabellose Türklingel in 3 Minuten ohne Bohren installieren",
    category: "installations-tipps",
    categoryName: "Installation & Tipps",
    excerpt: "Detaillierte Schritt-für-Schritt Anleitung für Anfänger",
    emoji: "🔧",
    readTime: 12,
    imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663037657693/cHHRUSLXNHpaPYHu.png"
  },
  "smarte-tuerschloesser-mietwohnungen": {
    id: "smarte-tuerschloesser-mietwohnungen",
    title: "Smarte Türschlösser für Mietwohnungen. Diese 3 Modelle sind erlaubt",
    category: "smart-home-mieter",
    categoryName: "Smart Home für Mieter",
    excerpt: "Welche smarten Schlösser sind mietrecht-konform?",
    emoji: "🔐",
    readTime: 7,
    imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663037657693/TmXAIEfAfoxXtceK.png"
  },
  "ist-meine-mietwohnung-sicher": {
    id: "ist-meine-mietwohnung-sicher",
    title: "Ist meine Mietwohnung sicher? 5 Schwachstellen, die jeder Mieter kennen sollte",
    category: "ratgeber-recht",
    categoryName: "Ratgeber & Recht",
    excerpt: "Häufige Sicherheitslücken und wie man sie behebt",
    emoji: "🛡️",
    readTime: 6,
    imageUrl: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663037657693/sxJuTxWkCvLqQVQf.png"
  }
};

export default function ArticlePage() {
  const [, params] = useRoute("/artikel/:slug");
  const slug = params?.slug || "";
  const article = articles[slug];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!article) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 bg-white border-b border-border">
          <nav className="container flex items-center justify-between h-16">
            <Link href="/" className="text-primary font-bold">Smarter Mieten</Link>
          </nav>
        </header>
        <div className="container py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Artikel nicht gefunden</h1>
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

      {/* Breadcrumb */}
      <div className="container py-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <Link href="/" className="hover:text-primary">Startseite</Link>
          <span>/</span>
          <Link href={`/kategorien/${article.category}`} className="hover:text-primary">{article.categoryName}</Link>
          <span>/</span>
          <span className="text-foreground">{article.title.substring(0, 30)}...</span>
        </div>
      </div>

      {/* Article Header */}
      <article className="container py-12">
        <div className="max-w-3xl mx-auto">
          {/* Featured Image */}
          <img src={article.imageUrl} alt={article.title} className="w-full h-96 object-cover rounded-lg mb-8" />

          {/* Article Meta */}
          <div className="mb-8">
            <span className="inline-block bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-medium mb-4">
              {article.categoryName}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{article.title}</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>📅 15. Februar 2026</span>
              <span>⏱️ {article.readTime} Min. Lesezeit</span>
              <span>👤 Redaktion</span>
            </div>
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              {article.excerpt}
            </p>

            {article.id === "anleitung-tuerklingel-installation" ? (
              <>
                <h2 className="text-2xl font-bold mt-8 mb-4">Inhaltsverzeichnis</h2>
                <ul className="space-y-2 mb-8">
                  <li><a href="#intro" className="text-primary hover:underline">Einleitung</a></li>
                  <li><a href="#checkliste" className="text-primary hover:underline">Was du brauchst</a></li>
                  <li><a href="#montageort" className="text-primary hover:underline">Schritt 1: Montageort wählen</a></li>
                  <li><a href="#oberflaeche" className="text-primary hover:underline">Schritt 2: Oberfläche vorbereiten</a></li>
                  <li><a href="#befestigung" className="text-primary hover:underline">Schritt 3: Türklingel befestigen</a></li>
                  <li><a href="#inbetriebnahme" className="text-primary hover:underline">Schritt 4: App-Verbindung</a></li>
                  <li><a href="#probleme" className="text-primary hover:underline">Häufige Probleme</a></li>
                  <li><a href="#alternativen" className="text-primary hover:underline">Alternative Befestigungsmethoden</a></li>
                  <li><a href="#mieter" className="text-primary hover:underline">Tipps für Mieter</a></li>
                  <li><a href="#zusammenfassung" className="text-primary hover:underline">Zusammenfassung</a></li>
                  <li><a href="#faq" className="text-primary hover:underline">FAQ</a></li>
                  <li><a href="#fazit" className="text-primary hover:underline">Fazit</a></li>
                </ul>
              </>
            ) : article.id === "ring-battery-plus-im-detail" ? (
              <>
                <h2 className="text-2xl font-bold mt-8 mb-4">Inhaltsverzeichnis</h2>
                <ul className="space-y-2 mb-8">
                  <li><a href="#ueberblick" className="text-primary hover:underline">Überblick: Was kann die Ring Battery Plus?</a></li>
                  <li><a href="#montage-miete" className="text-primary hover:underline">Montage in der Mietwohnung</a></li>
                  <li><a href="#akku-wlan" className="text-primary hover:underline">Akku und WLAN-Verbindung</a></li>
                  <li><a href="#app-datenschutz" className="text-primary hover:underline">App, Funktionen und Datenschutz</a></li>
                  <li><a href="#checkliste" className="text-primary hover:underline">Checkliste: Für wen ist sie geeignet?</a></li>
                  <li><a href="#faq" className="text-primary hover:underline">FAQ</a></li>
                </ul>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-bold mt-8 mb-4">Inhaltsverzeichnis</h2>
                <ul className="space-y-2 mb-8">
                  <li><a href="#intro" className="text-primary hover:underline">Einleitung</a></li>
                  <li><a href="#top5" className="text-primary hover:underline">Die 5 besten Modelle</a></li>
                  <li><a href="#tapo" className="text-primary hover:underline">Tapo D235 – Premium-Wahl</a></li>
                  <li><a href="#xtu" className="text-primary hover:underline">XTU J7 – Bestes Preis-Leistungs-Verhältnis</a></li>
                  <li><a href="#iegeek" className="text-primary hover:underline">ieGeek 2K – Beste Alternative</a></li>
                  <li><a href="#ring" className="text-primary hover:underline">Ring Battery Plus – Premium-Option</a></li>
                  <li><a href="#boifun" className="text-primary hover:underline">BOIFUN 2K 5MP – Budget-Option</a></li>
                  <li><a href="#vergleich" className="text-primary hover:underline">Vergleichstabelle</a></li>
                  <li><a href="#kaufleitfaden" className="text-primary hover:underline">Kaufleitfaden</a></li>
                  <li><a href="#faq" className="text-primary hover:underline">FAQ</a></li>
                  <li><a href="#fazit" className="text-primary hover:underline">Fazit</a></li>
                </ul>
              </>
            )}

            {article.id === "anleitung-tuerklingel-installation" ? (
              <>
                <h2 id="inhaltsverzeichnis" className="text-2xl font-bold mt-8 mb-4">Inhaltsverzeichnis</h2>
                <ul className="space-y-1 mt-2">
                  <li><a href="#intro" className="text-primary hover:underline">Einleitung</a></li>
                  <li><a href="#checkliste" className="text-primary hover:underline">Was du brauchst</a></li>
                  <li><a href="#montageort" className="text-primary hover:underline">Schritt 1: Montageort wählen</a></li>
                  <li><a href="#oberflaeche" className="text-primary hover:underline">Schritt 2: Oberfläche vorbereiten</a></li>
                  <li><a href="#befestigung" className="text-primary hover:underline">Schritt 3: Türklingel befestigen</a></li>
                  <li><a href="#app" className="text-primary hover:underline">Schritt 4: App-Verbindung</a></li>
                  <li><a href="#probleme" className="text-primary hover:underline">Häufige Probleme</a></li>
                  <li><a href="#alternativen" className="text-primary hover:underline">Alternative Befestigungsmethoden</a></li>
                  <li><a href="#tipps" className="text-primary hover:underline">Tipps für Mieter</a></li>
                  <li><a href="#zusammenfassung" className="text-primary hover:underline">Zusammenfassung</a></li>
                  <li><a href="#faq" className="text-primary hover:underline">FAQ</a></li>
                  <li><a href="#fazit" className="text-primary hover:underline">Fazit</a></li>
                </ul>

                <h2 id="intro" className="text-2xl font-bold mt-8 mb-4">Einleitung</h2>
                <p>
                  Du möchtest deine Mietwohnung sicherer machen, aber Bohren kommt für dich nicht in Frage? Kein Problem! Moderne kabellose Videotürklingeln lassen sich ohne Bohren installieren – und das in weniger als 5 Minuten. In dieser Anleitung zeigen wir dir Schritt für Schritt, wie du deine neue Türklingel richtig anbringst und was du dabei beachten solltest.
                </p>
                <p className="mt-4">
                  <strong>Gute Nachricht:</strong> Alle modernen kabellosen Videotürklingeln (wie Tapo D235, Ring Battery Plus, Blink Video Doorbell) werden mit einem Klebeband-Set geliefert. Du brauchst also nichts zusätzlich zu kaufen – es sei denn, du möchtest eine alternative Befestigungsmethode nutzen.
                </p>

                <h2 id="checkliste" className="text-2xl font-bold mt-8 mb-4">Was du brauchst (Checkliste)</h2>
                <ul className="list-disc list-inside space-y-1 mt-2">
                  <li>Deine neue kabellose Videotürklingel</li>
                  <li>Das mitgelieferte doppelseitige Klebeband oder die selbsthaftende Halterung</li>
                  <li>Ein weiches Tuch oder Schwamm</li>
                  <li>Isopropylalkohol oder Essigwasser (zur Oberflächenreinigung)</li>
                  <li>Optional: Föhn (zum Erweichen des Klebers beim Entfernen)</li>
                  <li>Optional: Smartphone mit der Hersteller-App (z.B. Tapo, Ring, Blink)</li>
                </ul>

                <h2 id="montageort" className="text-2xl font-bold mt-8 mb-4">Schritt 1: Den richtigen Montageort wählen</h2>
                <p>Bevor du deine Türklingel anbringst, überlege dir gut, wo sie am besten platziert sein sollte:</p>
                <p className="mt-4"><strong>Ideale Platzierung:</strong></p>
                <ul className="list-disc list-inside space-y-1 mt-2">
                  <li><strong>Augenhöhe oder leicht darunter</strong> – So erfasst die Kamera Gesichter von Besuchern optimal</li>
                  <li><strong>Neben der Tür, nicht auf der Tür selbst</strong> – Türklingeln auf der Tür können beschädigt werden, wenn die Tür zuschlägt</li>
                  <li><strong>Geschützt vor direkter Sonneneinstrahlung</strong> – Zu viel Sonne kann die Kamera blenden und den Akku schneller entleeren</li>
                  <li><strong>Mit freier Sichtlinie</strong> – Stelle sicher, dass nichts die Kamera verdeckt (Pflanzen, Deko, etc.)</li>
                  <li><strong>Nicht zu tief</strong> – Mindestens 1,5 Meter Höhe, um Vandalismus zu vermeiden</li>
                </ul>
                <p className="mt-4"><strong>Wichtig für Mieter:</strong> Wähle eine Stelle, die du später <strong>rückstandslos entfernen</strong> kannst. Ideal sind glatte Oberflächen wie Kunststoff-Türrahmen oder Metall-Türrahmen. Auf rauen Oberflächen (wie Putz oder Stein) hält das Klebeband weniger gut.</p>

                <h2 id="oberflaeche" className="text-2xl font-bold mt-8 mb-4">Schritt 2: Die Oberfläche vorbereiten (Das ist der wichtigste Schritt!)</h2>
                <p>Die Oberflächenvorbereitung entscheidet über den Erfolg oder Misserfolg deiner Installation. Nimm dir hier Zeit!</p>
                <p className="mt-4"><strong>Oberflächentyp prüfen:</strong></p>
                <ul className="list-disc list-inside space-y-1 mt-2">
                  <li>Glatte Kunststoff- oder Metalloberflächen? ✓ Ideal</li>
                  <li>Raue Oberflächen (Putz, Stein, Beton)? ⚠ Schwieriger – das Klebeband hält weniger gut</li>
                  <li>Lackierte oder versiegelte Oberflächen? ✓ Gut</li>
                  <li>Feuchte oder nasse Oberflächen? ✗ Nicht geeignet – warte, bis sie trocken sind</li>
                </ul>
                <p className="mt-4"><strong>Oberflächenreinigung (sehr wichtig!):</strong></p>
                <ol className="list-decimal list-inside space-y-1 mt-2">
                  <li>Wische die Stelle gründlich mit einem weichen, trockenen Tuch ab</li>
                  <li>Entferne Staub, Schmutz und Spinnweben</li>
                  <li>Bei hartnäckigem Schmutz: Verwende Isopropylalkohol oder Essigwasser</li>
                  <li>Lasse die Oberfläche <strong>vollständig trocknen</strong> (mindestens 5 Minuten)</li>
                </ol>
                <p className="mt-4"><strong>Oberflächenraue prüfen:</strong> Fahre mit deiner Hand über die Stelle – sie sollte sich glatt anfühlen. Raue Stellen können die Haftung des Klebers beeinträchtigen.</p>
                <p className="mt-4"><strong>Profi-Tipp:</strong> Je glatter die Oberfläche, desto besser hält das Klebeband. Wenn deine Türrahmen sehr rau sind, solltest du eine alternative Befestigungsmethode in Betracht ziehen.</p>

                <h2 id="befestigung" className="text-2xl font-bold mt-8 mb-4">Schritt 3: Die Türklingel positionieren und befestigen</h2>
                <p className="mt-4"><strong>Mit dem mitgelieferten Klebeband:</strong></p>
                <ol className="list-decimal list-inside space-y-2 mt-2">
                  <li><strong>Schablone verwenden (falls vorhanden):</strong> Viele Hersteller liefern eine Montageschablone mit. Klebe die Schablone an die geplante Position. Dies hilft dir, die Türklingel gerade auszurichten.</li>
                  <li><strong>Klebeband anbringen:</strong> Entferne die erste Schutzfolie des doppelseitigen Klebestreifens. Klebe das Klebeband auf die Rückseite der Türklingel. Drücke es fest an (mindestens 30 Sekunden).</li>
                  <li><strong>Türklingel an die Wand kleben:</strong> Entferne die zweite Schutzfolie. Positioniere die Türklingel an der vorgesehenen Stelle. Drücke sie fest gegen die Wand (mindestens 1 Minute lang mit Druck). Halte sie gerade – nutze eine Wasserwaage, wenn nötig.</li>
                  <li><strong>Wartezeit einhalten:</strong> Lasse die Türklingel <strong>mindestens 24 Stunden</strong> ruhen, bevor du sie bewegst. In dieser Zeit entwickelt das Klebeband seine maximale Haftung. Erst dann solltest du die Türklingel zum ersten Mal benutzen.</li>
                </ol>

                <h2 id="inbetriebnahme" className="text-2xl font-bold mt-8 mb-4">Schritt 4: App-Verbindung und erste Inbetriebnahme</h2>
                <p>Nachdem die Türklingel fest sitzt, ist es Zeit, sie mit deinem Smartphone zu verbinden:</p>
                <ol className="list-decimal list-inside space-y-2 mt-2">
                  <li><strong>Akku aufladen (falls nötig):</strong> Viele Modelle werden mit leerem Akku geliefert. Lade den Akku vor der Inbetriebnahme auf (ca. 2-4 Stunden).</li>
                  <li><strong>App installieren:</strong> Lade die Hersteller-App herunter (z.B. Tapo, Ring, Blink). Erstelle ein Konto oder melde dich an.</li>
                  <li><strong>Türklingel mit WLAN verbinden:</strong> Folge den Anweisungen in der App. Die Türklingel wird in der Regel mit deinem WLAN verbunden. Dies dauert normalerweise 2-3 Minuten.</li>
                  <li><strong>Testlauf durchführen:</strong> Teste die Klingel, indem du die App öffnest. Überprüfe, ob das Bild klar ist. Teste die 2-Wege-Audio-Funktion. Überprüfe die Bewegungserkennung.</li>
                </ol>

                <h2 id="probleme" className="text-2xl font-bold mt-8 mb-4">Häufige Probleme und Lösungen</h2>
                <p className="mt-4"><strong>Problem: Das Klebeband hält nicht</strong></p>
                <p className="mt-2"><strong>Ursachen:</strong> Oberfläche war nicht sauber genug, Oberfläche war noch feucht, Oberfläche ist zu rau, Klebeband wurde nicht lange genug angedrückt.</p>
                <p className="mt-2"><strong>Lösungen:</strong> Reinige die Oberfläche gründlich und warte 24 Stunden. Versuche es erneut mit frischem Klebeband. Wenn die Oberfläche zu rau ist, nutze eine alternative Befestigungsmethode.</p>
                
                <p className="mt-4"><strong>Problem: Die Kamera ist verschwommen</strong></p>
                <p className="mt-2"><strong>Ursachen:</strong> Kamera ist nicht richtig ausgerichtet, Linse ist verschmutzt, Zu viel Gegenlicht.</p>
                <p className="mt-2"><strong>Lösungen:</strong> Reinige die Kameralinse mit einem weichen Tuch. Justiere die Ausrichtung nach. Vermeide direkte Sonneneinstrahlung auf die Linse.</p>
                
                <p className="mt-4"><strong>Problem: Die Türklingel fällt ab</strong></p>
                <p className="mt-2"><strong>Ursachen:</strong> Klebeband wurde nicht lange genug angedrückt, Wartezeit von 24 Stunden wurde nicht eingehalten, Oberfläche ist zu rau oder glatt (z.B. poliertes Metall).</p>
                <p className="mt-2"><strong>Lösungen:</strong> Wende die Schritte erneut an und halte die Wartezeit ein. Nutze eine alternative Befestigungsmethode.</p>

                <h2 id="alternativen" className="text-2xl font-bold mt-8 mb-4">Alternative Befestigungsmethoden</h2>
                <p>Wenn das Klebeband bei dir nicht hält oder du eine sicherere Lösung möchtest, gibt es Alternativen:</p>
                
                <p className="mt-4"><strong>1. Universale Klebeband-Sets (Zubehör)</strong></p>
                <ul className="list-disc list-inside space-y-1 mt-2">
                  <li><strong>Was ist das?</strong> Hochwertige doppelseitige Klebebänder, die stärker haften als die Standard-Sets</li>
                  <li><strong>Marken:</strong> Gorilla Glue, 3M VHB, Tesa Powerbond</li>
                  <li><strong>Vorteile:</strong> Günstiger, einfach zu installieren, rückstandslos entfernbar</li>
                  <li><strong>Nachteile:</strong> Müssen separat gekauft werden</li>
                  <li><strong>Preis:</strong> 5–15 Euro</li>
                  <li><strong>Tipp:</strong> Viele Nutzer berichten, dass Gorilla Glue Klebeband besser hält als Standard-Klebebänder</li>
                </ul>

                <p className="mt-4"><strong>2. Modell-spezifische Halterungen</strong></p>
                <ul className="list-disc list-inside space-y-1 mt-2">
                  <li><strong>Was ist das?</strong> Selbsthaftende Halterungen, die speziell für dein Modell entwickelt wurden</li>
                  <li><strong>Beispiele:</strong> Ring No-Drill Mount, Blink Mounting Bracket</li>
                  <li><strong>Vorteile:</strong> Optimale Passform, sehr stabil</li>
                  <li><strong>Nachteile:</strong> Kosten 15–30 Euro, funktionieren nur für ein bestimmtes Modell</li>
                  <li><strong>Tipp:</strong> Überprüfe, ob dein Modell eine offizielle Halterung hat</li>
                </ul>

                <p className="mt-4"><strong>3. Universale Klemm-Halterungen (HomeMount-Typ)</strong></p>
                <ul className="list-disc list-inside space-y-1 mt-2">
                  <li><strong>Was ist das?</strong> Metallhalterungen, die an der Tür angeklemmt werden – ohne Kleben oder Bohren</li>
                  <li><strong>Beispiel:</strong> HomeMount Türhalterung für Blink Video Doorbell</li>
                  <li><strong>Vorteile:</strong> Sehr stabil, wiederverwendbar, keine Rückstände</li>
                  <li><strong>Nachteile:</strong> Funktionieren nur bei bestimmten Türbreiten (meist 32–62 mm), kosten 20–40 Euro</li>
                  <li><strong>Ideal für:</strong> Mieter, die eine sichere und vollständig rückstandslose Lösung wollen</li>
                  <li><strong>Tipp:</strong> Überprüfe die Kompatibilität mit deinem Modell und deiner Türbreite</li>
                </ul>

                <p className="mt-4"><strong>4. Winkel-Halterungen</strong></p>
                <ul className="list-disc list-inside space-y-1 mt-2">
                  <li><strong>Was ist das?</strong> Kleine Metallwinkel, die mit Klebeband befestigt werden und die Türklingel halten</li>
                  <li><strong>Vorteile:</strong> Günstiger (5–15 Euro), flexibel einsetzbar</li>
                  <li><strong>Nachteile:</strong> Weniger stabil als Klemm-Halterungen</li>
                  <li><strong>Ideal für:</strong> Nutzer, die eine zusätzliche Stabilität wollen</li>
                </ul>

                <h2 id="mieter" className="text-2xl font-bold mt-8 mb-4">Wichtige Tipps für Mieter</h2>
                <p className="mt-4"><strong>Rückstandslose Entfernung</strong></p>
                <p>Alle modernen Klebebänder lassen sich rückstandslos entfernen. <strong>Tipp:</strong> Wärme das Klebeband mit einem Föhn auf (ca. 30 Sekunden), dann löst es sich leichter. Teste die Entfernung an einer unauffälligen Stelle, bevor du die Türklingel anbringst.</p>

                <p className="mt-4"><strong>Erlaubnis vom Vermieter</strong></p>
                <p>In den meisten Fällen ist die Installation einer kabellosen Videotürklingel mit Klebeband erlaubt. <strong>Tipp:</strong> Frage deinen Vermieter vorher, um sicherzustellen. Dokumentiere den Original-Zustand mit Fotos, falls du die Türklingel später entfernen musst.</p>

                <p className="mt-4"><strong>Sicherheit der Türklingel</strong></p>
                <p>Moderne Videotürklingeln sind relativ sicher vor Diebstahl. <strong>Tipp:</strong> Nutze eine Klemm-Halterung oder Anti-Diebstahl-Halterung, wenn du in einer unsicheren Gegend wohnst. Viele Modelle haben auch Benachrichtigungen bei Bewegung – nutze diese Funktion.</p>

                <h2 id="zusammenfassung" className="text-2xl font-bold mt-8 mb-4">Zusammenfassung: Die 5 wichtigsten Schritte</h2>
                <ol className="list-decimal list-inside space-y-2 mt-2">
                  <li><strong>Richtigen Ort wählen</strong> – Augenhöhe, neben der Tür, geschützt vor Sonne</li>
                  <li><strong>Oberfläche gründlich reinigen</strong> – Das ist der wichtigste Schritt!</li>
                  <li><strong>Klebeband richtig anbringen</strong> – Mindestens 1 Minute andrücken</li>
                  <li><strong>24 Stunden warten</strong> – Nicht vorher bewegen oder benutzen</li>
                  <li><strong>App verbinden und testen</strong> – Stelle sicher, dass alles funktioniert</li>
                </ol>

                <h2 id="faq" className="text-2xl font-bold mt-8 mb-4">FAQ: Häufig gestellte Fragen</h2>
                <p className="mt-4"><strong>F: Hält das Klebeband wirklich dauerhaft?</strong><br />A: Ja, wenn die Oberfläche richtig vorbereitet ist. Viele Nutzer berichten, dass das Klebeband 1–2 Jahre oder länger hält. Bei rauen Oberflächen kann es schneller abgehen.</p>
                <p className="mt-4"><strong>F: Kann ich die Türklingel jederzeit entfernen?</strong><br />A: Ja, das ist einer der großen Vorteile für Mieter. Mit etwas Wärme lässt sich das Klebeband rückstandslos entfernen.</p>
                <p className="mt-4"><strong>F: Was ist der Unterschied zwischen IP65 und IP66?</strong><br />A: <strong>IP65 Wetterschutz</strong> (staubdicht und wasserdicht gegen Strahlwasser – hält Regen und Spritzwasser aus, aber nicht ganz so robust wie IP66). <strong>IP66 Wetterschutz</strong> (vollständig staubdicht und wasserdicht – hält Regen, Schnee und Spritzwasser aus). Für normale Wetterbedingungen reicht IP65 völlig aus.</p>
                <p className="mt-4"><strong>F: Brauche ich ein spezielles Klebeband?</strong><br />A: Nein, das mitgelieferte Klebeband reicht aus. Wenn du aber eine stärkere Haftung wünschst, kannst du hochwertige Klebebänder wie Gorilla Glue oder 3M VHB verwenden.</p>
                <p className="mt-4"><strong>F: Kann ich die Türklingel auch an der Tür selbst anbringen?</strong><br />A: Das ist möglich, aber nicht empfohlen. Wenn die Tür zuschlägt, kann die Türklingel beschädigt werden. Besser ist eine Befestigung am Türrahmen.</p>
                <p className="mt-4"><strong>F: Wie lange dauert die Installation wirklich?</strong><br />A: Die reine Installation dauert 3–5 Minuten. Dazu kommen 24 Stunden Wartezeit für die optimale Haftung des Klebers.</p>
                <p className="mt-4"><strong>F: Was ist eine PIR-Bewegungserkennung?</strong><br />A: <strong>PIR-Bewegungserkennung mit Personenerkennung</strong> (Erkennt Bewegungen durch Wärmesensoren und unterscheidet zwischen Menschen und Tieren – so gibt es weniger Fehlalarme).</p>

                <h2 id="fazit" className="text-2xl font-bold mt-8 mb-4">Fazit</h2>
                <p>
                  Die Installation einer kabellosen Videotürklingel ohne Bohren ist einfach und schnell – wenn du die Oberfläche richtig vorbereitest. Mit dieser Anleitung sollte es dir problemlos gelingen. Und das Beste: Du kannst die Türklingel jederzeit rückstandslos entfernen, wenn du deine Wohnung verlässt.
                </p>
                <p className="mt-4">
                  Viel Erfolg bei der Installation und mehr Sicherheit für deine Mietwohnung!
                </p>
              </>
            ) : article.id === "ring-battery-plus-im-detail" ? (
              <>
                <h2 id="ueberblick" className="text-2xl font-bold mt-8 mb-4">Überblick: Was kann die Ring Battery Plus?</h2>
                <p>
                  Die Ring Battery Video Doorbell Plus ist eine kabellose Video-Türklingel, die sich ohne Bohren installieren lässt. Sie ist besonders bei Mietern beliebt, weil sie flexibel montiert und beim Auszug rückstandslos entfernt werden kann. In diesem Artikel schauen wir uns an, was das Gerät konkret leistet und für wen es sich eignet.
                </p>
                <p className="mt-4">
                  Die Klingel verbindet sich über WLAN mit deinem Smartphone. Klingelt jemand oder erkennt die Kamera eine Bewegung, erhältst du eine Benachrichtigung in der Ring-App. Von dort aus kannst du mit dem Besucher sprechen – auch wenn du nicht zu Hause bist.
                </p>

                <h2 id="montage-miete" className="text-2xl font-bold mt-8 mb-4">Montage in der Mietwohnung</h2>
                <p>
                  Die Ring Battery Plus wird standardmäßig mit einer Halterung geliefert, die für eine Schraubbefestigung ausgelegt ist. Für eine bohrfreie Montage gibt es zwei gängige Wege:
                </p>
                <ul className="list-disc list-inside space-y-2 mt-2">
                  <li><strong>Offizieller "No-Drill Mount" von Ring:</strong> Eine Klebehalterung, die Ring als separates Zubehör anbietet. Sie ist speziell für diese Klingel konzipiert.
                    <a href="#AMAZON_LINK_ring_battery_plus_1" className="text-primary hover:underline ml-2">[Zubehör ansehen]</a>
                  </li>
                  <li><strong>Doppelseitiges Klebeband:</strong> Starkes, wetterfestes Klebeband (z. B. 3M VHB) kann alternativ genutzt werden, um die Halterung auf einem glatten, sauberen Untergrund zu befestigen.</li>
                </ul>
                <p className="mt-4">
                  <strong>Hinweis für Mieter:</strong> Ob eine Montage ohne Rückfrage beim Vermieter zulässig ist, hängt vom Mietvertrag und der Hausordnung ab. Im Zweifel empfiehlt sich eine kurze Absprache.
                </p>

                <h2 id="akku-wlan" className="text-2xl font-bold mt-8 mb-4">Akku und WLAN-Verbindung</h2>
                <p>
                  Die Klingel wird von einem austauschbaren Akku betrieben. Dieser lässt sich entnehmen und über ein USB-C-Kabel aufladen – ein Vorteil gegenüber fest verbauten Akkus.
                </p>
                <ul className="list-disc list-inside space-y-2 mt-2">
                  <li><strong>Akkulaufzeit:</strong> Die Laufzeit variiert je nach Anzahl der Bewegungsereignisse, Einstellungen und Temperatur. Mehrere Wochen bis einige Monate sind üblich.</li>
                  <li><strong>Ersatz-Akku:</strong> Ein zweiter Akku ermöglicht einen nahtlosen Wechsel ohne Ausfallzeit.
                    <a href="#AMAZON_LINK_ring_battery_plus_2" className="text-primary hover:underline ml-2">[Ersatz-Akku ansehen]</a>
                  </li>
                  <li><strong>WLAN:</strong> Die Klingel benötigt eine stabile WLAN-Verbindung am Montageort. Ist das Signal am Eingang schwach, kann ein WLAN-Repeater helfen.</li>
                </ul>

                <h2 id="app-datenschutz" className="text-2xl font-bold mt-8 mb-4">App, Funktionen und Datenschutz</h2>
                <p>
                  Die Steuerung erfolgt ausschließlich über die Ring-App (iOS und Android). Sie ermöglicht Live-Video, Zwei-Wege-Kommunikation und die Verwaltung von Bewegungserkennungszonen.
                </p>
                <p className="mt-4">
                  <strong>Datenschutz-Hinweis:</strong> Video-Türklingeln können je nach Montageort auch öffentlich zugängliche Bereiche oder Nachbargrundstücke erfassen. Die Ring-App bietet einstellbare Privatsphärenbereiche, mit denen sich Bildausschnitte ausblenden lassen. Deren Nutzung wird empfohlen. Die rechtliche Einschätzung hängt vom jeweiligen Aufstellungsort ab.
                </p>
                <p className="mt-4">
                  <strong>Kostenhinweis:</strong> Grundfunktionen wie die Live-Ansicht und Klingel-Benachrichtigungen sind ohne Abonnement nutzbar. Für die Speicherung und das Abrufen von Videoaufzeichnungen ist das kostenpflichtige <em>Ring Protect</em>-Abo erforderlich.
                </p>

                <h2 id="checkliste" className="text-2xl font-bold mt-8 mb-4">Checkliste: Für wen ist die Ring Battery Plus geeignet?</h2>
                <div className="overflow-x-auto mb-6">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="bg-primary/10">
                        <th className="border p-3 text-left font-bold">Kriterium</th>
                        <th className="border p-3 text-left font-bold">Hinweis</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border p-3 font-semibold">Montage (ohne Bohren)</td>
                        <td className="border p-3">Möglich über Klebehalterung (Zubehör) oder starkes doppelseitiges Klebeband.</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border p-3 font-semibold">Stromversorgung</td>
                        <td className="border p-3">Austauschbarer, wiederaufladbarer Akku (USB-C).</td>
                      </tr>
                      <tr>
                        <td className="border p-3 font-semibold">Akku</td>
                        <td className="border p-3">Laufzeit variiert je nach Nutzung; Ersatz-Akku empfehlenswert.</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border p-3 font-semibold">WLAN-Reichweite</td>
                        <td className="border p-3">Benötigt stabiles WLAN am Montageort; bei schwachem Signal Repeater sinnvoll.</td>
                      </tr>
                      <tr>
                        <td className="border p-3 font-semibold">App / Features</td>
                        <td className="border p-3">Ring-App; Live-Video, Zwei-Wege-Audio, Bewegungszonen einstellbar.</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border p-3 font-semibold">Datenschutz-Hinweis</td>
                        <td className="border p-3">Privatsphärenbereiche in der App verfügbar und empfohlen.</td>
                      </tr>
                      <tr>
                        <td className="border p-3 font-semibold">Kostenhinweis</td>
                        <td className="border p-3">Videoaufzeichnung erfordert kostenpflichtiges Ring Protect-Abo.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h2 id="faq" className="text-2xl font-bold mt-8 mb-4">FAQ</h2>
                <p className="mt-4"><strong>Funktioniert die Klingel ohne Abonnement?</strong><br />Die Grundfunktionen – Klingel-Benachrichtigung und Live-Ansicht – sind ohne Abo nutzbar. Für gespeicherte Videoaufzeichnungen ist das Ring Protect-Abo erforderlich.</p>
                <p className="mt-4"><strong>Kann ich die Klingel beim Umzug mitnehmen?</strong><br />Ja. Wenn sie geklebt wurde, lässt sich die Halterung in der Regel rückstandslos entfernen. Die Klingel kann in der neuen Wohnung erneut installiert werden.</p>
                <p className="mt-4"><strong>Was passiert, wenn der Akku leer ist?</strong><br />Die Klingel ist außer Betrieb, bis der Akku wieder aufgeladen oder ausgetauscht wird. Die App weist rechtzeitig auf einen niedrigen Akkustand hin.</p>
                <p className="mt-4"><strong>Darf ich die Klingel als Mieter anbringen?</strong><br />Das hängt vom Mietvertrag und der Hausordnung ab. Eine kurze Rückfrage beim Vermieter schafft Klarheit und vermeidet spätere Konflikte.</p>

                <p className="mt-8">
                  Wer die Ring Battery Plus mit anderen Modellen vergleichen möchte, findet in unserem Überblick weitere Optionen für Mietwohnungen.
                </p>
              </>
            ) : (
              <>
                <h2 id="intro" className="text-2xl font-bold mt-8 mb-4">Einleitung</h2>
                <p>
                  Als Mieter möchtest du dein Zuhause sichern, ohne die Kaution zu riskieren. Eine kabellose Video-Türklingel mit Klebebefestigung ist die perfekte Lösung: Sie lässt sich ohne Bohren anbringen und rückstandslos entfernen. In diesem Artikel stellen wir dir die fünf besten Modelle vor, die speziell für Mietwohnungen geeignet sind.
                </p>
                <p className="mt-4">
                  <strong>Das Wichtigste in Kürze:</strong> Alle Modelle lassen sich mit Klebeband anbringen, keine Bohrungen erforderlich, rückstandslos entfernbar, Preisspanne 50–110 Euro, alle mit 2K-Auflösung und Nachtsicht.
                </p>

                <h2 id="top5" className="text-2xl font-bold mt-8 mb-4">Die 5 besten Modelle im Überblick</h2>
              </>
            )}

            <h3 id="tapo" className="text-xl font-bold mt-6 mb-3">1. Tapo D235 – Die Premium-Wahl für Mieter</h3>
            <p>
              Die Tapo D235 ist das beste Gesamtpaket für Mietwohnungen. Mit ihrer 2K-5MP-Kamera und dem beeindruckenden 180°-Blickwinkel erfasst sie den kompletten Eingangsbereich von Kopf bis Fuß. Der 10.000-mAh-Akku hält bis zu 210 Tage, was bedeutet, dass du die Klingel nur 1–2 Mal pro Jahr laden musst.
            </p>
            <p className="mt-4"><strong>Besonderheiten:</strong></p>
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li>180° Ultra-Weitwinkel (größer als andere Modelle mit 166°)</li>
              <li>2K 5MP Auflösung mit Farb-Nachtsicht</li>
              <li>10.000 mAh Akku (210 Tage Laufzeit)</li>
              <li><strong>IP66 Wetterschutz</strong> (vollständig staubdicht und wasserdicht – hält Regen, Schnee und Spritzwasser aus)</li>
              <li>Intelligente KI-Erkennung (Personen, Pakete, Haustiere, Fahrzeuge)</li>
              <li>Kompatibel mit Alexa und Google Assistant</li>
              <li>Lokale Speicherung (bis 512 GB microSD)</li>
            </ul>
            <p className="mt-4"><strong>Vorteile für Mieter:</strong> Langlebiger Akku, Klebebefestigung im Lieferumfang, einfache Installation (5 Minuten), keine monatlichen Abokosten, rückstandslos entfernbar.</p>
            <p className="mt-2"><strong>Kundenbewertung:</strong> 4,6 von 5 Sternen (566 Bewertungen)</p>
            <p className="mt-2"><strong>Ideal für:</strong> Mieter, die Wert auf Qualität, lange Akkulaufzeit und großen Blickwinkel legen.</p>
            <div className="mt-4">
              <a href="#AMAZON_LINK_TAPO_D235" target="_blank" rel="noopener noreferrer">
                <Button size="sm" className="bg-accent hover:bg-yellow-500 text-primary font-semibold">Zu Amazon →</Button>
              </a>
            </div>

            <h3 id="xtu" className="text-xl font-bold mt-6 mb-3">2. XTU J7 – Das beste Preis-Leistungs-Verhältnis</h3>
            <p>
              Die XTU J7 ist der Geheimtipp für preisbewusste Mieter. Sie bietet alle wichtigen Funktionen zu einem günstigen Preis und überzeugt mit zuverlässiger Leistung. Der 4.500-mAh-Akku hält 2–3 Monate, und die 2K-Auflösung mit 166°-Blickwinkel ist völlig ausreichend.
            </p>
            <p className="mt-4"><strong>Besonderheiten:</strong></p>
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li>2K HD Auflösung (2560 × 1440 Pixel)</li>
              <li>166° Blickwinkel</li>
              <li>4.500 mAh Akku (2–3 Monate Laufzeit)</li>
              <li><strong>IP66 Wasserdicht</strong> (vollständig staubdicht und wasserdicht – hält Regen, Schnee und Spritzwasser aus)</li>
              <li><strong>PIR-Bewegungserkennung mit Personenerkennung</strong> (Erkennt Bewegungen durch Wärmesensoren und unterscheidet zwischen Menschen und Tieren – so gibt es weniger Fehlalarme)</li>
              <li>2-Wege-Audio</li>
              <li>Lokale Speicherung (bis 128 GB microSD)</li>
              <li>Kostenlose Cloud-Speicherung (6 Sekunden pro Aufnahme)</li>
            </ul>
            <p className="mt-4"><strong>Vorteile für Mieter:</strong> Günstiger Preis, einfache Installation, zuverlässige Bewegungserkennung, gutes Preis-Leistungs-Verhältnis, Klebeband im Lieferumfang.</p>
            <p className="mt-2"><strong>Kundenbewertung:</strong> 4,2 von 5 Sternen (5.904 Bewertungen)</p>
            <p className="mt-2"><strong>Ideal für:</strong> Mieter mit kleinerem Budget, die keine Premium-Features benötigen.</p>
            <div className="mt-4">
              <a href="#AMAZON_LINK_XTU_J7" target="_blank" rel="noopener noreferrer">
                <Button size="sm" className="bg-accent hover:bg-yellow-500 text-primary font-semibold">Zu Amazon →</Button>
              </a>
            </div>

            <h3 id="iegeek" className="text-xl font-bold mt-6 mb-3">3. ieGeek 2K – Die beste Alternative ohne Abokosten</h3>
            <p>
              Die ieGeek 2K ist eine großartige Alternative für Mieter, die Wert auf Datenschutz legen. Sie bietet kostenlose Cloud-Speicherung (6 Sekunden pro Aufnahme) und keine versteckten Abokosten. Die Installation ist denkbar einfach, und die App ist übersichtlich gestaltet.
            </p>
            <p className="mt-4"><strong>Besonderheiten:</strong></p>
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li>2K HD Auflösung</li>
              <li>166° Blickwinkel</li>
              <li>5.200 mAh Akku (45–60 Tage Laufzeit)</li>
              <li><strong>IP66 Wetterschutz</strong> (vollständig staubdicht und wasserdicht – hält Regen, Schnee und Spritzwasser aus)</li>
              <li>Intelligente AI-Bewegungserkennung</li>
              <li>2-Wege-Audio</li>
              <li>Kostenlose Cloud-Speicherung (6 Sekunden)</li>
              <li>Lokale Speicherung (bis 128 GB microSD)</li>
              <li>Kompatibel mit Alexa</li>
            </ul>
            <p className="mt-4"><strong>Vorteile für Mieter:</strong> Keine versteckten Abokosten, einfache und schnelle Installation (3 Minuten), übersichtliche App, guter Kundenservice, Klebeband im Lieferumfang.</p>
            <p className="mt-2"><strong>Kundenbewertung:</strong> 4,2 von 5 Sternen (988 Bewertungen)</p>
            <p className="mt-2"><strong>Ideal für:</strong> Mieter, die Wert auf Datenschutz und transparente Preisgestaltung legen.</p>
            <div className="mt-4">
              <a href="#AMAZON_LINK_IEGEEK_2K" target="_blank" rel="noopener noreferrer">
                <Button size="sm" className="bg-accent hover:bg-yellow-500 text-primary font-semibold">Zu Amazon →</Button>
              </a>
            </div>

            <h3 id="ring" className="text-xl font-bold mt-6 mb-3">4. Ring Battery Plus – Die Premium-Option mit zwei Kameras</h3>
            <p>
              Die Ring Battery Plus ist für Mieter, die eine Premium-Lösung mit zusätzlichen Features mögen. Mit zwei Kameras (eine oben, eine unten) bietet sie einen noch besseren Überblick. Die Ring-App ist intuitiv und die Marke ist sehr zuverlässig.
            </p>
            <p className="mt-4"><strong>Besonderheiten:</strong></p>
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li>Zwei Kameras (oben und unten)</li>
              <li>2K Auflösung</li>
              <li>Bewegungserkennung mit Personenerkennung</li>
              <li>2-Wege-Audio</li>
              <li>Kompatibel mit Alexa</li>
              <li>Lokale Speicherung möglich</li>
              <li>IP65 Wetterschutz</li>
            </ul>
            <p className="mt-4"><strong>Vorteile für Mieter:</strong> Zwei Kameras für bessere Übersicht, sehr zuverlässige Marke, intuitive App, guter Kundenservice, Klebeband im Lieferumfang.</p>
            <p className="mt-2"><strong>Kundenbewertung:</strong> 4,5 von 5 Sternen</p>
            <p className="mt-2"><strong>Ideal für:</strong> Mieter mit höherem Budget, die Premium-Features und Markenqualität bevorzugen.</p>
            <div className="mt-4">
              <a href="#AMAZON_LINK_RING_BATTERY_PLUS" target="_blank" rel="noopener noreferrer">
                <Button size="sm" className="bg-accent hover:bg-yellow-500 text-primary font-semibold">Zu Amazon →</Button>
              </a>
            </div>

            <h3 id="boifun" className="text-xl font-bold mt-6 mb-3">5. BOIFUN 2K 5MP – Die Budget-freundliche Option</h3>
            <p>
              Die BOIFUN ist eine solide Budget-Option für Mieter, die ein gutes Preis-Leistungs-Verhältnis suchen. Mit 2K 5MP Auflösung und 166°-Blickwinkel bietet sie überraschend viele Features zu einem günstigen Preis. Der Akku hält bei normaler Nutzung 60–120 Tage.
            </p>
            <p className="mt-4"><strong>Besonderheiten:</strong></p>
            <ul className="list-disc list-inside space-y-1 mt-2">
              <li>2K 5MP Auflösung</li>
              <li>166° Blickwinkel</li>
              <li>Akkulaufzeit: 60–120 Tage (je nach Nutzung)</li>
              <li><strong>IP65 Wetterschutz</strong> (staubdicht und wasserdicht gegen Strahlwasser – hält Regen und Spritzwasser aus, aber nicht ganz so robust wie IP66)</li>
              <li><strong>PIR-Bewegungserkennung mit Menschendetektion</strong> (Erkennt Bewegungen durch Wärmesensoren und unterscheidet zwischen Menschen und Tieren – so gibt es weniger Fehlalarme)</li>
              <li>2-Wege-Audio</li>
              <li>Kompatibel mit Alexa</li>
              <li>Lokale Speicherung (bis 128 GB microSD)</li>
            </ul>
            <p className="mt-4"><strong>Vorteile für Mieter:</strong> Günstiger Preis, gutes Preis-Leistungs-Verhältnis, solide Bildqualität, einfache Installation, Klebeband im Lieferumfang.</p>
            <p className="mt-2"><strong>Kundenbewertung:</strong> 4,1 von 5 Sternen (4.180 Bewertungen)</p>
            <p className="mt-2"><strong>Ideal für:</strong> Mieter mit kleinerem Budget, die keine Premium-Features benötigen.</p>
            <div className="mt-4">
              <a href="#AMAZON_LINK_BOIFUN_2K_5MP" target="_blank" rel="noopener noreferrer">
                <Button size="sm" className="bg-accent hover:bg-yellow-500 text-primary font-semibold">Zu Amazon →</Button>
              </a>
            </div>

            <h2 id="vergleich" className="text-2xl font-bold mt-8 mb-4">Vergleichstabelle: Die 5 Modelle im Detail</h2>
            <div className="overflow-x-auto mb-6">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-primary/10">
                    <th className="border p-3 text-left font-bold">Feature</th>
                    <th className="border p-3 text-left font-bold">Tapo D235</th>
                    <th className="border p-3 text-left font-bold">XTU J7</th>
                    <th className="border p-3 text-left font-bold">ieGeek 2K</th>
                    <th className="border p-3 text-left font-bold">Ring Battery Plus</th>
                    <th className="border p-3 text-left font-bold">BOIFUN 2K 5MP</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-3 font-semibold">Auflösung</td>
                    <td className="border p-3">2K 5MP</td>
                    <td className="border p-3">2K HD</td>
                    <td className="border p-3">2K HD</td>
                    <td className="border p-3">2K</td>
                    <td className="border p-3">2K 5MP</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border p-3 font-semibold">Blickwinkel</td>
                    <td className="border p-3">180°</td>
                    <td className="border p-3">166°</td>
                    <td className="border p-3">166°</td>
                    <td className="border p-3">180°</td>
                    <td className="border p-3">166°</td>
                  </tr>
                  <tr>
                    <td className="border p-3 font-semibold">Akkulaufzeit</td>
                    <td className="border p-3">210 Tage</td>
                    <td className="border p-3">2–3 Monate</td>
                    <td className="border p-3">45–60 Tage</td>
                    <td className="border p-3">2–3 Monate</td>
                    <td className="border p-3">60–120 Tage</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border p-3 font-semibold">Wetterschutz</td>
                    <td className="border p-3">IP66</td>
                    <td className="border p-3">IP66</td>
                    <td className="border p-3">IP66</td>
                    <td className="border p-3">IP65</td>
                    <td className="border p-3">IP65</td>
                  </tr>
                  <tr>
                    <td className="border p-3 font-semibold">Nachtsicht</td>
                    <td className="border p-3">Farbe</td>
                    <td className="border p-3">IR</td>
                    <td className="border p-3">IR</td>
                    <td className="border p-3">IR</td>
                    <td className="border p-3">IR</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border p-3 font-semibold">2-Wege-Audio</td>
                    <td className="border p-3">✓</td>
                    <td className="border p-3">✓</td>
                    <td className="border p-3">✓</td>
                    <td className="border p-3">✓</td>
                    <td className="border p-3">✓</td>
                  </tr>
                  <tr>
                    <td className="border p-3 font-semibold">Bewegungserkennung</td>
                    <td className="border p-3">AI</td>
                    <td className="border p-3">PIR</td>
                    <td className="border p-3">AI</td>
                    <td className="border p-3">Ja</td>
                    <td className="border p-3">PIR</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border p-3 font-semibold">Speicherung</td>
                    <td className="border p-3">Lokal/Cloud</td>
                    <td className="border p-3">Lokal/Cloud</td>
                    <td className="border p-3">Lokal/Cloud</td>
                    <td className="border p-3">Lokal/Cloud</td>
                    <td className="border p-3">Lokal/Cloud</td>
                  </tr>
                  <tr>
                    <td className="border p-3 font-semibold">Alexa-kompatibel</td>
                    <td className="border p-3">✓</td>
                    <td className="border p-3">✗</td>
                    <td className="border p-3">✓</td>
                    <td className="border p-3">✓</td>
                    <td className="border p-3">✓</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border p-3 font-semibold">Klebeband im Lieferumfang</td>
                    <td className="border p-3">✓</td>
                    <td className="border p-3">✓</td>
                    <td className="border p-3">✓</td>
                    <td className="border p-3">✓</td>
                    <td className="border p-3">✓</td>
                  </tr>
                  <tr>
                    <td className="border p-3 font-semibold">Kundenbewertung</td>
                    <td className="border p-3">4,6 ⭐</td>
                    <td className="border p-3">4,2 ⭐</td>
                    <td className="border p-3">4,2 ⭐</td>
                    <td className="border p-3">4,5 ⭐</td>
                    <td className="border p-3">4,1 ⭐</td>
                  </tr>
                  <tr className="bg-primary/10">
                    <td className="border p-3 font-semibold">Amazon Link</td>
                    <td className="border p-3 text-center">
                      <a href="#AMAZON_LINK_TAPO_D235" target="_blank" rel="noopener noreferrer" className="text-accent font-bold underline hover:text-yellow-500 transition-colors">Amazon</a>
                    </td>
                    <td className="border p-3 text-center">
                      <a href="#AMAZON_LINK_XTU_J7" target="_blank" rel="noopener noreferrer" className="text-accent font-bold underline hover:text-yellow-500 transition-colors">Amazon</a>
                    </td>
                    <td className="border p-3 text-center">
                      <a href="#AMAZON_LINK_IEGEEK_2K" target="_blank" rel="noopener noreferrer" className="text-accent font-bold underline hover:text-yellow-500 transition-colors">Amazon</a>
                    </td>
                    <td className="border p-3 text-center">
                      <a href="#AMAZON_LINK_RING_BATTERY_PLUS" target="_blank" rel="noopener noreferrer" className="text-accent font-bold underline hover:text-yellow-500 transition-colors">Amazon</a>
                    </td>
                    <td className="border p-3 text-center">
                      <a href="#AMAZON_LINK_BOIFUN_2K_5MP" target="_blank" rel="noopener noreferrer" className="text-accent font-bold underline hover:text-yellow-500 transition-colors">Amazon</a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 id="kaufleitfaden" className="text-2xl font-bold mt-8 mb-4">Kaufleitfaden: Welche Türklingel passt zu dir?</h2>
            <p className="mt-4"><strong>Du möchtest die beste Qualität und längste Akkulaufzeit?</strong><br />→ <strong>Tapo D235</strong> ist deine Wahl. Mit 210 Tagen Akkulaufzeit, 180° Blickwinkel und Farb-Nachtsicht ist sie die beste Investition für langfristige Sicherheit.</p>
            <p className="mt-4"><strong>Du möchtest sparen und brauchst trotzdem gute Qualität?</strong><br />→ <strong>XTU J7</strong> ist perfekt für dich. Sie bietet alles, was du brauchst, zu einem günstigen Preis.</p>
            <p className="mt-4"><strong>Du möchtest keine Abokosten und legst Wert auf Datenschutz?</strong><br />→ <strong>ieGeek 2K</strong> ist die beste Wahl. Kostenlose Cloud-Speicherung und transparente Preisgestaltung.</p>
            <p className="mt-4"><strong>Du möchtest Premium-Features und zwei Kameras?</strong><br />→ <strong>Ring Battery Plus</strong> bietet dir die beste Übersicht mit zwei Kameras.</p>
            <p className="mt-4"><strong>Du möchtest die günstigste Option mit guter Qualität?</strong><br />→ <strong>BOIFUN 2K 5MP</strong> ist deine Budget-freundliche Wahl.</p>

            <h2 id="faq" className="text-2xl font-bold mt-8 mb-4">Häufig gestellte Fragen (FAQ)</h2>
            <p className="mt-4"><strong>Kann ich die Türklingel ohne Bohren anbringen?</strong><br />Ja, alle fünf Modelle werden mit Klebeband geliefert und lassen sich ohne Bohren anbringen. Das Klebeband ist speziell für Außenbereiche entwickelt und hält zuverlässig.</p>
            <p className="mt-4"><strong>Wie lange hält der Akku?</strong><br />Das hängt von der Nutzung ab. Die Tapo D235 hält am längsten (bis zu 210 Tage), während die ieGeek 2K etwa 45–60 Tage hält. Bei normaler Nutzung (5–10 Bewegungserkennung pro Tag) halten die meisten Modelle 2–3 Monate.</p>
            <p className="mt-4"><strong>Kann ich die Türklingel rückstandslos entfernen?</strong><br />Ja, alle Modelle lassen sich mit Klebeband anbringen und rückstandslos entfernen. Verwende beim Entfernen etwas Wärme (z. B. einen Föhn), um das Klebeband zu erweichen.</p>
            <p className="mt-4"><strong>Brauche ich ein Abonnement?</strong><br />Nein, alle Modelle bieten lokale Speicherung auf microSD-Karten ohne Abonnement. Die Cloud-Speicherung ist optional und meist kostenlos (mit Limits wie 6 Sekunden pro Aufnahme).</p>
            <p className="mt-4"><strong>Welche Auflösung ist ausreichend?</strong><br />2K Auflösung (2560 × 1440 Pixel) ist völlig ausreichend, um Gesichter und Details zu erkennen. Die 5MP-Modelle (Tapo D235, BOIFUN) bieten etwas mehr Detail, aber der Unterschied ist nicht dramatisch.</p>
            <p className="mt-4"><strong>Kann ich mehrere Geräte mit der App verbinden?</strong><br />Ja, alle Modelle ermöglichen es, mehrere Geräte mit der App zu verbinden und mit Familie zu teilen.</p>
            <p className="mt-4"><strong>Wie schnell ist die Installation?</strong><br />Alle Modelle lassen sich in 3–5 Minuten installieren. Du brauchst nur die App zu öffnen, die Klingel mit dem WLAN zu verbinden und das Klebeband anzubringen.</p>
            <p className="mt-4"><strong>Welche Modelle sind mit Alexa kompatibel?</strong><br />Tapo D235, ieGeek 2K, Ring Battery Plus und BOIFUN sind mit Alexa kompatibel. Die XTU J7 ist nicht Alexa-kompatibel, aber mit der Morecam-App steuerbar.</p>
            <p className="mt-4"><strong>Kann ich die Türklingel auch mit Schrauben befestigen?</strong><br />Ja, alle Modelle können auch mit Schrauben befestigt werden. Für Mieter empfehlen wir aber die Klebebefestigung, da sie rückstandslos entfernbar ist.</p>
            <p className="mt-4"><strong>Wie ist der Kundenservice?</strong><br />Tapo und Ring bieten sehr guten Kundenservice. ieGeek und XTU haben auch zuverlässigen Support, sind aber weniger bekannt. BOIFUN hat einen akzeptablen Support, ist aber nicht so etabliert.</p>

            <h2 id="fazit" className="text-2xl font-bold mt-8 mb-4">Fazit: Unsere Empfehlung</h2>
            <p>
              Für die meisten Mieter ist die <strong>Tapo D235</strong> die beste Wahl. Sie bietet die beste Gesamtqualität, die längste Akkulaufzeit und den größten Blickwinkel. Wenn du sparen möchtest, ist die <strong>XTU J7</strong> eine großartige Alternative mit exzellentem Preis-Leistungs-Verhältnis.
            </p>
            <p className="mt-4">
              Alle fünf Modelle sind für Mietwohnungen geeignet, lassen sich ohne Bohren anbringen und rückstandslos entfernen. Wähle das Modell, das am besten zu deinen Anforderungen und deinem Budget passt.
            </p>

          </div>





          {/* Related Articles */}
          <div>
            <h3 className="text-2xl font-bold mb-6">Ähnliche Artikel</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.values(articles)
                .filter((a) => a.id !== article.id)
                .slice(0, 4)
                .map((relatedArticle) => (
                  <Link key={relatedArticle.id} href={`/artikel/${relatedArticle.id}`}>
                    <Card className="overflow-hidden cursor-pointer hover:shadow-lg transition h-full">
                      <img src={relatedArticle.imageUrl} alt={relatedArticle.title} className="w-full h-40 object-cover" />
                      <div className="p-4">
                        <h4 className="font-bold text-sm mb-2 line-clamp-2">{relatedArticle.title}</h4>
                        <p className="text-xs text-muted-foreground line-clamp-2">{relatedArticle.excerpt}</p>
                      </div>
                    </Card>
                  </Link>
                ))}
            </div>
          </div>
        </div>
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
