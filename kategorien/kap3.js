// Kategorie: 3 Personen und Tiere
CATEGORIES_DATA.push({
  "id": "kap3",
  "nr": "3",
  "name": "Personen und Tiere",
  "icon": "👤",
  "page": 48,
  "modes": {
    "forward": "Zeichen → Bedeutung",
    "reverse": "Bedeutung → Zeichen"
  },
  "questions": [
    {
      "nr": "3-1",
      "sign": "pers_basis",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Grundsymbol Person",
          "Grundsymbol Tier",
          "Verletzte Person",
          "Vermisste Person"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Grundsymbol Person",
        "options": [
          "pers_basis",
          "tier_basis",
          "pers_verletzt",
          "pers_vermisst"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "3-2",
      "sign": "tier_basis",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Grundsymbol Person",
          "Grundsymbol Tier",
          "Verletzte Person",
          "Tote Person"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Grundsymbol Tier",
        "options": [
          "pers_basis",
          "tier_basis",
          "tier_verletzt",
          "tier_tot"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "3-3",
      "sign": "pers_verletzt",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Verletzte Person",
          "Verletztes Tier",
          "Vermisste Person",
          "Verschüttete Person"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Verletzte Person",
        "options": [
          "pers_verletzt",
          "tier_verletzt",
          "pers_vermisst",
          "pers_verschuettet"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "3-4",
      "sign": "tier_verletzt",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Verletzte Person",
          "Verletztes Tier",
          "Totes Tier",
          "Grundsymbol Tier"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Verletztes Tier",
        "options": [
          "pers_verletzt",
          "tier_verletzt",
          "tier_tot",
          "tier_basis"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "3-5",
      "sign": "pers_tot",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Tote Person",
          "Totes Tier",
          "Verletzte Person",
          "Gerettete Person"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Tote Person",
        "options": [
          "pers_tot",
          "tier_tot",
          "pers_verletzt",
          "pers_gerettet"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "3-6",
      "sign": "tier_tot",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Tote Person",
          "Totes Tier",
          "Verletztes Tier",
          "Grundsymbol Tier"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Totes Tier",
        "options": [
          "pers_tot",
          "tier_tot",
          "tier_verletzt",
          "tier_basis"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "3-7",
      "sign": "pers_vermisst",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Verletzte Person",
          "Vermisste Person",
          "Gerettete Person",
          "Verschüttete Person"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Vermisste Person",
        "options": [
          "pers_verletzt",
          "pers_vermisst",
          "pers_gerettet",
          "pers_verschuettet"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "3-8",
      "sign": "pers_verschuettet",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Vermisste Person",
          "Gerettete Person",
          "Verschüttete Person",
          "Transportierte Person"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Verschüttete Person",
        "options": [
          "pers_vermisst",
          "pers_gerettet",
          "pers_verschuettet",
          "pers_transportiert"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "3-9",
      "sign": "pers_gerettet",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Tote Person",
          "Gerettete Person",
          "Verletzte Person",
          "Zu transportierende Person"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Gerettete Person",
        "options": [
          "pers_tot",
          "pers_gerettet",
          "pers_verletzt",
          "pers_zu_transportieren"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "3-10",
      "sign": "pers_zu_transportieren",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Zu transportierende Person",
          "Verletzte Person",
          "Gerettete Person",
          "Transportierte Person"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Zu transportierende Person",
        "options": [
          "pers_zu_transportieren",
          "pers_verletzt",
          "pers_gerettet",
          "pers_transportiert"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "3-11",
      "sign": "pers_transportiert",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Verletzte Person",
          "Transportierte Person",
          "Zu transportierende Person",
          "Gerettete Person"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Transportierte Person",
        "options": [
          "pers_verletzt",
          "pers_transportiert",
          "pers_zu_transportieren",
          "pers_gerettet"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "3-12",
      "sign": "bsp_drei_verletzte_personen",
      "example": true,
      "text": "Beispiel für drei verletzte Personen"
    },
    {
      "nr": "3-13",
      "sign": "bsp_vermutlich_tote_person",
      "example": true,
      "text": "Beispiel für eine vermutlich tote Person"
    },
    {
      "nr": "3-14",
      "sign": "bsp_zwei_vermutlich_verschuettete_personen",
      "example": true,
      "text": "Beispiel für zwei vermutlich verschüttete Personen"
    }
  ]
});
