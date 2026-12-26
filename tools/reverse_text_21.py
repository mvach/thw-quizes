#!/usr/bin/env python3
"""kap21.js: reverse-Bloecke fuer alle Textfragen + prompts.text.reverse ergaenzen."""

P = '/home/matthias/workspace/thw/page/kategorien/kap21.js'
txt = open(P).read()

# Tippfehler korrigieren
txt = txt.replace('Welche Größenordnungen gitb es?', 'Welche Größenordnungen gibt es?')
txt = txt.replace('Welche Verwaltungsstufen gitb es?', 'Welche Verwaltungsstufen gibt es?')

# Kategorie-Titel fuer die Rueckrichtung von Textfragen
txt = txt.replace(
    '''    "text": {
      "forward": "Was ist hier richtig?"
    }''',
    '''    "text": {
      "forward": "Was ist hier richtig?",
      "reverse": "Welcher Begriff passt dazu?"
    }''')

REVERSE = {
    '2.1-9': ('"text": "Kleinste taktische Einheit",\n      "options": [\n        "Staffel",\n        "Trupp",\n        "Gruppe",\n        "Zug"\n      ],\n      "correctIndex": 1'),
    '2.1-10': ('"text": "Größenordnung zwischen Gruppe und Verband Stufe I",\n      "options": [\n        "Trupp",\n        "Staffel",\n        "Zug",\n        "Verband Stufe I"\n      ],\n      "correctIndex": 2'),
    '2.1-11': ('"text": "Drei",\n      "options": [\n        "Verbandsstufen",\n        "Größenordnungen",\n        "Verwaltungsstufen",\n        "Teile der Stärkeangabe"\n      ],\n      "correctIndex": 0'),
    '2.1-13': ('"text": "Vier durch Schrägstriche getrennte Teile",\n      "options": [\n        "Stärkeangabe einer Einheit/Teileinheit",\n        "Verbandsstufen",\n        "Verwaltungsstufen",\n        "Größenordnungen"\n      ],\n      "correctIndex": 0'),
    '2.1-14': ('"text": "Die Gesamtstärke",\n      "options": [\n        "Die erste Zahl der Stärkeangabe",\n        "Die zweite Zahl der Stärkeangabe",\n        "Die dritte Zahl der Stärkeangabe",\n        "Die letzte Zahl der Stärkeangabe"\n      ],\n      "correctIndex": 3'),
    '2.1-15': ('"text": "Sie wird gesprochen, aber nicht geschrieben",\n      "options": [\n        "Die Null in der Stärkeangabe",\n        "Die letzte Zahl der Stärkeangabe",\n        "Der Schrägstrich",\n        "Die Gesamtstärke"\n      ],\n      "correctIndex": 0'),
    '2.1-16': ('"text": "Verbandsführer/innen, Zugführer/innen, Sachgebietsleiter/innen, Ärzte/Ärztinnen",\n      "options": [\n        "1. Zahl der Stärkeangabe: Einheitsführer/innen",\n        "2. Zahl der Stärkeangabe: Unterführer/innen",\n        "3. Zahl der Stärkeangabe: Mannschaft",\n        "Die Gesamtstärke"\n      ],\n      "correctIndex": 0'),
    '2.1-17': ('"text": "Zugtruppführer/in, Gruppenführer/in, Staffelführer/in, Truppführer/in",\n      "options": [\n        "1. Zahl der Stärkeangabe: Einheitsführer/innen",\n        "2. Zahl der Stärkeangabe: Unterführer/innen",\n        "3. Zahl der Stärkeangabe: Mannschaft",\n        "Die Gesamtstärke"\n      ],\n      "correctIndex": 1'),
    '2.1-18': ('"text": "Helfer/in, Truppführer/in unselbstständiger FW-Trupps, Truppmänner",\n      "options": [\n        "1. Zahl der Stärkeangabe: Einheitsführer/innen",\n        "2. Zahl der Stärkeangabe: Unterführer/innen",\n        "3. Zahl der Stärkeangabe: Mannschaft",\n        "Die Gesamtstärke"\n      ],\n      "correctIndex": 2'),
    '2.1-20': ('"text": "Trupp, Staffel, Gruppe, Zug, Verband Stufe I–III",\n      "options": [\n        "Größenordnungen",\n        "Verwaltungsstufen",\n        "Grundzeichen",\n        "Stärkeangaben"\n      ],\n      "correctIndex": 0'),
    '2.1-21': ('"text": "Gemeinde/kreisangehörige Stadt, (Land-)Kreis/kreisfreie Stadt, Bezirk, Bundesland/Freistaat, Bundesrepublik Deutschland, Europäische Union",\n      "options": [\n        "Größenordnungen",\n        "Verwaltungsstufen",\n        "Grundzeichen",\n        "Stärkeangaben"\n      ],\n      "correctIndex": 1'),
    '2.1-27': ('"text": "Unter dem Taktischen Zeichen",\n      "options": [\n        "Herkunft und Name",\n        "Größenordnung",\n        "Organisationszugehörigkeit",\n        "Fachaufgabe"\n      ],\n      "correctIndex": 0'),
}

import re
ok = 0
for nr, rev in REVERSE.items():
    pat = re.compile(
        r'("nr": "' + re.escape(nr) + r'"[\s\S]*?"correctIndex": \d+)\n(\s*)\},')
    def repl(m):
        return m.group(1) + ',\n      "reverse": {\n      ' + rev + '\n    },'
    txt, n = pat.subn(repl, txt, count=1)
    if n != 1:
        print(f'FEHLER bei {nr}')
    else:
        ok += 1

open(P, 'w').write(txt)
print(f'{ok}/12 reverse-Bloecke gesetzt')
