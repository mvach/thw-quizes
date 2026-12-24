# THW Taktische Zeichen – Quiz

Interaktive Quiz-App zum Lernen der Taktischen Zeichen aus dem THW-Handbuch
**„FüUF26 – Taktische Zeichen Grundlagen“ (Version 1.5, Stand November 2021)**.

Alle Zeichenbilder wurden direkt aus dem PDF extrahiert (gerendert und zugeschnitten,
siehe `gen/` – lokal, nicht im Repo). Die App ist komplett statisch (HTML/CSS/JS),
keine Build-Schritte, kein Backend.

## Inhalt

**`page/`** – die Quiz-App (wird 1:1 als GitHub Page veröffentlicht):

- `index.html`, `style.css`, `app.js` – die Quiz-App
- `kategorien/*.js` – die Fragen pro Kategorie, pro Datei eine Kategorie (per `<script>` geladen,
  dadurch auch über `file://` ohne Server nutzbar; Format siehe `kategorien/README.md`)
- `signs/*.png` – die aus dem PDF extrahierten Zeichenbilder
- 11 Kategorien (Kapitel inkl. Unterkapitel 2.1/2.2 des Handbuchs), 344 Fragen
- Quiz-Setup auf der Startseite: Kategorien per Checkbox wählen (alle vorbelegt),
  Anzahl Fragen angeben (leer = alle) – gestellt werden zufällig gezogene Fragen aus
  den gewählten Kategorien, die Richtung (**Zeichen → Bedeutung** oder
  **Bedeutung → Zeichen**) wird pro Frage zufällig bestimmt

**`editor/`** – Fragen-Editor (internes Werkzeug, liegt neben `page/`):

- `editor.html`, `editor.js` – Fragen bearbeiten, schreibt die kap-Dateien zurück;
  lädt Kategorien, Zeichen und Manifest per `../page/…`

## Release-Status

Veroeffentlicht (ohne Query-Parameter sichtbar) sind die Kategorien **1**, **2**, **2.1**, **2.2**, **3** und **4**.
Alle weiteren Kategorien sind in Arbeit und erscheinen nur mit dem Query-Parameter `dev`
(z. B. `http://localhost:8000/?dev`).

Mit dem Query-Parameter `eg` (z. B. `http://localhost:8000/?eg`) zeigt
das Quiz nur die Beispiel-Fragen der gewählten Kategorien – reine Anzeige ohne Wertung.

## Lokal starten

```bash
cd page
python3 -m http.server 8000
# → http://localhost:8000
```

Für den Fragen-Editor den Server aus dem Repo-Root starten (`../page/`-Pfade):

```bash
python3 -m http.server 8000
# App:  http://localhost:8000/page/
# Editor: http://localhost:8000/editor/editor.html
```

## Als GitHub Page veröffentlichen

`./publish-pages.sh` synchronisiert `page/` in den `gh-pages`-Branch
(ohne Editor, `signs-manifest.js` und Markdowns) und pusht ihn.
Einmalig auf GitHub aktivieren: **Settings → Pages** → Source: Branch `gh-pages`, `/ (root)`.
Der `main` (mit Anleitung, intent und kategorien-Tracking) wird nie gepusht.
URL: `https://mvach.github.io/thw-quizes/`

## Hinweis

Die Quell-PDF liegt nicht im Repository. Die Extraktion der Zeichenbilder ist in
`gen/` dokumentiert (lokal, per `.gitignore` ausgeschlossen).
