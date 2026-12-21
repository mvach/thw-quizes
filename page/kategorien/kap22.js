// Kategorie: 2.2 Informationen innerhalb des Zeichens
CATEGORIES_DATA.push({
  "id": "kap22",
  "nr": "2.2",
  "name": "Informationen innerhalb des Zeichens",
  "icon": "🎨",
  "page": 22,
  "modes": {
    "forward": "Zeichen → Bedeutung",
    "reverse": "Bedeutung → Zeichen"
  },
  "questions": [
    {
      "nr": "2.2-1",
      "sign": "farbe_rot",
      "forward": {
        "prompt": "Zu welcher Organisation gehört diese taktische Formation?",
        "options": [
          "Technisches Hilfswerk",
          "Polizeien / Zoll",
          "Feuerwehr",
          "Hilfsorganisationen"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welche Farbgebung kennzeichnet diese Organisation?",
        "text": "Feuerwehr",
        "options": [
          "farbe_rot",
          "farbe_orange",
          "farbe_braun",
          "farbe_weiss"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2.2-2",
      "sign": "farbe_blau",
      "forward": {
        "prompt": "Zu welcher Organisation gehört diese taktische Formation?",
        "options": [
          "Feuerwehr",
          "Technisches Hilfswerk",
          "Polizeien / Zoll",
          "Bundeswehr"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welche Farbgebung kennzeichnet diese Organisation?",
        "text": "Technisches Hilfswerk",
        "options": [
          "farbe_gelb",
          "farbe_blau",
          "farbe_gruen",
          "farbe_braun"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2.2-3",
      "sign": "farbe_gruen",
      "forward": {
        "prompt": "Zu welcher Organisation gehört diese taktische Formation?",
        "options": [
          "Bundeswehr",
          "Polizeien / Zoll",
          "Technisches Hilfswerk",
          "Feuerwehr"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welche Farbgebung kennzeichnet diese Organisation?",
        "text": "Polizeien / Zoll",
        "options": [
          "farbe_braun",
          "farbe_blau",
          "farbe_rot",
          "farbe_gruen"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2.2-4",
      "sign": "farbe_braun",
      "forward": {
        "prompt": "Zu welcher Organisation gehört diese taktische Formation?",
        "options": [
          "Bundeswehr",
          "Polizeien / Zoll",
          "Technisches Hilfswerk",
          "Sonstige Einrichtungen der Gefahrenabwehr"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welche Farbgebung kennzeichnet diese Organisation?",
        "text": "Bundeswehr",
        "options": [
          "farbe_gruen",
          "farbe_braun",
          "farbe_orange",
          "farbe_rot"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2.2-5",
      "sign": "farbe_weiss",
      "forward": {
        "prompt": "Zu welcher Organisation gehört diese taktische Formation?",
        "options": [
          "Feuerwehr",
          "Hilfsorganisationen",
          "Technisches Hilfswerk",
          "Einrichtungen der Führung"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welche Farbgebung kennzeichnet diese Organisation?",
        "text": "Hilfsorganisationen",
        "options": [
          "farbe_weiss",
          "farbe_gelb",
          "farbe_orange",
          "farbe_braun"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2.2-6",
      "sign": "farbe_gelb",
      "forward": {
        "prompt": "Zu welcher Organisation gehört diese taktische Formation?",
        "options": [
          "Hilfsorganisationen",
          "Sonstige Einrichtungen der Gefahrenabwehr",
          "Feuerwehr",
          "Einrichtungen der Führung"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welche Farbgebung kennzeichnet diese Organisation?",
        "text": "Einrichtungen der Führung",
        "options": [
          "farbe_orange",
          "farbe_weiss",
          "farbe_gelb",
          "farbe_braun"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2.2-7",
      "sign": "farbe_orange",
      "forward": {
        "prompt": "Zu welcher Organisation gehört diese taktische Formation?",
        "options": [
          "Einrichtungen der Führung",
          "Sonstige Einrichtungen der Gefahrenabwehr",
          "Feuerwehr",
          "Bundeswehr"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welche Farbgebung kennzeichnet diese Organisation?",
        "text": "Sonstige Einrichtungen der Gefahrenabwehr",
        "options": [
          "farbe_gelb",
          "farbe_orange",
          "farbe_rot",
          "farbe_weiss"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2.2-8",
      "sign": "org_fw",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Bundeswehr",
          "Polizeien / Zoll",
          "Feuerwehr",
          "Technisches Hilfswerk"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Feuerwehr",
        "options": [
          "Bundeswehr",
          "org_pol",
          "org_fw",
          "org_thw"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2.2-9",
      "sign": "org_thw",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Hilfsorganisationen",
          "Technisches Hilfswerk",
          "Einrichtungen der Führung",
          "Feuerwehr"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Technisches Hilfswerk",
        "options": [
          "org_hiorg",
          "org_thw",
          "org_fuehrung",
          "org_fw"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2.2-10",
      "sign": "org_pol",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Technisches Hilfswerk",
          "Bundeswehr",
          "Feuerwehr",
          "Polizeien / Zoll"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Polizeien / Zoll",
        "options": [
          "org_thw",
          "Bundeswehr",
          "org_fw",
          "org_pol"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2.2-11",
      "sign": "org_hiorg",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Feuerwehr",
          "Einrichtungen der Führung",
          "Technisches Hilfswerk",
          "Hilfsorganisationen"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Hilfsorganisationen",
        "options": [
          "org_fw",
          "org_fuehrung",
          "org_thw",
          "org_hiorg"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2.2-12",
      "sign": "org_fuehrung",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Technisches Hilfswerk",
          "Einrichtungen der Führung",
          "Hilfsorganisationen",
          "Feuerwehr"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Einrichtungen der Führung",
        "options": [
          "org_thw",
          "org_fuehrung",
          "org_hiorg",
          "org_fw"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2.2-13",
      "sign": "org_sonstige",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Bundeswehr",
          "Einrichtungen der Führung",
          "Sonstige Einrichtungen der Gefahrenabwehr",
          "Polizeien / Zoll"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Sonstige Einrichtungen der Gefahrenabwehr",
        "options": [
          "Bundeswehr",
          "org_fuehrung",
          "org_sonstige",
          "org_pol"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2.2-14",
      "sign": "fuehrung",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Logistik",
          "Ortsfest",
          "Unterstellung",
          "Führung"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Führung",
        "options": [
          "logistik",
          "Ortsfest",
          "unterstellung",
          "fuehrung"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2.2-15",
      "sign": "logistik",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Gefahr",
          "Führung",
          "Befehlsstelle",
          "Logistik"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Logistik",
        "options": [
          "hazard",
          "fuehrung",
          "befehlsstelle",
          "logistik"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2.2-16",
      "sign": "thw_b",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Ortung",
          "Räumen",
          "Bergung",
          "Brückenbau"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Bergung",
        "options": [
          "thw_o",
          "Räumen",
          "thw_b",
          "Brückenbau"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2.2-17",
      "sign": "thw_o",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Ortung",
          "Infrastruktur",
          "Ölschaden",
          "Logistik"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Ortung",
        "options": [
          "thw_o",
          "Infrastruktur",
          "Ölschaden",
          "logistik"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2.2-18",
      "sign": "thw_o_a",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Fachgruppe Infrastruktur",
          "Fachgruppe Ortung, Typ A",
          "Fachgruppe Logistik",
          "Ortsbeauftragte/r"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Fachgruppe Ortung, Typ A",
        "options": [
          "thw_i",
          "thw_o_a",
          "Fachgruppe Logistik",
          "Ortsbeauftragte/r"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2.2-19",
      "sign": "thw_i",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Instandsetzung",
          "Logistik",
          "Fachgruppe Infrastruktur",
          "Fachgruppe Ortung"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Fachgruppe Infrastruktur",
        "options": [
          "Instandsetzung",
          "logistik",
          "thw_i",
          "Fachgruppe Ortung"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2.2-20",
      "sign": "thw_f",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Feldlager",
          "Fernmeldekraftwagen",
          "Fachgruppe Führungsunterstützung",
          "Fachzug"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Fachgruppe Führungsunterstützung",
        "options": [
          "Feldlager",
          "Fernmeldekraftwagen",
          "thw_f",
          "Fachzug"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2.2-21",
      "sign": "thw_logv",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Führung",
          "Logistik-Materialerhaltung",
          "Logistik-Verpflegung",
          "Bergung"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Logistik-Verpflegung",
        "options": [
          "fuehrung",
          "Logistik-Materialerhaltung",
          "thw_logv",
          "thw_b"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2.2-22",
      "sign": "pers_el",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Ortsbeauftragte/r",
          "Einsatzleiter/in",
          "Sachgebietsleiter/in",
          "Organisatorische/r Leiter/in"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Einsatzleiter/in",
        "options": [
          "Ortsbeauftragte/r",
          "pers_el",
          "pers_sgl",
          "pers_orgl"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2.2-23",
      "sign": "pers_orgl",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Organisationsleiter/in",
          "Organisatorische/r Leiter/in",
          "Ortsleiter/in",
          "Ortsbeauftragte/r"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Organisatorische/r Leiter/in",
        "options": [
          "Organisationsleiter/in",
          "pers_orgl",
          "Ortsleiter/in",
          "Ortsbeauftragte/r"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2.2-24",
      "sign": "pers_sgl",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Sicherheitsgetline/in",
          "Sachbearbeiter/in",
          "Stabsgruppenleiter/in",
          "Sachgebietsleiter/in"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Sachgebietsleiter/in",
        "options": [
          "Sicherheitsgetline/in",
          "Sachbearbeiter/in",
          "Stabsgruppenleiter/in",
          "pers_sgl"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2.2-25",
      "sign": "pers_ob",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Zugführer/in",
          "Gruppenführer/in",
          "Ortsbeauftragte/r (THW)",
          "Einsatzleiter/in"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Ortsbeauftragte/r (THW)",
        "options": [
          "Zugführer/in",
          "Gruppenführer/in",
          "pers_ob",
          "pers_el"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2.2-26",
      "sign": "pers_tebe",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Technische/r Berater/in (Baufachberater)",
          "Verbindungsperson",
          "Gruppenführer/in",
          "Fachberater/in"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Technische/r Berater/in (Baufachberater)",
        "options": [
          "pers_tebe",
          "pers_verp",
          "Gruppenführer/in",
          "Fachberater/in"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2.2-27",
      "sign": "pers_verp",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Verantwortliche Person",
          "Versorgungspunkt",
          "Verpflegungsstelle",
          "Verbindungsperson"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Verbindungsperson",
        "options": [
          "Verantwortliche Person",
          "Versorgungspunkt",
          "Verpflegungsstelle",
          "pers_verp"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2.2-28",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: B",
        "options": [
          "Brückenbau",
          "Bergung",
          "Ortung",
          "Räumen"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2.2-29",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: BrB",
        "options": [
          "Sprengen",
          "Schwere Bergung",
          "Brückenbau",
          "Bergung"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2.2-30",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: ENT",
        "options": [
          "Einsatznachsorgeteam",
          "Einsatzleiter/in",
          "Nachschubteam",
          "Einsatzstellensicherung"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2.2-31",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: ESS",
        "options": [
          "Sicherungsgruppe",
          "Einsatznachsorgeteam",
          "Einsatzleitung",
          "Einsatzstellensicherung"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2.2-32",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: E",
        "options": [
          "Einsatzleitung",
          "Erkundung",
          "Elektroversorgung",
          "Energieberatung"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2.2-33",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: FZ",
        "options": [
          "Technischer Zug",
          "Funkzug",
          "Feldlager",
          "Fachzug"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2.2-34",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: FK",
        "options": [
          "Fernmeldezug",
          "Feldkochherd",
          "Führung und Kommunikation",
          "Fachkraft"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2.2-35",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: I",
        "options": [
          "Instandsetzung",
          "Innenminister",
          "Investment",
          "Infrastruktur"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2.2-36",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: Log",
        "options": [
          "Logistik-Verbrauchsgüterversorgung",
          "Logistik-Verpflegung",
          "Logistik",
          "Logistik-Materialerhaltung"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2.2-37",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: Log-M",
        "options": [
          "Logistik-Verpflegung",
          "Logistik-Materialwirtschaft",
          "Logistik",
          "Logistik-Materialerhaltung"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2.2-38",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: Log-MW",
        "options": [
          "Logistik-Materialerhaltung",
          "Logistik",
          "Logistik-Materialwirtschaft",
          "Logistik-Verbrauchsgüterversorgung"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2.2-39",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: Log-VG",
        "options": [
          "Logistik-Materialwirtschaft",
          "Logistik",
          "Logistik-Verpflegung",
          "Logistik-Verbrauchsgüterversorgung"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2.2-40",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: Log-V",
        "options": [
          "Logistik-Verpflegung",
          "Logistik-Verbrauchsgüterversorgung",
          "Logistik",
          "Logistik-Materialerhaltung"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2.2-41",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: MHP",
        "options": [
          "Mobiler Hochwasserschutz",
          "Mobiler Hochwasserpegel",
          "Wasserrettung",
          "Mess- und Hortposten"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2.2-42",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: N",
        "options": [
          "Nothilfe",
          "Notversorgung und Notinstandsetzung",
          "Notunterkunft",
          "Nachschub"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2.2-43",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: O",
        "options": [
          "Ölschaden",
          "Logistik",
          "Infrastruktur",
          "Ortung"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2.2-44",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: Öl",
        "options": [
          "Ortung",
          "Ölschaden",
          "Wassergefahren",
          "Räumen"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2.2-45",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: R",
        "options": [
          "Ölschaden",
          "Räumen",
          "Bergung",
          "Transport"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2.2-46",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: SEEBA",
        "options": [
          "Schnell-Einsatz-Einheit Bergung Ausland",
          "Schnell-Einsatz-Einheit Logistik/Lufttransport",
          "Sofort-Einsatz-Einheit Bergung",
          "Schnell-Einsatz-Einheit Wasser Ausland"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2.2-47",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: SEElift",
        "options": [
          "Schnell-Einsatz-Einheit Sanität",
          "Schnell-Einsatz-Einheit Bergung Ausland",
          "Schnell-Einsatz-Einheit Wasser Ausland",
          "Schnell-Einsatz-Einheit für Logistikabwicklung im Lufttransportfall"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2.2-48",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: SEEWA",
        "options": [
          "Schnell-Einsatz-Einheit Bergung Ausland",
          "Schnell-Einsatz-Einheit Logistik/Lufttransport",
          "Schnell-Einsatz-Einheit Sanität",
          "Schnell-Einsatz-Einheit Wasser Ausland"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2.2-49",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: SB",
        "options": [
          "Schwere Bergung",
          "Schwerer Transport",
          "Bergung",
          "Sprengen"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2.2-50",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: TS",
        "options": [
          "Sprengen",
          "Technischer Zug",
          "Trinkwasserversorgung",
          "Schwerer Transport"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2.2-51",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: Sp",
        "options": [
          "Schwere Bergung",
          "Räumen",
          "Sprengen",
          "Sichern"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2.2-52",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: SysBR",
        "options": [
          "Bereitstellungsraum",
          "Systemvorrat",
          "System Bereitstellungsraum 500",
          "Sicherer Bereitschaftsraum"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2.2-53",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: TZ",
        "options": [
          "Zug",
          "Trupp",
          "Fachzug",
          "Technischer Zug"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2.2-54",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: TW",
        "options": [
          "Transport",
          "Trinkwasserversorgung",
          "Wassergefahren",
          "Wasserschaden/Pumpen"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2.2-55",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: UL",
        "options": [
          "Luftrettung",
          "Flugzeug",
          "Hubschrauber",
          "Unbemannte Luftfahrtsysteme"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2.2-56",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: FLgr",
        "options": [
          "Feldlazarett",
          "Feldlager",
          "Feldzug",
          "Fachgruppe Logistik"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2.2-57",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: W",
        "options": [
          "Trinkwasserversorgung",
          "Ölschaden",
          "Wasserschaden/Pumpen",
          "Wassergefahren"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2.2-58",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: WP",
        "options": [
          "Wasserrettung",
          "Trinkwasserversorgung",
          "Wassergefahren",
          "Wasserschaden / Pumpen"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2.2-59",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: AGT",
        "options": [
          "Ausbildungsgruppe",
          "Atemschutzgeräteträger/in",
          "Allgemeine Gerätetrupp",
          "Arbeitsgruppe Technik"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2.2-60",
      "forward": {
        "prompt": "Was bedeutet diese Abkürzung?",
        "text": "THW-Abkürzung: FmFü",
        "options": [
          "Fachberater Meldewesen",
          "Feldmelder/in",
          "Fernmeldeführer/in",
          "Fahrzeugführer/in"
        ],
        "correctIndex": 2
      }
    }
  ]
});
