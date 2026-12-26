#!/usr/bin/env python3
"""Stellt die Prompts der Tab.-15-Bauarten-Fragen in kap5.js um:
vorwaerts "Welche Bauart wird mit diesem Zeichen dargestellt?", rueckwaerts
"Welches Zeichen stellt diese Bauart dar?" – analog zum Gefahrzeichen- und
Schaden-Kontext, damit z. B. "Freistehendes Haus" eindeutig als Bauart
erkannt wird.

Die Antwortoptionen (Bedeutungen vorwaerts, Zeichen-IDs rueckwaerts, je
Familie aus Tab. 15) bleiben unveraendert; die bau_*-Zeichen stammen neu
aus extract_tab15_bauarten.py.
"""
import json
import re
import sys

PATH = '/home/matthias/workspace/thw/page/kategorien/kap5.js'
FORWARD_PROMPT = 'Welche Bauart wird mit diesem Zeichen dargestellt?'
REVERSE_PROMPT = 'Welches Zeichen stellt diese Bauart dar?'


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

    changed = 0
    for q in cat['questions']:
        if not str(q.get('sign', '')).startswith('bau_'):
            continue
        assert q['forward'] and q['reverse'], f'{q["nr"]}: Bauarten-Frage ohne Bloecke'
        q['forward']['prompt'] = FORWARD_PROMPT
        q['reverse']['prompt'] = REVERSE_PROMPT
        changed += 1

    assert changed == 13, f'erwartet 13 Bauarten-Fragen, geaendert {changed}'

    out = header + 'CATEGORIES_DATA.push(' + \
        json.dumps(cat, indent=2, ensure_ascii=False) + ');\n'
    with open(PATH, 'w', encoding='utf-8') as f:
        f.write(out)
    print(f'{PATH}: {changed} Bauarten-Prompts umgestellt')


if __name__ == '__main__':
    main()
