// Kategorie: 6 Sonstiges
CATEGORIES_DATA.push({
  "id": "chap6",
  "nr": "6",
  "name": "Sonstiges",
  "questions": [
    {
      "nr": "6-1",
      "sign": "grenze_gruppe",
      "forward": {
        "prompt": "Was bedeutet dieses Grenzzeichen?",
        "options": [
          "Grenze des Einsatzraumes des Zuges",
          "Grenze des Einsatzraumes der Gruppe",
          "Grenze der Untereinsatzabschnitte",
          "Grenze der Einsatzabschnitte"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Grenzzeichen steht für diese Bedeutung?",
        "text": "Grenze des Einsatzraumes der Gruppe",
        "options": [
          "grenze_zug",
          "grenze_gruppe",
          "grenze_uea",
          "grenze_ea"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "6-2",
      "sign": "grenze_zug",
      "forward": {
        "prompt": "Was bedeutet dieses Grenzzeichen?",
        "options": [
          "Grenze des Einsatzraumes der Gruppe",
          "Grenze des Einsatzraumes der Technischen Einsatzleitung",
          "Grenze des Einsatzraumes des Zuges",
          "Grenze der Einsatzabschnitte"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Grenzzeichen steht für diese Bedeutung?",
        "text": "Grenze des Einsatzraumes des Zuges",
        "options": [
          "grenze_gruppe",
          "grenze_tel",
          "grenze_zug",
          "grenze_ea"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "6-3",
      "sign": "grenze_uea",
      "forward": {
        "prompt": "Was bedeutet dieses Grenzzeichen?",
        "options": [
          "Grenze der Untereinsatzabschnitte",
          "Grenze der Einsatzabschnitte",
          "Grenze des Einsatzraumes der Gruppe",
          "Grenze des Einsatzraumes des Zuges"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "6-4",
      "sign": "grenze_ea",
      "forward": {
        "prompt": "Was bedeutet dieses Grenzzeichen?",
        "options": [
          "Grenze des Einsatzraumes der Gruppe",
          "Grenze des Einsatzraumes der Technischen Einsatzleitung",
          "Grenze der Einsatzabschnitte",
          "Grenze der Untereinsatzabschnitte"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "6-5",
      "sign": "grenze_tel",
      "forward": {
        "prompt": "Was bedeutet dieses Grenzzeichen?",
        "options": [
          "Grenze der Untereinsatzabschnitte",
          "Grenze des Einsatzraumes des Zuges",
          "Grenze des Einsatzraumes der Technischen Einsatzleitung",
          "Grenze der Einsatzabschnitte"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "6-6",
      "sign": "tendenz_steigend",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen in Hochwasserlagen?",
        "options": [
          "Tendenz fallend",
          "Tendenz steigend",
          "Tendenz unverändert",
          "Tendenz wachsend"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "6-7",
      "sign": "tendenz_unveraendert",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen in Hochwasserlagen?",
        "options": [
          "Tendenz gleich",
          "Tendenz fallend",
          "Tendenz unverändert",
          "Tendenz steigend"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "6-8",
      "sign": "tendenz_fallend",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen in Hochwasserlagen?",
        "options": [
          "Tendenz fallend",
          "Tendenz steigend",
          "Tendenz unverändert",
          "Tendenz sinkend"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "6-9",
      "sign": "bsp_verpflegungsausgabe_geplant",
      "example": true,
      "text": "Beispiel einer geplanten Stelle Verpflegungsausgabe"
    },
    {
      "nr": "6-10",
      "sign": "bsp_einsatznachsorgeteam_thw_geplant",
      "example": true,
      "text": "Beispiel eines geplanten Einsatznachsorgeteam des THW"
    },
    {
      "nr": "6-11",
      "sign": "bsp_grenze_einsatzabschnitt_geplant",
      "example": true,
      "text": "Beispiel einer geplanten Einsatzabschnittsgrenze"
    },
    {
      "nr": "6-12",
      "sign": "bsp_bereitstellungsraum_fuehrungsstelle_geplant",
      "example": true,
      "text": "Beispiel eines geplanten Bereitstellungsraum mit Führungsstelle des THW"
    }
  ]
});
