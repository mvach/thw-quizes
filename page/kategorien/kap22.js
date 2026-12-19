// Kategorie: 2.2 Informationen innerhalb des Zeichens (S. 22–47)
CATEGORIES_DATA.push({
  "id": "kap22",
  "name": "2.2 Informationen innerhalb des Zeichens (S. 22–47)",
  "icon": "🎨",
  "page": 22,
  "description": "2.2.1 Farbgebung (S. 22–28), 2.2.2 Fachaufgabendarstellung (S. 29–47)",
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
      "forward": "Was bedeutet diese Abkürzung?"
    }
  },
  "questions": [
    {
      "nr": "2.2-1",
      "sign": "org_fw",
      "options": [
        "Bundeswehr",
        "Polizeien / Zoll",
        "Feuerwehr",
        "Technisches Hilfswerk"
      ],
      "correctIndex": 2
    },
    {
      "nr": "2.2-2",
      "sign": "org_thw",
      "options": [
        "Hilfsorganisationen",
        "Technisches Hilfswerk",
        "Einrichtungen der Führung",
        "Feuerwehr"
      ],
      "correctIndex": 1
    },
    {
      "nr": "2.2-3",
      "sign": "org_pol",
      "options": [
        "Technisches Hilfswerk",
        "Bundeswehr",
        "Feuerwehr",
        "Polizeien / Zoll"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.2-4",
      "sign": "org_hiorg",
      "options": [
        "Feuerwehr",
        "Einrichtungen der Führung",
        "Technisches Hilfswerk",
        "Hilfsorganisationen"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.2-5",
      "sign": "org_fuehrung",
      "options": [
        "Technisches Hilfswerk",
        "Einrichtungen der Führung",
        "Hilfsorganisationen",
        "Feuerwehr"
      ],
      "correctIndex": 1
    },
    {
      "nr": "2.2-6",
      "sign": "org_sonstige",
      "options": [
        "Bundeswehr",
        "Einrichtungen der Führung",
        "Sonstige Einrichtungen der Gefahrenabwehr",
        "Polizeien / Zoll"
      ],
      "correctIndex": 2
    },
    {
      "nr": "2.2-7",
      "sign": "fuehrung",
      "options": [
        "Logistik",
        "Ortsfest",
        "Unterstellung",
        "Führung"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.2-8",
      "sign": "logistik",
      "options": [
        "Gefahr",
        "Führung",
        "Befehlsstelle",
        "Logistik"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.2-9",
      "sign": "thw_b",
      "options": [
        "Ortung",
        "Räumen",
        "Bergung",
        "Brückenbau"
      ],
      "correctIndex": 2
    },
    {
      "nr": "2.2-10",
      "sign": "thw_o",
      "options": [
        "Ortung",
        "Infrastruktur",
        "Ölschaden",
        "Logistik"
      ],
      "correctIndex": 0
    },
    {
      "nr": "2.2-11",
      "sign": "thw_o_a",
      "options": [
        "Fachgruppe Infrastruktur",
        "Fachgruppe Ortung, Typ A",
        "Fachgruppe Logistik",
        "Ortsbeauftragte/r"
      ],
      "correctIndex": 1
    },
    {
      "nr": "2.2-12",
      "sign": "thw_i",
      "options": [
        "Instandsetzung",
        "Logistik",
        "Fachgruppe Infrastruktur",
        "Fachgruppe Ortung"
      ],
      "correctIndex": 2
    },
    {
      "nr": "2.2-13",
      "sign": "thw_f",
      "options": [
        "Feldlager",
        "Fernmeldekraftwagen",
        "Fachgruppe Führungsunterstützung",
        "Fachzug"
      ],
      "correctIndex": 2
    },
    {
      "nr": "2.2-14",
      "sign": "thw_logv",
      "options": [
        "Führung",
        "Logistik-Materialerhaltung",
        "Logistik-Verpflegung",
        "Bergung"
      ],
      "correctIndex": 2
    },
    {
      "nr": "2.2-15",
      "sign": "pers_el",
      "options": [
        "Ortsbeauftragte/r",
        "Einsatzleiter/in",
        "Sachgebietsleiter/in",
        "Organisatorische/r Leiter/in"
      ],
      "correctIndex": 1
    },
    {
      "nr": "2.2-16",
      "sign": "pers_orgl",
      "options": [
        "Organisationsleiter/in",
        "Organisatorische/r Leiter/in",
        "Ortsleiter/in",
        "Ortsbeauftragte/r"
      ],
      "correctIndex": 1
    },
    {
      "nr": "2.2-17",
      "sign": "pers_sgl",
      "options": [
        "Sicherheitsgetline/in",
        "Sachbearbeiter/in",
        "Stabsgruppenleiter/in",
        "Sachgebietsleiter/in"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.2-18",
      "sign": "pers_ob",
      "options": [
        "Zugführer/in",
        "Gruppenführer/in",
        "Ortsbeauftragte/r (THW)",
        "Einsatzleiter/in"
      ],
      "correctIndex": 2
    },
    {
      "nr": "2.2-19",
      "sign": "pers_tebe",
      "options": [
        "Technische/r Berater/in (Baufachberater)",
        "Verbindungsperson",
        "Gruppenführer/in",
        "Fachberater/in"
      ],
      "correctIndex": 0
    },
    {
      "nr": "2.2-20",
      "sign": "pers_verp",
      "options": [
        "Verantwortliche Person",
        "Versorgungspunkt",
        "Verpflegungsstelle",
        "Verbindungsperson"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.2-21",
      "text": "THW-Abkürzung: B",
      "options": [
        "Brückenbau",
        "Bergung",
        "Ortung",
        "Räumen"
      ],
      "correctIndex": 1
    },
    {
      "nr": "2.2-22",
      "text": "THW-Abkürzung: BrB",
      "options": [
        "Sprengen",
        "Schwere Bergung",
        "Brückenbau",
        "Bergung"
      ],
      "correctIndex": 2
    },
    {
      "nr": "2.2-23",
      "text": "THW-Abkürzung: ENT",
      "options": [
        "Einsatznachsorgeteam",
        "Einsatzleiter/in",
        "Nachschubteam",
        "Einsatzstellensicherung"
      ],
      "correctIndex": 0
    },
    {
      "nr": "2.2-24",
      "text": "THW-Abkürzung: ESS",
      "options": [
        "Sicherungsgruppe",
        "Einsatznachsorgeteam",
        "Einsatzleitung",
        "Einsatzstellensicherung"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.2-25",
      "text": "THW-Abkürzung: E",
      "options": [
        "Einsatzleitung",
        "Erkundung",
        "Elektroversorgung",
        "Energieberatung"
      ],
      "correctIndex": 2
    },
    {
      "nr": "2.2-26",
      "text": "THW-Abkürzung: FZ",
      "options": [
        "Technischer Zug",
        "Funkzug",
        "Feldlager",
        "Fachzug"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.2-27",
      "text": "THW-Abkürzung: FK",
      "options": [
        "Fernmeldezug",
        "Feldkochherd",
        "Führung und Kommunikation",
        "Fachkraft"
      ],
      "correctIndex": 2
    },
    {
      "nr": "2.2-28",
      "text": "THW-Abkürzung: I",
      "options": [
        "Instandsetzung",
        "Innenminister",
        "Investment",
        "Infrastruktur"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.2-29",
      "text": "THW-Abkürzung: Log",
      "options": [
        "Logistik-Verbrauchsgüterversorgung",
        "Logistik-Verpflegung",
        "Logistik",
        "Logistik-Materialerhaltung"
      ],
      "correctIndex": 2
    },
    {
      "nr": "2.2-30",
      "text": "THW-Abkürzung: Log-M",
      "options": [
        "Logistik-Verpflegung",
        "Logistik-Materialwirtschaft",
        "Logistik",
        "Logistik-Materialerhaltung"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.2-31",
      "text": "THW-Abkürzung: Log-MW",
      "options": [
        "Logistik-Materialerhaltung",
        "Logistik",
        "Logistik-Materialwirtschaft",
        "Logistik-Verbrauchsgüterversorgung"
      ],
      "correctIndex": 2
    },
    {
      "nr": "2.2-32",
      "text": "THW-Abkürzung: Log-VG",
      "options": [
        "Logistik-Materialwirtschaft",
        "Logistik",
        "Logistik-Verpflegung",
        "Logistik-Verbrauchsgüterversorgung"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.2-33",
      "text": "THW-Abkürzung: Log-V",
      "options": [
        "Logistik-Verpflegung",
        "Logistik-Verbrauchsgüterversorgung",
        "Logistik",
        "Logistik-Materialerhaltung"
      ],
      "correctIndex": 0
    },
    {
      "nr": "2.2-34",
      "text": "THW-Abkürzung: MHP",
      "options": [
        "Mobiler Hochwasserschutz",
        "Mobiler Hochwasserpegel",
        "Wasserrettung",
        "Mess- und Hortposten"
      ],
      "correctIndex": 1
    },
    {
      "nr": "2.2-35",
      "text": "THW-Abkürzung: N",
      "options": [
        "Nothilfe",
        "Notversorgung und Notinstandsetzung",
        "Notunterkunft",
        "Nachschub"
      ],
      "correctIndex": 1
    },
    {
      "nr": "2.2-36",
      "text": "THW-Abkürzung: O",
      "options": [
        "Ölschaden",
        "Logistik",
        "Infrastruktur",
        "Ortung"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.2-37",
      "text": "THW-Abkürzung: Öl",
      "options": [
        "Ortung",
        "Ölschaden",
        "Wassergefahren",
        "Räumen"
      ],
      "correctIndex": 1
    },
    {
      "nr": "2.2-38",
      "text": "THW-Abkürzung: R",
      "options": [
        "Ölschaden",
        "Räumen",
        "Bergung",
        "Transport"
      ],
      "correctIndex": 1
    },
    {
      "nr": "2.2-39",
      "text": "THW-Abkürzung: SEEBA",
      "options": [
        "Schnell-Einsatz-Einheit Bergung Ausland",
        "Schnell-Einsatz-Einheit Logistik/Lufttransport",
        "Sofort-Einsatz-Einheit Bergung",
        "Schnell-Einsatz-Einheit Wasser Ausland"
      ],
      "correctIndex": 0
    },
    {
      "nr": "2.2-40",
      "text": "THW-Abkürzung: SEElift",
      "options": [
        "Schnell-Einsatz-Einheit Sanität",
        "Schnell-Einsatz-Einheit Bergung Ausland",
        "Schnell-Einsatz-Einheit Wasser Ausland",
        "Schnell-Einsatz-Einheit für Logistikabwicklung im Lufttransportfall"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.2-41",
      "text": "THW-Abkürzung: SEEWA",
      "options": [
        "Schnell-Einsatz-Einheit Bergung Ausland",
        "Schnell-Einsatz-Einheit Logistik/Lufttransport",
        "Schnell-Einsatz-Einheit Sanität",
        "Schnell-Einsatz-Einheit Wasser Ausland"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.2-42",
      "text": "THW-Abkürzung: SB",
      "options": [
        "Schwere Bergung",
        "Schwerer Transport",
        "Bergung",
        "Sprengen"
      ],
      "correctIndex": 0
    },
    {
      "nr": "2.2-43",
      "text": "THW-Abkürzung: TS",
      "options": [
        "Sprengen",
        "Technischer Zug",
        "Trinkwasserversorgung",
        "Schwerer Transport"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.2-44",
      "text": "THW-Abkürzung: Sp",
      "options": [
        "Schwere Bergung",
        "Räumen",
        "Sprengen",
        "Sichern"
      ],
      "correctIndex": 2
    },
    {
      "nr": "2.2-45",
      "text": "THW-Abkürzung: SysBR",
      "options": [
        "Bereitstellungsraum",
        "Systemvorrat",
        "System Bereitstellungsraum 500",
        "Sicherer Bereitschaftsraum"
      ],
      "correctIndex": 2
    },
    {
      "nr": "2.2-46",
      "text": "THW-Abkürzung: TZ",
      "options": [
        "Zug",
        "Trupp",
        "Fachzug",
        "Technischer Zug"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.2-47",
      "text": "THW-Abkürzung: TW",
      "options": [
        "Transport",
        "Trinkwasserversorgung",
        "Wassergefahren",
        "Wasserschaden/Pumpen"
      ],
      "correctIndex": 1
    },
    {
      "nr": "2.2-48",
      "text": "THW-Abkürzung: UL",
      "options": [
        "Luftrettung",
        "Flugzeug",
        "Hubschrauber",
        "Unbemannte Luftfahrtsysteme"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.2-49",
      "text": "THW-Abkürzung: FLgr",
      "options": [
        "Feldlazarett",
        "Feldlager",
        "Feldzug",
        "Fachgruppe Logistik"
      ],
      "correctIndex": 1
    },
    {
      "nr": "2.2-50",
      "text": "THW-Abkürzung: W",
      "options": [
        "Trinkwasserversorgung",
        "Ölschaden",
        "Wasserschaden/Pumpen",
        "Wassergefahren"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.2-51",
      "text": "THW-Abkürzung: WP",
      "options": [
        "Wasserrettung",
        "Trinkwasserversorgung",
        "Wassergefahren",
        "Wasserschaden / Pumpen"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.2-52",
      "text": "THW-Abkürzung: AGT",
      "options": [
        "Ausbildungsgruppe",
        "Atemschutzgeräteträger/in",
        "Allgemeine Gerätetrupp",
        "Arbeitsgruppe Technik"
      ],
      "correctIndex": 1
    },
    {
      "nr": "2.2-53",
      "text": "THW-Abkürzung: FmFü",
      "options": [
        "Fachberater Meldewesen",
        "Feldmelder/in",
        "Fernmeldeführer/in",
        "Fahrzeugführer/in"
      ],
      "correctIndex": 2
    }
  ]
});
