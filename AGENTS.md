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
- Hintergrund **nur per Flood-Fill vom Bildrand** entfernen: Weiß innerhalb des
  Zeichens (weiße Schrift, Innenflächen) bleibt opak.
- Bei gefärbten Tabellenzellen (Zebra-Hintergrund): Crop exakt auf die Zelle
  begrenzen, Zeichnungen nie über Zeilen-Mittelpunkte zuordnen – das reißt
  Kopflinie und Nachbarzellen in den Crop.
- Zeichen-IDs: kleingeschrieben, Umlaute als `ue/oe/ae/ss`, Gruppen-Präfix
  statt CamelCase (`fz_*`, `tk_*`, `g_*`, `bau_*`, `fa_*`, …); sprechende
  Namen – die IDs stehen in Fehlertexten.

## Fragen-Autorierung – Kernregeln

- Distraktoren müssen existieren: bei Zeichenfragen jede Option ein echtes
  PDF-Zeichen (idealerweise aus derselben Tabelle/Kategorie). Distraktor ohne
  Zeichen → Frage ohne `reverse`-Block.
- Distraktoren müssen sich im **Zeichen** unterscheiden (Grundzeichen, Punkte,
  Pfeil), nicht im Text; bei Zeichen mit Label die gleiche Label-Familie.
- Textfragen sind umkehrbar (`reverse`-Block); Abkürzungs-Tabellen in beide
  Richtungen, Distraktoren = echte Einträge derselben Tabelle in
  Verwechsel-Familien.
- Fragen mitten in eine Kategorie einfügen: Folgefragen in einem
  Regex-Durchlauf hochzählen, danach auf doppelte `nr` validieren; Begriffe
  vorher gegen bestehende Fragen greppen und Schreibweisen vereinheitlichen.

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
