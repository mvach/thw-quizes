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
| Fragen-Editor | `editor/editor.html` (neben `page/`) | Fragen bearbeiten, schreibt die kap-Dateien zurück; Zeichen-Sidebar mit Klick-Übernahme |
| Zeichen-Manifest | `page/signs-manifest.js` | generiert (`gen/build_sign_manifest.py`): alle Zeichen in `page/signs/` für die Editor-Sidebar |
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

Bewährte Technik (Referenz: `gen/extract_todo_signs.py`, `gen/extract_abb5_9.py`, pymupdf + PIL):

1. Tabellenzeile über den Label-Text lokalisieren (`get_text('dict')`).
2. Vektorzeichnungen in der Zeichen-Spalte gruppieren (`get_drawings`) → Crop-Rechteck.
3. Region mit hoher Auflösung rendern (400 DPI), Hintergrund mit PIL transparent machen,
   Weißraum trimmen, etwas Padding (≈18 px).
4. Eingebettete Bilder (Rastergrafiken im PDF, `gen/pdf_images/`) direkt ausschneiden.
5. Ziel: `page/signs/<name>.png`. Der Dateiname ohne `.png` ist die ID im Fragen-Daten.
6. Danach `gen/build_sign_manifest.py` ausführen – es erzeugt `page/signs-manifest.js`
   (Liste aller Zeichen), damit neue Zeichen sofort in der Editor-Sidebar auftauchen.

**Zeichen aus Abbildungen (nicht aus Tabellen)** — Layout-Dump statt Tabellenzeile:

- Per `get_text('dict')` + `get_drawings` die Zeichen-Region bestimmen. Text direkt
  unter dem Zeichen (Herkunft/Name, z. B. „A-STADT") **gehört zum Zeichen**, die
  Bildunterschrift („Abb. 7: …") **nicht** — Crop-Grenze zwischen beidem.
- ~2 pt Rand um jeden Crop, damit die Ecken sicher Hintergrund sind. Liegt die Ecke
  auf der Zeichenlinie, wird die Strichfarbe als „Hintergrund" gelöscht und das
  Zeichen fällt auseinander.
- **Ohne `alpha=True` rendern:** mit Alpha sind unbedeckte Bereiche transparent-schwarz,
  die Eckfarben-Transparenz löscht dann alle dunklen Pixel (z. B. einen rein-schwarzen
  Kreis), während fast-schwarzer Text (RGB 28/28/27) knapp überlebt → halbfertiges Zeichen.
- Ohne Bildansicht prüfbar: erwartete Inhaltsgröße aus den PDF-Vektordaten (pt × 400/72)
  gegen die getrimmte PNG vergleichen — weicht sie ab, ist der Crop falsch.

**Namenskonventionen für Zeichen-IDs** (kleingeschrieben, Umlaute ausgeschrieben,
Gruppen-Präfix statt CamelCase):

- `fz_*` Fahrzeuge, `tk_*` Telekommunikation, `g_*` Gefahren, `bau_*` Bauarten,
  `groesse_*` Größenordnungen, `grenze_*` Grenzen, `thw_*` THW-spezifisch
- Umlaute: `ue/oe/ae/ss` (z. B. `fz_wechselbruecke`), keine Umlaut-/Sonderzeichen in Dateinamen
- Einprägsame, sprechende Namen – die IDs stehen in Debug-Ansicht und Fehlertexten

## Schritt 3 – Fragen authorieren

Format und Pflichtfelder: `page/kategorien/README.md` (forward/reverse-Blöcke, modes).
Jede Frage besteht aus einem `forward`-Block und optional einem `reverse`-Block – beide
gleich aufgebaut (`prompt`, `text`, `options`, `correctIndex`); der Quiz-Modus wählt nur
noch den Block aus.

**Fragen-Editor** (`editor/editor.html`, liegt neben `page/` und lädt Daten/Zeichen per `../page/…`): zeigt jede Frage als Formular im gleichen Aufbau
wie im Quiz – Vorwärtsblock mit dem Zeichen zwischen Fragentitel und Optionen,
Rückwärtsblock mit dem angezeigten Begriff zwischen Titel und Optionen (bei Zeichenfragen
readonly, ergibt sich aus der richtigen Vorwärts-Option). Bei Zeichenfragen sind die
Rückwärts-Optionen Zeichen-Dateinamen (ohne `.png`) mit Live-Bild-Vorschau direkt daneben
(„–“ = leere Option); „Bild fehlt“-Warnung beim Tippen des `sign`-Namens, Validierung
wie in der App. Rechte Spalte: **Zeichen-Sidebar** – nach Kategorien gruppiert
(Sortierung wie `vorschau.html`, nach PDF-Seite; genutzte Zeichen je Kategorie,
ungenutzte Manifest-Zeichen in einer Gruppe am Ende), mit Filter und
**Klick-Übernahme** –
Optionsfeld bzw. `sign`-Feld im Editor anklicken (wird blau markiert), dann Zeichen in
der Sidebar anklicken: bei Zeichen-Feldern (Rückwärts-Optionen, `sign`) wird der
Dateiname eingesetzt, bei Bedeutungs-Optionen die bekannte Bedeutung; Freitext bleibt
möglich. Beide Spalten scrollen unabhängig voneinander. „Speichern“ schreibt die `kap<NR>.js` im kanonischen Format
zurück (File-System-Access-API – Chrome/Edge; Firefox unterstützt das direkte Speichern
nicht, dort ist der „Speichern“-Button ausgeblendet). Über `file://` kann der
Datei-Kommentarkopf nicht geladen werden und wird durch einen Standard-Kopf ersetzt –
empfohlen: `python3 -m http.server` im Repo-Root (Editor: `/editor/editor.html`).

Diese Regeln haben wir uns teuer erarbeitet:

1. **Kanonische Namen.** Jedes Zeichen/jeder Begriff bekommt genau einen verbindlichen
   Namen (z. B. `Stelle / Einrichtung`), und **alle** Vorkommen – als richtige Antwort
   und als Distraktor – nutzen exakt diese Schreibweise. Die Rückwärts-Optionen von
   Zeichenfragen sind dagegen **Zeichen-Dateinamen** (ohne `.png`): das Quiz rendert
   das Bild direkt, ohne Begriff↔Zeichen-Abgleich – ein Text-Button erscheint nur,
   wenn in einer Option kein existierender Dateiname steht (Tippfehler oder
   Distraktor ohne Zeichen).
2. **Distraktoren müssen existieren.** In zeichenbasierten Kategorien jede Option ein
   echtes Zeichen sein (idealerweise aus derselben Kategorie/Tabelle) – keine Begriffe
   ohne zugehöriges Zeichenbild („Fahrzeug“, „Anhänger“, solange es dafür kein extrahiertes
   Bild mit passender Antwort gibt).
3. **Gut verwechselbare Distraktoren wählen** (z. B. Person/Tier, Land-/Wassergebundenes
   Fahrzeug, ähnliche Abkürzungen) – das ist der Lerneffekt. **Beschriftung im Zeichen darf
   die Antwort nicht verraten:** steht am Zeichen z. B. „A-DORF", müssen 2–3 Optionen
   ebenfalls A-DORF enthalten (gleiches Label, anderes Grundzeichen/Punkte/Pfeil). Solche
   Distraktoren haben oft kein echtes Zeichen im Script – dann den `reverse`-Block
   weglassen (vorwärts sind Optionen reiner Text, in der Rückrichtung bräuchte jedes
   Optionssymbol ein Bild). **Zeichen mit Text sind nicht umkehrbar:** enthält das
   Zeichen selbst Text (z. B. Herkunfts-/Namens-Label wie „A-STADT“, „WEST“), verrät
   in der Rückrichtung das Bild der richtigen Option die Antwort – auch dann den
   `reverse`-Block weglassen. Zeichen ohne Text (z. B. reine Formationszeichen aus
   Abb. 5) bleiben umkehrbar.
4. **4 Optionen, `correctIndex` 0–3 pro Block**, immer genau eine richtige Antwort. Die App
   mischt die Reihenfolge selbst.
5. **Zeichenfragen** (`sign`) für alles mit Bild; **Textfragen** für Theorie,
   Abkürzungen, Notationen. **Textfragen sind umkehrbar:** jede bekommt einen
   `reverse`-Block (Begriff zeigen → passende Aussage wählen, Referenz kap2.js
   und kap21.js) – mit eigenem `prompt`, `text` (Begriff), 4 Optionen + `correctIndex`.
   Keine sinnvolle Umkehrung (z. B. reine Zahl-Antworten ohne Kontext)?
   Dann Optionen so umformulieren, dass die Rückrichtung einen Begriff abfragt
   (z. B. „Drei" → „Was wird mit drei gezählt?").
6. **Modus-Labels gehören in die Kategoriedatei** (`modes`), **Fragentitel in den
   jeweiligen Block** (`forward.prompt` / `reverse.prompt`) – so ist beim Lesen der Datei
   zu jeder Frage und Richtung sofort ihr Titel sichtbar. Die App validiert, dass jeder
   Block einen Titel hat.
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
   `modes` und pro Block `prompt`/`options`/`correctIndex`.
2. **Debug-Modus** (Button auf der Kategorie-Karte): Frage in Script-Reihenfolge mit
   Fragentitel, Dateiname, richtiger Antwort und Optionen durchgehen – Fehler in den
   Daten (falsches Bild, falsche Zuordnung) fallen hier am schnellsten auf. Per
   Umschalter (oder Taste `M`) zwischen den Richtungen wechseln: Die Darstellung
   entspricht exakt dem Quiz (vorwärts Zeichen + Text-Optionen, rückwärts Antworttext +
   Bild-Optionen). Fragen ohne `reverse`-Block haben keine Rückrichtung (Button deaktiviert).
3. **`vorschau.html`:** alle Fragen mit Bildern auf einen Blick (Layout/Fehlerbilder).
4. **Beide Modi durchklicken.** Warnsignal: Buttons, die innerhalb einer Frage teils
   Bild, teils Text zeigen → Ursache ist fast immer ein Distraktor ohne Zeichen
   (Regel 2 aus Schritt 3) oder ein Tippfehler im Dateinamen.
5. Lokal testen: `cd page && python3 -m http.server 8000`.

## Lessons Learned (Fehler aus diesem Projekt nicht wiederholen)

| Problem | Ursache | Regel danach |
|---|---|---|
| Antwort-Buttons zeigten teils Text statt Zeichen (Modus „Bedeutung → Zeichen“) | Rückwärts-Optionen waren Begriffe, das Mapping Begriff→Zeichen per String-Vergleich fiel bei Schreibvarianten weg | Rückwärts-Optionen von Zeichenfragen sind Zeichen-Dateinamen (keine Bedeutungsableitung); Text-Fallback nur bei Optionen ohne existierendes Zeichen |
| Modus „Bedeutung → Zeichen“ zeigte bei Textfragen die richtige Antwort als „Frage“ an | Modus-Logik war nur auf Zeichenfragen ausgelegt | `reverse`-Block für Textfragen mit Rückrichtung, sonst richtungsneutral (kap2.js) |
| Überschrift „Was bedeutet dieses Zeichen?“ über Theoriefragen | Titel hardcoded in app.js, unabhängig vom Fragetyp | Titel liegen je Richtung im Frage-Block (`forward.prompt`/`reverse.prompt`), App validiert |
| Modus-Umschalter ohne Funktion bei reinen Textkategorien | Umschalter global, unabhängig vom Kategorie-Inhalt | Umschalter wird ausgeblendet, wenn keine Frage ihn nutzt |
| Kreise in breiten Zeichen erschienen im Quiz oval (z. B. „Sammeln“) | Inline `height:100px` + CSS `max-width` klemmen die Breite, die Höhe bleibt fix → Seitenverhältnis verzerrt | `object-fit: contain` in allen img-Regeln (Frage, Antwort-Buttons, Debug) |
| Umrisse fehlten im extrahierten PNG, nur Textreste übrig | `get_pixmap(alpha=True)`: unbedeckte Flächen transparent-schwarz → Eckfarben-Transparenz löschte alle dunklen Pixel; Crop exakt auf der Zeichenkante machte die Strichfarbe zum „Hintergrund“ | ohne Alpha rendern, ~2 pt Rand um Crops (Schritt 2) |
| Beispiel-Zeichen aus Abbildungen rissen Label ab oder enthielten die Bildunterschrift | Crop frei geschätzt statt aus Layout-Daten abgeleitet | Label unter dem Zeichen gehört zum Zeichen, die „Abb. …“-Zeile nicht; Crop aus Text-/Vektor-BBoxes, Größe gegen Vektordaten prüfen (Schritt 2) |
| Die Beschriftung im Zeichen identifizierte die Antwort (nur eine Option enthielt „A-DORF“) | Distraktoren aus fremden Label-Familien | gleiche Label-Familie, anderes Grundzeichen/Punkte/Pfeil (Schritt 3.3) |
| Zusammengesetzte Distraktor-Zeichen (Grundzeichen-Teile + gezeichneter Text, `synth_*`) wurden gebaut und wieder entfernt | Handbuch-fremdes Material – nicht im Script vorhanden (Non-negotiable: nur PDF-Extrakte), Schrift weicht ab, und die Rückrichtung hätte pro Distraktor ein Bild gebraucht (App-Mapping kennt nur echte Antworten) | keine Komposit-Zeichen; Distraktor ohne echtes PDF-Zeichen → Frage ohne `reverse`-Block (Optionen vorwärts = reiner Text) |
| Distraktor „Truppführer/in namens MAIER“ bei „Welche Führungskraft …?“ war eine Spitzfindigkeit statt Prüfstoff | Verwechslung über Wortspiel statt über Zeichenmerkmale | Distraktoren müssen sich im Zeichen unterscheiden (Punkt-Anzahl/-Anordnung, Balken, Grundzeichen), nicht im Text |
| Per-Frage-`prompt` zeigte in beiden Richtungen denselben Titel, Debug zeigte ihn doppelt | Titel-Override galt richtungsunabhängig | jede Richtung hat ihren eigenen Titel im Block (`forward.prompt`/`reverse.prompt`) – Format ist vollsymmetrisch |
| Debug-Ansicht zeigte nicht, was der Lernende sieht (kein Titel, keine Richtungs-Darstellung) | Debug war nur Daten-Dump | Debug zeigt Fragentitel und stellt per Umschalter/Taste `M` beide Richtungen quiz-identisch dar (Schritt 5.2) |

## Werkzeuge

- `pymupdf` (Text/Zeichnungen/Render), `PIL` (Transparenz/Trim/Padding) – Extraktion
- Extraktionsskripte in `gen/` liegen lokal und sind **nicht im Repo** (`.gitignore`).
  Für Wiederholbarkeit: Skripte und die Crop-Parameter pro Script aufheben – die
  Extraktion ist der aufwändigste Schritt und sollte nicht zweimal erfunden werden.
- Statische App: kein Build, kein Server; `python3 -m http.server` zum lokalen Testen,
  GitHub Pages zum Veröffentlichen (siehe README.md).
