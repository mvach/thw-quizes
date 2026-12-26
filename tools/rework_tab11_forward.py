#!/usr/bin/env python3
"""Baut die Tab.-11-Abkuerzungsfragen 4-14..4-35 in kap4.js um:
nur noch Vorwaertsfragen (Fahrzeug -> Abkuerzung), Distraktoren sind frei
erfundene, plausible falsche Abkuerzungen (keine echten Tab.-11-Eintraege
mehr als Distraktoren). Die reverse-Bloecke entfallen – eine Rueckrichtung
(Abkuerzung -> Begriff) ist mit erfundenen Abkuerzungen nicht sinnvoll.

Muster der erfundenen Distraktoren (typische Lernenden-Fehler):
- Gross-/Kleinschreib-Varianten: MZB statt MzB, LKW LKR statt LKW Lkr
- Bindestrich-/Leerzeichen-Varianten: LKW-Lbw statt LKW Lbw, LKW K statt LKW-K
- ausgeschriebene Komponenten: LKraftW, MzGerW, WLFz, FüKommKW
- Buchstabendreher: AVT, GWK, MWL, SMZ

Keine der erfundenen Abkuerzungen darf einer echten Tab.-11-Abkuerzung
entsprechen (Pruefung im Skript).
"""
import re
import sys

PATH = '/home/matthias/workspace/thw/page/kategorien/kap4.js'
PROMPT = 'Welche Abkürzung verwendet das THW für dieses Fahrzeug?'

# (nr, Fahrzeug, [4 Optionen: 3 erfundene + 1 echte], correctIndex)
QUESTIONS = [
    ('4-14', 'Anhänger', ['AnhW', 'Anh', 'Anl', 'AnhF'], 1),
    ('4-15', 'All-Terrain-Vehicle', ['ATW', 'AVT', 'ATV', 'ATFz'], 2),
    ('4-16', 'Baumaschine Rettungsspinne', ['BRS', 'ERS', 'BSR', 'ERSp'], 1),
    ('4-17', 'Drucklufterzeuger', ['DrLE', 'DLuE', 'DLEr', 'DLE'], 3),
    ('4-18', 'Fernmeldekraftwagen', ['FmKW', 'FeKW', 'FMW', 'FmK'], 0),
    ('4-19', 'Führungs- und Kommunikationskraftwagen',
     ['FüKoKW', 'FüKommKW', 'FüKomKW', 'FKKW'], 2),
    ('4-20', 'Führungskraftwagen', ['FKW', 'FühW', 'FührW', 'FüKW'], 3),
    ('4-21', 'Gerätekraftwagen', ['GeKW', 'GWK', 'GerKW', 'GKW'], 3),
    ('4-22', 'Lastkraftwagen', ['LKW', 'LaKW', 'LKfW', 'LKraftW'], 0),
    ('4-23', 'Lastkraftwagen mit Ladebordwand',
     ['LKW-Lbw', 'LKW LBW', 'LKW Lbw', 'LKW-Lb'], 2),
    ('4-24', 'Lastkraftwagen mit Ladekran',
     ['LKW-Lkr', 'LKW Lkr', 'LKW LKR', 'LKW-Lk'], 1),
    ('4-25', 'Lastkraftwagen Kipper', ['LKW K', 'LKW-Kip', 'LKWK', 'LKW-K'], 3),
    ('4-26', 'Mannschaftslastwagen', ['MLW', 'MaLW', 'MLaW', 'MWL'], 0),
    ('4-27', 'Mannschaftstransportwagen', ['MaTW', 'MTW', 'MTrW', 'MWT'], 1),
    ('4-28', 'Mastkraftwagen', ['MKW', 'MaKW', 'MastKW', 'MastW'], 2),
    ('4-29', 'Mehrzweckgerätewagen', ['MZGW', 'MzGW', 'MzGerW', 'MGW'], 1),
    ('4-30', 'Mehrzweckarbeitsboot', ['MzArbB', 'MZAB', 'MzAB', 'MzArb'], 2),
    ('4-31', 'Mehrzweckboot', ['MZB', 'MzBoot', 'MzB', 'MehrzB'], 2),
    ('4-32', 'Mehrzweckkraftwagen', ['MzKW', 'MZKW', 'MzKraW', 'MzK'], 0),
    ('4-33', 'Schlauchboot', ['SchB', 'SchlBoot', 'Schl', 'SchlB'], 3),
    ('4-34', 'Sattelzugmaschine', ['SZM', 'SaZM', 'SZMa', 'SMZ'], 0),
    ('4-35', 'Wechselladefahrzeug', ['WLFz', 'WeLaFz', 'WLFa', 'WLF'], 3),
]

# echte Tab.-11-Abkuerzungen – keine erfundene Option darf darauf landen
REAL = {'Anh', 'ATV', 'ERS', 'DLE', 'FmKW', 'FüKomKW', 'FüKW', 'GKW', 'LKW',
        'LKW Lbw', 'LKW Lkr', 'LKW-K', 'MLW', 'MTW', 'MastKW', 'MzGW',
        'MzAB', 'MzB', 'MzKW', 'SchlB', 'SZM', 'WLF'}


def check():
    errs = []
    for nr, text, opts, ci in QUESTIONS:
        if len(opts) != 4 or len(set(opts)) != 4:
            errs.append(f'{nr}: Optionen duplikat/Anzahl falsch')
        if not (0 <= ci < 4):
            errs.append(f'{nr}: correctIndex ausserhalb')
        real = opts[ci]
        if real not in REAL:
            errs.append(f'{nr}: richtige Option "{real}" ist keine Tab.-11-Abkuerzung')
        for o in opts[:ci] + opts[ci + 1:]:
            if o in REAL:
                errs.append(f'{nr}: Distraktor "{o}" ist eine echte Tab.-11-Abkuerzung')
    if errs:
        for e in errs:
            print('FEHLER:', e)
        sys.exit(1)


def new_block(nr, text, opts, ci):
    lines = [
        '    {',
        f'      "nr": "{nr}",',
        '      "forward": {',
        f'        "prompt": "{PROMPT}",',
        f'        "text": "{text}",',
        '        "options": [',
    ]
    lines += [f'          "{o}",' for o in opts[:-1]]
    lines += [f'          "{opts[-1]}"']
    lines += [
        '        ],',
        f'        "correctIndex": {ci}',
        '      }',
        '    },',
    ]
    return lines


def main():
    check()
    with open(PATH, encoding='utf-8') as f:
        lines = f.read().split('\n')

    targets = {nr: q for nr, *q in
               [(n, t, o, c) for n, t, o, c in QUESTIONS]}
    out = []
    i = 0
    replaced = []
    while i < len(lines):
        line = lines[i]
        m = re.match(r'^      "nr": "(4-\d+)",$', line)
        if m and m.group(1) in targets:
            # Block beginnt in der vorherigen Zeile "    {"
            if out and out[-1].strip() == '{' and out[-1].startswith('    {'):
                out.pop()
            else:
                print(f'FEHLER: Oeffnende Klammer vor {m.group(1)} nicht gefunden')
                sys.exit(1)
            # Blockende per Klammernbalance finden
            depth = 0
            j = i - 1
            while True:
                depth += lines[j].count('{') - lines[j].count('}')
                if depth == 0:
                    break
                j += 1
            assert lines[j].strip() == '},', f'Blockende unerwartet: {lines[j]!r}'
            nr = m.group(1)
            text, opts, ci = targets[nr]
            out += new_block(nr, text, opts, ci)
            replaced.append(nr)
            i = j + 1
            continue
        out.append(line)
        i += 1

    missing = [n for n in targets if n not in replaced]
    if missing:
        print('FEHLER: nicht ersetzt:', missing)
        sys.exit(1)
    with open(PATH, 'w', encoding='utf-8') as f:
        f.write('\n'.join(out))
    print(f'{len(replaced)} Fragen umgebaut: {replaced[0]}..{replaced[-1]}')


if __name__ == '__main__':
    main()
