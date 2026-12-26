#!/usr/bin/env python3
"""Baut kap5.js um:

1. Tab. 12 "Zusatzinformationen Gefahrenzeichen" (S. 56) als Fragen 5-1..5-3
   im Kap1-Stil (vorwaerts + reverse): Gefahr, vermutete Gefahr, akute Gefahr.
   Zeichen g_gefahr / g_vermutete_gefahr / g_akute_gefahr aus
   extract_tab12_gefahren.py.
2. Alle bisherigen Fragen 5-1..5-40 werden zu 5-4..5-43 umbenannt.
3. Antwortoptionen der Zeichenfragen (alt 5-1..5-35, neu 5-4..5-38)
   auf Kap1-Muster gebracht: reverse-Bloecke enthielten teilweise
   Text-Distraktoren ("Gefährliche Stoffe", "Osten", "Wachtel",
   "Reihenhaus", "Kellergeschoss", ...) neben Zeichen-IDs, forward
   teilweise erfundene Fuellbegriffe ("Güterstrom", "Ortung",
   "Erdgeschoss", ...). Kuenftig stammen alle Optionen aus derselben
   Tabelle: vorwaertz Bedeutungen, rueckwaertz Zeichen-IDs.
   Korrekttexte der Tab.-13-Zeilen auf Tabellenschreibweise normiert
   ("Öl", "Wasser" statt "Öl / Ölschaden", "Wasser / überschwemmt";
   "überschwemmtes Gebiet" bleibt eigene Zeile).

Die Theoriefragen alt 5-36..5-40 (neu 5-39..5-43, Schadenstellen-
Kennzeichnung) bleiben unangetastet.
"""
import json
import re
import sys

PATH = '/home/matthias/workspace/thw/page/kategorien/kap5.js'

FORWARD_PROMPT = 'Was bedeutet dieses Zeichen?'
REVERSE_PROMPT = 'Welches Zeichen steht für diese Bedeutung?'

# Neu: Tab. 12, Fragen 5-1..5-3
# (nr, sign, fwd-Optionen, fwd-ci, rev-text, rev-Optionen, rev-ci)
TAB12 = [
    ('5-1', 'g_gefahr',
     ['Vermutete Gefahr', 'Gefahr', 'Akute Gefahr', 'Explosion'], 1,
     'Gefahr',
     ['g_vermutete_gefahr', 'g_gefahr', 'g_akute_gefahr', 'g_explosion'], 1),
    ('5-2', 'g_vermutete_gefahr',
     ['Gefahr', 'Akute Gefahr', 'Vermutete Gefahr', 'Vollbrand'], 2,
     'Vermutete Gefahr',
     ['g_gefahr', 'g_akute_gefahr', 'g_vermutete_gefahr', 'g_vollbrand'], 2),
    ('5-3', 'g_akute_gefahr',
     ['Akute Gefahr', 'Vermutete Gefahr', 'Gefahr', 'Radioaktivität'], 0,
     'Akute Gefahr',
     ['g_akute_gefahr', 'g_vermutete_gefahr', 'g_gefahr', 'g_radioaktiv'], 0),
]

# Ueberarbeitung alter Fragen: alte Nr -> (fwd-Optionen, fwd-ci, rev-text,
# rev-Optionen, rev-ci); None = Block unveraendert.
# fwd-Optionen None heisst: forward bleibt stehen (nur reverse fixen).
OLD_FIX = {
    # Tab. 13 "Darstellung von Gefahren" (S. 57-58)
    '5-1': (
        ['Explosion', 'Elektrische Energie', 'Radioaktivität',
         'Gefährliche Stoffe / Güter (CBRN)'], 2,
        'Radioaktivität',
        ['g_explosion', 'g_elektrisch', 'g_radioaktiv', 'g_stoffe'], 2),
    '5-2': (
        ['Radioaktivität', 'Explosive Kampfmittel / Explosivstoffe',
         'Elektrische Energie', 'Vollbrand'], 2,
        'Elektrische Energie',
        ['g_radioaktiv', 'g_kampfmittel', 'g_elektrisch', 'g_vollbrand'], 2),
    '5-3': (
        ['Explosion', 'Gefährliche Stoffe / Güter (CBRN)', 'Radioaktivität',
         'Öl'], 1,
        'Gefährliche Stoffe / Güter (CBRN)',
        ['g_explosion', 'g_stoffe', 'g_radioaktiv', 'g_oel'], 1),
    '5-4': (
        ['Öl', 'Wasser', 'Gefährliche Stoffe / Güter (CBRN)', 'Vollbrand'], 0,
        'Öl',
        ['g_oel', 'g_wasser', 'g_stoffe', 'g_vollbrand'], 0),
    '5-5': (
        ['Wasser', 'Öl', 'Flächenbrand', 'Radioaktivität'], 0,
        'Wasser',
        ['g_wasser', 'g_oel', 'g_flaechenbrand', 'g_radioaktiv'], 0),
    '5-6': (
        None, None,
        'Explosive Kampfmittel / Explosivstoffe',
        ['g_kampfmittel', 'g_flaechenbrand', 'g_vollbrand',
         'g_entstehungsbrand'], 0),
    '5-7': (
        None, None,
        'Explosion',
        ['g_explosion', 'g_entstehungsbrand', 'g_vollbrand',
         'g_radioaktiv'], 0),
    '5-8': None,   # Vollbrand: bereits sauber
    '5-9': None,   # Entstehungsbrand: bereits sauber
    '5-10': None,  # fortentwickelter Brand: bereits sauber
    '5-11': (
        None, None,
        'Flächenbrand',
        ['g_entstehungsbrand', 'g_vollbrand', 'g_explosion',
         'g_flaechenbrand'], 3),
    '5-12': (
        ['Wasser', 'Flächenbrand', 'Öl', 'Überschwemmtes Gebiet'], 3,
        'Überschwemmtes Gebiet',
        ['g_wasser', 'g_flaechenbrand', 'g_oel', 'g_ueberschwemmt'], 3),
    # Tab. 14 "Darstellung von Schäden" (S. 59-60)
    '5-13': (
        None, None,
        'Angeschlagen / beschädigt',
        ['s_totalzerstoert', 's_teilzerstoert', 's_versperrt',
         's_angeschlagen'], 3),
    '5-14': (
        None, None,
        'Total zerstört / total zusammengebrochen',
        ['s_teilzerstoert', 's_angeschlagen', 's_totalzerstoert',
         's_schichtung'], 2),
    '5-15': None,  # versperrter Raum: bereits sauber
    '5-16': (
        None, None,
        'Schichtung (Trümmer)',
        ['s_schichtung', 's_angeschlagen', 's_rutschflaeche',
         's_ausgefuellt'], 0),
    '5-17': (
        None, None,
        'Teilzerstört / teilweise zusammengebrochen',
        ['s_angeschlagen', 's_teilzerstoert', 's_totalzerstoert',
         's_versperrt'], 1),
    '5-18': None,  # angeschlagener Raum: bereits sauber
    '5-19': None,  # halbierter Raum: bereits sauber
    '5-20': None,  # ausgefüllter Raum: bereits sauber
    '5-21': (
        None, None,
        'Schwalbennest',
        ['s_schwalbennest', 's_schichtung', 's_rutschflaeche',
         's_versperrt'], 0),
    '5-22': (
        None, None,
        'Rutschfläche',
        ['s_ausgefuellt', 's_schwalbennest', 's_rutschflaeche',
         's_schichtung'], 2),
    # 5.3 Bauarten (S. 61-62)
    '5-23': None,  # Holzbalkendecke: bereits sauber
    '5-24': None,  # Trägerdecke: bereits sauber
    '5-25': None,  # Gewölbedecke: bereits sauber
    '5-26': None,  # Vollplattendecke: bereits sauber
    '5-27': None,  # freistehendes Haus: bereits sauber
    '5-28': (
        ['Skelettbau', 'Einseitig angebautes Haus', 'Freistehendes Haus',
         'Beidseitig angebautes Haus'], 1,
        'Einseitig angebautes Haus',
        ['bau_skelettbau', 'bau_einseitig', 'bau_freistehend',
         'bau_beidseitig'], 1),
    '5-29': (
        ['Hochfachwerk', 'Freistehendes Haus', 'Beidseitig angebautes Haus',
         'Einseitig angebautes Haus'], 2,
        'Beidseitig angebautes Haus',
        ['bau_hochfachwerk', 'bau_freistehend', 'bau_beidseitig',
         'bau_einseitig'], 2),
    '5-30': (
        ['Trägerdecke', 'Untere Geschosse', 'Mittlere Geschosse',
         'Obere Geschosse'], 3,
        'Obere Geschosse',
        ['bau_traegerdecke', 'bau_untere', 'bau_mittlere', 'bau_obere'], 3),
    '5-31': (
        ['Obere Geschosse', 'Mittlere Geschosse', 'Gewölbedecke',
         'Untere Geschosse'], 1,
        'Mittlere Geschosse',
        ['bau_obere', 'bau_mittlere', 'bau_gewoelbedecke',
         'bau_untere'], 1),
    '5-32': (
        ['Untere Geschosse', 'Obere Geschosse', 'Vollplattendecke',
         'Mittlere Geschosse'], 0,
        'Untere Geschosse',
        ['bau_untere', 'bau_obere', 'bau_vollplattendecke',
         'bau_mittlere'], 0),
    '5-33': None,  # Skelettbau: bereits sauber
    '5-34': None,  # Stahlskelettbau: bereits sauber
    '5-35': None,  # Hochfachwerk: bereits sauber
}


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
            # reverse: alle Optionen muessen Zeichen-IDs sein
            for o in opts:
                if not re.fullmatch(r'[a-z0-9_]+', o):
                    errs.append(
                        f'{nr}: reverse-Option "{o}" ist keine Zeichen-ID')
        if not re.fullmatch(r'5-\d+', nr):
            errs.append(f'{nr}: falsches Nr-Format')
    nums = sorted(int(q['nr'].split('-')[1]) for q in qs)
    if nums != list(range(1, len(qs) + 1)):
        errs.append(f'Nummerierung nicht lueckenlos: {nums}')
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

    # Round-trip-Check: unveraendertes Objekt muss identisch dumpen
    if json.dumps(cat, indent=2, ensure_ascii=False) != body.rstrip('\n'):
        print('FEHLER: JSON-Dump weicht vom Originalformat ab - Abbruch')
        sys.exit(1)

    qs = cat['questions']
    assert len(qs) == 40, f'erwartet 40 Fragen, gefunden {len(qs)}'

    # 1. Optionen ueberarbeiten
    seen = set()
    for q in qs:
        fix = OLD_FIX.get(q['nr'])
        seen.add(q['nr'])
        if fix is None:
            continue
        fwd_opts, fwd_ci, rev_text, rev_opts, rev_ci = fix
        if fwd_opts is not None:
            q['forward']['prompt'] = FORWARD_PROMPT
            q['forward']['options'] = fwd_opts
            q['forward']['correctIndex'] = fwd_ci
        q['reverse']['prompt'] = REVERSE_PROMPT
        q['reverse']['text'] = rev_text
        q['reverse']['options'] = rev_opts
        q['reverse']['correctIndex'] = rev_ci
    missing = set(OLD_FIX) - seen
    assert not missing, f'OLD_FIX enthaelt unbekannte Nr: {sorted(missing)}'

    # 2. alte Fragen 5-N -> 5-(N+3)
    for q in qs:
        n = int(q['nr'].split('-')[1])
        q['nr'] = f'5-{n + 3}'

    # 3. neue Tab.-12-Fragen voranstellen
    new_qs = []
    for nr, sign, fwd_opts, fwd_ci, rev_text, rev_opts, rev_ci in TAB12:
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
                'text': rev_text,
                'options': rev_opts,
                'correctIndex': rev_ci,
            },
        })
    cat['questions'] = new_qs + qs

    check(cat['questions'])

    out = header + 'CATEGORIES_DATA.push(' + \
        json.dumps(cat, indent=2, ensure_ascii=False) + ');\n'
    with open(PATH, 'w', encoding='utf-8') as f:
        f.write(out)
    print(f'{PATH}: {len(cat["questions"])} Fragen (5-1..5-43)')


if __name__ == '__main__':
    main()
