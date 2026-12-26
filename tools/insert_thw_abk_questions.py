#!/usr/bin/env python3
"""Fuegt die 31 THW-Abkuerzungs-Fragen (Tab. 6, Kap. 2.2.2.1, S. 34-36) in
kap22.js ein: Fachaufgabe zeigen -> Abkuerzung (Darstellung) waehlen.

- Einfuegen NACH Frage 2.2-47 (also direkt nach dem Tab.-5-Block),
  neue Fragen bekommen die Nummern 2.2-48 .. 2.2-78 in Script-Reihenfolge.
- Bestehende Fragen 2.2-48 .. 2.2-100 werden um 31 nach hinten geschoben
  (2.2-79 .. 2.2-131).
- Kein reverse-Block: die Gegenrichtung (Abkuerzung -> Fachaufgabe) decken
  die bereits vorhandenen Abkuerzungsfragen am Kapitelende ab.
- Kanonische Namen (Regel 1): SEEBA/SEEWA/WP-Vorkommen in bestehenden
  Fragen werden vor dem Einfuegen auf die Schreibweise der Tab. 6 gebracht.
"""
import json
import os
import re

PATH = '/home/matthias/workspace/thw/page/kategorien/kap22.js'

# (Fachaufgabe kanonisch laut Tab. 6, Abkuerzung, [3 Distraktor-Abkuerzungen])
ROWS = [
    ('Bergung', 'B', ['BrB', 'SB', 'Sp']),
    ('Brückenbau', 'BrB', ['B', 'SB', 'Sp']),
    ('Einsatznachsorgeteam', 'ENT', ['ESS', 'E', 'N']),
    ('Einsatzstellensicherung', 'ESS', ['ENT', 'E', 'Sp']),
    ('Elektroversorgung', 'E', ['ENT', 'ESS', 'N']),
    ('Fachzug', 'FZ', ['TZ', 'FK', 'TS']),
    ('Führung und Kommunikation', 'FK', ['FZ', 'FLgr', 'E']),
    ('Infrastruktur', 'I', ['O', 'N', 'E']),
    ('Logistik', 'Log', ['Log-M', 'Log-V', 'Log-MW']),
    ('Logistik-Materialerhaltung', 'Log-M', ['Log', 'Log-MW', 'Log-V']),
    ('Logistik-Materialwirtschaft', 'Log-MW', ['Log-M', 'Log', 'Log-VG']),
    ('Logistik-Verbrauchsgüterversorgung', 'Log-VG', ['Log-MW', 'Log-V', 'Log-M']),
    ('Logistik-Verpflegung', 'Log-V', ['Log-VG', 'Log', 'Log-M']),
    ('Mobiler Hochwasserpegel', 'MHP', ['W', 'WP', 'TW']),
    ('Notversorgung und Notinstandsetzung', 'N', ['O', 'I', 'E']),
    ('Ortung', 'O', ['I', 'N', 'B']),
    ('Ölschaden', 'Öl', ['O', 'W', 'WP']),
    ('Räumen', 'R', ['B', 'Sp', 'SB']),
    ('Schnell-Einsatz-Einheit-Bergung-Ausland', 'SEEBA', ['SEEWA', 'SEElift', 'SB']),
    ('Schnell-Einsatz-Einheit für Logistikabwicklung im Lufttransportfall', 'SEElift', ['SEEBA', 'SEEWA', 'TS']),
    ('Schnell-Einsatz-Einheit-Wasser-Ausland', 'SEEWA', ['SEEBA', 'SEElift', 'WP']),
    ('Schwere Bergung', 'SB', ['B', 'Sp', 'SEEBA']),
    ('Schwerer Transport', 'TS', ['TZ', 'TW', 'FZ']),
    ('Sprengen', 'Sp', ['R', 'SB', 'B']),
    ('System Bereitstellungsraum 500', 'SysBR', ['SB', 'TS', 'SEEBA']),
    ('Technischer Zug', 'TZ', ['FZ', 'TS', 'TW']),
    ('Trinkwasserversorgung', 'TW', ['TS', 'WP', 'W']),
    ('Unbemannte Luftfahrtsysteme', 'UL', ['FLgr', 'FK', 'FZ']),
    ('Feldlager', 'FLgr', ['FZ', 'FK', 'Log']),
    ('Wassergefahren', 'W', ['WP', 'TW', 'Öl']),
    ('Wasserschaden/Pumpen', 'WP', ['W', 'TW', 'MHP']),
]

PROMPT = 'Welche Abkürzung verwendet das THW für diese Fachaufgabe?'

# Kanonische Schreibweisen der Tab. 6 fuer Vorkommen in bestehenden Fragen
SPELLING_FIXES = [
    ('Schnell-Einsatz-Einheit Bergung Ausland', 'Schnell-Einsatz-Einheit-Bergung-Ausland'),
    ('Schnell-Einsatz-Einheit Wasser Ausland', 'Schnell-Einsatz-Einheit-Wasser-Ausland'),
    ('Wasserschaden / Pumpen', 'Wasserschaden/Pumpen'),
]


def main():
    abk_by_fach = {fach: abk for fach, abk, _ in ROWS}
    assert len(abk_by_fach) == 31 and len(ROWS) == 31
    for fach, abk, ds in ROWS:
        assert len(ds) == 3 and len(set(ds)) == 3 and abk not in ds, fach
        for d in ds:
            assert d in abk_by_fach.values(), (fach, d)

    with open(PATH, encoding='utf-8') as f:
        text = f.read()

    # 1) Kanonische Schreibweisen in bestehenden Fragen vereinheitlichen
    for old, new in SPELLING_FIXES:
        n = text.count(f'"{old}"')
        assert n > 0, f'Schreibweise nicht gefunden: {old}'
        text = text.replace(f'"{old}"', f'"{new}"')
        print(f'Schreibweise vereinheitlicht ({n}x): {old} -> {new}')

    # 2) Bestehende Fragen ab 2.2-48 um 31 nach hinten schieben
    def shift(m):
        n = int(m.group(2))
        if n >= 48:
            n += 31
        return m.group(1) + str(n)

    text, n_matches = re.subn(r'("nr": "2\.2-)(\d+)', shift, text)
    print(f'nummernverschoben: {n_matches} Treffer geprueft')

    # 3) Neue Fragen (nur forward: Textfrage Fachaufgabe -> Abkuerzung)
    parts = []
    for i, (fach, abk, ds) in enumerate(ROWS):
        ci = i % 4
        opts = [None] * 4
        opts[ci] = abk
        it = iter(ds)
        for j in range(4):
            if opts[j] is None:
                opts[j] = next(it)
        q = {
            'nr': f'2.2-{48 + i}',
            'forward': {'prompt': PROMPT, 'text': f'Fachaufgabe: {fach}',
                        'options': opts, 'correctIndex': ci},
        }
        raw = json.dumps(q, ensure_ascii=False, indent=2)
        indented = '\n'.join('    ' + line if line else line for line in raw.splitlines())
        parts.append(indented.rstrip(','))
    insert = ',\n'.join(parts) + ',\n'

    # 4) Vor der (ehemaligen) Frage 2.2-48 -- jetzt 2.2-79 -- einfuegen
    marker = '    {\n      "nr": "2.2-79",'
    assert text.count(marker) == 1, 'Einfuegemarke nicht eindeutig gefunden'
    text = text.replace(marker, insert + marker)

    with open(PATH, 'w', encoding='utf-8') as f:
        f.write(text)
    print(f'eingefuegt: {len(ROWS)} Fragen (2.2-48 bis 2.2-{47 + len(ROWS)})')


if __name__ == '__main__':
    main()
