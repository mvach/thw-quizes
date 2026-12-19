// Kategorie: 5. Gefahren/Schäden/Kennzeichnung (S. 56–65)
CATEGORIES_DATA.push({
  "id": "kap5",
  "name": "5. Gefahren/Schäden/Kennzeichnung (S. 56–65)",
  "icon": "⚠️",
  "page": 56,
  "description": "Tab. 12–15, S. 56–65 (inkl. 5.3 Bauarten, 5.4 Schadenstellen-Kennzeichnung)",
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
      "nr": "5-1",
      "sign": "g_radioaktiv",
      "options": [
        "Explosion",
        "Elektrische Energie",
        "Radioaktivität",
        "Gefährliche Stoffe"
      ],
      "correctIndex": 2
    },
    {
      "nr": "5-2",
      "sign": "g_elektrisch",
      "options": [
        "Radioaktivität",
        "Explosivstoffe",
        "Elektrische Energie",
        "Brand"
      ],
      "correctIndex": 2
    },
    {
      "nr": "5-3",
      "sign": "g_stoffe",
      "options": [
        "Gas",
        "Gefährliche Stoffe / Güter (CBRN)",
        "Grundwasser",
        "Güterstrom"
      ],
      "correctIndex": 1
    },
    {
      "nr": "5-4",
      "sign": "g_oel",
      "options": [
        "Öl / Ölschaden",
        "Oberwasser",
        "Ortung",
        "Osten"
      ],
      "correctIndex": 0
    },
    {
      "nr": "5-5",
      "sign": "g_wasser",
      "options": [
        "Wasser / überschwemmt",
        "Warnung",
        "Westen",
        "Wachtel"
      ],
      "correctIndex": 0
    },
    {
      "nr": "5-6",
      "sign": "g_kampfmittel",
      "options": [
        "Explosive Kampfmittel / Explosivstoffe",
        "Flächenbrand",
        "Vollbrand",
        "Entstehungsbrand"
      ],
      "correctIndex": 0
    },
    {
      "nr": "5-7",
      "sign": "g_explosion",
      "options": [
        "Explosion",
        "Entstehungsbrand",
        "Vollbrand",
        "Radioaktivität"
      ],
      "correctIndex": 0
    },
    {
      "nr": "5-8",
      "sign": "g_vollbrand",
      "options": [
        "Vollbrand (3 Flammen)",
        "Fortentwickelter Brand (2 Flammen)",
        "Entstehungsbrand (1 Flamme)",
        "Flächenbrand"
      ],
      "correctIndex": 0
    },
    {
      "nr": "5-9",
      "sign": "g_entstehungsbrand",
      "options": [
        "Vollbrand (3 Flammen)",
        "Fortentwickelter Brand (2 Flammen)",
        "Flächenbrand",
        "Entstehungsbrand (1 Flamme)"
      ],
      "correctIndex": 3
    },
    {
      "nr": "5-10",
      "sign": "g_fortentwickelt",
      "options": [
        "Explosion",
        "Vollbrand (3 Flammen)",
        "Fortentwickelter Brand (2 Flammen)",
        "Entstehungsbrand (1 Flamme)"
      ],
      "correctIndex": 2
    },
    {
      "nr": "5-11",
      "sign": "g_flaechenbrand",
      "options": [
        "Entstehungsbrand",
        "Vollbrand",
        "Explosion",
        "Flächenbrand"
      ],
      "correctIndex": 3
    },
    {
      "nr": "5-12",
      "sign": "g_ueberschwemmt",
      "options": [
        "Wasserrettung",
        "Flächenbrand",
        "Ölschaden",
        "Überschwemmtes Gebiet"
      ],
      "correctIndex": 3
    },
    {
      "nr": "5-13",
      "sign": "s_angeschlagen",
      "options": [
        "Total zerstört",
        "Teilzerstört",
        "Versperrter Raum",
        "Angeschlagen / beschädigt"
      ],
      "correctIndex": 3
    },
    {
      "nr": "5-14",
      "sign": "s_totalzerstoert",
      "options": [
        "Teilzerstört",
        "Angeschlagen",
        "Total zerstört / total zusammengebrochen",
        "Schichtung"
      ],
      "correctIndex": 2
    },
    {
      "nr": "5-15",
      "sign": "s_versperrt",
      "options": [
        "Angeschlagener Raum",
        "Halbierter Raum",
        "Ausgefüllter Raum",
        "Versperrter Raum"
      ],
      "correctIndex": 3
    },
    {
      "nr": "5-16",
      "sign": "s_schichtung",
      "options": [
        "Schichtung (Trümmer)",
        "Angeschlagen",
        "Rutschfläche",
        "Ausgefüllter Raum"
      ],
      "correctIndex": 0
    },
    {
      "nr": "5-17",
      "sign": "s_teilzerstoert",
      "options": [
        "Angeschlagen / beschädigt",
        "Teilzerstört / teilweise zusammengebrochen",
        "Total zerstört",
        "Versperrter Raum"
      ],
      "correctIndex": 1
    },
    {
      "nr": "5-18",
      "sign": "s_angeschlagen_raum",
      "options": [
        "Angeschlagener Raum",
        "Versperrter Raum",
        "Ausgefüllter Raum",
        "Halbierter Raum"
      ],
      "correctIndex": 0
    },
    {
      "nr": "5-19",
      "sign": "s_halbiert",
      "options": [
        "Angeschlagener Raum",
        "Halbierter Raum",
        "Ausgefüllter Raum",
        "Versperrter Raum"
      ],
      "correctIndex": 1
    },
    {
      "nr": "5-20",
      "sign": "s_ausgefuellt",
      "options": [
        "Schwalbennest",
        "Angeschlagener Raum",
        "Ausgefüllter Raum",
        "Halbierter Raum"
      ],
      "correctIndex": 2
    },
    {
      "nr": "5-21",
      "sign": "s_schwalbennest",
      "options": [
        "Schwalbennest",
        "Schichtung",
        "Rutschfläche",
        "Versperrter Raum"
      ],
      "correctIndex": 0
    },
    {
      "nr": "5-22",
      "sign": "s_rutschflaeche",
      "options": [
        "Ausgefüllter Raum",
        "Schwalbennest",
        "Rutschfläche",
        "Schichtung"
      ],
      "correctIndex": 2
    },
    {
      "nr": "5-23",
      "sign": "bau_holzbalkendecke",
      "options": [
        "Gewölbedecke",
        "Holzbalkendecke",
        "Trägerdecke",
        "Vollplattendecke"
      ],
      "correctIndex": 1
    },
    {
      "nr": "5-24",
      "sign": "bau_traegerdecke",
      "options": [
        "Holzbalkendecke",
        "Vollplattendecke",
        "Stahlskelettbau",
        "Trägerdecke"
      ],
      "correctIndex": 3
    },
    {
      "nr": "5-25",
      "sign": "bau_gewoelbedecke",
      "options": [
        "Holzbalkendecke",
        "Hochfachwerk",
        "Trägerdecke",
        "Gewölbedecke"
      ],
      "correctIndex": 3
    },
    {
      "nr": "5-26",
      "sign": "bau_vollplattendecke",
      "options": [
        "Gewölbedecke",
        "Vollplattendecke",
        "Trägerdecke",
        "Skelettbau"
      ],
      "correctIndex": 1
    },
    {
      "nr": "5-27",
      "sign": "bau_freistehend",
      "options": [
        "Einseitig angebautes Haus",
        "Freistehendes Haus",
        "Beidseitig angebautes Haus",
        "Skelettbau"
      ],
      "correctIndex": 1
    },
    {
      "nr": "5-28",
      "sign": "bau_einseitig",
      "options": [
        "Reihenhaus",
        "Einseitig angebautes Haus",
        "Freistehendes Haus",
        "Beidseitig angebautes Haus"
      ],
      "correctIndex": 1
    },
    {
      "nr": "5-29",
      "sign": "bau_beidseitig",
      "options": [
        "Hochhaus",
        "Freistehendes Haus",
        "Beidseitig angebautes Haus",
        "Einseitig angebautes Haus"
      ],
      "correctIndex": 2
    },
    {
      "nr": "5-30",
      "sign": "bau_obere",
      "options": [
        "Kellergeschoss",
        "Untere Geschosse",
        "Mittlere Geschosse",
        "Obere Geschosse"
      ],
      "correctIndex": 3
    },
    {
      "nr": "5-31",
      "sign": "bau_mittlere",
      "options": [
        "Obere Geschosse",
        "Mittlere Geschosse",
        "Dachgeschoss",
        "Untere Geschosse"
      ],
      "correctIndex": 1
    },
    {
      "nr": "5-32",
      "sign": "bau_untere",
      "options": [
        "Untere Geschosse",
        "Obere Geschosse",
        "Erdgeschoss",
        "Mittlere Geschosse"
      ],
      "correctIndex": 0
    },
    {
      "nr": "5-33",
      "sign": "bau_skelettbau",
      "options": [
        "Hochfachwerk",
        "Holzbalkendecke",
        "Skelettbau",
        "Stahlskelettbau"
      ],
      "correctIndex": 2
    },
    {
      "nr": "5-34",
      "sign": "bau_stahlskelettbau",
      "options": [
        "Stahlskelettbau",
        "Skelettbau",
        "Trägerdecke",
        "Hochfachwerk"
      ],
      "correctIndex": 0
    },
    {
      "nr": "5-35",
      "sign": "bau_hochfachwerk",
      "options": [
        "Hochfachwerk",
        "Stahlskelettbau",
        "Gewölbedecke",
        "Skelettbau"
      ],
      "correctIndex": 0
    },
    {
      "nr": "5-36",
      "text": "Woraus besteht das Grundsymbol der Schadenstellen-Kennzeichnung (OCHA)?",
      "options": [
        "Ein Kreis, mindestens 1 m Durchmesser",
        "Ein Dreieck, Seitenlänge 2 m",
        "Ein Quadrat, mindestens 1 m x 1 m",
        "Ein Rechteck 1 m x 2 m"
      ],
      "correctIndex": 2
    },
    {
      "nr": "5-37",
      "text": "Was wird bei der Schadenstellen-Kennzeichnung mit A bis E erfasst?",
      "options": [
        "A: Adresse, B: Baujahr, C: Eigentümer, D: Versicherung, E: Energie",
        "A: Alarm, B: Brand, C: Chemie, D: Deich, E: Erkundung",
        "A: Anfahrt, B: Bereitstellungsraum, C: Einsatzabschnitt, D: Untereinsatzabschnitt, E: Endpunkt",
        "A: Einheit + Datum/Uhrzeit, B: Risiko, C: Tote, D: Vermisste, E: Gerettete"
      ],
      "correctIndex": 3
    },
    {
      "nr": "5-38",
      "text": "Wie werden Datum und Uhrzeit bei der Schadenstellen-Kennzeichnung geschrieben?",
      "options": [
        "Vierstellig als Stunde/Minute",
        "Als taktische Zeit (z. B. 300422)",
        "Zweistellig als Tag/Monat",
        "Achtstellig als Tag/Monat/Stunde/Minute (z. B. 30042200 = 30.04. 22:00 Uhr) – nicht als taktische Zeit"
      ],
      "correctIndex": 3
    },
    {
      "nr": "5-39",
      "text": "Wann wird ein Kreis um die Schadenstellen-Informationen gezogen?",
      "options": [
        "Sofort bei Eintreffen der ersten Einheit",
        "Nur auf Anordnung der OCHA",
        "Am Ende des Einsatzes, wenn mit an Sicherheit grenzender Wahrscheinlichkeit alle Personen gerettet/geborgen sind oder der Befehl zum Beenden erteilt wurde",
        "Am Ende jedes Monats"
      ],
      "correctIndex": 2
    },
    {
      "nr": "5-40",
      "text": "Wer ist für die korrekte Markierung der Schadenstelle verantwortlich?",
      "options": [
        "Der/die jeweilige (Teil-)Einheitsführer/in",
        "Der/die Koch/Köchin der Verpflegung",
        "Die OCHA vor Ort",
        "Der/die Pressesprecher/in"
      ],
      "correctIndex": 0
    }
  ]
});
