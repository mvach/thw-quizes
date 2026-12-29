# Kategoriedateien

Jede Datei (`chap1.js`, `chap2.js`, …) = eine Kategorie. Die Dateien werden in `../index.html`
per `<script src>` in dieser Reihenfolge geladen (neu = Datei anlegen + Script-Tag ergänzen).

## Bearbeiten mit Zeichen-Vorschau

`../../editor/editor.html` zeigt jede Frage als Formular im gleichen Aufbau wie im Quiz:
Vorwärtsblock mit dem Zeichen zwischen Fragentitel und Optionen (Optionen als reiner
Text), Rückwärtsblock mit dem angezeigten Begriff zwischen Titel und Optionen
(bei Zeichenfragen readonly – ergibt sich aus der richtigen Vorwärtsoption; bei
„nur Rückfrage“ ohne Vorwärtsblock editierbar) und
darunter die Optionen. Bei Zeichenfragen sind die Rückwärts-Optionen Zeichen-Dateinamen
(ohne `.png`) mit Zeichenbild-Vorschau direkt daneben („–“ = leere Option);
hat ein Distraktor kein Zeichen, bleibt der Begriff als Text in der Option stehen
(das Quiz zeigt dann einen Text-Button). Live-Vorschau beim Tippen des `sign`-Namens
(inkl. „Bild fehlt“-Warnung), Validierung wie in der App. „Speichern“ schreibt die Datei im
unten beschriebenen Format zurück (File-System-Access-API – Chrome/Edge;
Firefox unterstützt das direkte Speichern nicht, der „Speichern“-Button ist dort ausgeblendet).
Der Header-Kommentar der Datei bleibt erhalten, wenn der Editor über einen lokalen
Server läuft (`python3 -m http.server` im `page/`-Verzeichnis); über `file://` wird
ein Standard-Kopf erzeugt.

Rechts neben dem Formular listet die Sidebar alle Zeichen aus `../signs/`
(Verzeichnislisting des lokalen Servers, nach Kategorien gruppiert, Restgruppe
„Nicht in Fragen verwendet", mit Textfilter). Einfügen per Klick-Workflow:
erst das Zielfeld anklicken (Optionsfeld oder `sign`-Feld, wird als Ziel
markiert), dann in der Sidebar ein Zeichen anklicken – bei Zeichen-Feldern
und Rückwärts-Optionen wird der Dateiname (ohne `.png`) eingesetzt, bei
Text-Optionen die Bedeutung aus `../signs/metadata.js`; Freitext bleibt
erlaubt. Der Einsatz erfolgt per `input`-Event, damit Validierung und
Vorschau mitziehen. Die gewählte Kategorie bleibt beim Reload über den
Query-Parameter `?cat=<id>` erhalten.

## Format

Jede Frage besteht aus einem `forward`-Block und/oder einem `reverse`-Block –
drei Varianten:
- beide Blöcke: Richtung wird pro Frage zufällig gewählt,
- nur `forward` („ohne Rückfrage“): Frage wird immer vorwärts gestellt,
- nur `reverse` („nur Rückfrage“): Frage wird immer rückwärts gestellt –
  der Fragetext (`reverse.text`) ist die Frage, die Optionen sind (bei
  Zeichenfragen) Zeichen-Dateinamen.

Beide Blöcke sind gleich aufgebaut (vollsymmetrisch): `prompt`, `text`, `options`, `correctIndex`.

Ausnahme **Beispiel-Frage** (`"example": true`): kein `forward`/`reverse`-Block,
nur ein Zeichen und ein `text` mit der Erklärung. Beispiele werden im Quiz nicht
beantwortet, sondern nur angezeigt (sofortiger „Weiter“-Button); sie haben nie
eine Rückfrage und zählen nicht in die Punktwertung. Im Editor werden sie per
Checkbox „Beispiel“ markiert (wie „ohne Rückfrage“).

```js
// Kategorie: 2.1 Informationen außerhalb des Zeichens (S. 14–22)
CATEGORIES_DATA.push({
  id: "chap2-1",
  nr: "2.1",                  // Kapitelnummer (Sortierung und Anzeige)
  name: "Informationen außerhalb des Zeichens",
  questions: [
    { nr: "2.1-1", sign: "groesse_trupp",    // sign = Dateiname in ../signs/ (ohne .png); height optional (Standard 100)
      forward: { prompt: "Was bedeutet dieses Zeichen?",
                 options: ["Zug", "Trupp", "Gruppe", "Staffel"], correctIndex: 1 },
      reverse: { prompt: "Welches Zeichen steht für diese Bedeutung?",
                 text: "Trupp",              // Bedeutung = richtige Vorwärtsoption (abgeleitet)
                 options: ["bsp_zug", "groesse_trupp", "groesse_gruppe", "groesse_staffel"], // Zeichen-Dateinamen
                 correctIndex: 1 } },        // richtige Option = sign der Frage
    { nr: "2-1",                              // Textfrage mit Rückrichtung
      forward: { prompt: "Was ist hier richtig?", text: "Fragetext",
                 options: ["falsch 1", "richtige Antwort", "falsch 2", "falsch 3"], correctIndex: 1 },
      reverse: { prompt: "Welcher Begriff passt dazu?", text: "Begriff/Information",
                 options: ["Option 1", "richtige Option", "Option 3", "Option 4"], correctIndex: 1 } },
    { nr: "2-6",                              // ohne reverse-Block: Frage nur vorwärts ("ohne Rückfrage")
      forward: { prompt: "…", text: "Fragetext", options: ["…", "…", "…", "…"], correctIndex: 1 } },
    { nr: "2-7", sign: "groesse_trupp",       // ohne forward-Block: nur Rückfrage
      reverse: { prompt: "Welches Zeichen steht für diese Bedeutung?",
                 text: "Trupp",              // Bedeutung frei (keine Vorwärtsoption, aus der sie abgeleitet wäre)
                 options: ["groesse_zug", "groesse_trupp", "groesse_gruppe", "groesse_staffel"],
                 correctIndex: 1 } },        // richtige Option = sign der Frage
    { nr: "2.2-107", sign: "org_fw",          // Beispiel: nur anzeigen, nicht beantworten
      example: true,
      text: "Beispiel einer taktischen Formation der Feuerwehr: …" }
  ]
});
```

- Neue Frage = neues Objekt in `questions` mit eigener `nr` (Kapitelpräfix + laufende Nr., z. B. `2-7`).
- `nr`: Kapitelnummer der Kategorie (z. B. `"2.1"`), getrennt vom `name`. Die App sortiert
  die Kategorien danach (numerisch, `"2" < "2.1" < "2.2"`); im Quiz wird nur der `name`
  angezeigt, die Nummer steht im Editor.
- `forward` und `reverse` sind gleich aufgebaut; mindestens einer der beiden
  Blöcke ist Pflicht („ohne Rückfrage“ = nur `forward`, „nur Rückfrage“ = nur
  `reverse`):
  - `prompt` (Pflicht): Fragentitel dieser Richtung.
  - `text`: bei Textfragen der angezeigte Text (forward: Fragetext, reverse: Begriff/Information).
    Bei Zeichenfragen ist `text` im `forward`-Block unzulässig (das Zeichen ist die Frage),
    im `reverse`-Block Pflicht; mit `forward`-Block ist es abgeleitet und muss exakt der
    richtigen Vorwärts-Option entsprechen (= Bedeutung), bei „nur Rückfrage“
    (ohne `forward`-Block) ist es frei.
  - `options`: genau 4 Strings; `correctIndex` (0–3) zeigt auf die richtige Option.
    Fehlt etwas oder liegt außerhalb, gibt es einen Validierungsfehler auf der Startseite.
    Ein separates `answer`-Feld gibt es nicht.
  - Bei Zeichenfragen sind die `reverse.options` **Zeichen-Dateinamen** (ohne `.png`,
    wie `sign`); das Quiz rendert jeden Button als Zeichenbild. Die Option an
    `reverse.correctIndex` muss das `sign` der Frage sein. Hat ein Distraktor kein
    Handbuch-Zeichen, bleibt sein Begriff als Text in der Option stehen (das Quiz
    zeigt dann per Bild-Fehlschlag-Fallback einen Text-Button).
- `sign` verweist auf `../signs/<name>.png`, `height` optional (Standard 100).
- Ohne `reverse`-Block wird die Frage immer vorwärts gestellt (früher:
  `"noReverse": true`), aus zwei Gründen:
  - das Zeichen enthält Text (z. B. Herkunfts-/Namens-Label wie „A-STADT“, „WEST“) –
    in der Rückrichtung würde das Bild der richtigen Option die Antwort verraten, oder
  - die Distraktoren haben kein echtes Handbuch-Zeichen (in der Rückrichtung bräuchte
    jede Option ein Bild, sonst mischen sich Bild- und Text-Buttons; vorwärts sind
    Optionen reiner Text).
  Zeichen ohne Text (z. B. reine Formationszeichen wie `bsp_trupp`) bleiben umkehrbar.
- Ohne `forward`-Block („nur Rückfrage“) wird die Frage immer rückwärts gestellt:
  angezeigt wird `reverse.text` (bei Zeichenfragen die Bedeutung, frei editierbar),
  die Optionen sind wie oben Zeichen-Dateinamen. Sinnvoll z. B., wenn die
  Vorwärtsrichtung ausscheidet, die Rückrichtung aber übenswert bleibt.
- `example: true`: Frage ist ein reines Beispiel – nur `sign` (optional) und `text`
  (Pflicht, die Erklärung), keine Blöcke. Im Quiz wird es nur angezeigt (der
  „Weiter“-Button erscheint sofort), es gibt keine Rückfrage, und es zählt
  nicht in die Punktwertung.
- Die App validiert: `prompt`/`options`/`correctIndex` je Block, `reverse.text` bei
  Zeichenfragen = richtige Vorwärts-Option (falls ein `forward`-Block existiert),
  richtige `reverse`-Option = `sign` der Frage, doppelte `nr`.
- Vorteil gegenüber JSON/MD: lädt per Script-Tag — funktioniert auch über `file://` ohne Server.
