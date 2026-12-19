// Kategorie: 2.1 Informationen außerhalb des Zeichens (S. 14–22)
CATEGORIES_DATA.push({
  "id": "kap21",
  "name": "2.1 Informationen außerhalb des Zeichens (S. 14–22)",
  "icon": "📋",
  "page": 14,
  "description": "2.1.1 Größenordnung/Stärke (S. 15–19), 2.1.2 Herkunft/Name/Richtungsangaben (S. 20–22)",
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
      "nr": "2.1-1",
      "sign": "groesse_trupp",
      "options": [
        "Zug",
        "Trupp",
        "Gruppe",
        "Verband"
      ],
      "correctIndex": 1
    },
    {
      "nr": "2.1-2",
      "sign": "groesse_staffel",
      "options": [
        "Zug",
        "Trupp",
        "Staffel",
        "Gruppe"
      ],
      "correctIndex": 2
    },
    {
      "nr": "2.1-3",
      "sign": "groesse_gruppe",
      "options": [
        "Gruppe",
        "Zug",
        "Trupp",
        "Verband Stufe I"
      ],
      "correctIndex": 0
    },
    {
      "nr": "2.1-4",
      "sign": "groesse_zug",
      "options": [
        "Zug",
        "Trupp",
        "Verband Stufe II",
        "Gruppe"
      ],
      "correctIndex": 0
    },
    {
      "nr": "2.1-5",
      "sign": "groesse_vbd1",
      "options": [
        "Gruppe",
        "Verband Stufe I",
        "Zug",
        "Verband Stufe II"
      ],
      "correctIndex": 1
    },
    {
      "nr": "2.1-6",
      "sign": "groesse_vbd2",
      "options": [
        "Verband Stufe II",
        "Zug",
        "Verband Stufe III",
        "Verband Stufe I"
      ],
      "correctIndex": 0
    },
    {
      "nr": "2.1-7",
      "sign": "groesse_vbd3",
      "options": [
        "Verband Stufe II",
        "Verband Stufe III",
        "Zug",
        "Verband Stufe I"
      ],
      "correctIndex": 1
    },
    {
      "nr": "2.1-8",
      "sign": "staerke_beispiel",
      "options": [
        "Stärke: 1/1/2 ohne Gesamt",
        "Keine Stärkeangabe",
        "Stärke: 4 gesamt / 2 / 1 / 1",
        "Stärke: 1 Einheitsführer / 1 Unterführer / 2 Mannschaft / 4 gesamt"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.1-9",
      "text": "Trupp",
      "options": [
        "Größte Einheit",
        "Führt einen Bezirk",
        "Führt einen Zug",
        "Kleinste taktische Einheit"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.1-10",
      "text": "Zug",
      "options": [
        "Keine Größenordnung",
        "Größenordnung zwischen Gruppe und Verband Stufe I",
        "Höchste Größenordnung",
        "Kleinste Einheit"
      ],
      "correctIndex": 1
    },
    {
      "nr": "2.1-11",
      "text": "Verband Stufe I",
      "options": [
        "Erste von drei Verbandsstufen (I, II, III)",
        "Kleinste taktische Einheit",
        "Höchste Stufe im System",
        "Keine eigene Stufe"
      ],
      "correctIndex": 0
    },
    {
      "nr": "2.1-12",
      "text": "Verband Stufe II",
      "options": [
        "Entspricht der Stufe I",
        "Kleinste taktische Einheit",
        "Zweite von drei Verbandsstufen (I, II, III)",
        "Höchste Stufe im System"
      ],
      "correctIndex": 2
    },
    {
      "nr": "2.1-13",
      "text": "In wie viele Teile wird die Stärke einer Einheit/Teileinheit angegeben?",
      "options": [
        "Fünf Teile",
        "Zwei Teile (Führung und Mannschaft)",
        "Drei Teile (Führung, Unterführer, Mannschaft)",
        "Vier durch Schrägstriche getrennte Teile"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.1-14",
      "text": "Was gibt die letzte Zahl der Stärkeangabe an?",
      "options": [
        "Das Alter der Einheit",
        "Die Gesamtstärke – sie wird einfach unterstrichen",
        "Die Zahl der Unterführer",
        "Die Zahl der Fahrzeuge"
      ],
      "correctIndex": 1
    },
    {
      "nr": "2.1-15",
      "text": "Stärkeangabe „-/2/7/9“: Wie wird die Null behandelt?",
      "options": [
        "Sie wird gesprochen, aber nicht geschrieben",
        "Sie entfällt komplett",
        "Sie wird geschrieben und gesprochen",
        "Sie wird als „0“ geschrieben"
      ],
      "correctIndex": 0
    },
    {
      "nr": "2.1-16",
      "text": "Wer zählt zu den Einheitsführer/innen (1. Zahl der Stärke)?",
      "options": [
        "Alle Helfer/in der Einheit",
        "Gruppenführer/innen und Truppführer/innen",
        "Verbandsführer/innen, Zugführer/innen, Sachgebietsleiter/innen, Ärzte/Ärztinnen",
        "Nur Ortsbeauftragte/r"
      ],
      "correctIndex": 2
    },
    {
      "nr": "2.1-17",
      "text": "Wer zählt zu den Unterführer/innen (2. Zahl der Stärke)?",
      "options": [
        "Alle Helfer/in ohne Führungsfunktion",
        "Sachgebietsleiter/in und Ärzte/Ärztinnen",
        "Zugtruppführer/in, Gruppenführer/in, Staffelführer/in, Truppführer/in",
        "Verbandsführer/in"
      ],
      "correctIndex": 2
    },
    {
      "nr": "2.1-18",
      "text": "Wer zählt zur Mannschaft (3. Zahl der Stärke)?",
      "options": [
        "Nur Sachgebietsleiter/in",
        "Ärzte/Ärztinnen und Sanitäter/in",
        "Nur Zugführer/in",
        "Helfer/in, Truppführer/in unselbstständiger FW-Trupps, Truppmänner"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.1-19",
      "text": "Welche beiden Spalten stellt Tab. 2 (S. 18) nebeneinander?",
      "options": [
        "Farbe und Form des Zeichens",
        "Größenordnung und Stärke – identische Begriffe",
        "Größenordnung und Verwaltungsstufen – zwei getrennte Listen, nicht 1:1 vergleichbar",
        "Verwaltungsstufe und taktische Zeit"
      ],
      "correctIndex": 2
    },
    {
      "nr": "2.1-20",
      "text": "Welche Größenordnungen nennt Tab. 2 (S. 18)?",
      "options": [
        "Trupp, Gruppe, Zug, Verband Stufe I",
        "Gemeinde, Kreis, Bezirk, Bundesland, BRD, EU",
        "Staffel, Zug, Verband, Armee",
        "Trupp, Staffel, Gruppe, Zug, Verband Stufe I–III"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.1-21",
      "text": "Welche Verwaltungsstufen nennt Tab. 2 (S. 18)?",
      "options": [
        "A, B, C, D, E",
        "Gemeinde/kreisangehörige Stadt, (Land-)Kreis/kreisfreie Stadt, Bezirk, Bundesland/Freistaat, Bundesrepublik Deutschland, Europäische Union",
        "Trupp, Staffel, Gruppe, Zug, Verband Stufe I–III",
        "Ortsverband, Regionalstelle, Landesverband, Bund"
      ],
      "correctIndex": 1
    },
    {
      "nr": "2.1-22",
      "sign": "richtung",
      "options": [
        "Richtung / gerichtete Bewegung / Verbindung",
        "Endpunkt einer Bewegung",
        "Sammeln",
        "Ausgangspunkt einer Bewegung"
      ],
      "correctIndex": 0
    },
    {
      "nr": "2.1-23",
      "sign": "ausgangspunkt",
      "options": [
        "Sammeln",
        "Endpunkt einer Bewegung",
        "Ausgangspunkt einer Bewegung",
        "Richtung"
      ],
      "correctIndex": 2
    },
    {
      "nr": "2.1-24",
      "sign": "endpunkt",
      "options": [
        "Richtung",
        "Sammeln",
        "Ausgangspunkt",
        "Endpunkt einer Bewegung"
      ],
      "correctIndex": 3
    },
    {
      "nr": "2.1-25",
      "sign": "zwei_richtungen",
      "options": [
        "Bewegung in zwei Richtungen",
        "Sammeln",
        "Verbindung",
        "Richtung"
      ],
      "correctIndex": 0
    },
    {
      "nr": "2.1-26",
      "sign": "sammeln",
      "options": [
        "Sammeln",
        "Richtung",
        "Maßnahme",
        "Gefahr"
      ],
      "correctIndex": 0
    },
    {
      "nr": "2.1-27",
      "text": "Herkunft/Name wird notiert",
      "options": [
        "Neben dem Zeichen links",
        "Unter dem Taktischen Zeichen",
        "Innerhalb rechts im Zeichen",
        "Über dem Taktischen Zeichen"
      ],
      "correctIndex": 1
    }
  ]
});
