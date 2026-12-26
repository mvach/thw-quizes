#!/usr/bin/env python3
"""Baut die Tab.-14-Schaeden-Fragen in kap5.js um (Ausgangszustand ist die
zwischendurch manuell ueberarbeitete Datei: 5-1 g_gefahr entfernt, einige
Gefahren-Fragen vorwaerts-only, 5-15 nur Rueckfrage, Theorie bis 5-44 –
Nummern 5-2..5-44 mit Luecke bei 5-1; diese manuellen Aenderungen und die
Luecke bleiben unangetastet):

1. Prompts der Schaeden-Fragen 5-16..5-25 nennen den Kontext "Schaden"
   (vorwaerts "Welcher Schaden wird mit diesem Zeichen dargestellt?",
   rueckwaerts "Welches Zeichen stellt diesen Schaden dar?") – sonst ist
   z. B. "Versperrter Raum" ohne Kontext doppeldeutig.
2. Die sechs bislang fehlenden Tab.-14-Zeilen von S. 60 werden als Fragen
   5-26..5-31 ergaenzt (ausgefuellter Raum kleinbroecklig/Schichtung/Wasser,
   Randtruemmer, schwierig befahrbar/teilblockiert, nicht befahrbar/blockiert),
   Kap1-Stil (vorwaerts + reverse, Optionen aus derselben Tabelle).
3. Die bisherigen Fragen 5-26..5-44 (Bauarten, Theorie) werden zu
   5-32..5-50 umbenannt; kap5 laeuft danach 5-2..5-50 (Luecke 5-1 bleibt).

Die Zeichen stammen aus extract_tab14_schaeden.py (alle 16 Tab.-14-Zeichen
neu aus dem PDF extrahiert, 400 DPI, Eckfarben-Entfernung wie bei den
fa_*-Zeichen – die bisherigen s_*-PNGs stammten nicht aus dem PDF).
"""
import json
import os
import re
import sys

PATH = '/home/matthias/workspace/thw/page/kategorien/kap5.js'
SIGNS = '/home/matthias/workspace/thw/page/signs'

FORWARD_PROMPT = 'Welcher Schaden wird mit diesem Zeichen dargestellt?'
REVERSE_PROMPT = 'Welches Zeichen stellt diesen Schaden dar?'
# Neue Fragen 5-26..5-31 (Tab. 14, S. 60):
# (nr, sign, Bedeutung, fwd-Optionen, fwd-ci, rev-Optionen, rev-ci)
NEW = [
    ('5-26', 's_ausgefuellt_kleinbroecklig',
     'Ausgefüllter Raum (kleinbröcklige Trümmer)',
     ['Ausgefüllter Raum (kleinbröcklige Trümmer)', 'Ausgefüllter Raum',
      'Ausgefüllter Raum (Schichtung)', 'Ausgefüllter Raum (Wasser)'], 0,
     ['s_ausgefuellt_kleinbroecklig', 's_ausgefuellt',
      's_ausgefuellt_schichtung', 's_ausgefuellt_wasser'], 0),
    ('5-27', 's_ausgefuellt_schichtung',
     'Ausgefüllter Raum (Schichtung)',
     ['Ausgefüllter Raum (Wasser)', 'Ausgefüllter Raum (kleinbröcklige Trümmer)',
      'Ausgefüllter Raum (Schichtung)', 'Ausgefüllter Raum'], 2,
     ['s_ausgefuellt_wasser', 's_ausgefuellt_kleinbroecklig',
      's_ausgefuellt_schichtung', 's_ausgefuellt'], 2),
    ('5-28', 's_ausgefuellt_wasser',
     'Ausgefüllter Raum (Wasser)',
     ['Ausgefüllter Raum', 'Ausgefüllter Raum (Wasser)',
      'Ausgefüllter Raum (Schichtung)', 'Randtrümmer'], 1,
     ['s_ausgefuellt', 's_ausgefuellt_wasser',
      's_ausgefuellt_schichtung', 's_randtruemmer'], 1),
    ('5-29', 's_randtruemmer',
     'Randtrümmer',
     ['Schichtung (Trümmer)', 'Randtrümmer', 'Rutschfläche',
      'Nicht befahrbar/blockiert'], 1,
     ['s_schichtung', 's_randtruemmer', 's_rutschflaeche',
      's_nicht_befahrbar'], 1),
    ('5-30', 's_schwierig_befahrbar',
     'Schwierig befahrbar/teilblockiert',
     ['Nicht befahrbar/blockiert', 'Versperrter Raum',
      'Schwierig befahrbar/teilblockiert', 'Randtrümmer'], 2,
     ['s_nicht_befahrbar', 's_versperrt', 's_schwierig_befahrbar',
      's_randtruemmer'], 2),
    ('5-31', 's_nicht_befahrbar',
     'Nicht befahrbar/blockiert',
     ['Nicht befahrbar/blockiert', 'Schwierig befahrbar/teilblockiert',
      'Versperrter Raum', 'Rutschfläche'], 0,
     ['s_nicht_befahrbar', 's_schwierig_befahrbar', 's_versperrt',
      's_rutschflaeche'], 0),
]

OLD_SCHAEDEN = {f'5-{n}' for n in range(16, 26)}   # Prompts umstellen
SHIFT_FROM, SHIFT_TO = 26, 32                      # 5-26..5-43 -> 5-32..5-49


def check(qs):
    errs = []
    for q in qs:
        nr = q['nr']
        fwd = q.get('forward')
        if fwd:
            opts = fwd['options']
            if len(opts) != 4 or len(set(opts)) != 4:
                errs.append(f'{nr}: forward-Optionen duplikat/Anzahl falsch')
            if not (0 <= fwd['correctIndex'] < 4):
                errs.append(f'{nr}: forward-correctIndex ausserhalb')
        rev = q.get('reverse')
        if rev:
            opts = rev['options']
            if len(opts) != 4 or len(set(opts)) != 4:
                errs.append(f'{nr}: reverse-Optionen duplikat/Anzahl falsch')
            if not (0 <= rev['correctIndex'] < 4):
                errs.append(f'{nr}: reverse-correctIndex ausserhalb')
            for o in opts:
                if not re.fullmatch(r'[a-z0-9_]+', o):
                    errs.append(f'{nr}: reverse-Option "{o}" ist keine Zeichen-ID')
        if q.get('sign') and not os.path.exists(f'{SIGNS}/{q["sign"]}.png'):
            errs.append(f'{nr}: Zeichen fehlt: {q["sign"]}')
        if rev and q.get('sign'):
            for o in rev['options']:
                if re.fullmatch(r'[a-z0-9_]+', o) and \
                        not os.path.exists(f'{SIGNS}/{o}.png'):
                    errs.append(f'{nr}: reverse-Option ohne Bild: {o}')
            if rev['options'][rev['correctIndex']] != q['sign']:
                errs.append(f'{nr}: richtige reverse-Option != sign')
            if fwd and rev['text'] != fwd['options'][fwd['correctIndex']]:
                errs.append(f'{nr}: reverse.text != richtige Vorwaertsoption')
    nums = sorted(int(q['nr'].split('-')[1]) for q in qs)
    if nums != list(range(2, 51)):
        errs.append(f'Nummerierung unerwartet (erwartet 5-2..5-50): {nums[0]}..{nums[-1]}'
                    if nums == sorted(set(nums)) and len(nums) == len(set(nums))
                    else f'Nummerierung nicht eindeutig/lueckenlos: {nums}')
    if errs:
        for e in errs:
            print('FEHLER:', e)
        sys.exit(1)


def main():
    with open(PATH, encoding='utf-8') as f:
        raw = f.read()

    m = re.match(r'(// [^\n]*\n)CATEGORIES_DATA\.push\((.*)\);\n', raw, re.S)
    if not m:
        print('FEHLER: Dateiformat nicht erkannt')
        sys.exit(1)
    header, body = m.group(1), m.group(2)
    cat = json.loads(body)
    if json.dumps(cat, indent=2, ensure_ascii=False) != body.rstrip('\n'):
        print('FEHLER: JSON-Dump weicht vom Originalformat ab - Abbruch')
        sys.exit(1)

    qs = cat['questions']
    assert len(qs) == 43, f'erwartet 43 Fragen, gefunden {len(qs)}'

    # 1. Prompts der Schaeden-Fragen umstellen
    for q in qs:
        if q['nr'] in OLD_SCHAEDEN:
            q['forward']['prompt'] = FORWARD_PROMPT
            q['reverse']['prompt'] = REVERSE_PROMPT

    # 2. alte Fragen 5-N (N >= 26) -> 5-(N+6)
    for q in qs:
        n = int(q['nr'].split('-')[1])
        if n >= SHIFT_FROM:
            q['nr'] = f'5-{n + 6}'

    # 3. neue Tab.-14-Fragen (S. 60) nach 5-25 einschieben
    pos = next(i for i, q in enumerate(qs) if int(q['nr'].split('-')[1]) > 25)
    new_qs = []
    for nr, sign, meaning, fwd_opts, fwd_ci, rev_opts, rev_ci in NEW:
        new_qs.append({
            'nr': nr,
            'sign': sign,
            'forward': {
                'prompt': FORWARD_PROMPT,
                'options': fwd_opts,
                'correctIndex': fwd_ci,
            },
            'reverse': {
                'prompt': REVERSE_PROMPT,
                'text': meaning,
                'options': rev_opts,
                'correctIndex': rev_ci,
            },
        })
    qs[pos:pos] = new_qs

    check(cat['questions'])

    out = header + 'CATEGORIES_DATA.push(' + \
        json.dumps(cat, indent=2, ensure_ascii=False) + ');\n'
    with open(PATH, 'w', encoding='utf-8') as f:
        f.write(out)
    print(f'{PATH}: {len(cat["questions"])} Fragen (5-2..5-50, Luecke 5-1 bleibt)')


if __name__ == '__main__':
    main()
