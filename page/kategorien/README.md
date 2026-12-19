# Kategoriedateien

Jede Datei (`kap1.js`, `kap2.js`, …) = eine Kategorie. Die Dateien werden in `../index.html`
per `<script src>` in dieser Reihenfolge geladen (neu = Datei anlegen + Script-Tag ergänzen).

## Format

```js
// Kategorie: 2. Informationsanordnung (S. 14–47)
CATEGORIES_DATA.push({
  id: "kap2",
  name: "2. Informationsanordnung (S. 14–47)",
  icon: "📋",
  page: 14,                  // PDF-Seite (Sortierung/Anzeige)
  description: "Übersicht Abb. 1/2, S. 14",
  modes:   { forward: "Position → Information", reverse: "Information → Position" },
  prompts: { sign: { forward: "…", reverse: "…" },      // Titel fuer Zeichenfragen
             text: { forward: "…", reverse: "…" } },    // Titel fuer Textfragen
  questions: [
    { nr: "2-1", text: "Fragetext",
      options: ["falsch 1", "richtige Antwort", "falsch 2", "falsch 3"],
      correctIndex: 1,        // 0-basierter Index der richtigen Option in options
      prompt: "…",            // optional: Fragentitel nur für diese Frage
      reverse: {              // optional: Rückrichtung für Textfragen
        text: "Begriff/Information",
        options: ["Option 1", "richtige Option", "Option 3", "Option 4"],
        correctIndex: 1 } },
    { nr: "1-1", sign: "formation", height: 100,
      options: […], correctIndex: 0 },
    // sign = Dateiname des Bildes in ../signs/ (ohne .png), height optional (Standard 100)
  ]
});
```

- Neue Frage = neues Objekt in `questions` mit eigener `nr` (Kapitelpräfix + laufende Nr., z. B. `2-7`).
- `options` enthält nur Strings; `correctIndex` zeigt auf die richtige Option (0–3) —
  fehlt oder liegt außerhalb, gibt es einen Validierungsfehler auf der Startseite.
  Ein separates `answer`-Feld gibt es nicht.
- `sign` verweist auf `../signs/<name>.png`; alternativ `text` für reine Textfragen.
- `modes`: Labels der beiden Modus-Radios. Pflicht, wenn die Kategorie `sign`-Fragen
  oder `reverse`-Blöcke hat; andernfalls wird der Umschalter ausgeblendet (z. B. Kap. 8/9).
- `prompts`: Fragentitel je Fragetyp — liegt komplett hier, `app.js` hat keine Defaults.
  Pflicht: `prompts.sign.forward`/`reverse` bei Zeichenfragen, `prompts.text.forward`
  bei Textfragen, `prompts.text.reverse` zusätzlich bei `reverse`-Blöcken.
  `prompt` an der einzelnen Frage gewinnt gegen den Kategorie-Titel.
- `reverse` (optional, nur Textfragen): Im zweiten Modus wird stattdessen die Rückrichtung
  gestellt – `text` anzeigen, `options`/`correctIndex` wie oben.
- Vorteil gegenüber JSON/MD: lädt per Script-Tag — funktioniert auch über `file://` ohne Server.
