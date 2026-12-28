// Kategorie: 2. Informationsanordnung (S. 14–47)
// Reine Textfragen: Die beiden Modi sind hier "Position -> Information" und
// "Information -> Position" (modes). Fragen 2-1 bis 2-5 haben dafuer einen
// reverse-Block (Information zeigen, Positionen als Optionen); 2-6 ist eine
// allgemeine Theoriefrage ohne Rückrichtung.
// Enthält zusätzlich die bisherigen Kapitel 2.1 (Informationen außerhalb
// des Zeichens) und 2.2 (Informationen innerhalb des Zeichens), fortlaufend
// nummeriert ab 2-7.
CATEGORIES_DATA.push({
  "id": "chap2",
  "nr": "2",
  "name": "Informationsanordnung",
  "questions": [
    {
      "nr": "2-1",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Welche Information wird oberhalb des Taktischen Zeichens notiert?",
        "options": [
          "Art/Funktion/Zweck",
          "Organisation/Einrichtung",
          "Herkunft/Name/Bewegungsangabe",
          "Die Größenordnung"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Wo steht diese Information am Zeichen?",
        "text": "Die Größenordnung (Stärke)",
        "options": [
          "Oberhalb des Zeichens",
          "Unterhalb des Zeichens",
          "Innerhalb des Zeichens, links oben",
          "Innerhalb des Zeichens, rechts unten"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-2",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Welche Informationen werden unterhalb des Taktischen Zeichens notiert?",
        "options": [
          "Die Größenordnung",
          "Farbe/Abkürzung der Organisation",
          "Herkunft/Name/Bewegungsangabe",
          "Zusatzinformation Typ/Art"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Wo steht diese Information am Zeichen?",
        "text": "Herkunft/Name/Bewegungsangabe",
        "options": [
          "Oberhalb des Zeichens",
          "Unterhalb des Zeichens",
          "Innerhalb des Zeichens, links oben",
          "Innerhalb des Zeichens, links unten"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-3",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Welche Information steht innerhalb des Taktischen Zeichens links oben?",
        "options": [
          "Organisation/Einrichtung",
          "Art/Funktion/Zweck",
          "Zusatzinformation Typ/Art",
          "Größenordnung (Stärke)"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Wo steht diese Information am Zeichen?",
        "text": "Art/Funktion/Zweck (Fachaufgabe)",
        "options": [
          "Innerhalb des Zeichens, links oben",
          "Innerhalb des Zeichens, links unten",
          "Innerhalb des Zeichens, rechts unten",
          "Oberhalb des Zeichens"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-4",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Welche Information steht innerhalb des Taktischen Zeichens links unten?",
        "options": [
          "Organisation/Einrichtung",
          "Herkunft/Name",
          "Zusatzinformation Typ/Art",
          "Art/Funktion/Zweck"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Wo steht diese Information am Zeichen?",
        "text": "Zusatzinformation Typ/Art",
        "options": [
          "Innerhalb des Zeichens, links oben",
          "Innerhalb des Zeichens, links unten",
          "Innerhalb des Zeichens, rechts unten",
          "Unterhalb des Zeichens"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-5",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Welche Information steht innerhalb des Taktischen Zeichens rechts unten?",
        "options": [
          "Organisation/Einrichtung",
          "Zusatzinformation Typ/Art",
          "Art/Funktion/Zweck",
          "Bewegungsangabe"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Wo steht diese Information am Zeichen?",
        "text": "Organisation/Einrichtung",
        "options": [
          "Innerhalb des Zeichens, links unten",
          "Innerhalb des Zeichens, links oben",
          "Innerhalb des Zeichens, rechts unten",
          "Oberhalb des Zeichens"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-6",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Wozu dient die Abkürzung innerhalb des Zeichens zusätzlich zur Farbe?",
        "options": [
          "Die Stärke wird lesbarer",
          "Die Information bleibt auch beim Schwarz-Weiß-Druck erhalten",
          "Das Zeichen wird kleiner",
          "Die Herkunft entfällt dann"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-7",
      "sign": "groesse_trupp",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Zug",
          "Trupp",
          "Gruppe",
          "Staffel"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Trupp",
        "options": [
          "groesse_vbd1",
          "groesse_trupp",
          "vs_gemeinde",
          "groesse_staffel"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-8",
      "sign": "groesse_staffel",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Zug",
          "Trupp",
          "Staffel",
          "Gruppe"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Staffel",
        "options": [
          "groesse_vbd2",
          "vs_kreis",
          "groesse_staffel",
          "groesse_gruppe"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-9",
      "sign": "groesse_gruppe",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Gruppe",
          "Zug",
          "Trupp",
          "Verband Stufe I"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Gruppe",
        "options": [
          "groesse_gruppe",
          "groesse_zug",
          "groesse_trupp",
          "vs_kreis"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-10",
      "sign": "groesse_zug",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Zug",
          "Trupp",
          "Verband Stufe III",
          "Gruppe"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Zug",
        "options": [
          "groesse_zug",
          "groesse_vbd3",
          "vs_bezirk",
          "groesse_gruppe"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-11",
      "sign": "groesse_vbd1",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Gruppe",
          "Verband Stufe I",
          "Zug",
          "Trupp"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Verband Stufe I",
        "options": [
          "groesse_gruppe",
          "groesse_vbd1",
          "groesse_trupp",
          "groesse_vbd2"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-12",
      "sign": "groesse_vbd2",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Verband Stufe II",
          "Zug",
          "Gruppe",
          "Staffel"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Verband Stufe II",
        "options": [
          "groesse_vbd2",
          "groesse_staffel",
          "groesse_gruppe",
          "groesse_zug"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-13",
      "sign": "groesse_vbd3",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Bezirk",
          "Verband Stufe III",
          "Zug",
          "Staffel"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Verband Stufe III",
        "options": [
          "groesse_zug",
          "groesse_vbd3",
          "bsp_zug",
          "vs_bezirk"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-14",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Was ist der Trupp?",
        "options": [
          "Größte Einheit",
          "Führt einen Bezirk",
          "Führt einen Zug",
          "Kleinste taktische Einheit"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welcher Begriff passt dazu?",
        "text": "Kleinste taktische Einheit",
        "options": [
          "Staffel",
          "Trupp",
          "Gruppe",
          "Zug"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-15",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Was ist der Zug",
        "options": [
          "Keine Größenordnung",
          "Größenordnung zwischen Gruppe und Verband Stufe I",
          "Höchste Größenordnung",
          "Kleinste Einheit"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welcher Begriff passt dazu?",
        "text": "Größenordnung zwischen Gruppe und Verband Stufe I",
        "options": [
          "Trupp",
          "Staffel",
          "Zug",
          "Verband Stufe I"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-16",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Wie viele Verbandsstufen gibt es?",
        "options": [
          "Zwei",
          "Drei",
          "Vier",
          "Fünf"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-17",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "In wie vielen Teile wird die Stärke einer Einheit/Teileinheit angegeben?",
        "options": [
          "Fünf Teile",
          "Zwei Teile (Führung und Mannschaft)",
          "Drei Teile (Führung, Unterführer, Mannschaft)",
          "Vier durch Schrägstriche getrennte Teile"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welcher Begriff passt dazu?",
        "text": "Vier durch Schrägstriche getrennte Teile",
        "options": [
          "Stärkeangabe einer Einheit/Teileinheit",
          "Verbandsstufen",
          "Verwaltungsstufen",
          "Größenordnungen"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-18",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Was gibt die letzte Zahl der Stärkeangabe an?",
        "options": [
          "Das Alter der Einheit",
          "Die Gesamtstärke",
          "Die Zahl der Unterführer",
          "Die Zahl der Fahrzeuge"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welcher Begriff passt dazu?",
        "text": "Die Gesamtstärke",
        "options": [
          "Die erste Zahl der Stärkeangabe",
          "Die zweite Zahl der Stärkeangabe",
          "Die dritte Zahl der Stärkeangabe",
          "Die letzte Zahl der Stärkeangabe"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-19",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Wie wird in der Stärkeangabe die Null behandelt?",
        "options": [
          "Sie wird gesprochen, aber nicht geschrieben",
          "Sie entfällt komplett",
          "Sie wird geschrieben und gesprochen",
          "Sie wird als „0“ geschrieben"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-20",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Wer zählt zu den Einheitsführer/innen (1. Zahl der Stärke)?",
        "options": [
          "Alle Helfer/in der Einheit",
          "Gruppenführer/innen und Truppführer/innen",
          "Verbandsführer/innen, Zugführer/innen, Sachgebietsleiter/innen, Ärzte/Ärztinnen",
          "Nur Ortsbeauftragte"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Wo nennt die Stärkeangabe folgende Personen?",
        "text": "Verbandsführer/innen, Zugführer/innen, Sachgebietsleiter/innen, Ärzte/Ärztinnen",
        "options": [
          "1. Zahl der Stärkeangabe",
          "2. Zahl der Stärkeangabe",
          "3. Zahl der Stärkeangabe",
          "4. Zahl der Stärkeangabe"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-21",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Wer zählt zu den Unterführer/innen (2. Zahl der Stärke)?",
        "options": [
          "Alle Helfer/in ohne Führungsfunktion",
          "Sachgebietsleiter/in und Ärzte/Ärztinnen",
          "Zugtruppführer/in, Gruppenführer/in, Staffelführer/in, Truppführer/in",
          "Verbandsführer/in"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Wo nennt die Stärkeangabe folgende Personen?",
        "text": "Zugtruppführer/in, Gruppenführer/in, Staffelführer/in, Truppführer/in",
        "options": [
          "1. Zahl der Stärkeangabe",
          "2. Zahl der Stärkeangabe",
          "3. Zahl der Stärkeangabe",
          "4. Zahl der Stärkeangabe"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-22",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Wer zählt zur Mannschaft (3. Zahl der Stärke)?",
        "options": [
          "Nur Sachgebietsleiter/in",
          "Ärzte/Ärztinnen und Sanitäter/in",
          "Nur Zugführer/in",
          "Helfer/in, Truppführer/in unselbstständiger FW-Trupps, Truppmänner"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Wo nennt die Stärkeangabe folgende Personen?",
        "text": "Helfer/in, Truppführer/in unselbstständiger FW-Trupps, Truppmänner",
        "options": [
          "1. Zahl der Stärkeangabe",
          "2. Zahl der Stärkeangabe",
          "3. Zahl der Stärkeangabe",
          "4. Zahl der Stärkeangabe"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-23",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Welche Größenordnungen gibt es?",
        "options": [
          "Trupp, Gruppe, Zug, Verband Stufe I",
          "Gemeinde/kreisangehörige Stadt, (Land-)Kreis/kreisfreie Stadt, Bezirk, Bundesland/Freistaat, Bundesrepublik Deutschland, Europäische Union",
          "Staffel, Zug, Verband, Armee",
          "Trupp, Staffel, Gruppe, Zug, Verband Stufe I–III"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welcher Begriff passt dazu?",
        "text": "Trupp, Staffel, Gruppe, Zug, Verband Stufe I–III",
        "options": [
          "Größenordnungen",
          "Verwaltungsstufen",
          "Grundzeichen",
          "Stärkeangaben"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-24",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Welche Verwaltungsstufen gibt es?",
        "options": [
          "Bezirk, Bundesland/Freistaat, Bundesrepublik Deutschland, Europäische Union",
          "Gemeinde/kreisangehörige Stadt, (Land-)Kreis/kreisfreie Stadt, Bezirk, Bundesland/Freistaat, Bundesrepublik Deutschland, Europäische Union",
          "Trupp, Staffel, Gruppe, Zug, Verband Stufe I–III",
          "Ortsverband, Regionalstelle, Landesverband, Bund"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welcher Begriff passt dazu?",
        "text": "Gemeinde/kreisangehörige Stadt, (Land-)Kreis/kreisfreie Stadt, Bezirk, Bundesland/Freistaat, Bundesrepublik Deutschland, Europäische Union",
        "options": [
          "Größenordnungen",
          "Verwaltungsstufen",
          "Grundzeichen",
          "Stärkeangaben"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-25",
      "sign": "richtung",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Richtung / gerichtete Bewegung / Verbindung",
          "Endpunkt einer Bewegung",
          "Sammeln",
          "Ausgangspunkt einer Bewegung"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Richtung / gerichtete Bewegung / Verbindung",
        "options": [
          "richtung",
          "endpunkt",
          "sammeln",
          "ausgangspunkt"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-26",
      "sign": "ausgangspunkt",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Sammeln",
          "Endpunkt einer Bewegung",
          "Ausgangspunkt einer Bewegung",
          "Richtung / gerichtete Bewegung / Verbindung"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Ausgangspunkt einer Bewegung",
        "options": [
          "sammeln",
          "endpunkt",
          "ausgangspunkt",
          "richtung"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-27",
      "sign": "endpunkt",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Richtung / gerichtete Bewegung / Verbindung",
          "Sammeln",
          "Ausgangspunkt einer Bewegung",
          "Endpunkt einer Bewegung"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Endpunkt einer Bewegung",
        "options": [
          "richtung",
          "sammeln",
          "ausgangspunkt",
          "endpunkt"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-28",
      "sign": "zwei_richtungen",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Bewegung in zwei Richtungen",
          "Sammeln",
          "Ausgangspunkt einer Bewegung",
          "Endpunkt einer Bewegung"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-29",
      "sign": "sammeln",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Sammeln",
          "Richtung / gerichtete Bewegung / Verbindung",
          "Maßnahme",
          "Gefahr"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Sammeln",
        "options": [
          "sammeln",
          "gz_stelle",
          "endpunkt",
          "gz_hazard"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-30",
      "forward": {
        "prompt": "Was ist hier richtig?",
        "text": "Wo werden Herkunft und Name am taktischen Zeichen notiert?",
        "options": [
          "Neben dem Zeichen links",
          "Unter dem Taktischen Zeichen",
          "Innerhalb rechts im Zeichen",
          "Über dem Taktischen Zeichen"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-31",
      "sign": "vs_gemeinde",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Bezirk",
          "Gemeinde/kreisangehörige Stadt",
          "Bundesland/Freistaat",
          "(Land-)Kreis/kreisfreie Stadt"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Gemeinde/kreisangehörige Stadt",
        "options": [
          "vs_bezirk",
          "vs_gemeinde",
          "vs_bundesland",
          "vs_kreis"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-32",
      "sign": "vs_kreis",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Europäische Union",
          "Gemeinde/kreisangehörige Stadt",
          "(Land-)Kreis/kreisfreie Stadt",
          "Bezirk"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "(Land-)Kreis/kreisfreie Stadt",
        "options": [
          "vs_eu",
          "vs_gemeinde",
          "vs_kreis",
          "vs_bezirk"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-33",
      "sign": "vs_bezirk",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Bundesrepublik Deutschland",
          "Bezirk",
          "(Land-)Kreis/kreisfreie Stadt",
          "Bundesland/Freistaat"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Bezirk",
        "options": [
          "vs_brd",
          "vs_bezirk",
          "vs_kreis",
          "vs_bundesland"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-34",
      "sign": "vs_bundesland",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Bundesland/Freistaat",
          "Bezirk",
          "Europäische Union",
          "Bundesrepublik Deutschland"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Bundesland/Freistaat",
        "options": [
          "vs_bundesland",
          "vs_bezirk",
          "vs_eu",
          "vs_brd"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-35",
      "sign": "vs_brd",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Europäische Union",
          "Bundesland/Freistaat",
          "Bundesrepublik Deutschland",
          "Bezirk"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Bundesrepublik Deutschland",
        "options": [
          "vs_eu",
          "vs_bundesland",
          "vs_brd",
          "vs_bezirk"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-36",
      "sign": "vs_eu",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Bundesrepublik Deutschland",
          "Europäische Union",
          "Bundesland/Freistaat",
          "Bezirk"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Europäische Union",
        "options": [
          "vs_brd",
          "vs_eu",
          "vs_bundesland",
          "vs_bezirk"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-37",
      "sign": "bsp_trupp",
      "forward": {
        "prompt": "Welche taktische Formation ist dargestellt?",
        "options": [
          "Zug",
          "Trupp",
          "Zugtrupp",
          "Truppführer/in"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches ist die entsprechende taktische Formation?",
        "text": "Trupp",
        "options": [
          "bsp_zug",
          "bsp_trupp",
          "bsp_zugtrupp",
          "bsp_truppfuehrer"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-38",
      "sign": "bsp_zug",
      "forward": {
        "prompt": "Welche taktische Formation ist dargestellt?",
        "options": [
          "Zug",
          "Trupp",
          "Zugtrupp",
          "Truppführer/in"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches ist die entsprechende taktische Formation?",
        "text": "Zug",
        "options": [
          "bsp_zug",
          "bsp_trupp",
          "bsp_zugtrupp",
          "bsp_truppfuehrer"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-39",
      "sign": "bsp_zugtrupp",
      "forward": {
        "prompt": "Welche taktische Formation ist dargestellt?",
        "options": [
          "Zug",
          "Trupp",
          "Zugtrupp",
          "Truppführer/in"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches ist die entsprechende taktische Formation?",
        "text": "Zugtrupp",
        "options": [
          "bsp_zug",
          "bsp_trupp",
          "bsp_zugtrupp",
          "bsp_truppfuehrer"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-40",
      "sign": "bsp_truppfuehrer",
      "forward": {
        "prompt": "Welche Kraft ist hier dargestellt?",
        "options": [
          "Verbandsführer/in Stufe I",
          "Truppführer/in",
          "Führungskraft des Kreises/der kreisfreien Stadt",
          "Gruppenführer/in"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-41",
      "sign": "bsp_verbandsfuehrer1",
      "forward": {
        "prompt": "Welche Kraft ist hier dargestellt?",
        "options": [
          "Verbandsführer/in Stufe I",
          "Truppführer/in",
          "Führungskraft des Kreises/der kreisfreien Stadt",
          "Gruppenführer/in"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-42",
      "sign": "bsp_fuehrungskraft_kreis",
      "forward": {
        "prompt": "Welche Kraft ist hier dargestellt?",
        "options": [
          "Verbandsführer/in Stufe I",
          "Truppführer/in",
          "Führungskraft des Kreises/der kreisfreien Stadt",
          "Gruppenführer/in"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-43",
      "sign": "bsp_trupp_a_stadt",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Gruppe aus A-STADT",
          "Stelle in A-STADT",
          "Trupp aus A-STADT",
          "landgebundenes Fahrzeug aus A-STADT"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-44",
      "sign": "bsp_fst_verbau",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Führungsstelle namens VERBAU",
          "Stelle namens VERBAU",
          "Gebäude namens VERBAU",
          "landgebundenes Fahrzeug namens VERBAU"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-45",
      "sign": "bsp_stelle_west",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Führungsstelle WEST",
          "Stelle WEST",
          "Gebäude namens WEST",
          "Gebiet namens WEST"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-46",
      "sign": "bsp_fz_a_dorf",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Stelle in A-DORF",
          "Gruppe in A-DORF",
          "Trupp aus A-DORF",
          "landgebundenes Fahrzeug aus A-DORF"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-47",
      "sign": "bsp_halle_a",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Gebäude HALLE A",
          "Stelle in HALLE A",
          "Führungsstelle in HALLE A",
          "Taktische Formation namens HALLE A"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-48",
      "sign": "bsp_tier_hund",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Trupp mit Hund",
          "Person namens Hund",
          "Tier - Hund",
          "Stelle namens Hund"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-49",
      "sign": "bsp_truppfuehrer_maier",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Truppführer/in namens MAIER",
          "Trupp namens MAIER",
          "Gruppenführer/in namens MAIER",
          "Stelle namens MAIER"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-50",
      "sign": "bsp_person_deichkm13",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Person bewegt sich von Deich-km 13 aus",
          "Person bewegt sich zu Deich-km 13",
          "Person bewegt sich zum Deich in 13km Entfernung",
          "Fahrzeug bewegt sich von Deich-km 13 aus"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-51",
      "sign": "bsp_gruppe_b_dorf",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Trupp sammelt sich in B-DORF",
          "Gruppe sammelt sich in B-DORF",
          "Zug sammelt sich in B-DORF",
          "Verband Stufe I sammelt sich in B-DORF"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-52",
      "sign": "bsp_tier_veterinaer",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Gefahr breitet sich zum VETERINÄR aus",
          "Tier wird zum VETERINÄR gebracht",
          "Fahrzeug wird zum VETERINÄR gebracht",
          "Tier bewegt sich vom VETERINÄR weg"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-53",
      "sign": "bsp_flaeche_suedost",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Fläche breitet sich nach Nordwest aus",
          "Fläche breitet sich nach Südost aus",
          "Fläche breitet sich nach Südwest aus",
          "Fläche breitet sich nach Nordost aus"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-54",
      "sign": "bsp_fz_pendel",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Fahrzeug pendelt zwischen A-DORF und B-STADT",
          "Fahrzeug fährt von A-DORF nach B-STADT",
          "Trupp pendelt zwischen A-DORF und B-STADT",
          "Gruppe pendelt zwischen A-DORF und B-STADT"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-55",
      "sign": "bsp_zugtrupp_a_stadt",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Zug des THW aus A-STADT",
          "Trupp des THW aus A-STADT",
          "Zugtrupp des THW aus A-STADT",
          "Zugbefehlsstelle eines Technischen Zuges des THW aus A-STADT"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-56",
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
      "nr": "2-57",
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
      "nr": "2-58",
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
      "nr": "2-59",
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
      "nr": "2-60",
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
      "nr": "2-61",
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
      "nr": "2-62",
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
      "nr": "2-63",
      "sign": "fa_abstuetzen_aussteifen",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Abstützen, Aussteifen",
          "Heben von Lasten",
          "Brückenbau",
          "Instandsetzung"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Abstützen, Aussteifen",
        "options": [
          "fa_heben_lasten",
          "fa_brueckenbau",
          "fa_abstuetzen_aussteifen",
          "fa_instandsetzung"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-64",
      "sign": "fa_abwehr_wassergefahren",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Pumpen, Lenzen, Beseitigen von Wasserschäden",
          "Abwehr von Wassergefahren, Deichverteidigung",
          "Sandsackverbau",
          "Wasserversorgung und Förderung"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Abwehr von Wassergefahren, Deichverteidigung",
        "options": [
          "fa_pumpen_lenzen",
          "fa_sandsackverbau",
          "fa_wasserversorgung",
          "fa_abwehr_wassergefahren"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-65",
      "sign": "fa_aerztliche_versorgung",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Rettungswesen, Gesundheitswesen, Sanitätsdienst",
          "Betreuung",
          "ärztliche Versorgung",
          "Seelsorge"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "ärztliche Versorgung",
        "options": [
          "fa_aerztliche_versorgung",
          "fa_rettungswesen",
          "fa_betreuung",
          "fa_seelsorge"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-66",
      "sign": "fa_beleuchten",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Erkunden",
          "Information und Kommunikation",
          "Warnen",
          "Beleuchten"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Beleuchten",
        "options": [
          "fa_erkunden",
          "fa_beleuchten",
          "fa_information_kommunikation",
          "fa_warnen"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-67",
      "sign": "fa_bergen",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Bergen",
          "Bergrettung",
          "Wasserrettung (einschließlich Tauchen)",
          "Suchen und Orten"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Bergen",
        "options": [
          "fa_bergrettung",
          "fa_wasserrettung",
          "fa_bergen",
          "fa_suchen_orten"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-68",
      "sign": "fa_bergrettung",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Bergen",
          "Bergrettung",
          "Höhlenrettung",
          "Wasserrettung (einschließlich Tauchen)"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Bergrettung",
        "options": [
          "fa_bergen",
          "fa_hoehlenrettung",
          "fa_wasserrettung",
          "fa_bergrettung"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-69",
      "sign": "fa_brandbekaempfung",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Beleuchten",
          "Warnen",
          "Brandbekämpfung",
          "Sprengen"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Brandbekämpfung",
        "options": [
          "fa_brandbekaempfung",
          "fa_beleuchten",
          "fa_warnen",
          "fa_sprengen"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-70",
      "sign": "fa_brueckenbau",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Instandsetzung",
          "Heben von Lasten",
          "Abstützen, Aussteifen",
          "Brückenbau"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Brückenbau",
        "options": [
          "fa_instandsetzung",
          "fa_brueckenbau",
          "fa_heben_lasten",
          "fa_abstuetzen_aussteifen"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-71",
      "sign": "fa_umweltschaeden_wasser",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Beseitigung von Umweltschäden auf dem Wasser, z. B. Ölschadenbekämpfung",
          "Einsatz von Wasserfahrzeugen",
          "Pumpen, Lenzen, Beseitigen von Wasserschäden",
          "Abwehr von Wassergefahren, Deichverteidigung"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Beseitigung von Umweltschäden auf dem Wasser, z. B. Ölschadenbekämpfung",
        "options": [
          "fa_wasserfahrzeuge",
          "fa_pumpen_lenzen",
          "fa_umweltschaeden_wasser",
          "fa_abwehr_wassergefahren"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-72",
      "sign": "fa_betreuung",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Seelsorge",
          "Betreuung",
          "ärztliche Versorgung",
          "Unterbringung"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Betreuung",
        "options": [
          "fa_seelsorge",
          "fa_aerztliche_versorgung",
          "fa_unterbringung",
          "fa_betreuung"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-73",
      "sign": "fa_dekontamination",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Beseitigung von Umweltschäden auf dem Wasser, z. B. Ölschadenbekämpfung",
          "Gefahrenabwehr bei gefährlichen Stoffen und Gütern/CBRN-Schutz",
          "Dekontamination",
          "Betreuung"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Dekontamination",
        "options": [
          "fa_dekontamination",
          "fa_umweltschaeden_wasser",
          "fa_cbrn_schutz",
          "fa_betreuung"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-74",
      "sign": "fa_luftfahrzeuge",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Einsatz von Wasserfahrzeugen",
          "Transport",
          "Suchen und Orten",
          "Einsatz von Luftfahrzeugen"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Einsatz von Luftfahrzeugen",
        "options": [
          "fa_wasserfahrzeuge",
          "fa_luftfahrzeuge",
          "fa_transport",
          "fa_suchen_orten"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-75",
      "sign": "fa_wasserfahrzeuge",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Einsatz von Wasserfahrzeugen",
          "Einsatz von Luftfahrzeugen",
          "Wasserrettung (einschließlich Tauchen)",
          "Transport"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Einsatz von Wasserfahrzeugen",
        "options": [
          "fa_luftfahrzeuge",
          "fa_wasserrettung",
          "fa_wasserfahrzeuge",
          "fa_transport"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-76",
      "sign": "fa_entschaerfung_kampfmittel",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Sprengen",
          "Entschärfung, Kampfmittelbeseitigung",
          "Gefahrenabwehr bei gefährlichen Stoffen und Gütern/CBRN-Schutz",
          "Räumen"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Entschärfung, Kampfmittelbeseitigung",
        "options": [
          "fa_sprengen",
          "fa_cbrn_schutz",
          "fa_raeumen",
          "fa_entschaerfung_kampfmittel"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-77",
      "sign": "fa_erkunden",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Suchen und Orten",
          "Messen, Spüren",
          "Erkunden",
          "Beleuchten"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Erkunden",
        "options": [
          "fa_erkunden",
          "fa_suchen_orten",
          "fa_messen_spueren",
          "fa_beleuchten"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-78",
      "sign": "fa_cbrn_schutz",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Dekontamination",
          "Entschärfung, Kampfmittelbeseitigung",
          "Beseitigung von Umweltschäden auf dem Wasser, z. B. Ölschadenbekämpfung",
          "Gefahrenabwehr bei gefährlichen Stoffen und Gütern/CBRN-Schutz"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Gefahrenabwehr bei gefährlichen Stoffen und Gütern/CBRN-Schutz",
        "options": [
          "fa_dekontamination",
          "fa_cbrn_schutz",
          "fa_entschaerfung_kampfmittel",
          "fa_umweltschaeden_wasser"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-79",
      "sign": "fa_heben_lasten",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Heben von Lasten",
          "Bergen",
          "Abstützen, Aussteifen",
          "Brückenbau"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Heben von Lasten",
        "options": [
          "fa_bergen",
          "fa_abstuetzen_aussteifen",
          "fa_heben_lasten",
          "fa_brueckenbau"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-80",
      "sign": "fa_hoehlenrettung",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Bergrettung",
          "Höhlenrettung",
          "Retten aus Höhen und Tiefen",
          "Bergen"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Höhlenrettung",
        "options": [
          "fa_bergrettung",
          "fa_retten_hoehen_tiefen",
          "fa_bergen",
          "fa_hoehlenrettung"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-81",
      "sign": "fa_information_kommunikation",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Beleuchten",
          "Warnen",
          "Information und Kommunikation",
          "Erkunden"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Information und Kommunikation",
        "options": [
          "fa_information_kommunikation",
          "fa_beleuchten",
          "fa_warnen",
          "fa_erkunden"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-82",
      "sign": "fa_instandsetzung",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Brückenbau",
          "Abstützen, Aussteifen",
          "Heben von Lasten",
          "Instandsetzung"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Instandsetzung",
        "options": [
          "fa_brueckenbau",
          "fa_instandsetzung",
          "fa_abstuetzen_aussteifen",
          "fa_heben_lasten"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-83",
      "sign": "fa_lotsen",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Lotsen",
          "Information und Kommunikation",
          "Transport",
          "Suchen und Orten"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Lotsen",
        "options": [
          "fa_information_kommunikation",
          "fa_transport",
          "fa_lotsen",
          "fa_suchen_orten"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-84",
      "sign": "fa_messen_spueren",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Erkunden",
          "Messen, Spüren",
          "Suchen und Orten",
          "Lotsen"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Messen, Spüren",
        "options": [
          "fa_erkunden",
          "fa_suchen_orten",
          "fa_lotsen",
          "fa_messen_spueren"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-85",
      "sign": "fa_pumpen_lenzen",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Wasserversorgung und Förderung",
          "Abwehr von Wassergefahren, Deichverteidigung",
          "Pumpen, Lenzen, Beseitigen von Wasserschäden",
          "Einsatz von Wasserfahrzeugen"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Pumpen, Lenzen, Beseitigen von Wasserschäden",
        "options": [
          "fa_pumpen_lenzen",
          "fa_wasserversorgung",
          "fa_abwehr_wassergefahren",
          "fa_wasserfahrzeuge"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-86",
      "sign": "fa_raeumen",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Bergen",
          "Schlachten",
          "Instandsetzung",
          "Räumen"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Räumen",
        "options": [
          "fa_bergen",
          "fa_raeumen",
          "fa_schlachten",
          "fa_instandsetzung"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-87",
      "sign": "fa_retten_hoehen_tiefen",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Retten aus Höhen und Tiefen",
          "Höhlenrettung",
          "Bergrettung",
          "Wasserrettung (einschließlich Tauchen)"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Retten aus Höhen und Tiefen",
        "options": [
          "fa_hoehlenrettung",
          "fa_bergrettung",
          "fa_retten_hoehen_tiefen",
          "fa_wasserrettung"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-88",
      "sign": "fa_rettungswesen",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "ärztliche Versorgung",
          "Rettungswesen, Gesundheitswesen, Sanitätsdienst",
          "Betreuung",
          "Seelsorge"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Rettungswesen, Gesundheitswesen, Sanitätsdienst",
        "options": [
          "fa_aerztliche_versorgung",
          "fa_betreuung",
          "fa_seelsorge",
          "fa_rettungswesen"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-89",
      "sign": "fa_sandsackbefuellung",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Sandsackverbau",
          "Abwehr von Wassergefahren, Deichverteidigung",
          "Sandsackbefüllung",
          "Pumpen, Lenzen, Beseitigen von Wasserschäden"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Sandsackbefüllung",
        "options": [
          "fa_sandsackbefuellung",
          "fa_sandsackverbau",
          "fa_abwehr_wassergefahren",
          "fa_pumpen_lenzen"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-90",
      "sign": "fa_sandsackverbau",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Sandsackbefüllung",
          "Abwehr von Wassergefahren, Deichverteidigung",
          "Abstützen, Aussteifen",
          "Sandsackverbau"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Sandsackverbau",
        "options": [
          "fa_sandsackbefuellung",
          "fa_sandsackverbau",
          "fa_abwehr_wassergefahren",
          "fa_abstuetzen_aussteifen"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-91",
      "sign": "fa_schlachten",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Schlachten",
          "Verpflegung",
          "Seelsorge",
          "Betreuung"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Schlachten",
        "options": [
          "fa_verpflegung",
          "fa_seelsorge",
          "fa_schlachten",
          "fa_betreuung"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-92",
      "sign": "fa_seelsorge",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Betreuung",
          "Seelsorge",
          "Rettungswesen, Gesundheitswesen, Sanitätsdienst",
          "ärztliche Versorgung"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Seelsorge",
        "options": [
          "fa_betreuung",
          "fa_rettungswesen",
          "fa_aerztliche_versorgung",
          "fa_seelsorge"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-93",
      "sign": "fa_sprengen",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Entschärfung, Kampfmittelbeseitigung",
          "Räumen",
          "Sprengen",
          "Brandbekämpfung"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Sprengen",
        "options": [
          "fa_sprengen",
          "fa_entschaerfung_kampfmittel",
          "fa_raeumen",
          "fa_brandbekaempfung"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-94",
      "sign": "fa_suchen_orten",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Erkunden",
          "Messen, Spüren",
          "Bergen",
          "Suchen und Orten"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Suchen und Orten",
        "options": [
          "fa_erkunden",
          "fa_suchen_orten",
          "fa_messen_spueren",
          "fa_bergen"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-95",
      "sign": "fa_technische_hilfeleistung",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Technische Hilfeleistung",
          "Instandsetzung",
          "Räumen",
          "Heben von Lasten"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Technische Hilfeleistung",
        "options": [
          "fa_instandsetzung",
          "fa_raeumen",
          "fa_technische_hilfeleistung",
          "fa_heben_lasten"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-96",
      "sign": "fa_transport",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Einsatz von Luftfahrzeugen",
          "Transport",
          "Einsatz von Wasserfahrzeugen",
          "Heben von Lasten"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Transport",
        "options": [
          "fa_luftfahrzeuge",
          "fa_wasserfahrzeuge",
          "fa_heben_lasten",
          "fa_transport"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-97",
      "sign": "fa_unterbringung",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Betreuung",
          "Verpflegung",
          "Unterbringung",
          "Versorgung mit Betriebsstoffen und Verbrauchsgütern"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Unterbringung",
        "options": [
          "fa_unterbringung",
          "fa_betreuung",
          "fa_verpflegung",
          "fa_versorgung_betriebsstoffe"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-98",
      "sign": "fa_verpflegung",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Unterbringung",
          "Versorgung mit Betriebsstoffen und Verbrauchsgütern",
          "Betreuung",
          "Verpflegung"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Verpflegung",
        "options": [
          "fa_unterbringung",
          "fa_verpflegung",
          "fa_versorgung_betriebsstoffe",
          "fa_betreuung"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-99",
      "sign": "fa_versorgung_betriebsstoffe",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Versorgung mit Betriebsstoffen und Verbrauchsgütern",
          "Verpflegung",
          "Wasserversorgung und Förderung",
          "Unterbringung"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Versorgung mit Betriebsstoffen und Verbrauchsgütern",
        "options": [
          "fa_verpflegung",
          "fa_wasserversorgung",
          "fa_versorgung_betriebsstoffe",
          "fa_unterbringung"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-100",
      "sign": "fa_warnen",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Information und Kommunikation",
          "Warnen",
          "Beleuchten",
          "Erkunden"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Warnen",
        "options": [
          "fa_information_kommunikation",
          "fa_beleuchten",
          "fa_erkunden",
          "fa_warnen"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-101",
      "sign": "fa_wasserrettung",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Einsatz von Wasserfahrzeugen",
          "Bergrettung",
          "Wasserrettung (einschließlich Tauchen)",
          "Pumpen, Lenzen, Beseitigen von Wasserschäden"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Wasserrettung (einschließlich Tauchen)",
        "options": [
          "fa_wasserrettung",
          "fa_wasserfahrzeuge",
          "fa_bergrettung",
          "fa_pumpen_lenzen"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-102",
      "sign": "fa_wasserversorgung",
      "forward": {
        "prompt": "Was bedeutet dieses Zeichen?",
        "options": [
          "Pumpen, Lenzen, Beseitigen von Wasserschäden",
          "Versorgung mit Betriebsstoffen und Verbrauchsgütern",
          "Wasserrettung (einschließlich Tauchen)",
          "Wasserversorgung und Förderung"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welches Zeichen steht für diese Bedeutung?",
        "text": "Wasserversorgung und Förderung",
        "options": [
          "fa_pumpen_lenzen",
          "fa_wasserversorgung",
          "fa_versorgung_betriebsstoffe",
          "fa_wasserrettung"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-103",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Bergung",
        "options": [
          "B",
          "BrB",
          "SB",
          "Sp"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "B",
        "options": [
          "Brückenbau",
          "Schwere Bergung",
          "Bergung",
          "Sprengen"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-104",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Brückenbau",
        "options": [
          "B",
          "BrB",
          "SB",
          "Sp"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "BrB",
        "options": [
          "Bergung",
          "Schwere Bergung",
          "Sprengen",
          "Brückenbau"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-105",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Einsatznachsorgeteam",
        "options": [
          "ESS",
          "E",
          "ENT",
          "N"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "ENT",
        "options": [
          "Einsatznachsorgeteam",
          "Einsatzstellensicherung",
          "Elektroversorgung",
          "Notversorgung und Notinstandsetzung"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-106",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Einsatzstellensicherung",
        "options": [
          "ENT",
          "E",
          "Sp",
          "ESS"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "ESS",
        "options": [
          "Einsatznachsorgeteam",
          "Einsatzstellensicherung",
          "Elektroversorgung",
          "Sprengen"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-107",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Elektroversorgung",
        "options": [
          "E",
          "ENT",
          "ESS",
          "N"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "E",
        "options": [
          "Einsatznachsorgeteam",
          "Einsatzstellensicherung",
          "Elektroversorgung",
          "Notversorgung und Notinstandsetzung"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-108",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Fachzug",
        "options": [
          "TZ",
          "FZ",
          "FK",
          "TS"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "FZ",
        "options": [
          "Technischer Zug",
          "Führung und Kommunikation",
          "Schwerer Transport",
          "Fachzug"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-109",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Führung und Kommunikation",
        "options": [
          "FZ",
          "FLgr",
          "FK",
          "E"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "FK",
        "options": [
          "Führung und Kommunikation",
          "Fachzug",
          "Feldlager",
          "Elektroversorgung"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-110",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Infrastruktur",
        "options": [
          "O",
          "N",
          "E",
          "I"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "I",
        "options": [
          "Ortung",
          "Infrastruktur",
          "Notversorgung und Notinstandsetzung",
          "Elektroversorgung"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-111",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Logistik",
        "options": [
          "Log",
          "Log-M",
          "Log-V",
          "Log-MW"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "Log",
        "options": [
          "Logistik-Materialerhaltung",
          "Logistik-Verpflegung",
          "Logistik",
          "Logistik-Materialwirtschaft"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-112",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Logistik-Materialerhaltung",
        "options": [
          "Log",
          "Log-M",
          "Log-MW",
          "Log-V"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "Log-M",
        "options": [
          "Logistik",
          "Logistik-Materialwirtschaft",
          "Logistik-Verpflegung",
          "Logistik-Materialerhaltung"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-113",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Logistik-Materialwirtschaft",
        "options": [
          "Log-M",
          "Log",
          "Log-MW",
          "Log-VG"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "Log-MW",
        "options": [
          "Logistik-Materialwirtschaft",
          "Logistik-Materialerhaltung",
          "Logistik",
          "Logistik-Verbrauchsgüterversorgung"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-114",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Logistik-Verbrauchsgüterversorgung",
        "options": [
          "Log-MW",
          "Log-V",
          "Log-M",
          "Log-VG"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "Log-VG",
        "options": [
          "Logistik-Materialwirtschaft",
          "Logistik-Verbrauchsgüterversorgung",
          "Logistik-Verpflegung",
          "Logistik-Materialerhaltung"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-115",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Logistik-Verpflegung",
        "options": [
          "Log-V",
          "Log-VG",
          "Log",
          "Log-M"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "Log-V",
        "options": [
          "Logistik-Verbrauchsgüterversorgung",
          "Logistik",
          "Logistik-Verpflegung",
          "Logistik-Materialerhaltung"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-116",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Mobiler Hochwasserpegel",
        "options": [
          "W",
          "MHP",
          "WP",
          "TW"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "MHP",
        "options": [
          "Wassergefahren",
          "Wasserschaden/Pumpen",
          "Trinkwasserversorgung",
          "Mobiler Hochwasserpegel"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-117",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Notversorgung und Notinstandsetzung",
        "options": [
          "O",
          "I",
          "N",
          "E"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "N",
        "options": [
          "Notversorgung und Notinstandsetzung",
          "Ortung",
          "Infrastruktur",
          "Elektroversorgung"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-118",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Ortung",
        "options": [
          "I",
          "N",
          "B",
          "O"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "O",
        "options": [
          "Infrastruktur",
          "Ortung",
          "Notversorgung und Notinstandsetzung",
          "Bergung"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-119",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Ölschaden",
        "options": [
          "Öl",
          "O",
          "W",
          "WP"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "Öl",
        "options": [
          "Ortung",
          "Wassergefahren",
          "Ölschaden",
          "Wasserschaden/Pumpen"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-120",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Räumen",
        "options": [
          "B",
          "R",
          "Sp",
          "SB"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "R",
        "options": [
          "Bergung",
          "Sprengen",
          "Schwere Bergung",
          "Räumen"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-121",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Schnell-Einsatz-Einheit-Bergung-Ausland",
        "options": [
          "SEEWA",
          "SEElift",
          "SEEBA",
          "SB"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "SEEBA",
        "options": [
          "Schnell-Einsatz-Einheit-Bergung-Ausland",
          "Schnell-Einsatz-Einheit-Wasser-Ausland",
          "Schnell-Einsatz-Einheit für Logistikabwicklung im Lufttransportfall",
          "Schwere Bergung"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-122",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Schnell-Einsatz-Einheit für Logistikabwicklung im Lufttransportfall",
        "options": [
          "SEEBA",
          "SEEWA",
          "TS",
          "SEElift"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "SEElift",
        "options": [
          "Schnell-Einsatz-Einheit-Bergung-Ausland",
          "Schnell-Einsatz-Einheit für Logistikabwicklung im Lufttransportfall",
          "Schnell-Einsatz-Einheit-Wasser-Ausland",
          "Schwerer Transport"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-123",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Schnell-Einsatz-Einheit-Wasser-Ausland",
        "options": [
          "SEEWA",
          "SEEBA",
          "SEElift",
          "WP"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "SEEWA",
        "options": [
          "Schnell-Einsatz-Einheit-Bergung-Ausland",
          "Schnell-Einsatz-Einheit für Logistikabwicklung im Lufttransportfall",
          "Schnell-Einsatz-Einheit-Wasser-Ausland",
          "Wasserschaden/Pumpen"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-124",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Schwere Bergung",
        "options": [
          "B",
          "SB",
          "Sp",
          "SEEBA"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "SB",
        "options": [
          "Bergung",
          "Sprengen",
          "Schnell-Einsatz-Einheit-Bergung-Ausland",
          "Schwere Bergung"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-125",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Schwerer Transport",
        "options": [
          "TZ",
          "TW",
          "TS",
          "FZ"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "TS",
        "options": [
          "Schwerer Transport",
          "Technischer Zug",
          "Trinkwasserversorgung",
          "Fachzug"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-126",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Sprengen",
        "options": [
          "R",
          "SB",
          "B",
          "Sp"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "Sp",
        "options": [
          "Räumen",
          "Sprengen",
          "Schwere Bergung",
          "Bergung"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-127",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "System Bereitstellungsraum 500",
        "options": [
          "SysBR",
          "SB",
          "TS",
          "SEEBA"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "SysBR",
        "options": [
          "Schwere Bergung",
          "Schwerer Transport",
          "System Bereitstellungsraum 500",
          "Schnell-Einsatz-Einheit-Bergung-Ausland"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-128",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Technischer Zug",
        "options": [
          "FZ",
          "TZ",
          "TS",
          "TW"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "TZ",
        "options": [
          "Fachzug",
          "Schwerer Transport",
          "Trinkwasserversorgung",
          "Technischer Zug"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-129",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Trinkwasserversorgung",
        "options": [
          "TS",
          "WP",
          "TW",
          "W"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "TW",
        "options": [
          "Trinkwasserversorgung",
          "Schwerer Transport",
          "Wasserschaden/Pumpen",
          "Wassergefahren"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-130",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Unbemannte Luftfahrtsysteme",
        "options": [
          "FLgr",
          "FK",
          "FZ",
          "UL"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "UL",
        "options": [
          "Feldlager",
          "Unbemannte Luftfahrtsysteme",
          "Führung und Kommunikation",
          "Fachzug"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-131",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Feldlager",
        "options": [
          "FLgr",
          "FZ",
          "FK",
          "Log"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "FLgr",
        "options": [
          "Fachzug",
          "Führung und Kommunikation",
          "Feldlager",
          "Logistik"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-132",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Wassergefahren",
        "options": [
          "WP",
          "W",
          "TW",
          "Öl"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "W",
        "options": [
          "Wasserschaden/Pumpen",
          "Trinkwasserversorgung",
          "Ölschaden",
          "Wassergefahren"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-133",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Fachaufgabe?",
        "text": "Wasserschaden/Pumpen",
        "options": [
          "W",
          "TW",
          "WP",
          "MHP"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Welche Fachaufgabe hat diese Abkürzung?",
        "text": "WP",
        "options": [
          "Wasserschaden/Pumpen",
          "Wassergefahren",
          "Trinkwasserversorgung",
          "Mobiler Hochwasserpegel"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-134",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Ausbildungsbeauftragte/r",
        "options": [
          "AB",
          "BA",
          "AGT",
          "BÖ"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "AB",
        "options": [
          "Bereichsausbilder/in",
          "Atemschutzgeräteträger/in",
          "Ausbildungsbeauftragte/r",
          "Beauftragte/r für Öffentlichkeitsarbeit"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-135",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Atemschutzgeräteträger/in",
        "options": [
          "AB",
          "AGT",
          "BÖ",
          "SanHe"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "AGT",
        "options": [
          "Ausbildungsbeauftragte/r",
          "Beauftragte/r für Öffentlichkeitsarbeit",
          "Sanitätshelfer/in",
          "Atemschutzgeräteträger/in"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-136",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Bediener/in",
        "options": [
          "Ko",
          "Masch",
          "Bed",
          "SprFu"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "Bed",
        "options": [
          "Bediener/in",
          "Koch/Köchin",
          "Maschinist/in",
          "Sprechfunker/in"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-137",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Beauftragte/r für Öffentlichkeitsarbeit",
        "options": [
          "AB",
          "OJB",
          "VwB",
          "BÖ"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "BÖ",
        "options": [
          "Ausbildungsbeauftragte/r",
          "Beauftragte/r für Öffentlichkeitsarbeit",
          "Ortsjugendbeauftragte/r",
          "Verwaltungsbeauftragte/r"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-138",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Befähigte Person",
        "options": [
          "BP",
          "BA",
          "AB",
          "Bed"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "BP",
        "options": [
          "Bereichsausbilder/in",
          "Ausbildungsbeauftragte/r",
          "Befähigte Person",
          "Bediener/in"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-139",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Bereichsausbilder/in",
        "options": [
          "AB",
          "BA",
          "OJB",
          "BP"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "BA",
        "options": [
          "Ausbildungsbeauftragte/r",
          "Ortsjugendbeauftragte/r",
          "Befähigte Person",
          "Bereichsausbilder/in"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-140",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Bootsführer/in",
        "options": [
          "FmFü",
          "LkrFü",
          "BoFü",
          "SprFu"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "BoFü",
        "options": [
          "Bootsführer/in",
          "Fernmeldeführer/in",
          "Ladekranführer/in",
          "Sprechfunker/in"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-141",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Fachberater/in",
        "options": [
          "TeBe",
          "VerP",
          "SpBe",
          "FaBe"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "FaBe",
        "options": [
          "Technische/r Berater/in",
          "Fachberater/in",
          "Verbindungsperson",
          "Sprengberechtigte/r"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-142",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Führungsgehilfe/gehilfin",
        "options": [
          "FüGeh",
          "FmFü",
          "LogFü",
          "NwFü"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "FüGeh",
        "options": [
          "Fernmeldeführer/in",
          "Logistikführer/in",
          "Führungsgehilfe/gehilfin",
          "Nachweisführer/in"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-143",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Fernmeldeführer/in",
        "options": [
          "FüGeh",
          "FmFü",
          "SprFu",
          "LdF"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "FmFü",
        "options": [
          "Führungsgehilfe/gehilfin",
          "Sprechfunker/in",
          "Leiter/in des Fernmeldebetriebs",
          "Fernmeldeführer/in"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-144",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Koch/Köchin",
        "options": [
          "Bed",
          "Masch",
          "Ko",
          "SanHe"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "Ko",
        "options": [
          "Koch/Köchin",
          "Bediener/in",
          "Maschinist/in",
          "Sanitätshelfer/in"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-145",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Ladekranführer/in",
        "options": [
          "BoFü",
          "Masch",
          "LdF",
          "LkrFü"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "LkrFü",
        "options": [
          "Bootsführer/in",
          "Ladekranführer/in",
          "Maschinist/in",
          "Leiter/in des Fernmeldebetriebs"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-146",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Leiter/in des Fernmeldebetriebs",
        "options": [
          "LdF",
          "FmFü",
          "Ltr",
          "SprFu"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "LdF",
        "options": [
          "Fernmeldeführer/in",
          "Leiter/in",
          "Leiter/in des Fernmeldebetriebs",
          "Sprechfunker/in"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-147",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Leiter/in",
        "options": [
          "LdF",
          "Ltr",
          "SGL",
          "LogFü"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "Ltr",
        "options": [
          "Leiter/in des Fernmeldebetriebs",
          "Sachgebietsleiter/in",
          "Logistikführer/in",
          "Leiter/in"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-148",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Logistikführer/in",
        "options": [
          "LkrFü",
          "FmFü",
          "LogFü",
          "LdF"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "LogFü",
        "options": [
          "Logistikführer/in",
          "Ladekranführer/in",
          "Fernmeldeführer/in",
          "Leiter/in des Fernmeldebetriebs"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-149",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Maschinist/in",
        "options": [
          "Ko",
          "Bed",
          "SM",
          "Masch"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "Masch",
        "options": [
          "Koch/Köchin",
          "Maschinist/in",
          "Bediener/in",
          "Schirrmeister/in"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-150",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Ortsbeauftragte/r",
        "options": [
          "OB",
          "OJB",
          "stv. OB",
          "VwB"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "OB",
        "options": [
          "Ortsjugendbeauftragte/r",
          "stellvertretende/r Ortsbeauftragte/r",
          "Ortsbeauftragte/r",
          "Verwaltungsbeauftragte/r"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-151",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Ortsjugendbeauftragte/r",
        "options": [
          "OB",
          "OJB",
          "AB",
          "BÖ"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "OJB",
        "options": [
          "Ortsbeauftragte/r",
          "Ausbildungsbeauftragte/r",
          "Beauftragte/r für Öffentlichkeitsarbeit",
          "Ortsjugendbeauftragte/r"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-152",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Nachweisführer/in",
        "options": [
          "FüGeh",
          "SprFu",
          "NwFü",
          "LogFü"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "NwFü",
        "options": [
          "Nachweisführer/in",
          "Führungsgehilfe/gehilfin",
          "Sprechfunker/in",
          "Logistikführer/in"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-153",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Sachgebietsleiter/in",
        "options": [
          "Ltr",
          "LdF",
          "VwB",
          "SGL"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "SGL",
        "options": [
          "Leiter/in",
          "Sachgebietsleiter/in",
          "Leiter/in des Fernmeldebetriebs",
          "Verwaltungsbeauftragte/r"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-154",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Sanitätshelfer/in",
        "options": [
          "SanHe",
          "Ko",
          "Bed",
          "SM"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "SanHe",
        "options": [
          "Koch/Köchin",
          "Bediener/in",
          "Sanitätshelfer/in",
          "Schirrmeister/in"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-155",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Schirrmeister/in",
        "options": [
          "Masch",
          "SM",
          "Ko",
          "SanHe"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "SM",
        "options": [
          "Maschinist/in",
          "Koch/Köchin",
          "Sanitätshelfer/in",
          "Schirrmeister/in"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-156",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Sprechfunker/in",
        "options": [
          "FmFü",
          "LdF",
          "SprFu",
          "Bed"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "SprFu",
        "options": [
          "Sprechfunker/in",
          "Fernmeldeführer/in",
          "Leiter/in des Fernmeldebetriebs",
          "Bediener/in"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-157",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Sprengberechtigte/r",
        "options": [
          "FaBe",
          "TeBe",
          "SM",
          "SpBe"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "SpBe",
        "options": [
          "Fachberater/in",
          "Sprengberechtigte/r",
          "Technische/r Berater/in",
          "Schirrmeister/in"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-158",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "stellvertretende/r Ortsbeauftragte/r",
        "options": [
          "stv. OB",
          "OB",
          "OJB",
          "AB"
        ],
        "correctIndex": 0
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "stv. OB",
        "options": [
          "Ortsbeauftragte/r",
          "Ortsjugendbeauftragte/r",
          "stellvertretende/r Ortsbeauftragte/r",
          "Ausbildungsbeauftragte/r"
        ],
        "correctIndex": 2
      }
    },
    {
      "nr": "2-159",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Technische/r Berater/in",
        "options": [
          "FaBe",
          "TeBe",
          "VerP",
          "SpBe"
        ],
        "correctIndex": 1
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "TeBe",
        "options": [
          "Fachberater/in",
          "Verbindungsperson",
          "Sprengberechtigte/r",
          "Technische/r Berater/in"
        ],
        "correctIndex": 3
      }
    },
    {
      "nr": "2-160",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Verbindungsperson",
        "options": [
          "FaBe",
          "TeBe",
          "VerP",
          "VwB"
        ],
        "correctIndex": 2
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "VerP",
        "options": [
          "Verbindungsperson",
          "Fachberater/in",
          "Technische/r Berater/in",
          "Verwaltungsbeauftragte/r"
        ],
        "correctIndex": 0
      }
    },
    {
      "nr": "2-161",
      "forward": {
        "prompt": "Welche Abkürzung verwendet das THW für diese Funktion?",
        "text": "Verwaltungsbeauftragte/r",
        "options": [
          "AB",
          "BÖ",
          "OJB",
          "VwB"
        ],
        "correctIndex": 3
      },
      "reverse": {
        "prompt": "Was bedeutet diese Funktionen Abkürzung?",
        "text": "VwB",
        "options": [
          "Ausbildungsbeauftragte/r",
          "Verwaltungsbeauftragte/r",
          "Beauftragte/r für Öffentlichkeitsarbeit",
          "Ortsjugendbeauftragte/r"
        ],
        "correctIndex": 1
      }
    },
    {
      "nr": "2-162",
      "sign": "org_fw",
      "example": true,
      "text": "Beispiel einer taktischen Formation der Feuerwehr"
    },
    {
      "nr": "2-163",
      "sign": "bsp_zugbefehlsstelle_tz",
      "example": true,
      "text": "Beispiel einer Zugbefehlsstelle eines Technischen Zuges des Technischen Hilfswerks"
    },
    {
      "nr": "2-164",
      "sign": "org_hiorg",
      "example": true,
      "text": "Beispiel einer Führungsperson des Deutschen Roten Kreuzes"
    },
    {
      "nr": "2-165",
      "sign": "bsp_fz_wasser_bpol",
      "example": true,
      "text": "Beispiel eines wassergebundenen Fahrzeugs der Bundespolizei"
    },
    {
      "nr": "2-166",
      "sign": "org_fuehrung",
      "example": true,
      "text": "Beispiel eine Führungsstelle der Bundeswehr"
    },
    {
      "nr": "2-167",
      "sign": "org_sonstige",
      "example": true,
      "text": "Beispiel eines Landratsamt als Sonstige Einrichtung der Gefahrenabwehr"
    },
    {
      "nr": "2-168",
      "sign": "bsp_versorgungsstelle_verpflegung",
      "example": true,
      "text": "Beispiel einer Versorgungsstelle Verpflegung als Teil der Führungsorganisation"
    },
    {
      "nr": "2-169",
      "sign": "bsp_versorgungsstelle_materialerhaltung",
      "example": true,
      "text": "Beispiel einer Versorgungsstelle Materialerhaltung"
    },
    {
      "nr": "2-170",
      "sign": "bsp_gliederung_logistik_drk",
      "example": true,
      "text": "Beispiel einer Einheit der Logistik des Deutschen Roten Kreuzes"
    },
    {
      "nr": "2-171",
      "sign": "bsp_hoehenrettungsgruppe_fw",
      "example": true,
      "text": "Beispiel einer Höhenrettungsgruppe der Feuerwehr (Invertzeichen)"
    },
    {
      "nr": "2-172",
      "sign": "bsp_gkw_thw_invert",
      "example": true,
      "text": "Beispiel eines Gerätekraftwagens des Technischen Hilfswerks (Invertzeichen)"
    },
    {
      "nr": "2-173",
      "sign": "bsp_bergungsgruppe_thw_invert",
      "example": true,
      "text": "Beispiel einer Bergungsgruppe des Technischen Hilfswerks (Invertzeichen)"
    },
    {
      "nr": "2-174",
      "sign": "pers_el",
      "example": true,
      "text": "Beispiel einer Einsatzleiter/in der Feuerwehr"
    },
    {
      "nr": "2-175",
      "sign": "pers_orgl",
      "example": true,
      "text": "Beispiel eines Organisatorischen Leiters/in des Arbeiter-Samariter-Bundes"
    },
    {
      "nr": "2-176",
      "sign": "pers_sgl",
      "example": true,
      "text": "Beispiel eines Sachgebietsleiter/in des THW"
    },
    {
      "nr": "2-177",
      "sign": "bsp_zugfuehrer_fachzug_logistik",
      "example": true,
      "text": "Beispiel eines Zugführers des Fachzuges Logistik des THW"
    },
    {
      "nr": "2-178",
      "sign": "bsp_massnahme_retten_hoehen_tiefen",
      "example": true,
      "text": "Beispiel einer Maßnahme Retten aus Höhen u. Tiefen"
    },
    {
      "nr": "2-179",
      "sign": "bsp_trupp_verpflegung_mhd",
      "example": true,
      "text": "Beispiel eines Verpflegungstrupps des Malteser Hilfsdienstes"
    },
    {
      "nr": "2-180",
      "sign": "bsp_massnahme_zeltbau",
      "example": true,
      "text": "Beispiel einer Maßnahme Zeltbau"
    },
    {
      "nr": "2-181",
      "sign": "bsp_anhaenger_zelte",
      "example": true,
      "text": "Beispiel eines Anhängers mit Zelten"
    },
    {
      "nr": "2-182",
      "sign": "bsp_brauchwasserstelle",
      "example": true,
      "text": "Beispiel einer Brauchwasserstelle"
    },
    {
      "nr": "2-183",
      "sign": "bsp_fahrzeug_trinkwasser",
      "example": true,
      "text": "Beispiel eines Fahrzeugs mit Trinkwasser"
    },
    {
      "nr": "2-184",
      "sign": "pers_tebe",
      "example": true,
      "text": "Beispiel eines Baufachberaters des THW"
    },
    {
      "nr": "2-185",
      "sign": "pers_verp",
      "example": true,
      "text": "Beispiel einer Verbindungsperson der Polizei"
    },
    {
      "nr": "2-186",
      "sign": "bsp_meldekopf",
      "example": true,
      "text": "Beispiel eines Meldekopfs als Teil der Führungsorganisation"
    },
    {
      "nr": "2-187",
      "sign": "bsp_leitstelle_fw",
      "example": true,
      "text": "Beispiel einer ortsfesten Leitstelle der Feuerwehr"
    },
    {
      "nr": "2-188",
      "sign": "bsp_stelle_entsorgung",
      "example": true,
      "text": "Beispiel einer Entsorgungsstelle"
    },
    {
      "nr": "2-189",
      "sign": "bsp_krankenhaus",
      "example": true,
      "text": "Beispiel eines Krankenhauses"
    },
    {
      "nr": "2-190",
      "sign": "bsp_fz_nef",
      "example": true,
      "text": "Beispiel eines Notarzteinsatzfahrzeugs"
    },
    {
      "nr": "2-191",
      "sign": "bsp_seg_asb_a_stadt",
      "example": true,
      "text": "Beispiel einer Schnellen Einsatzgruppe des Arbeiter-Samariter-Bundes aus A-STADT"
    }
  ]
});
