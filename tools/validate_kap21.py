#!/usr/bin/env python3
"""Validiert kap21.js: JSON, 4 Optionen, correctIndex, nr-Eindeutigkeit,
Zeichen-Bilder. Reverse-Bild-Zuordnung nur fuer Zeichenfragen ohne noReverse."""
import json
import os

BASE = '/home/matthias/workspace/thw'
txt = open(f'{BASE}/page/kategorien/kap21.js').read()
s = txt.index('"questions"')
body = txt[s:]
body = body[:body.rindex(']') + 1]
data = json.loads('{' + body + '}')
qs = data['questions']

errors = []
nrs = []
answers_with_sign = {}
for q in qs:
    nr = q.get('nr')
    nrs.append(nr)
    opts = q.get('options', [])
    ci = q.get('correctIndex')
    if len(opts) != 4:
        errors.append(f'{nr}: {len(opts)} Optionen')
    if not isinstance(ci, int) or not 0 <= ci <= 3:
        errors.append(f'{nr}: correctIndex {ci}')
    if 'sign' in q:
        if not os.path.exists(f'{BASE}/page/signs/{q["sign"]}.png'):
            errors.append(f'{nr}: Zeichen fehlt: {q["sign"]}')
        answers_with_sign[opts[ci]] = q['sign']
    if 'sign' not in q and 'text' not in q:
        errors.append(f'{nr}: weder sign noch text')
    if q.get('noReverse') and 'sign' not in q:
        errors.append(f'{nr}: noReverse nur bei Zeichenfragen')
    rv = q.get('reverse')
    if rv:
        if not rv.get('text'):
            errors.append(f'{nr}: reverse ohne text')
        if len(rv.get('options', [])) != 4:
            errors.append(f'{nr}: reverse.options braucht 4 Werte')
        ci_r = rv.get('correctIndex')
        if not isinstance(ci_r, int) or not 0 <= ci_r <= 3:
            errors.append(f'{nr}: reverse.correctIndex {ci_r}')
    elif 'sign' not in q:
        errors.append(f'{nr}: Textfrage ohne reverse-Block (Textfragen sollen umkehrbar sein)')

dupes = {n for n in nrs if nrs.count(n) > 1}
if dupes:
    errors.append(f'doppelte nr: {sorted(dupes)}')

# Bild-Mapping pro Frage: eigene Antwort + alle Antworten anderer Fragen;
# nur relevant fuer Zeichenfragen, die rueckwaerts gestellt werden koennen.
for q in qs:
    if 'sign' not in q or q.get('noReverse'):
        continue
    mapping = dict(answers_with_sign)
    for o in q['options']:
        if o not in mapping:
            errors.append(f'{q["nr"]}: Option ohne Zeichen-Bild: {o!r}')

print(f'Fragen: {len(qs)} (davon {sum(1 for q in qs if "sign" in q)} mit Zeichen, '
      f'{sum(1 for q in qs if q.get("noReverse"))} nur vorwaerts)')
if errors:
    print('FEHLER:')
    for e in errors:
        print(' -', e)
else:
    print('OK, keine Fehler')
