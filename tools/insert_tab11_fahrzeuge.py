#!/usr/bin/env python3
"""Fuegt die Abkuerzungen der Tab. 11 "Abkuerzungen fuer Fahrzeuge im
THW" (S. 52-53, Kapitel 4.1) als Fragen in kap4.js ein – in beide
Richtungen (Fahrzeug -> Abkuerzung und Abkuerzung -> Fahrzeug),
Distraktoren je aus der Verwechsel-Familie derselben Tabelle
(Muster wie die Tab.-6/7-Abkuerzungsfragen in kap22.js).

Ablauf:
1) Die bisherigen Teil-Abkuerzungsfragen 4-18..4-21 (MTW, WLF,
   LKW-K, ATV, nur vorwaerts) entfernen – sie sind im neuen Block
   vollstaendig enthalten (in beide Richtungen).
2) Bestehende Fragen verschieben: alt 4-14..4-17 -> 4-36..4-39
   (+22), alt 4-22..4-30 -> 4-40..4-48 (netto +18).
3) 22 neue Fragen 4-14..4-35 vor der (verschobenen) Frage 4-36
   (GKW-Zeichenfrage) einfuegen.
"""
import json
import re

PATH = '/home/matthias/workspace/thw/page/kategorien/kap4.js'

PROMPT_F = 'Welche Abkürzung verwendet das THW für dieses Fahrzeug?'
PROMPT_R = 'Was bedeutet diese Fahrzeug-Abkürzung?'

# (Fahrzeug, Abkuerzung, 3 Distraktor-Abkuerzungen aus der Tabelle)
ROWS = [
    ('Anhänger', 'Anh', ['ATV', 'WLF', 'SchlB']),
    ('All-Terrain-Vehicle', 'ATV', ['Anh', 'DLE', 'ERS']),
    ('Baumaschine Rettungsspinne', 'ERS', ['DLE', 'ATV', 'Anh']),
    ('Drucklufterzeuger', 'DLE', ['ERS', 'ATV', 'Anh']),
    ('Fernmeldekraftwagen', 'FmKW', ['FüKW', 'FüKomKW', 'GKW']),
    ('Führungs- und Kommunikationskraftwagen', 'FüKomKW', ['FüKW', 'FmKW', 'GKW']),
    ('Führungskraftwagen', 'FüKW', ['FüKomKW', 'FmKW', 'GKW']),
    ('Gerätekraftwagen', 'GKW', ['FüKW', 'FüKomKW', 'FmKW']),
    ('Lastkraftwagen', 'LKW', ['MLW', 'MTW', 'GKW']),
    ('Lastkraftwagen mit Ladebordwand', 'LKW Lbw', ['LKW Lkr', 'LKW-K', 'LKW']),
    ('Lastkraftwagen mit Ladekran', 'LKW Lkr', ['LKW Lbw', 'LKW-K', 'LKW']),
    ('Lastkraftwagen Kipper', 'LKW-K', ['LKW Lbw', 'LKW Lkr', 'LKW']),
    ('Mannschaftslastwagen', 'MLW', ['MTW', 'MastKW', 'MzKW']),
    ('Mannschaftstransportwagen', 'MTW', ['MLW', 'MastKW', 'MzKW']),
    ('Mastkraftwagen', 'MastKW', ['MLW', 'MTW', 'MzKW']),
    ('Mehrzweckgerätewagen', 'MzGW', ['MzKW', 'MzAB', 'MzB']),
    ('Mehrzweckarbeitsboot', 'MzAB', ['MzB', 'MzGW', 'MzKW']),
    ('Mehrzweckboot', 'MzB', ['MzAB', 'MzGW', 'MzKW']),
    ('Mehrzweckkraftwagen', 'MzKW', ['MzGW', 'MzAB', 'MzB']),
    ('Schlauchboot', 'SchlB', ['MzB', 'MzAB', 'SZM']),
    ('Sattelzugmaschine', 'SZM', ['WLF', 'SchlB', 'LKW']),
    ('Wechselladefahrzeug', 'WLF', ['SZM', 'LKW', 'SchlB']),
]


def main():
    text = open(PATH, encoding='utf-8').read()

    # 1) Alte Abkuerzungsfragen 4-18..4-21 entfernen (bis Frage 4-22)
    a = text.index('    {\n      "nr": "4-18",')
    b = text.index('    {\n      "nr": "4-22",')
    text = text[:a] + text[b:]
    print('entfernt: alte Fragen 4-18..4-21 (MTW, WLF, LKW-K, ATV)')

    # 2) Bestehende Fragen ab 4-14 verschieben: vor der Luecke +22,
    #    nach der Luecke (ab alt 4-22) netto +18 (22 neu - 4 entfernt)
    def shift(m):
        n = int(m.group(2))
        if 14 <= n < 18:
            n += 22
        elif n >= 22:
            n += 18
        return m.group(1) + str(n)

    text, n_matches = re.subn(r'("nr": "4-)(\d+)', shift, text)
    print(f'nummernverschoben: {n_matches} Treffer geprueft')

    # 3) Neue Fragen 4-14..4-35 (vorwaerts + rueckwaerts)
    parts = []
    for i, (name, abk, ds) in enumerate(ROWS):
        ci = i % 4
        opts = [None] * 4
        opts[ci] = abk
        it = iter(ds)
        for j in range(4):
            if opts[j] is None:
                opts[j] = next(it)
        q = {
            'nr': f'4-{14 + i}',
            'forward': {'prompt': PROMPT_F, 'text': name,
                        'options': opts, 'correctIndex': ci},
            'reverse': {'prompt': PROMPT_R, 'text': abk,
                        'options': [], 'correctIndex': 0},
        }
        # Reverse: gleiche Familie, Zielposition variieren
        ci2 = (i + 1) % 4
        opts2 = [None] * 4
        opts2[ci2] = name
        it2 = iter(ds)
        for j in range(4):
            if opts2[j] is None:
                # Distraktor-Abkuerzung -> zugehoeriger Fahrzeugname
                opts2[j] = ROWS[[r[1] for r in ROWS].index(next(it2))][0]
        q['reverse']['options'] = opts2
        q['reverse']['correctIndex'] = ci2
        raw = json.dumps(q, ensure_ascii=False, indent=2)
        indented = '\n'.join('    ' + line if line else line for line in raw.splitlines())
        parts.append(indented.rstrip(','))
    insert = ',\n'.join(parts) + ',\n'

    # 4) Vor der verschobenen Frage 4-36 (alt 4-14, GKW) einfuegen
    marker = '    {\n      "nr": "4-36",'
    assert text.count(marker) == 1, 'Einfuegemarke nicht eindeutig gefunden'
    text = text.replace(marker, insert + marker)

    with open(PATH, 'w', encoding='utf-8') as f:
        f.write(text)
    print(f'eingefuegt: {len(ROWS)} Fragen (4-14 bis 4-{13 + len(ROWS)})')


if __name__ == '__main__':
    main()
