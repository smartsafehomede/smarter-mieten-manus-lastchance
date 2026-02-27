# Bild-Spezifikationen für Smarter Mieten

## Übersicht

Diese Dokumentation beschreibt alle Bilder, die auf der Website benötigt werden. Alle Bilder sind derzeit Platzhalter und müssen durch echte Bilder ersetzt werden.

---

## 1. Hero-Section (Startseite)

**Dateiname:** `hero-banner.jpg`  
**Größe:** 1920 x 600 Pixel  
**Format:** JPG oder WebP  
**Beschreibung:** Modernes, ansprechendes Bild für die Hauptseite  
**Motiv-Empfehlungen:**
- Moderne Mietwohnung mit Smart-Home-Elementen
- Kabellose Türklingel im Fokus
- Helle, freundliche Atmosphäre
- Technologie-Kontext (z.B. Smartphone, Tablet)

**Verwendung:** `client/src/pages/Home.tsx` (Hero-Section)

---

## 2. Kategorie-Banner

### 2.1 Türklingel Tests
**Dateiname:** `category-doorbell-tests.jpg`  
**Größe:** 800 x 400 Pixel  
**Format:** JPG oder WebP  
**Motiv:** Verschiedene Türklingel-Modelle, Produktvergleich  
**Verwendung:** Kategorie-Seite "Türklingel Tests"

### 2.2 Installations-Tipps
**Dateiname:** `category-installation-tips.jpg`  
**Größe:** 800 x 400 Pixel  
**Format:** JPG oder WebP  
**Motiv:** Handwerkliche Installation, DIY-Kontext, Werkzeuge  
**Verwendung:** Kategorie-Seite "Installations-Tipps"

### 2.3 Smart Home für Mieter
**Dateiname:** `category-smart-home-renters.jpg`  
**Größe:** 800 x 400 Pixel  
**Format:** JPG oder WebP  
**Motiv:** Mietwohnung mit verschiedenen Smart-Home-Geräten  
**Verwendung:** Kategorie-Seite "Smart Home für Mieter"

### 2.4 Ratgeber und Recht
**Dateiname:** `category-guides-legal.jpg`  
**Größe:** 800 x 400 Pixel  
**Format:** JPG oder WebP  
**Motiv:** Rechtliche Dokumente, Mietvertrag, Beratung  
**Verwendung:** Kategorie-Seite "Ratgeber und Recht"

---

## 3. Artikel-Header-Bilder

### 3.1 Artikel: "Die beste kabellose Türklingel für Mietwohnungen"
**Dateiname:** `article-best-doorbell.jpg`  
**Größe:** 1200 x 600 Pixel  
**Format:** JPG oder WebP  
**Motiv:** Premium Türklingel-Modell, hochwertig fotografiert  
**Verwendung:** Artikel-Seite

### 3.2 Artikel: "Installation ohne Bohren - Schritt für Schritt"
**Dateiname:** `article-installation-guide.jpg`  
**Größe:** 1200 x 600 Pixel  
**Format:** JPG oder WebP  
**Motiv:** Installations-Prozess, Werkzeuge, Schritt-für-Schritt  
**Verwendung:** Artikel-Seite

### 3.3 Artikel: "Sicherheit in der Mietwohnung - Was ist erlaubt?"
**Dateiname:** `article-security-legal.jpg`  
**Größe:** 1200 x 600 Pixel  
**Format:** JPG oder WebP  
**Motiv:** Sicherheit, Schloss, Mietwohnung, Vertrauen  
**Verwendung:** Artikel-Seite

### 3.4 Artikel: "Türklingel vs. Türsprechanlage - Der Vergleich"
**Dateiname:** `article-doorbell-comparison.jpg`  
**Größe:** 1200 x 600 Pixel  
**Format:** JPG oder WebP  
**Motiv:** Vergleich von Produkten nebeneinander  
**Verwendung:** Artikel-Seite

### 3.5 Artikel: "Smart Home für Anfänger - Das solltest du wissen"
**Dateiname:** `article-smart-home-beginners.jpg`  
**Größe:** 1200 x 600 Pixel  
**Format:** JPG oder WebP  
**Motiv:** Anfänger-freundlich, einfache Technologie, Lernkontext  
**Verwendung:** Artikel-Seite

---

## 4. Produkt-Bilder (in Artikeln)

**Größe:** 300 x 300 Pixel  
**Format:** JPG oder WebP  
**Anzahl:** 3-5 verschiedene Türklingel-Modelle pro Artikel

**Beispiele:**
- `product-arlo-essential.jpg` - Arlo Essential Video Doorbell
- `product-logitech-circle.jpg` - Logitech Circle View Doorbell
- `product-eufy-video.jpg` - Eufy Video Doorbell
- `product-wyze-doorbell.jpg` - Wyze Video Doorbell
- `product-reolink-doorbell.jpg` - Reolink Video Doorbell

**Verwendung:** Produkt-Boxen in den Artikel-Seiten

---

## 5. Icon-Bilder (optional)

**Größe:** 64 x 64 Pixel  
**Format:** PNG mit Transparenz  
**Anzahl:** 5-10 verschiedene Icons

**Beispiele:**
- `icon-check.png` - Häkchen für Vorteile
- `icon-warning.png` - Warnung für Nachteile
- `icon-price.png` - Preis-Icon
- `icon-rating.png` - Bewertungs-Icon
- `icon-installation.png` - Installations-Icon

---

## Bildquellen und Empfehlungen

### Kostenlose Bildquellen:
1. **Unsplash** (https://unsplash.com)
   - Suchbegriffe: "smart home", "doorbell", "apartment", "installation"

2. **Pexels** (https://www.pexels.com)
   - Suchbegriffe: "wireless doorbell", "home security", "apartment"

3. **Pixabay** (https://pixabay.com)
   - Suchbegriffe: "Türklingel", "Smart Home", "Mietwohnung"

### Bezahlte Bildquellen:
1. **Shutterstock** - Professionelle Produktfotos
2. **Getty Images** - Hochwertige Bilder
3. **Adobe Stock** - Große Auswahl

### Amazon-Produktbilder:
- Sie können auch direkt Produktbilder von Amazon verwenden (mit Vorsicht bezüglich Urheberrecht)
- Besser: Eigene Produktfotos machen oder lizenzfreie Alternativen nutzen

---

## Bild-Optimierung für Web

### Größe optimieren:
```bash
# Mit ImageMagick (Linux/Mac):
convert input.jpg -resize 1920x600 -quality 85 output.jpg

# Mit Online-Tools:
- TinyPNG (https://tinypng.com)
- Compressor.io (https://compressor.io)
```

### Formate:
- **JPG:** Für Fotos und komplexe Bilder (Standard)
- **WebP:** Für bessere Kompression (modern)
- **PNG:** Nur für Icons und Grafiken mit Transparenz

### Empfohlene Kompression:
- Qualität: 80-85% (guter Kompromiss zwischen Größe und Qualität)
- Maximale Dateigröße: 200-300 KB pro Bild

---

## Bild-Upload zur Website

### Schritt 1: Bilder in den richtigen Ordner hochladen
```
/client/public/images/
├── hero-banner.jpg
├── category-doorbell-tests.jpg
├── category-installation-tips.jpg
├── category-smart-home-renters.jpg
├── category-guides-legal.jpg
├── article-best-doorbell.jpg
├── article-installation-guide.jpg
├── article-security-legal.jpg
├── article-doorbell-comparison.jpg
├── article-smart-home-beginners.jpg
└── products/
    ├── product-arlo-essential.jpg
    ├── product-logitech-circle.jpg
    └── ...
```

### Schritt 2: Bild-Pfade in den HTML-Dateien aktualisieren

**In Home.tsx:**
```jsx
<img src="/images/hero-banner.jpg" alt="Hero Banner" />
```

**In CategoryPage.tsx:**
```jsx
<img src="/images/category-doorbell-tests.jpg" alt="Kategorie Banner" />
```

**In ArticlePage.tsx:**
```jsx
<img src="/images/article-best-doorbell.jpg" alt="Artikel Header" />
<img src="/images/products/product-arlo-essential.jpg" alt="Produkt" />
```

---

## Checkliste für Bild-Ersetzung

- [ ] Hero-Banner (1920x600)
- [ ] 4 Kategorie-Banner (800x400 jeweils)
- [ ] 5 Artikel-Header-Bilder (1200x600 jeweils)
- [ ] Produkt-Bilder (300x300 jeweils)
- [ ] Icons (64x64 jeweils, optional)
- [ ] Alle Bilder komprimiert und optimiert
- [ ] Alle Bild-Pfade in den HTML-Dateien aktualisiert
- [ ] Website getestet und alle Bilder laden korrekt

---

## Tipps für beste Ergebnisse

1. **Konsistenz:** Verwende einen konsistenten Stil für alle Bilder
2. **Qualität:** Hochwertige Bilder wirken professioneller
3. **Relevanz:** Bilder sollten zum Inhalt passen
4. **Optimierung:** Bilder müssen für Web optimiert sein (nicht zu groß)
5. **Alt-Text:** Alle Bilder sollten aussagekräftige Alt-Texte haben
6. **Farben:** Bilder sollten zur Farbschema passen (Navy Blue, Gold, Grau)

---

## Weitere Ressourcen

- [Web Image Optimization Guide](https://web.dev/image-optimization/)
- [Responsive Images](https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Responsive_images)
- [Image SEO Best Practices](https://www.semrush.com/blog/image-seo/)
