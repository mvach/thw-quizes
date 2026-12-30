# AGENTS.md

Kontext für Agenten (Mistral Vibe u. a.) – diese Datei wird automatisch geladen.
Menschliche Repo-Doku: `README.md`.

## Projekt

Lern-Quiz für die Taktischen Zeichen des THW (Handbuch „FüUF26 – Taktische
Zeichen Grundlagen“, Version 1.5, Stand November 2021). Statische App
(HTML/CSS/JS, kein Build, kein Backend), veröffentlicht als GitHub Pages.
Quell-PDF liegt im Repo-Root (wird nie committet); sämtliche Zeichen und
Fragen stammen daraus.

## Datei-Karte

- `page/` – die Quiz-App (Core: `app.js`, `index.html`, `style.css` –
  script-agnostisch, für ein neues Script unverändert übernehmbar)
- `page/chapter/chap<NR>.js` – die Fragen; eine Datei pro Kapitel.
  Die Kategorie-ID **muss** dem Dateinamen ohne `.js` entsprechen (der Editor
  leitet daraus Dateiname und Header-Kommentar ab). Format und Pflichtfelder:
  `page/chapter/README.md`. Fragen-Nummern hängen am Kapitel-`nr`
  (`1-1`, `2.1-3`), nicht an der ID.
- `page/signs/` – Zeichen-PNGs, direkt aus dem PDF extrahiert; die
  Editor-Sidebar liest das Verzeichnislisting von `page/signs/` vom lokalen
  Server (kein Manifest mehr nötig). Die **Bedeutung** jedes Zeichens steht
  in `page/signs/metadata.js` (`window.SIGN_METADATA`: Dateiname ohne .png →
  `{ meaning }`) – Single Source of Truth für die Editor-Anzeige, von Hand
  gepflegt; der Editor lädt sie per Script-Tag (funktioniert auch per file://)
- `editor/` – Fragen-Editor (internes Werkzeug, wird nie veröffentlicht)
- `tools/` – Python-Werkzeuge (Validierung, Extraktions- und
  Analyseskripte) – committet. Kernwerkzeuge sind pfadunabhängig; die
  historischen Einmal-Extraktionsskripte enthalten teils absolute Pfade zum
  `gen/`-Scratch und sind Referenz, nicht Drop-in.
- `gen/` – Extraktions-Zwischenschritte (Text, Seitenrenders, PDF-Bilder),
  lokal und **git-ignored** (nie committen; die Quell-PDF ebenfalls nie
  `git add`en)

## Non-negotiable rules

- Zeichen **nur direkt aus dem PDF extrahieren** (Tabellen-/Abbildungs-Region
  hochauflösend rendern und croppen). Nie handzeichnen, nachbauen oder als
  SVG/CSS approximieren – erzeugte Zeichen haben falsche Formen, Farben oder
  Orientierungen.
- **Keine zusammengesetzten/erfundenen Zeichen**: zeigt das PDF ein Zeichen
  nicht als ein Bild, entfällt die Frage statt dass etwas zusammengebaut wird.
  **Bewusste Ausnahme `farbe_*`** (Tab. 4): teilsynthetisch – Kontur aus dem
  Abb.-10-Render, Füllung als Vektor-Rechteck in den Tab.-4-Farben, obere Linie
  geradegezogen, Ring opak weiß, `farbe_weiss` mit opak weißer Fläche.
  Reproduzierbar nur über `tools/extract_farbe_signs.py` (Docstring zu
  `farbe_weiss` ist veraltet – der Code erzeugt opak weiß). Nicht „reparieren".
- Zeichen mit Text im Bild (Herkunfts-/Namens-Labels wie „A-STADT”) sind
  **nicht umkehrbar** (kein `reverse`-Block) – das Zeichenbild würde in der
  Rückrichtung die Antwort verraten.
- Antworttexte dürfen die Antwort nicht verraten (z. B. kein Farbname in den
  Optionen, wenn das Zeichen die Farbe zeigt).
- **Ein kanonischer Name** pro Begriff: alle Vorkommen (richtige Antwort und
  Distraktoren) exakt gleich schreiben; Schreibweisen des PDFs ggf. kanonisieren.

## Zeichen-Extraktion – Kernregeln

- Region aus PDF-Daten lokalisieren (Tabellenzeile über Label-Text bzw. Zelle
  aus den weißen Trennlinien der Zeichenspalte), mit 400 DPI rendern, trimmen,
  ≈18 px Padding.
- **Ohne `alpha=True`** rendern – sonst sind unbedeckte Flächen
  transparent-schwarz und die Eckfarben-Transparenz löscht dunkle Pixel.
- ≈2 pt Rand um jeden Crop, damit die Ecken sicher Hintergrund sind; liegt die
  Ecke auf der Zeichenlinie, fällt das Zeichen auseinander.
- **Bestandsschutz**: manche PNGs sind vom Nutzer von Hand überarbeitet
  (z. B. `pers_zu_transportieren`, `pers_transportiert`) – niemals
  kommentarlos neu extrahieren oder überschreiben. Pixel-Korrekturen nur mit
  identischer Bildgröße/Bounding-Box/Position (Muster:
  `tools/fix_arrow_sharpness.py`).
- Hintergrund je nach Untergrund: **Flood-Fill vom Bildrand** nur bei weißem
  PDF-Hintergrund (Abbildungen) – Weiß innerhalb des Zeichens (weiße Schrift,
  Innenflächen) bleibt opak. Bei **Zebra-/Schatturzellen** global per
  **Eckfarbe** entfernen (`tools/extract_tab14_schaeden.py`): Innenflächen
  tragen die Zellschattierung und müssen mit transparent werden; das
  Zebra-Blau (`#D3DDF2`/`#A4B5DD`) explizit mit entfernen. Achtung: Weiß kann
  selbst Zeicheninhalt sein (`bau_beidseitig`, `bau_obere` – weiß auf blauem
  Zebra); globale Weiß-Entfernung löscht solche Zeichen.
- Qualitäts-Heuristik: opake Pixeldeckung ~0,09–0,24 = OK, ~0,6–0,74 =
  Hintergrund nicht entfernt. ~72 Bestandszeichen (v. a. `fz_*`) haben noch
  eingeschlossene transparente Pixel; Reparatur-Skript:
  `tools/fix_enclosed_white.py` (nie umfassend gelaufen). Bestandszeichen vor
  Wiederverwendung gegen das PDF prüfen (BBox-Vergleich, 0 eingeschlossene
  transparente Pixel) – `s_*`/`bau_*` waren teils falsch extrahiert.
- `get_drawings` liefert Zeichen oft **doppelt** (zwei leicht versetzte Kopien,
  nur eine rendert; Abb. 19/27/32, Tab. 9/12) – Crop-Koordinaten gegen den
  tatsächlichen 400-dpi-Render verifizieren, nicht blind aus den Vektordaten.
- Haarlinien-Drawings (Filter `r.width >= 1` wirft sie weg) und eingebettete
  PDF-Bilder separat behandeln; gedruckte Seite N = PDF-Index N−1.
- Crop-Inhalt: Labels unter/im Zeichen (Herkunft wie „A-STADT", „THW",
  Stärkeangaben) gehören **in** den Crop, die kursive Abb.-Bildunterschrift
  bleibt **draußen** (y-Grenze an der Caption). Verifikation per
  Vektorgeometrie-Dump + ASCII-Render; Nutzer-Screenshots nur zur
  Fundstellen-Identifikation, nie als Bildquelle.
- Bei gefärbten Tabellenzellen (Zebra-Hintergrund): Crop exakt auf die Zelle
  begrenzen, Zeichnungen nie über Zeilen-Mittelpunkte zuordnen – das reißt
  Kopflinie und Nachbarzellen in den Crop.
- Zeichen-IDs: kleingeschrieben, Umlaute als `ue/oe/ae/ss`, Gruppen-Präfix
  statt CamelCase (`fz_*`, `tk_*`, `g_*`, `bau_*`, `fa_*`, `gz_*`, `bsp_*`, …);
  sprechende Namen – die IDs stehen in Fehlertexten. Der Präfix beschreibt die
  **Zeichen-Art, nicht das Kapitel** (`gz_` statt `kap1_` – geteilte Zeichen
  würden sonst kaputtgehen); `gz_` und `g_` sind verschiedene Gruppen.

## Fragen-Autorierung – Kernregeln

- Distraktoren müssen existieren: bei Zeichenfragen jede Option ein echtes
  PDF-Zeichen (idealerweise aus derselben Tabelle/Kategorie). Distraktor ohne
  Zeichen → Frage ohne `reverse`-Block.
- Distraktoren müssen sich im **Zeichen** unterscheiden (Grundzeichen, Punkte,
  Pfeil), nicht im Text; bei Zeichen mit Label die gleiche Label-Familie.
- Textfragen sind umkehrbar (`reverse`-Block); Abkürzungs-Tabellen in beide
  Richtungen, Distraktoren = echte Einträge derselben Tabelle in
  Verwechsel-Familien. **Bewusste Ausnahme chap4** (4-14…4-35, Tab. 11
  Fahrzeug-Abkürzungen): reine Vorwärtsfragen mit **erfundenen**
  Abkürzungs-Distraktoren (Schreib-Varianten wie „MZB", „LKW-Lbw",
  „LKraftW"); eine erfundene Option darf zufällig keiner echten Abkürzung der
  Tabelle entsprechen – nicht zurückbauen.
- `text` = nackter Begriff **ohne Kontext-Präfix** („B", nicht
  „THW-Abkürzung: B"); der Kontext gehört in den `prompt`. Der `prompt` muss
  die Begriffsfamilie/Tabelle nennen, wenn die Optionen allein mehrdeutig
  sind („Welcher **Schaden** …", „Welche **Bauart** …").
- `correctIndex` in den Dateien über die Positionen verteilen – die richtige
  Antwort darf nicht vorhersagbar an Index 0 stehen (die App mischt zwar zur
  Laufzeit, die Datei soll es aber nicht verraten).
- `bsp_*`-Beispiel neben einer `pikto_*`-Frage desselben Zeichens ist ein
  bewusstes Muster (eigene Extraktion inkl. Label) – keine „Duplikate"
  konsolidieren. Beim Umwandeln einer Frage in ein Beispiel prüfen und
  melden, ob der Begriff damit komplett aus der Wertung fällt.
- Tab. 2 (S. 18): „Größenordnung" und „Verwaltungsstufen" sind getrennte
  Spalten **ohne** 1:1-Entsprechung – keine Kreuz-Fragen zwischen den
  Spalten bauen.
- Fragen mitten in eine Kategorie einfügen: Folgefragen in einem
  Regex-Durchlauf hochzählen, danach auf doppelte `nr` validieren; Begriffe
  vorher gegen bestehende Fragen greppen und Schreibweisen vereinheitlichen.
  Beim **Löschen** wurden beide Varianten praktiziert (chap4: Folgefragen
  herunterzählen; chap5: Lücken stehen lassen) – der Validator prüft nur
  doppelte `nr`, nie Lücken; im Zweifel beim Nutzer nachfragen.

## Arbeitsregeln

- Vor jedem Commit: `python3 tools/validate_kategorien.py` und
  `python3 tools/check_sign_meanings.py` müssen fehlerfrei laufen (App-
  Validierung bzw. Abgleich metadata.js ↔ Fragen ↔ PNGs, inkl. Regel gegen
  leere Optionen); Einzelfile-Check:
  `python3 tools/validate_kap.py page/chapter/chap<NR>.js`
- Neue Zeichen nach der Extraktion tauchen automatisch in der Editor-Sidebar
  auf (Verzeichnislisting). Ihre Bedeutung in `page/signs/metadata.js`
  eintragen (von Hand; bei vom Agenten aufgenommenen Bildern übernimmt das
  der Agent) – sonst zeigt der Editor für das Zeichen keine Bedeutung.
- Neue Kapitel-Datei: Script-Tag in `page/index.html` **und**
  `editor/editor.html` ergänzen (Reihenfolge = Kapitelreihenfolge). Die
  Sortierung der Startseite läuft numerisch über `nr` („2” < „2.1” < „2.2”).
- Release: ohne den Query-Parameter `?dev` zeigt die App nur die in
  `RELEASED_CATEGORIES` (`page/app.js`) eingetragenen Kapitel – neue Kapitel
  dort freigeben, wenn sie fertig sind.
- Beispiel-Fragen (`"example": true`): reine Anzeige ohne Wertung, im Quiz
  über den Query-Parameter `?eg` abrufbar.
- Lokal testen: `python3 -m http.server` aus dem Repo-Root – App unter
  `/page/`, Editor unter `/editor/editor.html` (der Editor braucht den
  Server wegen der `../page/`-Pfade; Speichern via File-System-Access-API,
  nur Chrome/Edge).
- Veröffentlichen: `./publish-pages.sh` synchronisiert `page/` in den
  `gh-pages`-Branch und pusht ihn (der Push braucht GitHub-Credentials
  des Nutzers). `main` wird ebenfalls nach `origin` gepusht.
- Kapitel umbenennen: Ordner-/Dateiname und ID gehören zusammen (`chap<NR>`);
  sonst brechen Editor-Fetch (`../page/chapter/${id}.js`) und Speichern.
- Vor jedem Commit/Publish den **kompletten** Working-Tree-Diff sichten: der
  Nutzer arbeitet parallel im Repo (eigene Edits, `git reset --soft`,
  gelöschte Fragen – teils uncommittet). Batch-Umnummerier-Skripte mit Asserts
  gegen den erwarteten Ist-Zustand bauen und die Datei frisch lesen, bevor
  ein Skript sie schreibt; Nutzer-Änderungen bewusst einordnen (übernehmen
  und abhängige Stellen nachziehen oder unberührt lassen).
- Nutzer-Korrekturen (ohne GitHub-Account): Die Quiz-App erzeugt über den
  Footer-Button „Korrektur / Fehler melden" (`page/correction.js`) eine
  strukturierte Nachricht – Kontext der zuletzt gerenderten Frage kommt aus
  dem `window.thwQuizContext`-Hook in `page/app.js`, maschinenlesbarer Block
  zwischen `===KORREKTUR-NICHT-VERÄNDERN===` /
  `---KORREKTUR-NICHT-VERÄNDERN---`. Nutzer schicken sie per
  Hermine. Einspielen mit `python3 tools/apply_correction.py <nachricht.txt>`
  (oder `-` für stdin): Typen `meaning` (Bedeutung → metadata.js **und** alle
  Fragen des Zeichens), `prompt` (Fragetext), `option` (Tippfehler in einer
  Antwortoption, nur Text-Optionen – bei Zeichen-rückwärts sind die Optionen
  Dateinamen, dort nicht angeboten) und `example-text` (Beispiel-Erklärung)
  werden automatisch angewendet, danach
  laufen die Validatoren (bei Fehlern Rollback aus In-Memory-Backup, kein
  `git checkout`); alles andere wird formatiert ausgegeben (Exit-Code 3 =
  manuell). `--commit` committet direkt. Empfänger-Hinweistext im Dialog:
  Konstante `EMPFAENGER_HERMINE` in `page/correction.js`.
- `tools/validate_kategorien.py` **spiegelt die App-Validierung 1:1**: bei
  Regeländerungen App und Validator gemeinsam anpassen; bei
  Datenformat-Änderungen die ganze Kette bedienen (alle chap-Dateien, app.js,
  editor.js, `page/chapter/README.md`).
- Editor-Invarianten: Klick-Workflow (Optionsfeld/`sign`-Feld anklicken → in
  der Sidebar ein Zeichen anklicken fügt Dateiname bzw. Bedeutung ein, per
  `input`-Event); `?cat=<id>` stellt die zuletzt gewählte Kategorie wieder
  her; die Serialisierung muss bestehende Kapitel-Dateien **byte-identisch**
  round-tripen – sonst reformattiert „Speichern" die ganze Datei.
- gh-pages kann lokal älter als `origin` sein (Publish von anderem Rechner):
  bei non-fast-forward den lokalen `gh-pages` auf `origin/gh-pages`
  zurücksetzen und `./publish-pages.sh` neu laufen lassen – **nie
  force-pushen**. Das Skript kopiert `README.md` als öffentliche
  gh-pages-README: nichts Internes ins README schreiben.
- Offene Handbuch-Abdeckung (Rest Tab. 19 Kap. 7, Abb. 37/39,
  2.2-Beispiele): liegt nur noch in der Git-History –
  `git show 95ac147~1:docs/fortschritt.md`.

## App-Verhalten – bewusste Entscheidungen (nicht „reparieren")

- Vorladen: jedes beim Rendern angeforderte Bild muss in der Prefetch-Menge
  liegen (`collectSignNames` = `sign` + **alle** reverse-Optionen; 20 s
  Timeout pro Bild, danach Text-Fallback). Ladeanzeige **inline im
  Fragenbereich** – Overlay und 500-ms-Karenzzeit wurden gebaut und bewusst
  wieder verworfen.
- Beispiel-Beimischung: Beispiele kommen **zusätzlich zur gewählten
  Fragenzahl** dazu („on top", gewählte Anzahl = echte Fragen), Anteil max
  16 % der gewählten echten Fragen (`floor`), nie an Platz 1–2 oder letzter
  Stelle der Gesamtsequenz (das Quiz endet immer auf einer echten Frage),
  mind. 2 Fragen Abstand, `?eg` ausgenommen; **keine
  Untergrenze** (ein Quiz mit ≤ 6 Fragen enthält bewusst kein Beispiel).
- Bild-Darstellung: `object-fit: contain` für jede Zeichen-`img`-Regel
  (`.question-display img`, `.answer-btn img`, `.debug-sign img`); Bildgrößen
  im CSS, **nie inline im JS** (Inline-Größen übertrumpfen Media-Queries).
- HUD: keine Punkteanzeige während der Fragen (Score nur auf dem
  Ergebnis-Screen), Fortschritt als kleiner Positions-Zähler `#quiz-counter`
  links in der Kopfzeile der Fragekarte (`.question-actions`, rechts der
  „Fehler melden"-Link, btn-quiet); er zählt **nur echte Fragen** – Nenner =
  Anzahl der echten Fragen (= gewählte Anzahl, z. B. „30/30" am Ende); **auf
  einem Beispiel ist er ausgeblendet** – per `visibility` (`.ghosted`), sein
  Platz bleibt erhalten, damit „Fehler melden" nicht rutscht (im
  Nur-Beispiel-Modus `?eg` bleibt er durchgehend unsichtbar); der „Weiter"-
  Button ist **reine Aktion
  ohne Zahl** („Weiter → 1/30" läse sich als „weiter zu 1/30"); kein
  Fortschrittsbalken; der „Fehler melden"-Link öffnet den Korrektur-Dialog;
  Beispiel-Text in eigener `#example-text`-Box im
  Antwort-Button-Stil. Beispiel-Texte knapp – Nutzer-Formulierung hat Vorrang
  vor der PDF-Bildunterschrift.
- Mobile (600-px-Breakpoint): Feedback-Balken `display: none !important`,
  Untertitel mobil versteckt/Desktop sichtbar, Abbruch-X an der sichtbaren
  Kartenkante (`calc(50% + 400px)` minus Screen-Padding), 44-px-Touch-Targets,
  Eingaben ≥ 16 px (iOS-Zoom), „Weiter" sticky, `:active` statt `:hover`.
- Quiz-Setup: Default 20 Fragen (leer = alle verfügbaren), Richtung pro Frage
  zufällig, „Nochmal versuchen" zieht mit derselben Konfiguration neu.

## Werkzeug-Umgebung des Agenten

- `pdftotext` ist defekt – PDF-Arbeit über PyMuPDF (`import pymupdf`).
- Kein Node installiert: JS-Syntax-/Logik-Checks mit **deno** (`deno lint`,
  `deno run`); Smoke-Tests mit DOM-Stubs, Testdateien nach `/tmp`, nie ins
  Repo committen. Kein Browser/Headless verfügbar – App-Verhalten per
  DOM-Stub prüfen und den Nutzer um einen Browser-Gegencheck bitten.
- Heredocs werden von der Sandbox-Bash blockiert – Skripte als Datei
  schreiben.
- ImageMagick (`magick`/`convert`) braucht ein korrigiertes `LD_LIBRARY_PATH`
  (Konflikt mit einer VSCode-Extension).
