// Kategorie: 5. Gefahren/Schäden/Kennzeichnung (S. 56–65)
CATEGORIES_DATA.push({
  "id": "kap5",
  "nr": "5",
  "name": "Gefahren/Schäden/Kennzeichnung (S. 56–65)",
  "questions": [
    {
      "nr": "5-1",
      "sign": "g_gefahr",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Vermutete Gefahr",
          "Gefahr",
          "Akute Gefahr",
          "Explosion"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Gefahr",
        "options": [
          "g_vermutete_gefahr",
          "g_gefahr",
          "g_akute_gefahr",
          "g_explosion"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "5-2",
      "sign": "g_vermutete_gefahr",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Gefahr",
          "Akute Gefahr",
          "Vermutete Gefahr",
          "Vollbrand"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Vermutete Gefahr",
        "options": [
          "g_gefahr",
          "g_akute_gefahr",
          "g_vermutete_gefahr",
          "g_vollbrand"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "5-3",
      "sign": "g_akute_gefahr",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Akute Gefahr",
          "Vermutete Gefahr",
          "Gefahr",
          "Radioaktivität"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Akute Gefahr",
        "options": [
          "g_akute_gefahr",
          "g_vermutete_gefahr",
          "g_gefahr",
          "g_radioaktiv"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "5-4",
      "sign": "g_radioaktiv",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Explosion",
          "Elektrische Energie",
          "Radioaktivität",
          "Gefährliche Stoffe / Güter (CBRN)"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Radioaktivität",
        "options": [
          "g_explosion",
          "g_elektrisch",
          "g_radioaktiv",
          "g_stoffe"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "5-5",
      "sign": "g_elektrisch",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Radioaktivität",
          "Explosive Kampfmittel / Explosivstoffe",
          "Elektrische Energie",
          "Vollbrand"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Elektrische Energie",
        "options": [
          "g_radioaktiv",
          "g_kampfmittel",
          "g_elektrisch",
          "g_vollbrand"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "5-6",
      "sign": "g_stoffe",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Explosion",
          "Gefährliche Stoffe / Güter (CBRN)",
          "Radioaktivität",
          "Öl"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Gefährliche Stoffe / Güter (CBRN)",
        "options": [
          "g_explosion",
          "g_stoffe",
          "g_radioaktiv",
          "g_oel"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "5-7",
      "sign": "g_oel",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Öl",
          "Wasser",
          "Gefährliche Stoffe / Güter (CBRN)",
          "Vollbrand"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Öl",
        "options": [
          "g_oel",
          "g_wasser",
          "g_stoffe",
          "g_vollbrand"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "5-8",
      "sign": "g_wasser",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Wasser",
          "Öl",
          "Flächenbrand",
          "Radioaktivität"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Wasser",
        "options": [
          "g_wasser",
          "g_oel",
          "g_flaechenbrand",
          "g_radioaktiv"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "5-9",
      "sign": "g_kampfmittel",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Explosive Kampfmittel / Explosivstoffe",
          "Flächenbrand",
          "Vollbrand",
          "Entstehungsbrand"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Explosive Kampfmittel / Explosivstoffe",
        "options": [
          "g_kampfmittel",
          "g_flaechenbrand",
          "g_vollbrand",
          "g_entstehungsbrand"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "5-10",
      "sign": "g_explosion",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Explosion",
          "Entstehungsbrand",
          "Vollbrand",
          "Radioaktivität"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Explosion",
        "options": [
          "g_explosion",
          "g_entstehungsbrand",
          "g_vollbrand",
          "g_radioaktiv"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "5-11",
      "sign": "g_vollbrand",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Vollbrand (3 Flammen)",
          "Fortentwickelter Brand (2 Flammen)",
          "Entstehungsbrand (1 Flamme)",
          "Flächenbrand"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Vollbrand (3 Flammen)",
        "options": [
          "g_vollbrand",
          "g_fortentwickelt",
          "g_entstehungsbrand",
          "g_flaechenbrand"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "5-12",
      "sign": "g_entstehungsbrand",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Vollbrand (3 Flammen)",
          "Fortentwickelter Brand (2 Flammen)",
          "Flächenbrand",
          "Entstehungsbrand (1 Flamme)"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Entstehungsbrand (1 Flamme)",
        "options": [
          "g_vollbrand",
          "g_fortentwickelt",
          "g_flaechenbrand",
          "g_entstehungsbrand"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "5-13",
      "sign": "g_fortentwickelt",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Explosion",
          "Vollbrand (3 Flammen)",
          "Fortentwickelter Brand (2 Flammen)",
          "Entstehungsbrand (1 Flamme)"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Fortentwickelter Brand (2 Flammen)",
        "options": [
          "g_explosion",
          "g_vollbrand",
          "g_fortentwickelt",
          "g_entstehungsbrand"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "5-14",
      "sign": "g_flaechenbrand",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Entstehungsbrand",
          "Vollbrand",
          "Explosion",
          "Flächenbrand"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Flächenbrand",
        "options": [
          "g_entstehungsbrand",
          "g_vollbrand",
          "g_explosion",
          "g_flaechenbrand"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "5-15",
      "sign": "g_ueberschwemmt",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Wasser",
          "Flächenbrand",
          "Öl",
          "Überschwemmtes Gebiet"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Überschwemmtes Gebiet",
        "options": [
          "g_wasser",
          "g_flaechenbrand",
          "g_oel",
          "g_ueberschwemmt"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "5-16",
      "sign": "s_angeschlagen",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Total zerstört",
          "Teilzerstört",
          "Versperrter Raum",
          "Angeschlagen / beschädigt"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Angeschlagen / beschädigt",
        "options": [
          "s_totalzerstoert",
          "s_teilzerstoert",
          "s_versperrt",
          "s_angeschlagen"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "5-17",
      "sign": "s_totalzerstoert",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Teilzerstört",
          "Angeschlagen",
          "Total zerstört / total zusammengebrochen",
          "Schichtung"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Total zerstört / total zusammengebrochen",
        "options": [
          "s_teilzerstoert",
          "s_angeschlagen",
          "s_totalzerstoert",
          "s_schichtung"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "5-18",
      "sign": "s_versperrt",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Angeschlagener Raum",
          "Halbierter Raum",
          "Ausgefüllter Raum",
          "Versperrter Raum"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Versperrter Raum",
        "options": [
          "s_angeschlagen_raum",
          "s_halbiert",
          "s_ausgefuellt",
          "s_versperrt"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "5-19",
      "sign": "s_schichtung",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Schichtung (Trümmer)",
          "Angeschlagen",
          "Rutschfläche",
          "Ausgefüllter Raum"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Schichtung (Trümmer)",
        "options": [
          "s_schichtung",
          "s_angeschlagen",
          "s_rutschflaeche",
          "s_ausgefuellt"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "5-20",
      "sign": "s_teilzerstoert",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Angeschlagen / beschädigt",
          "Teilzerstört / teilweise zusammengebrochen",
          "Total zerstört",
          "Versperrter Raum"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Teilzerstört / teilweise zusammengebrochen",
        "options": [
          "s_angeschlagen",
          "s_teilzerstoert",
          "s_totalzerstoert",
          "s_versperrt"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "5-21",
      "sign": "s_angeschlagen_raum",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Angeschlagener Raum",
          "Versperrter Raum",
          "Ausgefüllter Raum",
          "Halbierter Raum"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Angeschlagener Raum",
        "options": [
          "s_angeschlagen_raum",
          "s_versperrt",
          "s_ausgefuellt",
          "s_halbiert"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "5-22",
      "sign": "s_halbiert",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Angeschlagener Raum",
          "Halbierter Raum",
          "Ausgefüllter Raum",
          "Versperrter Raum"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Halbierter Raum",
        "options": [
          "s_angeschlagen_raum",
          "s_halbiert",
          "s_ausgefuellt",
          "s_versperrt"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "5-23",
      "sign": "s_ausgefuellt",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Schwalbennest",
          "Angeschlagener Raum",
          "Ausgefüllter Raum",
          "Halbierter Raum"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Ausgefüllter Raum",
        "options": [
          "s_schwalbennest",
          "s_angeschlagen_raum",
          "s_ausgefuellt",
          "s_halbiert"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "5-24",
      "sign": "s_schwalbennest",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Schwalbennest",
          "Schichtung",
          "Rutschfläche",
          "Versperrter Raum"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Schwalbennest",
        "options": [
          "s_schwalbennest",
          "s_schichtung",
          "s_rutschflaeche",
          "s_versperrt"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "5-25",
      "sign": "s_rutschflaeche",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Ausgefüllter Raum",
          "Schwalbennest",
          "Rutschfläche",
          "Schichtung"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Rutschfläche",
        "options": [
          "s_ausgefuellt",
          "s_schwalbennest",
          "s_rutschflaeche",
          "s_schichtung"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "5-26",
      "sign": "bau_holzbalkendecke",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Gewölbedecke",
          "Holzbalkendecke",
          "Trägerdecke",
          "Vollplattendecke"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Holzbalkendecke",
        "options": [
          "bau_gewoelbedecke",
          "bau_holzbalkendecke",
          "bau_traegerdecke",
          "bau_vollplattendecke"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "5-27",
      "sign": "bau_traegerdecke",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Holzbalkendecke",
          "Vollplattendecke",
          "Stahlskelettbau",
          "Trägerdecke"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Trägerdecke",
        "options": [
          "bau_holzbalkendecke",
          "bau_vollplattendecke",
          "bau_stahlskelettbau",
          "bau_traegerdecke"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "5-28",
      "sign": "bau_gewoelbedecke",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Holzbalkendecke",
          "Hochfachwerk",
          "Trägerdecke",
          "Gewölbedecke"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Gewölbedecke",
        "options": [
          "bau_holzbalkendecke",
          "bau_hochfachwerk",
          "bau_traegerdecke",
          "bau_gewoelbedecke"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "5-29",
      "sign": "bau_vollplattendecke",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Gewölbedecke",
          "Vollplattendecke",
          "Trägerdecke",
          "Skelettbau"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Vollplattendecke",
        "options": [
          "bau_gewoelbedecke",
          "bau_vollplattendecke",
          "bau_traegerdecke",
          "bau_skelettbau"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "5-30",
      "sign": "bau_freistehend",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Einseitig angebautes Haus",
          "Freistehendes Haus",
          "Beidseitig angebautes Haus",
          "Skelettbau"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Freistehendes Haus",
        "options": [
          "bau_einseitig",
          "bau_freistehend",
          "bau_beidseitig",
          "bau_skelettbau"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "5-31",
      "sign": "bau_einseitig",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Skelettbau",
          "Einseitig angebautes Haus",
          "Freistehendes Haus",
          "Beidseitig angebautes Haus"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Einseitig angebautes Haus",
        "options": [
          "bau_skelettbau",
          "bau_einseitig",
          "bau_freistehend",
          "bau_beidseitig"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "5-32",
      "sign": "bau_beidseitig",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Hochfachwerk",
          "Freistehendes Haus",
          "Beidseitig angebautes Haus",
          "Einseitig angebautes Haus"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Beidseitig angebautes Haus",
        "options": [
          "bau_hochfachwerk",
          "bau_freistehend",
          "bau_beidseitig",
          "bau_einseitig"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "5-33",
      "sign": "bau_obere",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Trägerdecke",
          "Untere Geschosse",
          "Mittlere Geschosse",
          "Obere Geschosse"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Obere Geschosse",
        "options": [
          "bau_traegerdecke",
          "bau_untere",
          "bau_mittlere",
          "bau_obere"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "5-34",
      "sign": "bau_mittlere",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Obere Geschosse",
          "Mittlere Geschosse",
          "Gewölbedecke",
          "Untere Geschosse"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Mittlere Geschosse",
        "options": [
          "bau_obere",
          "bau_mittlere",
          "bau_gewoelbedecke",
          "bau_untere"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "5-35",
      "sign": "bau_untere",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Untere Geschosse",
          "Obere Geschosse",
          "Vollplattendecke",
          "Mittlere Geschosse"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Untere Geschosse",
        "options": [
          "bau_untere",
          "bau_obere",
          "bau_vollplattendecke",
          "bau_mittlere"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "5-36",
      "sign": "bau_skelettbau",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Hochfachwerk",
          "Holzbalkendecke",
          "Skelettbau",
          "Stahlskelettbau"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Skelettbau",
        "options": [
          "bau_hochfachwerk",
          "bau_holzbalkendecke",
          "bau_skelettbau",
          "bau_stahlskelettbau"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "5-37",
      "sign": "bau_stahlskelettbau",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Stahlskelettbau",
          "Skelettbau",
          "Trägerdecke",
          "Hochfachwerk"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Stahlskelettbau",
        "options": [
          "bau_stahlskelettbau",
          "bau_skelettbau",
          "bau_traegerdecke",
          "bau_hochfachwerk"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "5-38",
      "sign": "bau_hochfachwerk",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Hochfachwerk",
          "Stahlskelettbau",
          "Gewölbedecke",
          "Skelettbau"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Hochfachwerk",
        "options": [
          "bau_hochfachwerk",
          "bau_stahlskelettbau",
          "bau_gewoelbedecke",
          "bau_skelettbau"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "5-39",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Woraus besteht das Grundsymbol der Schadenstellen-Kennzeichnung (OCHA)?",
        "options": [
          "Ein Kreis, mindestens 1 m Durchmesser",
          "Ein Dreieck, Seitenlänge 2 m",
          "Ein Quadrat, mindestens 1 m x 1 m",
          "Ein Rechteck 1 m x 2 m"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "5-40",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Was wird bei der Schadenstellen-Kennzeichnung mit A bis E erfasst?",
        "options": [
          "A: Adresse, B: Baujahr, C: Eigentümer, D: Versicherung, E: Energie",
          "A: Alarm, B: Brand, C: Chemie, D: Deich, E: Erkundung",
          "A: Anfahrt, B: Bereitstellungsraum, C: Einsatzabschnitt, D: Untereinsatzabschnitt, E: Endpunkt",
          "A: Einheit + Datum/Uhrzeit, B: Risiko, C: Tote, D: Vermisste, E: Gerettete"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "5-41",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Wie werden Datum und Uhrzeit bei der Schadenstellen-Kennzeichnung geschrieben?",
        "options": [
          "Vierstellig als Stunde/Minute",
          "Als taktische Zeit (z. B. 300422)",
          "Zweistellig als Tag/Monat",
          "Achtstellig als Tag/Monat/Stunde/Minute (z. B. 30042200 = 30.04. 22:00 Uhr) – nicht als taktische Zeit"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "5-42",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Wann wird ein Kreis um die Schadenstellen-Informationen gezogen?",
        "options": [
          "Sofort bei Eintreffen der ersten Einheit",
          "Nur auf Anordnung der OCHA",
          "Am Ende des Einsatzes, wenn mit an Sicherheit grenzender Wahrscheinlichkeit alle Personen gerettet/geborgen sind oder der Befehl zum Beenden erteilt wurde",
          "Am Ende jedes Monats"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "5-43",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Wer ist für die korrekte Markierung der Schadenstelle verantwortlich?",
        "options": [
          "Der/die jeweilige (Teil-)Einheitsführer/in",
          "Der/die Koch/Köchin der Verpflegung",
          "Die OCHA vor Ort",
          "Der/die Pressesprecher/in"
        ],
        "correctIndex": 0
      }
    }
  ]
});
