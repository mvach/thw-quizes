#!/usr/bin/env python3
"""Loescht Zeichen-PNGs, die im Quiz nirgends referenziert werden.

Als Referenz zaehlt jede Zeichen-ID, die in den Fragedaten vorkommt:
- q.sign (auch Beispiel-Fragen – sie werden im Quiz angezeigt),
- reverse-Optionen von Zeichenfragen (werden als Bild-Buttons gerendert),
- sicherheitshalber JEDE Zeichenkette in den Fragedaten, die zufaellig einem
  Dateinamen entspricht (Over-Collecting = sichere Richtung: lieber ein
  Zeichen behalten als ein referenziertes loeschen).

Zusaetzlich werden Kandidaten gegen harte Referenzen in page/ und editor/
geprueft und bei Fund behalten.

Aufruf: python3 tools/delete_unreferenced_signs.py [--delete]
Ohne --delete nur Anzeige (Dry-Run).
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIGNS = os.path.join(ROOT, 'page', 'signs')
CHAPTER = os.path.join(ROOT, 'page', 'chapter')
PUSH = 'CATEGORIES_DATA.push('
HARD_REFS = [
    os.path.join(ROOT, 'page', 'app.js'),
    os.path.join(ROOT, 'page', 'index.html'),
    os.path.join(ROOT, 'editor', 'editor.js'),
    os.path.join(ROOT, 'editor', 'editor.html'),
]


def all_strings(o):
    if isinstance(o, str):
        yield o
    elif isinstance(o, dict):
        for v in o.values():
            yield from all_strings(v)
    elif isinstance(o, list):
        for v in o:
            yield from all_strings(v)


def main():
    delete = '--delete' in sys.argv
    pngs = {f[:-4] for f in os.listdir(SIGNS) if f.endswith('.png')}

    referenced = set()
    for fn in sorted(os.listdir(CHAPTER)):
        if not fn.endswith('.js'):
            continue
        src = open(os.path.join(CHAPTER, fn), encoding='utf-8').read()
        i = src.index(PUSH)
        data = json.loads(src[i + len(PUSH):src.rindex(');')])
        for cat in (data if isinstance(data, list) else [data]):
            for q in cat.get('questions', []):
                for s in all_strings(q):
                    if s in pngs:
                        referenced.add(s)

    candidates = sorted(pngs - referenced)

    # Harte Referenzen ausserhalb der Fragedaten -> behalten
    hard = {f: open(f, encoding='utf-8').read() for f in HARD_REFS}
    kept, delete_list = [], []
    for c in candidates:
        pat = re.compile(r'(?<![\w-])' + re.escape(c) + r'(?![\w-])')
        if any(pat.search(t) for t in hard.values()):
            kept.append(c)
        else:
            delete_list.append(c)

    print(f'{len(pngs)} PNGs, {len(referenced)} in Fragedaten referenziert, '
          f'{len(candidates)} Kandidaten')
    if kept:
        print(f'Behalten (harte Referenz in page/ oder editor/): {kept}')
    print(f'{"LOESCHEN" if delete else "Dry-Run – zu loeschen"} '
          f'({len(delete_list)}):')
    for c in delete_list:
        print(f'  {c}')

    if delete:
        for c in delete_list:
            os.remove(os.path.join(SIGNS, c + '.png'))
        print(f'{len(delete_list)} PNGs geloescht.')


if __name__ == '__main__':
    main()
