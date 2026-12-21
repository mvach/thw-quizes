# THW Taktische Zeichen – Quiz

Interaktive Quiz-App zum Lernen der Taktischen Zeichen aus dem THW-Handbuch
**„FüUF26 – Taktische Zeichen Grundlagen“ (Version 1.5, Stand November 2021)**.

Alle Zeichenbilder wurden direkt aus dem PDF extrahiert (gerendert und zugeschnitten,
siehe `gen/` – lokal, nicht im Repo). Die App ist komplett statisch (HTML/CSS/JS),
keine Build-Schritte, kein Backend.

## Inhalt (`page/`)

- `index.html`, `style.css`, `app.js` – die Quiz-App
- `kategorien/*.js` – die Fragen pro Kategorie, pro Datei eine Kategorie (per `<script>` geladen,
  dadurch auch über `file://` ohne Server nutzbar; Format siehe `kategorien/README.md`)
- `signs/*.png` – die aus dem PDF extrahierten Zeichenbilder
- `editor.html`, `editor.js` – Zeichen-Editor (internes Werkzeug)
- 11 Kategorien (Kapitel inkl. Unterkapitel 2.1/2.2 des Handbuchs), 223 Fragen
- Quiz-Setup auf der Startseite: Kategorien per Checkbox wählen (alle vorbelegt),
  Anzahl Fragen angeben (leer = alle) – gestellt werden zufällig gezogene Fragen aus
  den gewählten Kategorien, die Richtung (**Zeichen → Bedeutung** oder
  **Bedeutung → Zeichen**) wird pro Frage zufällig bestimmt

## Release-Status

Veroeffentlicht (ohne Query-Parameter sichtbar) sind die Kategorien **1**, **2** und **2.1**.
Alle weiteren Kategorien sind in Arbeit und erscheinen nur mit dem Query-Parameter `dev`
(z. B. `http://localhost:8000/?dev`).

## Lokal starten

```bash
cd page
python3 -m http.server 8000
# → http://localhost:8000
```

## Als GitHub Page veröffentlichen

Variante A – eigenes User-Repository (automatisch ohne weitere Einstellungen):

```bash
git remote add origin https://github.com/<DEIN-USERNAME>/<DEIN-USERNAME>.github.io.git
# page/ in das Repo-Root legen oder Pages auf /page konfigurieren
```

Variante B – normales Repository:

1. Repo auf GitHub anlegen (z. B. `taktische-zeichen-quiz`), lokal pushen:
   ```bash
   git remote add origin https://github.com/<DEIN-USERNAME>/taktische-zeichen-quiz.git
   git push -u origin main
   ```
2. GitHub → Repo → **Settings → Pages** → Source: `main` + `/ (root)`
   (damit `page/` erreichbar ist, Inhalt von `page/` in den Repo-Root kopieren
   oder Source auf `/page` stellen)
3. URL: `https://<DEIN-USERNAME>.github.io/taktische-zeichen-quiz/`

## Hinweis

Die Quell-PDF liegt nicht im Repository. Die Extraktion der Zeichenbilder ist in
`gen/` dokumentiert (lokal, per `.gitignore` ausgeschlossen).
