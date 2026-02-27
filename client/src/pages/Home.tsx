import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Lock, Zap, Shield, Home as HomeIcon, Menu, X } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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

      {/* Hero Section */}
      <section className="relative text-white py-20 bg-cover bg-center" style={{
        backgroundImage: 'url("https://private-us-east-1.manuscdn.com/sessionFile/kTFxk6281jLK53pqHNJsvM/sandbox/uxdBnD6qaP8mnWEYsCziwE-img-1_1771246720000_na1fn_aGVyby1kb29yYmVsbA.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUva1RGeGs2MjgxakxLNTNwcUhOSnN2TS9zYW5kYm94L3V4ZEJuRDZxYVA4bW5XRVlzQ3ppd0UtaW1nLTFfMTc3MTI0NjcyMDAwMF9uYTFmbl9hR1Z5Ynkxa2IyOXlZbVZzYkEuanBnP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=qReS3WC6Kn8oVr~YHUf69TDdU~frzBof6XsGlXU-8i4~U7bvvalpAaZ3qDqVywr01miT10~amYc4Den2UlygJBIPAiLsfyQvp15YDQcX7gA3GyS2N9cxVS5LKY4XcAC9dVi8N8Qw2XKfcj208aehPXIswiy-1r3ebswTaRNz6Jn~efjGmHvl3iDi-uQvX8~F2zU5iz7m9Yx98jzvNAyRQtr3oW9yzwdtO6-6hTB-txSktpUVaJLANTFHTyXUdcbh5Eh8TYQoS-mto3T0oEp8l354bgs36KKuIqT3pamvz6cGAPxaSwzxR8BPxbJQOSKfAlRkY2A2yUILr-N~eQqaTA__")'
      }}>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container relative z-10">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Die beste kabellose Türklingel für deine Mietwohnung
            </h2>
            <p className="text-xl text-gray-200 mb-8">
              Ohne Bohren, ohne Umbau, ohne Stress – Sicherheit in 5 Minuten installiert
            </p>
            <Link href="/artikel/die-5-besten-kabellosen-tuerklingeln">
              <Button size="lg" className="bg-accent hover:bg-yellow-500 text-primary font-semibold">
                Jetzt die beste Lösung finden <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>



      {/* Categories Section */}
      <section className="py-16">
        <div className="container">
          <h3 className="text-3xl font-bold text-center mb-12">Kategorien</h3>
          <div className="grid md:grid-cols-4 gap-6">
            <Link href="/kategorien/tuerklingel-tests">
              <div className="relative h-64 rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition group">
                <img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663037657693/rLLEzEcZtoqqaIRH.png" alt="Türklingel Tests" className="w-full h-full object-cover group-hover:scale-105 transition" />
                <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-6">
                  <h4 className="font-bold text-lg mb-2 text-white">Türklingel Tests</h4>
                  <p className="text-sm text-gray-200">Die besten Modelle im Vergleich</p>
                </div>
              </div>
            </Link>
            <Link href="/kategorien/installations-tipps">
              <div className="relative h-64 rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition group">
                <img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663037657693/ZTayqDTJDRILsZON.png" alt="Installation & Tipps" className="w-full h-full object-cover group-hover:scale-105 transition" />
                <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-6">
                  <h4 className="font-bold text-lg mb-2 text-white">Installation & Tipps</h4>
                  <p className="text-sm text-gray-200">Schritt-für-Schritt Anleitungen</p>
                </div>
              </div>
            </Link>
            <Link href="/kategorien/smart-home-mieter">
              <div className="relative h-64 rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition group">
                <img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663037657693/vRZejqRxdPGSbJvc.png" alt="Smart Home für Mieter" className="w-full h-full object-cover group-hover:scale-105 transition" />
                <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-6">
                  <h4 className="font-bold text-lg mb-2 text-white">Smart Home für Mieter</h4>
                  <p className="text-sm text-gray-200">Weitere smarte Lösungen</p>
                </div>
              </div>
            </Link>
            <Link href="/kategorien/ratgeber-recht">
              <div className="relative h-64 rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition group">
                <img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663037657693/XRpoMPQACllpClJZ.png" alt="Ratgeber & Recht" className="w-full h-full object-cover group-hover:scale-105 transition" />
                <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-6">
                  <h4 className="font-bold text-lg mb-2 text-white">Ratgeber & Recht</h4>
                  <p className="text-sm text-gray-200">Alle Antworten auf einen Blick</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Articles Section */}
      <section className="py-16 bg-background">
        <div className="container">
          <h3 className="text-3xl font-bold mb-12 text-center">Neueste Beiträge</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            <Link href="/artikel/die-5-besten-kabellosen-tuerklingeln">
              <Card className="overflow-hidden cursor-pointer hover:shadow-lg transition h-full">
                <img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663037657693/UsMiDyzMECJfMnRe.png" alt="Die 5 besten kabellosen Türklingeln" className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h4 className="font-bold text-lg mb-2">Die 5 besten kabellosen Türklingeln</h4>
                  <p className="text-sm text-muted-foreground mb-4">Vergleich der Top-Modelle für Mietwohnungen 2026</p>
                  <span className="text-xs bg-primary/20 text-primary px-3 py-1 rounded-full">Türklingel Tests</span>
                </div>
              </Card>
            </Link>
            <Link href="/artikel/ring-battery-plus-im-detail">
              <Card className="overflow-hidden cursor-pointer hover:shadow-lg transition h-full">
                <img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663037657693/ZAMzbayMcjMwDZsi.png" alt="Ring Battery Plus im Detail" className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h4 className="font-bold text-lg mb-2">Ring Battery Plus im Detail</h4>
                  <p className="text-sm text-muted-foreground mb-4">Die perfekte Klingel für Mieter?</p>
                  <span className="text-xs bg-primary/20 text-primary px-3 py-1 rounded-full">Türklingel Tests</span>
                </div>
              </Card>
            </Link>
            <Link href="/artikel/anleitung-tuerklingel-installation">
              <Card className="overflow-hidden cursor-pointer hover:shadow-lg transition h-full">
                <img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663037657693/cHHRUSLXNHpaPYHu.png" alt="Anleitung: Installation in 3 Minuten" className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h4 className="font-bold text-lg mb-2">Anleitung: Installation in 3 Minuten</h4>
                  <p className="text-sm text-muted-foreground mb-4">Eine kabellose Türklingel ohne Bohren installieren</p>
                  <span className="text-xs bg-secondary/20 text-secondary px-3 py-1 rounded-full">Installation & Tipps</span>
                </div>
              </Card>
            </Link>
            <Link href="/artikel/smarte-tuerschloesser-mietwohnungen">
              <Card className="overflow-hidden cursor-pointer hover:shadow-lg transition h-full">
                <img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663037657693/TmXAIEfAfoxXtceK.png" alt="Smarte Türschlösser für Mietwohnungen" className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h4 className="font-bold text-lg mb-2">Smarte Türschlösser für Mietwohnungen</h4>
                  <p className="text-sm text-muted-foreground mb-4">Diese 3 Modelle sind erlaubt</p>
                  <span className="text-xs bg-accent/20 text-accent px-3 py-1 rounded-full">Smart Home für Mieter</span>
                </div>
              </Card>
            </Link>
            <Link href="/artikel/mietwohnung-sicherheit-schwachstellen">
              <Card className="overflow-hidden cursor-pointer hover:shadow-lg transition h-full">
                <img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663037657693/sxJuTxWkCvLqQVQf.png" alt="Ist meine Mietwohnung sicher?" className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h4 className="font-bold text-lg mb-2">Ist meine Mietwohnung sicher?</h4>
                  <p className="text-sm text-muted-foreground mb-4">5 Schwachstellen, die jeder Mieter kennen sollte</p>
                  <span className="text-xs bg-primary/20 text-primary px-3 py-1 rounded-full">Ratgeber & Recht</span>
                </div>
              </Card>
            </Link>
          </div>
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
