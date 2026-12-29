// Kategorie: 4 Fahrzeuge
CATEGORIES_DATA.push({
  "id": "chap4",
  "nr": "4",
  "name": "Fahrzeuge",
  "questions": [
    {
      "nr": "4-1",
      "sign": "fz_land",
      "forward": {
        "prompt": "Welchem Fahrzeug entspricht dieses Zeichen?",
        "options": [
          "Kraftrad",
          "Fahrzeug, landgebunden",
          "Anhänger",
          "Fahrrad"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für dieses Fahrzeug?",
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
        "prompt": "Welchem Fahrzeug entspricht dieses Zeichen?",
        "options": [
          "Kraftfahrzeug, nicht geländegängig",
          "Kraftfahrzeug, geländegängig/geländefähig",
          "Kettenfahrzeug",
          "Wechselladefahrzeug"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für dieses Fahrzeug?",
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
        "prompt": "Welchem Fahrzeug entspricht dieses Zeichen?",
        "options": [
          "Anhänger",
          "Schienenfahrzeug",
          "Kraftfahrzeug, geländegängig/geländefähig",
          "Kettenfahrzeug"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für dieses Fahrzeug?",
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
        "prompt": "Welchem Fahrzeug entspricht dieses Zeichen?",
        "options": [
          "Hubschrauber",
          "Flugzeug",
          "Fahrzeug, landgebunden",
          "Wasserfahrzeug"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für dieses Fahrzeug?",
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
        "prompt": "Welchem Fahrzeug entspricht dieses Zeichen?",
        "options": [
          "Hubschrauber",
          "Wasserfahrzeug",
          "Flugzeug",
          "Fahrrad"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für dieses Fahrzeug?",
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
        "prompt": "Welchem Fahrzeug entspricht dieses Zeichen?",
        "options": [
          "Kraftrad",
          "Fahrrad",
          "Anhänger",
          "Fahrzeug, landgebunden"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für dieses Fahrzeug?",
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
        "prompt": "Welchem Fahrzeug entspricht dieses Zeichen?",
        "options": [
          "Fahrrad",
          "Anhänger",
          "Fahrzeug, landgebunden",
          "Kraftrad"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für dieses Fahrzeug?",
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
        "prompt": "Welchem Fahrzeug entspricht dieses Zeichen?",
        "options": [
          "Wasserfahrzeug",
          "Hubschrauber",
          "Fahrzeug, landgebunden",
          "Flugzeug"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für dieses Fahrzeug?",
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
        "prompt": "Welchem Fahrzeug entspricht dieses Zeichen?",
        "options": [
          "Kraftfahrzeug, geländegängig/geländefähig",
          "Schienenfahrzeug",
          "Kettenfahrzeug",
          "Anhänger"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für dieses Fahrzeug?",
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
        "prompt": "Welchem Fahrzeug entspricht dieses Zeichen?",
        "options": [
          "Anhänger",
          "Schienenfahrzeug",
          "Kettenfahrzeug",
          "Wechselladefahrzeug"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für dieses Fahrzeug?",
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
        "prompt": "Welchem Fahrzeug entspricht dieses Zeichen?",
        "options": [
          "Kettenfahrzeug",
          "Wechselbrücke/Abrollbehälter",
          "Wechselladefahrzeug",
          "Schienenfahrzeug"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für dieses Fahrzeug?",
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
        "prompt": "Welchem Fahrzeug entspricht dieses Zeichen?",
        "options": [
          "Anhänger",
          "Wechselladefahrzeug",
          "Wechselbrücke/Abrollbehälter",
          "Kettenfahrzeug"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für dieses Fahrzeug?",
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
        "prompt": "Welchem Fahrzeug entspricht dieses Zeichen?",
        "options": [
          "Kraftrad",
          "Anhänger",
          "Fahrzeug, landgebunden",
          "Wechselbrücke/Abrollbehälter"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für dieses Fahrzeug?",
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
          "AnhW",
          "Anh",
          "Anl",
          "AnhF"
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
          "ATW",
          "AVT",
          "ATV",
          "ATFz"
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
          "BRS",
          "ERS",
          "BSR",
          "ERSp"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "4-17",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Drucklufterzeuger",
        "options": [
          "DrLE",
          "DLuE",
          "DLEr",
          "DLE"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "4-18",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Fernmeldekraftwagen",
        "options": [
          "FmKW",
          "FeKW",
          "FKW",
          "FNKW"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "4-19",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Führungs- und Kommunikationskraftwagen",
        "options": [
          "FüKoKW",
          "FüKKW",
          "FüKomKW",
          "FKKW"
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
          "FKW",
          "FühW",
          "FührW",
          "FüKW"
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
          "GeKW",
          "GeKaWe",
          "GerKW",
          "GKW"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "4-22",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Lastkraftwagen",
        "options": [
          "LKW",
          "LaKW",
          "LKfW",
          "LKraftW"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "4-23",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Lastkraftwagen mit Ladebordwand",
        "options": [
          "Lbw",
          "LKWLBW",
          "LKW Lbw",
          "LBW"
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
          "Lkr",
          "LKWLKR",
          "LKW Lkr",
          "LKWL"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "4-25",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Lastkraftwagen Kipper",
        "options": [
          "K",
          "LKW-Kip",
          "KIP",
          "LKW-K"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "4-26",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Mannschaftslastwagen",
        "options": [
          "MLW",
          "MaLW",
          "MLaW",
          "MWL"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "4-27",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Mannschaftstransportwagen",
        "options": [
          "MaTW",
          "MTW",
          "MTrW",
          "MWT"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "4-28",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Mastkraftwagen",
        "options": [
          "MKW",
          "MaKW",
          "MastKW",
          "MastW"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "4-29",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Mehrzweckgerätewagen",
        "options": [
          "MGW",
          "MzGW",
          "MzGerW",
          "MG"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "4-30",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Mehrzweckarbeitsboot",
        "options": [
          "MzArbB",
          "MAB",
          "MzAB",
          "MzArb"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "4-31",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Mehrzweckboot",
        "options": [
          "MZBT",
          "MzBoot",
          "MzB",
          "MehrzB"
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
          "MzKW",
          "MZW",
          "MzKraW",
          "MzK"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "4-33",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Schlauchboot",
        "options": [
          "SchB",
          "SchlBoot",
          "Schl",
          "SchlB"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "4-34",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Sattelzugmaschine",
        "options": [
          "SZM",
          "SaZM",
          "SZMa",
          "SMZ"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "4-35",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für dieses Fahrzeug?",
        "text": "Wechselladefahrzeug",
        "options": [
          "WLFz",
          "WeLaFz",
          "WLFa",
          "WLF"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "4-36",
      "sign": "bsp_lkw_kipper_a_dorf",
      "example": true,
      "text": "Beispiel für einen Lastkraftwagen Kipper aus A-DORF mit dem Kennzeichen AD-DD 123"
    },
    {
      "nr": "4-37",
      "sign": "bsp_fkh_thw",
      "example": true,
      "text": "Beispiel für einen Anhänger Feldkochherd des Technischen Hilfswerks"
    },
    {
      "nr": "4-38",
      "sign": "bsp_mlw2_thw",
      "example": true,
      "text": "Beispiel für einen Mannschaftslastwagen II des Technischen Hilfswerks, geländegängig"
    },
    {
      "nr": "4-39",
      "sign": "bsp_mzb_thw",
      "example": true,
      "text": "Beispiel für ein Mehrzweckboot des Technischen Hilfswerks"
    }
  ]
});
