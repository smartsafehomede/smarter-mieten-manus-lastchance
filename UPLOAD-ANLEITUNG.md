# Upload-Anleitung für All-Inkl Hosting

## Übersicht

Diese Anleitung beschreibt Schritt für Schritt, wie du die Smarter Mieten Website zu deinem All-Inkl Hosting hochlädst.

---

## Voraussetzungen

- ✓ All-Inkl Hosting-Account
- ✓ Domain: www.smarter-mieten.de (oder www.mietwohnung-smart.de)
- ✓ FTP-Zugangsdaten (erhältst du von All-Inkl)
- ✓ FTP-Client (z.B. FileZilla, WinSCP, Cyberduck)
- ✓ Die Website-Dateien (alle Dateien aus diesem Ordner)

---

## Schritt 1: FTP-Zugangsdaten abrufen

### Bei All-Inkl:
1. Melde dich in deinem All-Inkl Account an (https://www.all-inkl.com)
2. Gehe zu **Verwaltung** → **FTP-Konten**
3. Suche dein FTP-Konto für die Domain `smarter-mieten.de`
4. Notiere dir folgende Daten:
   - **FTP-Server:** (z.B. `ftp.all-inkl.com` oder deine Domain)
   - **Benutzername:** (z.B. `k12345.ftp.all-inkl.com`)
   - **Passwort:** (dein FTP-Passwort)
   - **Port:** 21 (Standard) oder 22 (SFTP)

---

## Schritt 2: FTP-Client installieren und konfigurieren

### Empfohlene FTP-Clients:
- **FileZilla** (kostenlos, Windows/Mac/Linux) - https://filezilla-project.org
- **WinSCP** (kostenlos, Windows) - https://winscp.net
- **Cyberduck** (kostenlos, Mac/Windows) - https://cyberduck.io

### Beispiel: FileZilla konfigurieren

1. **FileZilla öffnen**
2. Gehe zu **Datei** → **Verbindungsmanager**
3. Klicke auf **Neuer Standort**
4. Fülle folgende Felder aus:
   - **Servername:** Deine FTP-Server-Adresse
   - **Protokoll:** FTP - Dateiübertragungsprotokoll
   - **Verschlüsselung:** Nur wenn nötig (normalerweise keine)
   - **Anmeldungstyp:** Normal
   - **Benutzer:** Dein FTP-Benutzername
   - **Passwort:** Dein FTP-Passwort
   - **Port:** 21
5. Klicke **Verbinden**

---

## Schritt 3: Dateien vorbereiten

### Datei-Struktur für den Upload:

```
public_html/
├── index.html
├── style.css
├── script.js
├── images/
│   ├── hero-banner.jpg
│   ├── category-doorbell-tests.jpg
│   ├── category-installation-tips.jpg
│   ├── category-smart-home-renters.jpg
│   ├── category-guides-legal.jpg
│   ├── article-best-doorbell.jpg
│   ├── article-installation-guide.jpg
│   ├── article-security-legal.jpg
│   ├── article-doorbell-comparison.jpg
│   ├── article-smart-home-beginners.jpg
│   └── products/
│       ├── product-arlo-essential.jpg
│       ├── product-logitech-circle.jpg
│       └── ...
├── pages/
│   ├── impressum.html
│   ├── datenschutz.html
│   ├── uber-uns.html
│   ├── kontakt.html
│   └── disclaimer.html
└── robots.txt
```

### Wichtig:
- Alle Dateien müssen im **UTF-8** Format sein
- Dateinamen sollten **kleingeschrieben** sein
- Keine Umlaute in Dateinamen verwenden
- Alle HTML-Dateien gehören in den **public_html** Ordner

---

## Schritt 4: Dateien hochladen

### Mit FileZilla:

1. **Linke Seite (Lokale Dateien):**
   - Navigiere zu dem Ordner, in dem deine Website-Dateien sind

2. **Rechte Seite (Server):**
   - Navigiere zum Ordner `public_html`

3. **Dateien hochladen:**
   - Wähle alle Dateien und Ordner aus
   - Klicke **Rechtsklick** → **Hochladen**
   - Oder: Ziehe die Dateien einfach auf die rechte Seite

4. **Warte bis alle Dateien hochgeladen sind**
   - Du siehst den Fortschritt im unteren Fenster

### Wichtig:
- Lade zuerst die HTML-Dateien hoch
- Dann die CSS- und JavaScript-Dateien
- Zum Schluss die Bilder-Ordner
- Stelle sicher, dass die Ordnerstruktur erhalten bleibt

---

## Schritt 5: Überprüfe den Upload

### Nach dem Upload:

1. **Öffne deinen Browser**
2. **Gehe zu:** https://www.smarter-mieten.de (oder deine Domain)
3. **Überprüfe:**
   - ✓ Die Startseite lädt
   - ✓ Alle Bilder werden angezeigt
   - ✓ Die Navigation funktioniert
   - ✓ Die Links funktionieren
   - ✓ Die Seite sieht gut aus

### Falls Probleme auftreten:

**Problem: 404 Fehler (Seite nicht gefunden)**
- Überprüfe, ob alle Dateien im `public_html` Ordner sind
- Überprüfe die Schreibweise der Dateinamen
- Stelle sicher, dass `index.html` im `public_html` Ordner ist

**Problem: Bilder werden nicht angezeigt**
- Überprüfe, ob der `images` Ordner hochgeladen wurde
- Überprüfe die Bild-Pfade in den HTML-Dateien
- Stelle sicher, dass die Bilder im richtigen Format sind

**Problem: Styling sieht falsch aus**
- Überprüfe, ob die `style.css` Datei hochgeladen wurde
- Leere deinen Browser-Cache (Ctrl+F5 oder Cmd+Shift+R)
- Überprüfe die CSS-Pfade in der HTML-Datei

---

## Schritt 6: Domain konfigurieren (falls nötig)

### Wenn deine Domain noch nicht auf das Hosting zeigt:

1. Melde dich bei deinem Domain-Registrar an
2. Gehe zu den **DNS-Einstellungen**
3. Setze folgende Nameserver:
   - **ns1.all-inkl.com**
   - **ns2.all-inkl.com**
   - **ns3.all-inkl.com**
4. Speichere die Änderungen
5. Warte 24-48 Stunden, bis die DNS-Änderungen propagiert sind

---

## Schritt 7: SSL-Zertifikat aktivieren (HTTPS)

### Bei All-Inkl:

1. Melde dich in deinem All-Inkl Account an
2. Gehe zu **Verwaltung** → **SSL-Zertifikate**
3. Wähle deine Domain aus
4. Klicke **Let's Encrypt Zertifikat aktivieren**
5. Warte bis das Zertifikat aktiviert ist
6. Ändere deine Website-Links zu **https://** statt **http://**

---

## Schritt 8: Regelmäßige Wartung

### Backups erstellen:
- Lade regelmäßig Backups deiner Website herunter
- Speichere sie lokal auf deinem Computer

### Dateien aktualisieren:
- Um Dateien zu aktualisieren, lade einfach die neue Version hoch
- Die alte Datei wird überschrieben

### Neue Artikel hinzufügen:
- Erstelle neue HTML-Dateien für neue Artikel
- Lade sie in den `pages` Ordner hoch
- Aktualisiere die Links auf der Startseite

---

## Häufig gestellte Fragen (FAQ)

### F: Wie lange dauert der Upload?
A: Das hängt von der Dateigröße und deiner Internetverbindung ab. Normalerweise 5-30 Minuten.

### F: Kann ich Dateien später ändern?
A: Ja, du kannst jederzeit Dateien hochladen und überschreiben.

### F: Wie füge ich neue Artikel hinzu?
A: Erstelle eine neue HTML-Datei, lade sie hoch und aktualisiere die Links.

### F: Kann ich die Website offline bearbeiten?
A: Ja, du kannst alle Dateien lokal bearbeiten und dann hochladen.

### F: Wie kann ich die Website sichern?
A: Lade alle Dateien von deinem FTP-Server herunter und speichere sie lokal.

### F: Was ist, wenn ich mein FTP-Passwort vergessen habe?
A: Setze es in deinem All-Inkl Account zurück oder kontaktiere den Support.

---

## Kontakt und Support

### All-Inkl Support:
- **Website:** https://www.all-inkl.com
- **Support-Ticket:** Über dein All-Inkl Account
- **Telefon:** +49 (0) 721 / 91 53 02 - 0

### Weitere Ressourcen:
- [All-Inkl FTP-Anleitung](https://www.all-inkl.com/faq/)
- [FileZilla Dokumentation](https://wiki.filezilla-project.org/)
- [FTP Grundlagen](https://de.wikipedia.org/wiki/File_Transfer_Protocol)

---

## Checkliste vor dem Upload

- [ ] Alle HTML-Dateien sind fertig
- [ ] Alle CSS- und JavaScript-Dateien sind vorhanden
- [ ] Alle Bilder sind optimiert und komprimiert
- [ ] FTP-Zugangsdaten sind notiert
- [ ] FTP-Client ist installiert und konfiguriert
- [ ] Dateistruktur ist korrekt
- [ ] Alle Dateinamen sind kleingeschrieben
- [ ] Keine Umlaute in Dateinamen
- [ ] Domain zeigt auf All-Inkl Hosting
- [ ] SSL-Zertifikat ist aktiviert

---

## Nächste Schritte nach dem Upload

1. **Website testen** - Überprüfe alle Funktionen
2. **SEO optimieren** - Füge Meta-Tags hinzu
3. **Analytics einrichten** - Überwache Besucher
4. **Pinterest-Pins erstellen** - Beginne mit Traffic
5. **Amazon-Links hinzufügen** - Starte Monetarisierung
6. **Artikel regelmäßig aktualisieren** - Halte Content frisch

---

## Viel Erfolg mit deiner Website! 🚀

Wenn du Fragen hast oder Hilfe brauchst, kontaktiere den All-Inkl Support oder schreib mir eine Nachricht.
