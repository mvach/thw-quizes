// Kategorie: 1. Grundzeichen (S. 11–13)
// Alle Optionen sind kanonische Namen der 15 Grundzeichen und decken sich exakt mit den
// reverse-Texten (Bedeutungen) der Zeichenfragen – im Modus "Bedeutung -> Zeichen"
// zeigt so jeder Button ein Zeichen.
CATEGORIES_DATA.push({
  "id": "kap1",
  "name": "1. Grundzeichen",
  "icon": "▣",
  "page": 11,
  "modes": {
    "forward": "Zeichen → Bedeutung",
    "reverse": "Bedeutung → Zeichen"
  },
  "questions": [
    {
      "nr": "1-1",
      "sign": "formation",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Person",
          "Taktische Formation (Einheit/Teileinheit)",
          "Landgebundenes Fahrzeug",
          "Stelle / Einrichtung"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Taktische Formation (Einheit/Teileinheit)",
        "options": [
          "Person",
          "Taktische Formation (Einheit/Teileinheit)",
          "Landgebundenes Fahrzeug",
          "Stelle / Einrichtung"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "1-2",
      "sign": "person",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Gefahr",
          "Tier",
          "Person",
          "Maßnahme"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Person",
        "options": [
          "Gefahr",
          "Tier",
          "Person",
          "Maßnahme"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "1-3",
      "sign": "tier",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Ortsfest / Gebäude",
          "Wassergebundenes Fahrzeug",
          "Tier",
          "Person"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Tier",
        "options": [
          "Ortsfest / Gebäude",
          "Wassergebundenes Fahrzeug",
          "Tier",
          "Person"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "1-4",
      "sign": "land_vehicle",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Wassergebundenes Fahrzeug",
          "Landgebundenes Fahrzeug",
          "Gefahr",
          "Ortsfest / Gebäude"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Landgebundenes Fahrzeug",
        "options": [
          "Wassergebundenes Fahrzeug",
          "Landgebundenes Fahrzeug",
          "Gefahr",
          "Ortsfest / Gebäude"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "1-5",
      "sign": "water_vehicle",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Maßnahme",
          "Gefahr",
          "Wassergebundenes Fahrzeug",
          "Landgebundenes Fahrzeug"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Wassergebundenes Fahrzeug",
        "options": [
          "Maßnahme",
          "Gefahr",
          "Wassergebundenes Fahrzeug",
          "Landgebundenes Fahrzeug"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "1-6",
      "sign": "hazard",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Maßnahme",
          "Gefahr",
          "Stelle / Einrichtung",
          "Person"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Gefahr",
        "options": [
          "Maßnahme",
          "Gefahr",
          "Stelle / Einrichtung",
          "Person"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "1-7",
      "sign": "measure",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Maßnahme",
          "Fläche / Gebiet",
          "Stelle / Einrichtung",
          "Gefahr"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Maßnahme",
        "options": [
          "Maßnahme",
          "Fläche / Gebiet",
          "Stelle / Einrichtung",
          "Gefahr"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "1-8",
      "sign": "stelle",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Gefahr",
          "Person",
          "Stelle / Einrichtung",
          "Taktische Formation (Einheit/Teileinheit)"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Stelle / Einrichtung",
        "options": [
          "Gefahr",
          "Person",
          "Stelle / Einrichtung",
          "Taktische Formation (Einheit/Teileinheit)"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "1-9",
      "sign": "flaeche",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Maßnahme",
          "Fläche / Gebiet",
          "Stelle / Einrichtung",
          "Ortsfest / Gebäude"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Fläche / Gebiet",
        "options": [
          "Maßnahme",
          "Fläche / Gebiet",
          "Stelle / Einrichtung",
          "Ortsfest / Gebäude"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "1-10",
      "sign": "building",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Stelle / Einrichtung",
          "Fläche / Gebiet",
          "Ortsfest / Gebäude",
          "Befehlsstelle"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Ortsfest / Gebäude",
        "options": [
          "Stelle / Einrichtung",
          "Fläche / Gebiet",
          "Ortsfest / Gebäude",
          "Befehlsstelle"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "1-11",
      "sign": "befehlsstelle",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Stelle / Einrichtung",
          "Führungseinheit",
          "Befehlsstelle",
          "Ortsfest / Gebäude"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Befehlsstelle",
        "options": [
          "Stelle / Einrichtung",
          "Führungseinheit",
          "Befehlsstelle",
          "Ortsfest / Gebäude"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "1-12",
      "sign": "fuehrung",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Unterstellung",
          "Befehlsstelle",
          "Führungseinheit",
          "Logistikeinheit"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Führungseinheit",
        "options": [
          "Unterstellung",
          "Befehlsstelle",
          "Führungseinheit",
          "Logistikeinheit"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "1-13",
      "sign": "logistik",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Unterstellung",
          "Führungseinheit",
          "Logistikeinheit",
          "Gefahr"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Logistikeinheit",
        "options": [
          "Unterstellung",
          "Führungseinheit",
          "Logistikeinheit",
          "Gefahr"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "1-14",
      "sign": "unterstellung",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Führungseinheit",
          "Unterstellung",
          "Auf Zusammenarbeit angewiesen",
          "Logistikeinheit"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Unterstellung",
        "options": [
          "Führungseinheit",
          "Unterstellung",
          "Auf Zusammenarbeit angewiesen",
          "Logistikeinheit"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "1-15",
      "sign": "zusammenarbeit",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Maßnahme",
          "Unterstellung",
          "Auf Zusammenarbeit angewiesen",
          "Gefahr"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Auf Zusammenarbeit angewiesen",
        "options": [
          "Maßnahme",
          "Unterstellung",
          "Auf Zusammenarbeit angewiesen",
          "Gefahr"
        ],
        "correctIndex": 2
      }
    }
  ]
});
