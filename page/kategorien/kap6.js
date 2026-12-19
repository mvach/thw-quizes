// Kategorie: 6. Sonstiges (S. 66–69)
CATEGORIES_DATA.push({
  "id": "kap6",
  "name": "6. Sonstiges (S. 66–69)",
  "icon": "🗺️",
  "page": 66,
  "description": "Tab. 16–17, S. 66–69 (Grenzen, Planung, Tendenz)",
  "modes": {
    "forward": "Zeichen → Bedeutung",
    "reverse": "Bedeutung → Zeichen"
  },
  "prompts": {
    "sign": {
      "forward": "Was bedeutet dieses Zeichen?",
      "reverse": "Welches Zeichen steht für diese Bedeutung?"
    },
    "text": {
      "forward": "Was ist hier richtig?"
    }
  },
  "questions": [
    {
      "nr": "6-1",
      "sign": "grenze_gruppe",
      "options": [
        "Grenze des UEA",
        "Grenze des Zuges",
        "Grenze des Einsatzraumes der Gruppe",
        "Grenze des EA"
      ],
      "correctIndex": 2
    },
    {
      "nr": "6-2",
      "sign": "grenze_zug",
      "options": [
        "Grenze der Gruppe",
        "Grenze der TEL",
        "Grenze des Einsatzraumes des Zuges",
        "Grenze des EA"
      ],
      "correctIndex": 2
    },
    {
      "nr": "6-3",
      "sign": "grenze_uea",
      "options": [
        "Grenze der Untereinsatzabschnitte (UEA)",
        "Grenze des EA",
        "Grenze der Gruppe",
        "Grenze des Zuges"
      ],
      "correctIndex": 0
    },
    {
      "nr": "6-4",
      "sign": "grenze_ea",
      "options": [
        "Grenze der Gruppe",
        "Grenze der TEL",
        "Grenze der Einsatzabschnitte (EA)",
        "Grenze der UEA"
      ],
      "correctIndex": 2
    },
    {
      "nr": "6-5",
      "sign": "grenze_tel",
      "options": [
        "Grenze der UEA",
        "Grenze des Zuges",
        "Grenze des Einsatzraumes der Technischen Einsatzleitung (TEL)",
        "Grenze des EA"
      ],
      "correctIndex": 2
    },
    {
      "nr": "6-6",
      "sign": "tendenz_steigend",
      "options": [
        "Tendenz fallend",
        "Tendenz steigend",
        "Tendenz unverändert",
        "Keine Tendenz"
      ],
      "correctIndex": 1
    },
    {
      "nr": "6-7",
      "sign": "tendenz_unveraendert",
      "options": [
        "Keine Tendenz",
        "Tendenz fallend",
        "Tendenz unverändert",
        "Tendenz steigend"
      ],
      "correctIndex": 2
    },
    {
      "nr": "6-8",
      "sign": "tendenz_fallend",
      "options": [
        "Tendenz fallend",
        "Tendenz steigend",
        "Tendenz unverändert",
        "Keine Tendenz"
      ],
      "correctIndex": 0
    },
    {
      "nr": "6-9",
      "text": "Wie werden Planungen in der Lagekarte signalisiert?",
      "options": [
        "Durch farbige Unterlegung",
        "Durch Schraffur",
        "Durch durchgezogene Doppellinien",
        "Durch unterbrochene Linien"
      ],
      "correctIndex": 3
    },
    {
      "nr": "6-10",
      "text": "Was genügt zur Planungsdarstellung, wenn das Zeichen bereits vorbereitet ist?",
      "options": [
        "Ein laut durchgesagter Vermerk",
        "Ein unterbrochener Rahmen",
        "Ein blinkendes Zeichen",
        "Eine separate Legende"
      ],
      "correctIndex": 1
    }
  ]
});
