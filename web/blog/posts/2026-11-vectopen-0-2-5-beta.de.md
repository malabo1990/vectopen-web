---
title: "Vectopen 0.2.5-beta: SVGs mit 500.000 Formen in Sekunden, Muster, Live-Formeffekte, Drucken und eine aufgeräumtere Oberfläche"
date: 2026-11-30
summary: "61 Änderungen seit 0.2.4: ein SVG mit 500.000 Formen öffnet sich in 5,6 s statt 71 s, mit einem Zehntel des Speichers; nicht-destruktive Muster; 17 Live-Formeffekte; Drucken mit echter Vorschau; Messer, Schere und Vektor-Radiergummi; Tastenkürzel-Schemata für Affinity, Illustrator und Inkscape; ein neues Einstellungsfenster; und im Leerlauf verbraucht die App keine CPU mehr."
tags: [release, performance, patterns, effects, print, interface]
draft: false
---

Die [0.2.4-beta](./post.html?p=2026-11-vectopen-0-2-4-beta) erschien am
23. November. Eine Woche und **61 Änderungen** später kommt die
**0.2.5-beta**. Sie konzentriert sich auf drei Dinge: **sehr große
Dokumente**, **Produktionsarbeit** (Muster, Live-Effekte, Drucken) und eine
Oberfläche, die in allen drei Modi gleich aussieht und sich gleich verhält.

**[0.2.5-beta herunterladen &rarr;](https://github.com/malabo1990/-Vectopen/releases/tag/v0.2.5-beta)**
&nbsp;Windows (.exe-Installer oder .zip) · macOS universal (.dmg / .zip) · Linux (.deb, .rpm, .tar.gz) · Android (.apk, Vorschau)

Wenn du schon die 0.2.4 hast, erscheint der Hinweis auf die neue Version im
Logo-Fenster und installiert sie mit einem Klick. Die Screenshots zeigen die
englische Oberfläche.

## 0.2.4 und 0.2.5 im Überblick

| | 0.2.4-beta | 0.2.5-beta |
|---|---|---|
| SVG mit 500.000 Formen öffnen | 71 s · 20,7 GB RAM | **5,6 s · 2,1 GB** |
| CPU, wenn du nichts anfasst | ≈40 % eines Kerns (≈70 % mit 500.000 Formen) | **≈0 %** (zeichnet nur neu, wenn sich etwas ändert) |
| Speicher pro einfacher Form in riesigen Dokumenten | ≈13 KB | **≈130 Byte** |
| Speicher pro Rechteck | 19,5 KB | **12,8 KB** |
| 12.000 Formen nacheinander erstellen | 9,1 s | **1 s** |
| Hänger direkt nach dem Erstellen von 3.000 Formen | 19 s | **0,1 s** |
| Eine Auswahl von 20.000 Formen ziehen | 126 ms pro Bild | **74 ms** |
| Sie loslassen | 1,3 s | **0,8 s** |
| Eine Seite mit 20.000 Formen verschieben, herausgezoomt | 27 ms pro Bild | **0,5 ms** |
| Muster | — | **30 eingebaute**, dazu eigene aus einer Auswahl oder einem Bild |
| Live-Formeffekte | — | **17** (Bogen, Welle, Verdrehen, radiale Wiederholung, Versatz…) |
| Drucken | — | **Drucker oder PDF**, Kacheln, Schnittmarken, Anschnitt |
| Pfade schneiden | — | **Messer, Schere, Vektor-Radiergummi** |
| Tastenkürzel-Schemata | Vectopen | **Vectopen, Affinity Designer, Illustrator, Inkscape** |
| Einstellungsfenster | 5 kleine Reiter | **8 Kategorien mit Suche** |
| Debugger-Warnungen | 48 | **0** |
| Automatische Unit-Tests | 860+ | **1.047** (plus Hunderte End-to-End-Prüfungen) |

Und im Vergleich mit anderen Editoren, mit demselben SVG mit 500.000 Formen
auf demselben PC:

| | Bereit zum Arbeiten | Speicher |
|---|---|---|
| **Vectopen 0.2.5** | **5,6 s** | **2,1 GB** |
| VectorCraft | ≈7,8 s | 2,9 GB |
| Vectopen 0.2.4 | 71 s | 20,7 GB |
| Inkscape | nach 40 min nicht fertig | — |

## 1. Riesige Dokumente, endlich schnell

Große SVGs werden jetzt von nativem Code auf allen CPU-Kernen gelesen.
Einfache Formen hintereinander (Rechtecke, Ellipsen, Sterne, Polygone und
einfarbige Pfade ohne Effekte) sind nicht mehr jeweils ein eigenes Objekt:
Sie werden in **Blöcken zu 512 als ein einziges Mesh gezeichnet**. Klickst du
eine an, wird sie an derselben Stelle der Stapelreihenfolge wieder zu einer
normalen Form und lässt sich wie gewohnt bearbeiten. Die `.vtp`-Datei ändert
sich nicht, ältere Versionen öffnen sie weiterhin.

- 500.000 Formen: etwa **360 fps** mit allem im Bild und **800 fps** bei
  100 % Zoom; ein Klick auf eine Form dauert ≈35 ms.
- Herausgezoomt wird eine Seite mit Tausenden Formen als Textur
  zwischengespeichert (27 ms → 0,5 ms pro Bild beim Verschieben). In
  Dokumenten ab 8 Seiten schlafen entfernte Seiten.
- Vectopen **zeichnet im Leerlauf nicht mehr neu**: der Lüfter deines Laptops
  bleibt leise.

![50.000 Formen auf einer Seite, in der Pro-Oberfläche](../media/shots/025_50000_figuras.webp)

## 2. Nicht-destruktive Muster

Ein neues **Muster**-Bedienfeld neben den Effekten (in Smart und Modern der
Knopf **Muster** in der oberen Leiste; in Pro ein Reiter und ein Knopf in der
Leiste). Ein Muster ist eine **Ressource des Dokuments**: mehrere Objekte
können es teilen, und es zu bearbeiten (Farbe, Hintergrund, Größe, Stärke,
Variation) ändert sie alle. Skalierung, Drehung, Versatz und Deckkraft gehören
zu jedem Objekt. Entfernst du das Muster, kommt die vorige Füllung zurück.

- Eingebaute Bibliothek: **Geometrisch** (Streifen, Punkte, Raster,
  Schachbrett, Zickzack, Sechsecke, Wellen, Kreuzschraffur…), **Dekorativ**
  (Sterne, Herzen, Blumen, Blätter, Schuppen, Konfetti), **Texturen**
  (Rauschen, Körnung, Papier, Stoff) und **Materialien** (Ziegel, Holz, Stein,
  Fliesen).
- **Aus Auswahl** macht aus deinen Objekten ein Vektormuster; **Aus Bild**
  erstellt eines aus einer Bitmap.
- Funktioniert mit Rechtecken, Ellipsen, Sternen, Polygonen, Pfaden mit
  Löchern, Gruppen und booleschen Ergebnissen. Export als echtes `<pattern>` in
  SVG und als Kacheln in PDF.
- 2.000 Formen mit Muster werden in etwa 2 ms pro Bild gezeichnet.

![Sechs Formen, sechs Muster und das Muster-Bedienfeld](../media/shots/025_patrones.webp)

## 3. Live-Formeffekte

Das Bedienfeld **Effekte** hat eine neue Gruppe **Form**, wie die Pfadeffekte
von Inkscape oder das Aussehen-Bedienfeld von Illustrator: **Pfad versetzen,
Ecken abrunden, Spiegeln, Radiale und Raster-Wiederholung, Transformieren,
Aufrauen, Zickzack, Zusammenziehen und Aufblasen, Verdrehen, Bogen, Welle**
und mehr. Sie sind nicht-destruktiv: bearbeite sie, schalte sie aus,
speichere sie oder **wandle sie um** in echte Pfade.

Sie wirken auf Formen, **Pinselstriche** (der Strich behält Stil und Druck),
**Text** (die Buchstaben biegen sich und behalten ihre Löcher und Farben) und
**Gruppen** (ein Bogen für die ganze Gruppe). Auswahl, Klicken und Export
folgen der entstandenen Form.

![Bogen auf einem Titel, radiale Wiederholung eines Blütenblatts, Welle und Verdrehen](../media/shots/025_efectos_forma.webp)

## 4. Drucken

**Drucken (Strg+P)** schickt deine Seiten an jeden Systemdrucker (CUPS unter
Linux und macOS, Windows-Druck) oder speichert sie als PDF: Kopien,
Seitenbereich, Papier, Anpassen / 100 % / **Kacheln** für Poster,
beidseitiger Druck, **Schnittmarken** und Anschnitt. Die Vorschau rechts
zeigt **das echte Blatt**, wie es gedruckt wird.

![Der Druckdialog mit echter Vorschau des Blatts](../media/shots/025_imprimir.webp)

## 5. Pfadbearbeitung und Zeichnen

- **Messer** (eine Linie ziehen), **Schere** (auf eine Kontur klicken) und
  **Vektor-Radiergummi** (ziehen; `[` und `]` ändern die Größe).
- **Knotenaktionen**: löschen und Form behalten, **Verbinden**, **Mit Linie
  verbinden**, **Teilen**, Vereinfachen und Schließen / Öffnen, in einem
  Bedienfeld, das jede Aktion erklärt.
- Weniger Knoten beim Umwandeln in Kurven, beim Vektorisieren (−50 % bis
  −77 %) und beim Zeichnen mit dem Pinsel, ohne die Form zu verzerren.
- **Pinsel zu Vektorfüllung**: aktiviere *Am Ende in Füllung umwandeln (SVG)*
  und jeder Strich wird beim Loslassen des Stifts zu einer bearbeitbaren
  gefüllten Form, in einem einzigen Rückgängig-Schritt. Ein Knopf wandelt
  bereits gezeichnete Striche um.

![Das Pinsel-Bedienfeld mit der neuen Option Vektorfüllung](../media/shots/025_pincel_relleno.webp)

## 6. Eine aufgeräumte, einheitliche Oberfläche

Die **Einstellungen** wurden wie bei Blender und Godot neu gebaut: Kategorien
mit Symbolen links (Oberfläche und Fenster, Design und Farben,
Zeichen-Standards, Lineale und Hilfslinien, Einrasten, Bearbeiten und Dateien,
Bedienfelder, KI-Integrationen), ein **Suchfeld** und ein kompaktes Fenster,
das du überallhin **ziehen** kannst.

![Das neue Einstellungsfenster](../media/shots/025_configuracion.webp)

![Die Suche nach „guide“ lässt nur die Kategorien übrig, die es enthalten](../media/shots/025_configuracion_buscar.webp)

**Tastenkürzel-Schemata**: das Tastatur-Bedienfeld bietet jetzt die
Belegungen von **Vectopen, Affinity Designer, Adobe Illustrator und
Inkscape**, damit deine Hände schon wissen, wo alles ist.

![Tastatur und Maus mit dem Adobe-Illustrator-Schema](../media/shots/025_atajos.webp)

Alle **Werkzeug-Bedienfelder** teilen jetzt den flachen, ruhigen Stil des
Ebenen-Bedienfelds: dieselben Abschnittstitel, dieselben Schalter,
Kontrollkästchen und Auswahllisten, keine knallblauen Knöpfe mehr.

![Werkzeug-Bedienfelder: Formen, Text, Bézier, Beleuchtung, Überblenden und Tabelle](../media/shots/025_paneles.webp)

Weitere Details:

- Der Farbwähler in Smart hat Felder für **Füllung / Kontur** (und ⇄ zum
  Tauschen), wie Pro.
- **Pro**: Logo und Name links (wie in Modern), ein **Exportieren**-Knopf mit
  Text, ein Muster-Knopf, etwas größere Knöpfe, und ein Klick auf den aktiven
  Reiter **klappt seine Gruppe ein**, wie in Affinity.
- **Tabelle einfügen** liegt im Text-Bedienfeld; neue Tabellen wirken ruhiger
  und das Tabellen-Bedienfeld verdeckt die Tabelle nicht mehr.
- Der Dialog *Änderungen speichern?* ist klarer: **Speichern** in Grün,
  **Nicht speichern** in Rot, Abbrechen neutral.

![Füllung- und Konturfelder im Farbwähler von Smart](../media/shots/025_relleno_trazo.webp)

![Die Pro-Oberfläche](../media/shots/025_pro.webp)

## Außerdem in dieser Version

- **2D-Beleuchtung**: ein Licht kann auf seiner eigenen Seite bleiben; neue
  **Linien- / Flächenlichter** und **Gobos** (Fenster, Jalousie, Blätter,
  Punkte oder ein eigenes Bild); Fase und 3D-Relief vom Szenenlicht
  beleuchtet; Lichter und Schatten im SVG- und PDF-Export.
- **Layout**: Auto-Layout-Einstellungen pro Element mit Griffen auf der
  Zeichenfläche, Serienfelder mit Fotos, ein selbstaktualisierendes
  Seitenverzeichnis, Musterseiten für gerade / ungerade Seiten und Druckbögen.
- **Bildmaterial umfärben**, **Export-Bereiche** und ein moderner,
  barrierearmer **Mauszeiger**.
- Korrekturen: Ziehen, das manchmal den Rückgängig-Verlauf übersprang,
  Spiegeln und dann Ziehen, Umschalt + Klick auf Knoten, Esc zum Abwählen,
  sichereres Lesen von Dateien und mehr.

## Gesucht: iOS- und macOS-Entwickler – und Spenden

Vectopen wird von **einer einzigen Person** gemacht, ohne Firma dahinter,
ohne Konten, ohne Telemetrie und ohne Bezahlversion. Zwei Plattformen
brauchen Leute, die die passende Hardware haben:

- **macOS-Entwickler**: die Universal-Version (Intel und Apple Silicon) wird
  unter Linux gebaut und ist **noch nicht auf einem echten Mac bestätigt**.
  Ich suche jemanden mit einem Mac, der sie gründlich testet, bei
  **Signierung und Notarisierung** hilft, damit macOS nicht mehr warnt, und
  den KI-Vektorisierer auf **Intel-Macs** bringt (Erfahrung mit ONNX Runtime
  ist ein Plus).
- **iOS- / iPadOS-Entwickler**: jemand mit einem Mac und **Xcode**, der
  **Vectopen für iPad und iPhone exportieren**, signieren und auf echten
  Geräten testen kann. Godot unterstützt iOS bereits; es fehlen Hände zum
  Bauen, Testen und Anpassen der Oberfläche an Touch und Apple Pencil.

Wenn du helfen kannst, schreib mir auf [Telegram](https://t.me/vectopen) oder
[Reddit](https://www.reddit.com/r/Vectopen_editor/) oder eröffne ein Issue auf
[GitHub](https://github.com/malabo1990/-Vectopen/issues).

**Spenden** erlauben mir, mehr Stunden in Vectopen zu stecken und all das
schneller zu erreichen (iPad, signierte Versionen, CMYK, die Web-Version…).

**[Auf GitHub Sponsors unterstützen &rarr;](https://github.com/sponsors/malabo1990)**
&nbsp;(monatlich oder einmalig)

Wenn du nicht spenden kannst, hilft es auch sehr, dem
[Repository](https://github.com/malabo1990/-Vectopen) einen Stern zu geben,
die Beta auszuprobieren und zu melden, was nicht funktioniert.

## Bekannte Probleme

- **Windows**: der Reiter **Vektorisieren** braucht Microsofts *Visual C++
  Redistributable* und DirectML; wenn er sich nicht öffnet, installiere das
  Visual-C++-Redistributable.
- **CMYK**-Farbe für den professionellen Druck gibt es noch nicht (PDF, EPS
  und Drucken verwenden RGB).
- Die Versionen sind noch nicht signiert: unter Windows *Weitere Informationen
  → Trotzdem ausführen*; unter macOS beim ersten Mal Rechtsklick auf die App →
  *Öffnen*.

Die vollständigen Versionshinweise stehen auf
**[GitHub](https://github.com/malabo1990/-Vectopen/releases/tag/v0.2.5-beta)**.
Einen Fehler gefunden? Sag es uns auf [Telegram](https://t.me/vectopen),
[Reddit](https://www.reddit.com/r/Vectopen_editor/) oder
[GitHub](https://github.com/malabo1990/-Vectopen/issues).
