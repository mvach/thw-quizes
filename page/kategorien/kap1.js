// Kategorie: 1. Grundzeichen (S. 11–13)
// Alle Optionen sind kanonische Namen der 15 Grundzeichen und decken sich exakt mit den
// answer-Texten der Zeichenfragen – im Modus "Bedeutung -> Zeichen" zeigt so jeder Button ein Zeichen.
CATEGORIES_DATA.push({
  "id": "kap1",
  "name": "1. Grundzeichen",
  "icon": "▣",
  "page": 11,
  "description": "Tab. 1, S. 12–13",
  "modes": {
    "forward": "Zeichen → Bedeutung",
    "reverse": "Bedeutung → Zeichen"
  },
  "prompts": {
    "sign": {
      "forward": "Was bedeutet dieses Zeichen?",
      "reverse": "Welches Zeichen steht für diese Bedeutung?"
    }
  },
  "questions": [
    {
      "nr": "1-1",
      "sign": "formation",
      "options": [
        "Person",
        "Taktische Formation (Einheit/Teileinheit)",
        "Landgebundenes Fahrzeug",
        "Stelle / Einrichtung"
      ],
      "correctIndex": 1
    },
    {
      "nr": "1-2",
      "sign": "person",
      "options": [
        "Gefahr",
        "Tier",
        "Person",
        "Maßnahme"
      ],
      "correctIndex": 2
    },
    {
      "nr": "1-3",
      "sign": "tier",
      "options": [
        "Ortsfest / Gebäude",
        "Wassergebundenes Fahrzeug",
        "Tier",
        "Person"
      ],
      "correctIndex": 2
    },
    {
      "nr": "1-4",
      "sign": "land_vehicle",
      "options": [
        "Wassergebundenes Fahrzeug",
        "Landgebundenes Fahrzeug",
        "Gefahr",
        "Ortsfest / Gebäude"
      ],
      "correctIndex": 1
    },
    {
      "nr": "1-5",
      "sign": "water_vehicle",
      "options": [
        "Maßnahme",
        "Gefahr",
        "Wassergebundenes Fahrzeug",
        "Landgebundenes Fahrzeug"
      ],
      "correctIndex": 2
    },
    {
      "nr": "1-6",
      "sign": "hazard",
      "options": [
        "Maßnahme",
        "Gefahr",
        "Stelle / Einrichtung",
        "Person"
      ],
      "correctIndex": 1
    },
    {
      "nr": "1-7",
      "sign": "measure",
      "options": [
        "Maßnahme",
        "Fläche / Gebiet",
        "Stelle / Einrichtung",
        "Gefahr"
      ],
      "correctIndex": 0
    },
    {
      "nr": "1-8",
      "sign": "stelle",
      "options": [
        "Gefahr",
        "Person",
        "Stelle / Einrichtung",
        "Taktische Formation (Einheit/Teileinheit)"
      ],
      "correctIndex": 2
    },
    {
      "nr": "1-9",
      "sign": "flaeche",
      "options": [
        "Maßnahme",
        "Fläche / Gebiet",
        "Stelle / Einrichtung",
        "Ortsfest / Gebäude"
      ],
      "correctIndex": 1
    },
    {
      "nr": "1-10",
      "sign": "building",
      "options": [
        "Stelle / Einrichtung",
        "Fläche / Gebiet",
        "Ortsfest / Gebäude",
        "Befehlsstelle"
      ],
      "correctIndex": 2
    },
    {
      "nr": "1-11",
      "sign": "befehlsstelle",
      "options": [
        "Stelle / Einrichtung",
        "Führungseinheit",
        "Befehlsstelle",
        "Ortsfest / Gebäude"
      ],
      "correctIndex": 2
    },
    {
      "nr": "1-12",
      "sign": "fuehrung",
      "options": [
        "Unterstellung",
        "Befehlsstelle",
        "Führungseinheit",
        "Logistikeinheit"
      ],
      "correctIndex": 2
    },
    {
      "nr": "1-13",
      "sign": "logistik",
      "options": [
        "Unterstellung",
        "Führungseinheit",
        "Logistikeinheit",
        "Gefahr"
      ],
      "correctIndex": 2
    },
    {
      "nr": "1-14",
      "sign": "unterstellung",
      "options": [
        "Führungseinheit",
        "Unterstellung",
        "Auf Zusammenarbeit angewiesen",
        "Logistikeinheit"
      ],
      "correctIndex": 1
    },
    {
      "nr": "1-15",
      "sign": "zusammenarbeit",
      "options": [
        "Maßnahme",
        "Unterstellung",
        "Auf Zusammenarbeit angewiesen",
        "Gefahr"
      ],
      "correctIndex": 2
    }
  ]
});
