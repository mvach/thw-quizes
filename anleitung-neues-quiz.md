# Anleitung: Aus einem THW-Script ein Quiz machen

Diese Anleitung fasst zusammen, wie wir vom Script (PDF) zur Quiz-App gekommen sind –
damit die nächsten Quizzes (weitere THW-Scripts) schneller und mit weniger Nachbesserungen
entstehen. Referenzprojekt: `FüUF26 – Taktische Zeichen Grundlagen` (dieses Repo).

## Die Bausteine

| Baustein | Ort | Zweck |
|---|---|---|
| Quell-PDF (Script) | Repo-Root | Quelldokument; wird nicht ins Repo committet (nur `gen/` und `errors/` stehen in der `.gitignore`, die PDF einfach nie `git add`en) |
| Extraktion/Scratch | `gen/` | Zwischenschritte: Text, Seitenrenders, Extraktionsskripte (git-ignored, lokal behalten!) |
| Quiz-App (Core) | `page/` (app.js, index.html, style.css) | script-agnostisch – für ein neues Script unverändert übernehmbar |
| Fragen-Daten | `page/kategorien/kap<NR>.js` | pro Kategorie eine Datei, Format: `page/kategorien/README.md` |
| Zeichenbilder | `page/signs/<name>.png` | aus dem PDF extrahiert |
| Fortschritts-Tracking | `kategorien.md` (Repo-Root) | Kapitel des Scripts als Kategorien, Status TODO / IGNORED FOR NOW / DONE |

## Schritt 1 – Script sichten und Kategorien festlegen

1. PDF in den Repo-Root legen (nicht committen).
2. Text extrahieren (pymupdf) → `gen/extracted_text.txt`; Seiten rendern → `gen/page_renders/page_NN.png`.
3. **Kapitel bzw. Tabellen des Scripts = Kategorien des Quizzes.** Die Überschriftenstruktur
   des Scripts 1:1 übernehmen (inkl. Unterkapitel wie 2.1/2.2), das hält Quiz und Script
   deckungsgleich und macht Nachtragen einfach.
4. Tracking-Datei (`kategorien.md`) anlegen: jede Kategorie als `### <Nr>. <Name>` unter
   `## TODO`, mit Notizen („Tab. 9 abgedeckt“, „S. 54–55 offen“). Kategorien, die kein
   Quiz-Material hergeben, unter `## IGNORED FOR NOW` dokumentieren – mit Begründung.
   Erledigte Kategorien unter `## DONE` nachtragen. Diese Datei ist der Arbeitsplan: erst
   hier einordnen, dann Fragen schreiben.

## Schritt 2 – Zeichenbilder extrahieren

Bewährte Technik (Referenz: `gen/extract_todo_signs.py`, pymupdf + PIL):

1. Tabellenzeile über den Label-Text lokalisieren (`get_text('dict')`).
2. Vektorzeichnungen in der Zeichen-Spalte gruppieren (`get_drawings`) → Crop-Rechteck.
3. Region mit hoher Auflösung rendern (400 DPI), Hintergrund mit PIL transparent machen,
   Weißraum trimmen, etwas Padding (≈18 px).
4. Eingebettete Bilder (Rastergrafiken im PDF, `gen/pdf_images/`) direkt ausschneiden.
5. Ziel: `page/signs/<name>.png`. Der Dateiname ohne `.png` ist die ID im Fragen-Daten.

**Namenskonventionen für Zeichen-IDs** (kleingeschrieben, Umlaute ausgeschrieben,
Gruppen-Präfix statt CamelCase):

- `fz_*` Fahrzeuge, `tk_*` Telekommunikation, `g_*` Gefahren, `bau_*` Bauarten,
  `groesse_*` Größenordnungen, `grenze_*` Grenzen, `thw_*` THW-spezifisch
- Umlaute: `ue/oe/ae/ss` (z. B. `fz_wechselbruecke`), keine Umlaut-/Sonderzeichen in Dateinamen
- Einprägsame, sprechende Namen – die IDs stehen in Debug-Ansicht und Fehlertexten

## Schritt 3 – Fragen authorieren

Format und Pflichtfelder: `page/kategorien/README.md` (options/correctIndex, modes,
prompts, reverse, prompt). Diese Regeln haben wir uns teuer erarbeitet:

1. **Kanonische Namen.** Jedes Zeichen/jeder Begriff bekommt genau einen verbindlichen
   Namen (z. B. `Stelle / Einrichtung`), und **alle** Vorkommen – als richtige Antwort
   und als Distraktor – nutzen exakt diese Schreibweise. Die App matcht per exaktem
   String-Vergleich; schon `Stelle/Einrichtung` vs. `Stelle / Einrichtung` führt dazu,
   dass im Modus „Bedeutung → Zeichen“ der Button auf Text zurückfällt statt das Bild zu zeigen.
2. **Distraktoren müssen existieren.** In zeichenbasierten Kategorien jede Option ein
   echtes Zeichen sein (idealerweise aus derselben Kategorie/Tabelle) – keine Begriffe
   ohne zugehöriges Zeichenbild („Fahrzeug“, „Anhänger“, solange es dafür kein extrahiertes
   Bild mit passender Antwort gibt).
3. **Gut verwechselbare Distraktoren wählen** (z. B. Person/Tier, Land-/Wassergebundenes
   Fahrzeug, ähnliche Abkürzungen) – das ist der Lerneffekt.
4. **4 Optionen, `correctIndex` 0–3**, immer genau eine richtige Antwort. Die App mischt
   die Reihenfolge selbst.
5. **Zeichenfragen** (`sign`) für alles mit Bild; **Textfragen** (`text`) für Theorie,
   Abkürzungen, Notationen. Für beidseitiges Lernen (Begriff zeigen → richtige Option
   wählen) bekommt eine Textfrage einen `reverse`-Block (siehe kap2.js).
6. **Modus-Labels und Fragentitel gehören in die Kategoriedatei** (`modes`, `prompts`
   je Fragetyp `sign`/`text`) – die App hat keine Defaults. Passende Titel je Kategorie
   wählen (z. B. „Was bedeutet diese Abkürzung?“ bei Abkürzungstabellen). Bei gemischten
   Kategorien (Zeichen- + Textfragen) beide Typen definieren.
7. **Fragennummer** `nr`: Kapitelpräfix + laufende Nr. (`1-1`, `2.1-3`), eindeutig pro
   Kategorie.

## Schritt 4 – In die App einbinden

1. Neue Kategoriendatei in `page/index.html` **und** `page/vorschau.html` per
   `<script src="kategorien/kap<NR>.js">` einbinden.
2. Sortierung der Startseite erfolgt automatisch über `page` (PDF-Seite) – pro Kategorie
   die Script-Seite angeben.
3. Die App selbst (app.js, style.css, Screens) kennt keine Script-Inhalte und kann für
   ein neues Script unverändert übernommen werden: **neues Quiz = neues Repo/Verzeichnis,
   Core kopieren, `kategorien/` + `signs/` + Tracking-md austauschen.**

## Schritt 5 – Prüfen (pro Kategorie und am Ende)

1. **Startseite:** die Validierungsbox zeigt fehlerhafte Kategorien/Zeilen an – muss leer sein.
   Geprüft wird u. a.: 4 Optionen, gültiger `correctIndex`, doppelte `nr`, fehlende
   `modes`/`prompts` (je nachdem, was die Kategorie braucht).
2. **Debug-Modus** (Button auf der Kategorie-Karte): Frage in Script-Reihenfolge mit
   Dateiname, richtiger Antwort, Optionen und Rückrichtung durchgehen – Fehler in den
   Daten (falsches Bild, falsche Zuordnung) fallen hier am schnellsten auf.
3. **`vorschau.html`:** alle Fragen mit Bildern auf einen Blick (Layout/Fehlerbilder).
4. **Beide Modi durchklicken.** Warnsignal: Buttons, die innerhalb einer Frage teils
   Bild, teils Text zeigen → Ursache ist fast immer Regel 1 oder 2 aus Schritt 3.
5. Lokal testen: `cd page && python3 -m http.server 8000`.

## Lessons Learned (Fehler aus diesem Projekt nicht wiederholen)

| Problem | Ursache | Regel danach |
|---|---|---|
| Antwort-Buttons zeigten teils Text statt Zeichen (Modus „Bedeutung → Zeichen“) | Schreibvarianten desselben Begriffs in Optionen und Antworten; Distraktoren ohne Zeichen | kanonische Namen (Schritt 3.1/3.2) |
| Modus „Bedeutung → Zeichen“ zeigte bei Textfragen die richtige Antwort als „Frage“ an | Modus-Logik war nur auf Zeichenfragen ausgelegt | `reverse`-Block für Textfragen mit Rückrichtung, sonst richtungsneutral (kap2.js) |
| Überschrift „Was bedeutet dieses Zeichen?“ über Theoriefragen | Titel hardcoded in app.js, unabhängig vom Fragetyp | Titel liegen in den Kategorien (`prompts` je Typ), App validiert |
| Modus-Umschalter ohne Funktion bei reinen Textkategorien | Umschalter global, unabhängig vom Kategorie-Inhalt | Umschalter wird ausgeblendet, wenn keine Frage ihn nutzt |
| Kreise in breiten Zeichen erschienen im Quiz oval (z. B. „Sammeln“) | Inline `height:100px` + CSS `max-width` klemmen die Breite, die Höhe bleibt fix → Seitenverhältnis verzerrt | `object-fit: contain` in allen img-Regeln (Frage, Antwort-Buttons, Debug) |

## Werkzeuge

- `pymupdf` (Text/Zeichnungen/Render), `PIL` (Transparenz/Trim/Padding) – Extraktion
- Extraktionsskripte in `gen/` liegen lokal und sind **nicht im Repo** (`.gitignore`).
  Für Wiederholbarkeit: Skripte und die Crop-Parameter pro Script aufheben – die
  Extraktion ist der aufwändigste Schritt und sollte nicht zweimal erfunden werden.
- Statische App: kein Build, kein Server; `python3 -m http.server` zum lokalen Testen,
  GitHub Pages zum Veröffentlichen (siehe README.md).
