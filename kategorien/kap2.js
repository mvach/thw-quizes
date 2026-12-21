// Kategorie: 2. Informationsanordnung (S. 14–47)
// Reine Textfragen: Die beiden Modi sind hier "Position -> Information" und
// "Information -> Position" (modes). Fragen 2-1 bis 2-5 haben dafuer einen
// reverse-Block (Information zeigen, Positionen als Optionen); 2-6 ist eine
// allgemeine Theoriefrage ohne Rückrichtung.
CATEGORIES_DATA.push({
  "id": "kap2",
  "nr": "2",
  "name": "Informationsanordnung",
  "icon": "📋",
  "page": 14,
  "modes": {
    "forward": "Position → Information",
    "reverse": "Information → Position"
  },
  "questions": [
    {
      "nr": "2-1",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Welche Information wird oberhalb des Taktischen Zeichens notiert?",
        "options": [
          "Art/Funktion/Zweck",
          "Organisation/Einrichtung",
          "Herkunft/Name/Bewegungsangabe",
          "Die Größenordnung"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Wo steht diese Information am Zeichen?",
        "text": "Die Größenordnung (Stärke)",
        "options": [
          "Oberhalb des Zeichens",
          "Unterhalb des Zeichens",
          "Innerhalb des Zeichens, links oben",
          "Innerhalb des Zeichens, rechts unten"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-2",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Welche Informationen werden unterhalb des Taktischen Zeichens notiert?",
        "options": [
          "Die Größenordnung",
          "Farbe/Abkürzung der Organisation",
          "Herkunft/Name/Bewegungsangabe",
          "Zusatzinformation Typ/Art"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Wo steht diese Information am Zeichen?",
        "text": "Herkunft/Name/Bewegungsangabe",
        "options": [
          "Oberhalb des Zeichens",
          "Unterhalb des Zeichens",
          "Innerhalb des Zeichens, links oben",
          "Innerhalb des Zeichens, links unten"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-3",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Welche Information steht innerhalb des Taktischen Zeichens links oben?",
        "options": [
          "Organisation/Einrichtung",
          "Art/Funktion/Zweck",
          "Zusatzinformation Typ/Art",
          "Größenordnung (Stärke)"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Wo steht diese Information am Zeichen?",
        "text": "Art/Funktion/Zweck (Fachaufgabe)",
        "options": [
          "Innerhalb des Zeichens, links oben",
          "Innerhalb des Zeichens, links unten",
          "Innerhalb des Zeichens, rechts unten",
          "Oberhalb des Zeichens"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-4",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Welche Information steht innerhalb des Taktischen Zeichens links unten?",
        "options": [
          "Organisation/Einrichtung",
          "Herkunft/Name",
          "Zusatzinformation Typ/Art",
          "Art/Funktion/Zweck"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Wo steht diese Information am Zeichen?",
        "text": "Zusatzinformation Typ/Art",
        "options": [
          "Innerhalb des Zeichens, links oben",
          "Innerhalb des Zeichens, links unten",
          "Innerhalb des Zeichens, rechts unten",
          "Unterhalb des Zeichens"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-5",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Welche Information steht innerhalb des Taktischen Zeichens rechts unten?",
        "options": [
          "Organisation/Einrichtung",
          "Zusatzinformation Typ/Art",
          "Art/Funktion/Zweck",
          "Bewegungsangabe"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Wo steht diese Information am Zeichen?",
        "text": "Organisation/Einrichtung",
        "options": [
          "Innerhalb des Zeichens, links unten",
          "Innerhalb des Zeichens, links oben",
          "Innerhalb des Zeichens, rechts unten",
          "Oberhalb des Zeichens"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-6",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Wozu dient die Abkürzung innerhalb des Zeichens zusätzlich zur Farbe?",
        "options": [
          "Die Stärke wird lesbarer",
          "Die Information bleibt auch beim Schwarz-Weiß-Druck erhalten",
          "Das Zeichen wird kleiner",
          "Die Herkunft entfällt dann"
        ],
        "correctIndex": 1
      }
    }
  ]
});
