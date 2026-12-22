// Kategorie: 1. Grundzeichen
CATEGORIES_DATA.push({
  "id": "kap1",
  "nr": "1",
  "name": "Grundzeichen",
  "icon": "▣",
  "page": 11,
  "modes": {
    "forward": "Zeichen → Bedeutung",
    "reverse": "Bedeutung → Zeichen"
  },
  "questions": [
    {
      "nr": "1-1",
      "sign": "gz_formation",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Person",
          "Taktische Formation (Einheit/Teileinheit)",
          "Landgebundenes Fahrzeug",
          "Führungseinheit"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Taktische Formation (Einheit/Teileinheit)",
        "options": [
          "gz_person",
          "gz_formation",
          "gz_land_vehicle",
          "gz_stelle"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "1-2",
      "sign": "gz_person",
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
          "gz_hazard",
          "gz_tier",
          "gz_person",
          "gz_measure"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "1-3",
      "sign": "gz_tier",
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
          "gz_building",
          "gz_water_vehicle",
          "gz_tier",
          "gz_person"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "1-4",
      "sign": "gz_land_vehicle",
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
          "gz_water_vehicle",
          "gz_land_vehicle",
          "gz_hazard",
          "gz_formation"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "1-5",
      "sign": "gz_water_vehicle",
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
          "gz_measure",
          "gz_hazard",
          "gz_water_vehicle",
          "gz_land_vehicle"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "1-6",
      "sign": "gz_hazard",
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
          "gz_measure",
          "gz_hazard",
          "gz_stelle",
          "gz_person"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "1-7",
      "sign": "gz_measure",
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
          "gz_measure",
          "gz_flaeche",
          "gz_stelle",
          "gz_hazard"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "1-8",
      "sign": "gz_stelle",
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
          "gz_hazard",
          "gz_person",
          "gz_stelle",
          "gz_formation"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "1-9",
      "sign": "gz_flaeche",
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
          "gz_measure",
          "gz_flaeche",
          "gz_stelle",
          "gz_building"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "1-10",
      "sign": "gz_building",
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
          "gz_stelle",
          "gz_flaeche",
          "gz_building",
          "gz_befehlsstelle"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "1-11",
      "sign": "gz_befehlsstelle",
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
          "gz_stelle",
          "gz_fuehrung",
          "gz_befehlsstelle",
          "gz_building"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "1-12",
      "sign": "gz_fuehrung",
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
          "gz_unterstellung",
          "gz_befehlsstelle",
          "gz_fuehrung",
          "gz_logistik"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "1-13",
      "sign": "gz_logistik",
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
          "gz_unterstellung",
          "gz_fuehrung",
          "gz_logistik",
          "gz_hazard"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "1-14",
      "sign": "gz_unterstellung",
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
          "gz_fuehrung",
          "gz_unterstellung",
          "gz_zusammenarbeit",
          "gz_logistik"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "1-15",
      "sign": "gz_zusammenarbeit",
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
          "gz_measure",
          "gz_unterstellung",
          "gz_zusammenarbeit",
          "gz_hazard"
        ],
        "correctIndex": 2
      }
    }
  ]
});
