// Kategorie: 4. Fahrzeuge (Land, Wasser, Luft) (S. 50–55)
CATEGORIES_DATA.push({
  "id": "kap4",
  "name": "4. Fahrzeuge (Land, Wasser, Luft) (S. 50–55)",
  "icon": "🚗",
  "page": 50,
  "description": "Tab. 10–11, S. 50–53 (inkl. 4.1 Fahrzeuge THW)",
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
      "nr": "4-1",
      "sign": "fz_land",
      "options": [
        "Kraftrad",
        "Fahrzeug, landgebunden",
        "Anhänger",
        "Fahrrad"
      ],
      "correctIndex": 1
    },
    {
      "nr": "4-2",
      "sign": "fz_nicht_gelaende",
      "options": [
        "Kraftfahrzeug, nicht geländegängig",
        "Kraftfahrzeug, geländegängig",
        "Kettenfahrzeug",
        "Wechselladefahrzeug"
      ],
      "correctIndex": 0
    },
    {
      "nr": "4-3",
      "sign": "fz_gelaende",
      "options": [
        "Anhänger",
        "Schienenfahrzeug",
        "Kraftfahrzeug, geländegängig",
        "Kettenfahrzeug"
      ],
      "correctIndex": 2
    },
    {
      "nr": "4-4",
      "sign": "fz_wasser",
      "options": [
        "Hubschrauber",
        "Flugzeug",
        "Landfahrzeug",
        "Wasserfahrzeug"
      ],
      "correctIndex": 3
    },
    {
      "nr": "4-5",
      "sign": "fz_hubschrauber",
      "options": [
        "Hubschrauber",
        "Wasserfahrzeug",
        "Flugzeug",
        "Fahrrad"
      ],
      "correctIndex": 0
    },
    {
      "nr": "4-6",
      "sign": "fz_fahrrad",
      "options": [
        "Dreirad",
        "Fahrrad",
        "Kraftrad",
        "Roller"
      ],
      "correctIndex": 1
    },
    {
      "nr": "4-7",
      "sign": "fz_kraftrad",
      "options": [
        "Motorroller",
        "Dreirad",
        "Fahrrad",
        "Kraftrad / Motorrad"
      ],
      "correctIndex": 3
    },
    {
      "nr": "4-8",
      "sign": "fz_flugzeug",
      "options": [
        "Wasserfahrzeug",
        "Hubschrauber",
        "Landfahrzeug",
        "Flugzeug"
      ],
      "correctIndex": 3
    },
    {
      "nr": "4-9",
      "sign": "fz_kette",
      "options": [
        "Geländegängiges Kfz",
        "Schienenfahrzeug",
        "Kettenfahrzeug",
        "Anhänger"
      ],
      "correctIndex": 2
    },
    {
      "nr": "4-10",
      "sign": "fz_schiene",
      "options": [
        "Anhänger",
        "Schienenfahrzeug",
        "Kettenfahrzeug",
        "Wechselladefahrzeug"
      ],
      "correctIndex": 1
    },
    {
      "nr": "4-11",
      "sign": "fz_wechsellader",
      "options": [
        "Kettenfahrzeug",
        "Wechselbrücke",
        "Wechselladefahrzeug",
        "Schienenfahrzeug"
      ],
      "correctIndex": 2
    },
    {
      "nr": "4-12",
      "sign": "fz_wechselbruecke",
      "options": [
        "Anhänger",
        "Wechselladefahrzeug",
        "Wechselbrücke / Abrollbehälter",
        "Kettenfahrzeug"
      ],
      "correctIndex": 2
    },
    {
      "nr": "4-13",
      "sign": "fz_anhaenger",
      "options": [
        "Kraftrad",
        "Anhänger",
        "Landfahrzeug",
        "Wechselbrücke"
      ],
      "correctIndex": 1
    },
    {
      "nr": "4-14",
      "sign": "fz_thw_gkw",
      "options": [
        "Mannschaftslastwagen",
        "Mehrzweckgerätewagen",
        "Führungskraftwagen",
        "Gerätekraftwagen"
      ],
      "correctIndex": 3
    },
    {
      "nr": "4-15",
      "sign": "fz_thw_mlw",
      "options": [
        "Mannschaftslastwagen",
        "Mannschaftstransportwagen",
        "Mehrzwecklastwagen",
        "LKW"
      ],
      "correctIndex": 0
    },
    {
      "nr": "4-16",
      "sign": "fz_thw_fkh",
      "options": [
        "Führungskraftwagen",
        "Anhänger Feldkochherd",
        "Feldlager",
        "Fernmeldekraftwagen"
      ],
      "correctIndex": 1
    },
    {
      "nr": "4-17",
      "sign": "fz_thw_mzb",
      "options": [
        "Mehrzweckarbeitsboot",
        "Schlauchboot",
        "Mehrzweckboot",
        "Krad"
      ],
      "correctIndex": 2
    },
    {
      "nr": "4-18",
      "text": "THW-Fahrzeug: MTW",
      "options": [
        "Mannschaftslastwagen",
        "Mannschaftstransportwagen",
        "Mastkraftwagen",
        "Mehrzwecktransportwagen"
      ],
      "correctIndex": 1
    },
    {
      "nr": "4-19",
      "text": "THW-Fahrzeug: WLF",
      "options": [
        "LKW",
        "Wasserrettungsfahrzeug",
        "Werkstattwagen",
        "Wechselladefahrzeug"
      ],
      "correctIndex": 3
    },
    {
      "nr": "4-20",
      "text": "THW-Fahrzeug: LKW-K",
      "options": [
        "Lastkraftwagen Kipper",
        "Sattelzugmaschine",
        "LKW mit Ladebordwand",
        "LKW mit Ladekran"
      ],
      "correctIndex": 0
    },
    {
      "nr": "4-21",
      "text": "THW-Fahrzeug: ATV",
      "options": [
        "Anhänger Transport",
        "Aufklärungs-Transport-Vehikel",
        "Amphibienfahrzeug",
        "All-Terrain-Vehicle (Quad)"
      ],
      "correctIndex": 3
    },
    {
      "nr": "4-22",
      "sign": "pikto_mlw2",
      "height": 80,
      "options": [
        "Piktogramm: Mannschaftslastwagen II (geländegängig)",
        "Piktogramm: Gerätekraftwagen",
        "Piktogramm: Fernmeldekraftwagen",
        "Piktogramm: Mehrzweckkraftwagen"
      ],
      "correctIndex": 0
    },
    {
      "nr": "4-23",
      "sign": "pikto_fkh",
      "height": 80,
      "options": [
        "Piktogramm: Gerätekraftwagen",
        "Piktogramm: Anhänger Feldkochherd",
        "Piktogramm: Mannschaftslastwagen II",
        "Piktogramm: Mehrzweckboot"
      ],
      "correctIndex": 1
    },
    {
      "nr": "4-24",
      "sign": "pikto_mzb",
      "height": 80,
      "options": [
        "Piktogramm: Mehrzweckboot",
        "Piktogramm: Mannschaftslastwagen II",
        "Piktogramm: Anhänger Feldkochherd",
        "Piktogramm: Schlauchboot"
      ],
      "correctIndex": 0
    },
    {
      "nr": "4-25",
      "sign": "pikto_fmk",
      "height": 80,
      "options": [
        "Piktogramm: Führungskraftwagen",
        "Piktogramm: Fernmeldekraftwagen",
        "Piktogramm: Mehrzweckkraftwagen",
        "Piktogramm: Gerätekraftwagen"
      ],
      "correctIndex": 1
    },
    {
      "nr": "4-26",
      "sign": "pikto_mzw",
      "height": 80,
      "options": [
        "Piktogramm: Fernmeldekraftwagen",
        "Piktogramm: Gerätekraftwagen",
        "Piktogramm: Mehrzweckkraftwagen",
        "Piktogramm: Mannschaftslastwagen"
      ],
      "correctIndex": 2
    },
    {
      "nr": "4-27",
      "sign": "pikto_gkw",
      "height": 80,
      "options": [
        "Piktogramm: Mehrzweckkraftwagen",
        "Piktogramm: Fernmeldekraftwagen",
        "Piktogramm: Mannschaftstransportwagen",
        "Piktogramm: Gerätekraftwagen"
      ],
      "correctIndex": 3
    },
    {
      "nr": "4-28",
      "text": "Wann sollten Piktogramme bei Fahrzeugen verwendet werden?",
      "options": [
        "Nur auf Anforderung der Presse",
        "Nur bei absoluter Sachkenntnis – falsche Piktogramme vermitteln inkorrekte Informationen zur Einsatzmöglichkeit",
        "Immer, da Piktogramme alle Zeichen ersetzen",
        "Nur bei Auslandseinsätzen"
      ],
      "correctIndex": 1
    },
    {
      "nr": "4-29",
      "text": "Welche Zusatzinformationen werden bei Piktogrammen notiert?",
      "options": [
        "Herkunftsangabe und gegebenenfalls das Kennzeichen unter dem Piktogramm",
        "Keine Zusatzinformationen zulässig",
        "ausschließlich das Baujahr innerhalb des Piktogramms",
        "Nur der Kraftstoffverbrauch über dem Piktogramm"
      ],
      "correctIndex": 0
    }
  ]
});
