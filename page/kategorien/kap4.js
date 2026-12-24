// Kategorie: 4. Fahrzeuge (Land, Wasser, Luft) (S. 50–55)
CATEGORIES_DATA.push({
  "id": "kap4",
  "nr": "4",
  "name": "Fahrzeuge (Land, Wasser, Luft) (S. 50–55)",
  "icon": "🚗",
  "page": 50,
  "modes": {
    "forward": "Zeichen → Bedeutung",
    "reverse": "Bedeutung → Zeichen"
  },
  "questions": [
    {
      "nr": "4-1",
      "sign": "fz_land",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Kraftrad",
          "Fahrzeug, landgebunden",
          "Anhänger",
          "Fahrrad"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Fahrzeug, landgebunden",
        "options": [
          "fz_kraftrad",
          "fz_land",
          "fz_anhaenger",
          "fz_fahrrad"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "4-2",
      "sign": "fz_nicht_gelaende",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Kraftfahrzeug, nicht geländegängig",
          "Kraftfahrzeug, geländegängig/geländefähig",
          "Kettenfahrzeug",
          "Wechselladefahrzeug"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Kraftfahrzeug, nicht geländegängig",
        "options": [
          "fz_nicht_gelaende",
          "fz_gelaende",
          "fz_kette",
          "fz_wechsellader"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "4-3",
      "sign": "fz_gelaende",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Anhänger",
          "Schienenfahrzeug",
          "Kraftfahrzeug, geländegängig/geländefähig",
          "Kettenfahrzeug"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Kraftfahrzeug, geländegängig/geländefähig",
        "options": [
          "fz_anhaenger",
          "fz_schiene",
          "fz_gelaende",
          "fz_kette"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "4-4",
      "sign": "fz_wasser",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Hubschrauber",
          "Flugzeug",
          "Fahrzeug, landgebunden",
          "Wasserfahrzeug"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Wasserfahrzeug",
        "options": [
          "fz_hubschrauber",
          "fz_flugzeug",
          "fz_land",
          "fz_wasser"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "4-5",
      "sign": "fz_hubschrauber",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Hubschrauber",
          "Wasserfahrzeug",
          "Flugzeug",
          "Fahrrad"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Hubschrauber",
        "options": [
          "fz_hubschrauber",
          "fz_wasser",
          "fz_flugzeug",
          "fz_fahrrad"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "4-6",
      "sign": "fz_fahrrad",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Kraftrad",
          "Fahrrad",
          "Anhänger",
          "Fahrzeug, landgebunden"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Fahrrad",
        "options": [
          "fz_kraftrad",
          "fz_fahrrad",
          "fz_anhaenger",
          "fz_land"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "4-7",
      "sign": "fz_kraftrad",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Fahrrad",
          "Anhänger",
          "Fahrzeug, landgebunden",
          "Kraftrad"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Kraftrad",
        "options": [
          "fz_fahrrad",
          "fz_anhaenger",
          "fz_land",
          "fz_kraftrad"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "4-8",
      "sign": "fz_flugzeug",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Wasserfahrzeug",
          "Hubschrauber",
          "Fahrzeug, landgebunden",
          "Flugzeug"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Flugzeug",
        "options": [
          "fz_wasser",
          "fz_hubschrauber",
          "fz_land",
          "fz_flugzeug"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "4-9",
      "sign": "fz_kette",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Kraftfahrzeug, geländegängig/geländefähig",
          "Schienenfahrzeug",
          "Kettenfahrzeug",
          "Anhänger"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Kettenfahrzeug",
        "options": [
          "fz_gelaende",
          "fz_schiene",
          "fz_kette",
          "fz_anhaenger"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "4-10",
      "sign": "fz_schiene",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Anhänger",
          "Schienenfahrzeug",
          "Kettenfahrzeug",
          "Wechselladefahrzeug"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Schienenfahrzeug",
        "options": [
          "fz_anhaenger",
          "fz_schiene",
          "fz_kette",
          "fz_wechsellader"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "4-11",
      "sign": "fz_wechsellader",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Kettenfahrzeug",
          "Wechselbrücke/Abrollbehälter",
          "Wechselladefahrzeug",
          "Schienenfahrzeug"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Wechselladefahrzeug",
        "options": [
          "fz_kette",
          "fz_wechselbruecke",
          "fz_wechsellader",
          "fz_schiene"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "4-12",
      "sign": "fz_wechselbruecke",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Anhänger",
          "Wechselladefahrzeug",
          "Wechselbrücke/Abrollbehälter",
          "Kettenfahrzeug"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Wechselbrücke/Abrollbehälter",
        "options": [
          "fz_anhaenger",
          "fz_wechsellader",
          "fz_wechselbruecke",
          "fz_kette"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "4-13",
      "sign": "fz_anhaenger",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Kraftrad",
          "Anhänger",
          "Fahrzeug, landgebunden",
          "Wechselbrücke/Abrollbehälter"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Anhänger",
        "options": [
          "fz_kraftrad",
          "fz_anhaenger",
          "fz_land",
          "fz_wechselbruecke"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "4-14",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Anhänger",
        "options": [
          "Anh",
          "ATV",
          "WLF",
          "SchlB"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Was bedeutet diese Fahrzeug-Abkürzung?",
        "text": "Anh",
        "options": [
          "All-Terrain-Vehicle",
          "Anhänger",
          "Wechselladefahrzeug",
          "Schlauchboot"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "4-15",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "All-Terrain-Vehicle",
        "options": [
          "Anh",
          "ATV",
          "DLE",
          "ERS"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Was bedeutet diese Fahrzeug-Abkürzung?",
        "text": "ATV",
        "options": [
          "Anhänger",
          "Drucklufterzeuger",
          "All-Terrain-Vehicle",
          "Baumaschine Rettungsspinne"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "4-16",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Baumaschine Rettungsspinne",
        "options": [
          "DLE",
          "ATV",
          "ERS",
          "Anh"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Was bedeutet diese Fahrzeug-Abkürzung?",
        "text": "ERS",
        "options": [
          "Drucklufterzeuger",
          "All-Terrain-Vehicle",
          "Anhänger",
          "Baumaschine Rettungsspinne"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "4-17",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Drucklufterzeuger",
        "options": [
          "ERS",
          "ATV",
          "Anh",
          "DLE"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Was bedeutet diese Fahrzeug-Abkürzung?",
        "text": "DLE",
        "options": [
          "Drucklufterzeuger",
          "Baumaschine Rettungsspinne",
          "All-Terrain-Vehicle",
          "Anhänger"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "4-18",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Fernmeldekraftwagen",
        "options": [
          "FmKW",
          "FüKW",
          "FüKomKW",
          "GKW"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Was bedeutet diese Fahrzeug-Abkürzung?",
        "text": "FmKW",
        "options": [
          "Führungskraftwagen",
          "Fernmeldekraftwagen",
          "Führungs- und Kommunikationskraftwagen",
          "Gerätekraftwagen"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "4-19",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Führungs- und Kommunikationskraftwagen",
        "options": [
          "FüKW",
          "FüKomKW",
          "FmKW",
          "GKW"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Was bedeutet diese Fahrzeug-Abkürzung?",
        "text": "FüKomKW",
        "options": [
          "Führungskraftwagen",
          "Fernmeldekraftwagen",
          "Führungs- und Kommunikationskraftwagen",
          "Gerätekraftwagen"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "4-20",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Führungskraftwagen",
        "options": [
          "FüKomKW",
          "FmKW",
          "FüKW",
          "GKW"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Was bedeutet diese Fahrzeug-Abkürzung?",
        "text": "FüKW",
        "options": [
          "Führungs- und Kommunikationskraftwagen",
          "Fernmeldekraftwagen",
          "Gerätekraftwagen",
          "Führungskraftwagen"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "4-21",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Gerätekraftwagen",
        "options": [
          "FüKW",
          "FüKomKW",
          "FmKW",
          "GKW"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Was bedeutet diese Fahrzeug-Abkürzung?",
        "text": "GKW",
        "options": [
          "Gerätekraftwagen",
          "Führungskraftwagen",
          "Führungs- und Kommunikationskraftwagen",
          "Fernmeldekraftwagen"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "4-22",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Lastkraftwagen",
        "options": [
          "LKW",
          "MLW",
          "MTW",
          "GKW"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Was bedeutet diese Fahrzeug-Abkürzung?",
        "text": "LKW",
        "options": [
          "Mannschaftslastwagen",
          "Lastkraftwagen",
          "Mannschaftstransportwagen",
          "Gerätekraftwagen"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "4-23",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Lastkraftwagen mit Ladebordwand",
        "options": [
          "LKW Lkr",
          "LKW Lbw",
          "LKW-K",
          "LKW"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Was bedeutet diese Fahrzeug-Abkürzung?",
        "text": "LKW Lbw",
        "options": [
          "Lastkraftwagen mit Ladekran",
          "Lastkraftwagen Kipper",
          "Lastkraftwagen mit Ladebordwand",
          "Lastkraftwagen"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "4-24",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Lastkraftwagen mit Ladekran",
        "options": [
          "LKW Lbw",
          "LKW-K",
          "LKW Lkr",
          "LKW"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Was bedeutet diese Fahrzeug-Abkürzung?",
        "text": "LKW Lkr",
        "options": [
          "Lastkraftwagen mit Ladebordwand",
          "Lastkraftwagen Kipper",
          "Lastkraftwagen",
          "Lastkraftwagen mit Ladekran"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "4-25",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Lastkraftwagen Kipper",
        "options": [
          "LKW Lbw",
          "LKW Lkr",
          "LKW",
          "LKW-K"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Was bedeutet diese Fahrzeug-Abkürzung?",
        "text": "LKW-K",
        "options": [
          "Lastkraftwagen Kipper",
          "Lastkraftwagen mit Ladebordwand",
          "Lastkraftwagen mit Ladekran",
          "Lastkraftwagen"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "4-26",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Mannschaftslastwagen",
        "options": [
          "MLW",
          "MTW",
          "MastKW",
          "MzKW"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Was bedeutet diese Fahrzeug-Abkürzung?",
        "text": "MLW",
        "options": [
          "Mannschaftstransportwagen",
          "Mannschaftslastwagen",
          "Mastkraftwagen",
          "Mehrzweckkraftwagen"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "4-27",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Mannschaftstransportwagen",
        "options": [
          "MLW",
          "MTW",
          "MastKW",
          "MzKW"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Was bedeutet diese Fahrzeug-Abkürzung?",
        "text": "MTW",
        "options": [
          "Mannschaftslastwagen",
          "Mastkraftwagen",
          "Mannschaftstransportwagen",
          "Mehrzweckkraftwagen"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "4-28",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Mastkraftwagen",
        "options": [
          "MLW",
          "MTW",
          "MastKW",
          "MzKW"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Was bedeutet diese Fahrzeug-Abkürzung?",
        "text": "MastKW",
        "options": [
          "Mannschaftslastwagen",
          "Mannschaftstransportwagen",
          "Mehrzweckkraftwagen",
          "Mastkraftwagen"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "4-29",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Mehrzweckgerätewagen",
        "options": [
          "MzKW",
          "MzAB",
          "MzB",
          "MzGW"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Was bedeutet diese Fahrzeug-Abkürzung?",
        "text": "MzGW",
        "options": [
          "Mehrzweckgerätewagen",
          "Mehrzweckkraftwagen",
          "Mehrzweckarbeitsboot",
          "Mehrzweckboot"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "4-30",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Mehrzweckarbeitsboot",
        "options": [
          "MzAB",
          "MzB",
          "MzGW",
          "MzKW"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Was bedeutet diese Fahrzeug-Abkürzung?",
        "text": "MzAB",
        "options": [
          "Mehrzweckboot",
          "Mehrzweckarbeitsboot",
          "Mehrzweckgerätewagen",
          "Mehrzweckkraftwagen"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "4-31",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Mehrzweckboot",
        "options": [
          "MzAB",
          "MzB",
          "MzGW",
          "MzKW"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Was bedeutet diese Fahrzeug-Abkürzung?",
        "text": "MzB",
        "options": [
          "Mehrzweckarbeitsboot",
          "Mehrzweckgerätewagen",
          "Mehrzweckboot",
          "Mehrzweckkraftwagen"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "4-32",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Mehrzweckkraftwagen",
        "options": [
          "MzGW",
          "MzAB",
          "MzKW",
          "MzB"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Was bedeutet diese Fahrzeug-Abkürzung?",
        "text": "MzKW",
        "options": [
          "Mehrzweckgerätewagen",
          "Mehrzweckarbeitsboot",
          "Mehrzweckboot",
          "Mehrzweckkraftwagen"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "4-33",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Schlauchboot",
        "options": [
          "MzB",
          "MzAB",
          "SZM",
          "SchlB"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Was bedeutet diese Fahrzeug-Abkürzung?",
        "text": "SchlB",
        "options": [
          "Schlauchboot",
          "Mehrzweckboot",
          "Mehrzweckarbeitsboot",
          "Sattelzugmaschine"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "4-34",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Sattelzugmaschine",
        "options": [
          "SZM",
          "WLF",
          "SchlB",
          "LKW"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Was bedeutet diese Fahrzeug-Abkürzung?",
        "text": "SZM",
        "options": [
          "Wechselladefahrzeug",
          "Sattelzugmaschine",
          "Schlauchboot",
          "Lastkraftwagen"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "4-35",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Wechselladefahrzeug",
        "options": [
          "SZM",
          "WLF",
          "LKW",
          "SchlB"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Was bedeutet diese Fahrzeug-Abkürzung?",
        "text": "WLF",
        "options": [
          "Sattelzugmaschine",
          "Lastkraftwagen",
          "Wechselladefahrzeug",
          "Schlauchboot"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "4-36",
      "sign": "fz_thw_gkw",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Mannschaftslastwagen",
          "Mehrzweckgerätewagen",
          "Führungskraftwagen",
          "Gerätekraftwagen"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Gerätekraftwagen",
        "options": [
          "fz_thw_mlw",
          "Mehrzweckgerätewagen",
          "Führungskraftwagen",
          "fz_thw_gkw"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "4-37",
      "sign": "fz_thw_mlw",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Mannschaftslastwagen",
          "Mannschaftstransportwagen",
          "Mehrzwecklastwagen",
          "LKW"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Mannschaftslastwagen",
        "options": [
          "fz_thw_mlw",
          "Mannschaftstransportwagen",
          "Mehrzwecklastwagen",
          "LKW"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "4-38",
      "sign": "fz_thw_fkh",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Führungskraftwagen",
          "Anhänger Feldkochherd",
          "Feldlager",
          "Fernmeldekraftwagen"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Anhänger Feldkochherd",
        "options": [
          "Führungskraftwagen",
          "fz_thw_fkh",
          "Feldlager",
          "Fernmeldekraftwagen"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "4-39",
      "sign": "fz_thw_mzb",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Mehrzweckarbeitsboot",
          "Schlauchboot",
          "Mehrzweckboot",
          "Krad"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Mehrzweckboot",
        "options": [
          "Mehrzweckarbeitsboot",
          "Schlauchboot",
          "fz_thw_mzb",
          "Krad"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "4-40",
      "sign": "pikto_mlw2",
      "height": 80,
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Piktogramm: Mannschaftslastwagen II (geländegängig)",
          "Piktogramm: Gerätekraftwagen",
          "Piktogramm: Fernmeldekraftwagen",
          "Piktogramm: Mehrzweckkraftwagen"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Piktogramm: Mannschaftslastwagen II (geländegängig)",
        "options": [
          "pikto_mlw2",
          "pikto_gkw",
          "pikto_fmk",
          "pikto_mzw"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "4-41",
      "sign": "pikto_fkh",
      "height": 80,
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Piktogramm: Gerätekraftwagen",
          "Piktogramm: Anhänger Feldkochherd",
          "Piktogramm: Mannschaftslastwagen II",
          "Piktogramm: Mehrzweckboot"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Piktogramm: Anhänger Feldkochherd",
        "options": [
          "pikto_gkw",
          "pikto_fkh",
          "Piktogramm: Mannschaftslastwagen II",
          "pikto_mzb"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "4-42",
      "sign": "pikto_mzb",
      "height": 80,
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Piktogramm: Mehrzweckboot",
          "Piktogramm: Mannschaftslastwagen II",
          "Piktogramm: Anhänger Feldkochherd",
          "Piktogramm: Schlauchboot"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Piktogramm: Mehrzweckboot",
        "options": [
          "pikto_mzb",
          "Piktogramm: Mannschaftslastwagen II",
          "pikto_fkh",
          "Piktogramm: Schlauchboot"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "4-43",
      "sign": "pikto_fmk",
      "height": 80,
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Piktogramm: Führungskraftwagen",
          "Piktogramm: Fernmeldekraftwagen",
          "Piktogramm: Mehrzweckkraftwagen",
          "Piktogramm: Gerätekraftwagen"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Piktogramm: Fernmeldekraftwagen",
        "options": [
          "Piktogramm: Führungskraftwagen",
          "pikto_fmk",
          "pikto_mzw",
          "pikto_gkw"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "4-44",
      "sign": "pikto_mzw",
      "height": 80,
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Piktogramm: Fernmeldekraftwagen",
          "Piktogramm: Gerätekraftwagen",
          "Piktogramm: Mehrzweckkraftwagen",
          "Piktogramm: Mannschaftslastwagen"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Piktogramm: Mehrzweckkraftwagen",
        "options": [
          "pikto_fmk",
          "pikto_gkw",
          "pikto_mzw",
          "Piktogramm: Mannschaftslastwagen"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "4-45",
      "sign": "pikto_gkw",
      "height": 80,
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Piktogramm: Mehrzweckkraftwagen",
          "Piktogramm: Fernmeldekraftwagen",
          "Piktogramm: Mannschaftstransportwagen",
          "Piktogramm: Gerätekraftwagen"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Piktogramm: Gerätekraftwagen",
        "options": [
          "pikto_mzw",
          "pikto_fmk",
          "Piktogramm: Mannschaftstransportwagen",
          "pikto_gkw"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "4-46",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Wann sollten Piktogramme bei Fahrzeugen verwendet werden?",
        "options": [
          "Nur auf Anforderung der Presse",
          "Nur bei absoluter Sachkenntnis – falsche Piktogramme vermitteln inkorrekte Informationen zur Einsatzmöglichkeit",
          "Immer, da Piktogramme alle Zeichen ersetzen",
          "Nur bei Auslandseinsätzen"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "4-47",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Welche Zusatzinformationen werden bei Piktogrammen notiert?",
        "options": [
          "Herkunftsangabe und gegebenenfalls das Kennzeichen unter dem Piktogramm",
          "Keine Zusatzinformationen zulässig",
          "ausschließlich das Baujahr innerhalb des Piktogramms",
          "Nur der Kraftstoffverbrauch über dem Piktogramm"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "4-48",
      "sign": "bsp_lkw_kipper_a_dorf",
      "example": true,
      "text": "Beispiel für einen Lastkraftwagen Kipper aus A-DORF mit dem Kennzeichen AD-DD 123"
    },
    {
      "nr": "4-49",
      "sign": "bsp_fkh_thw",
      "example": true,
      "text": "Beispiel für einen Anhänger Feldkochherd des Technischen Hilfswerks"
    },
    {
      "nr": "4-50",
      "sign": "bsp_mlw2_thw",
      "example": true,
      "text": "Beispiel für einen Mannschaftslastwagen II des Technischen Hilfswerks, geländegängig"
    },
    {
      "nr": "4-51",
      "sign": "bsp_mzb_thw",
      "example": true,
      "text": "Beispiel für ein Mehrzweckboot des Technischen Hilfswerks"
    }
  ]
});
