"""Strukturvalidierung einer kap<NR>.js wie in der App:
4 Optionen, correctIndex 0-3, prompt pro Block, eindeutige nr,
sign-Bilder existieren, reverse-Optionen als Dateiname existieren (falls so).
Aufruf: python3 tools/validate_kap.py <datei.js>
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIGNS = os.path.join(ROOT, 'page', 'signs')
path = sys.argv[1]
src = open(path, encoding='utf-8').read()
i = src.index('CATEGORIES_DATA.push(')
data = json.loads(src[i + len('CATEGORIES_DATA.push('):src.rindex(');')])

errors = []
nrs = []
n_questions = 0
for c in data if isinstance(data, list) else [data]:
    for q in c['questions']:
        n_questions += 1
        nrs.append(q['nr'])
        if q.get('sign') and not os.path.exists(f"{SIGNS}/{q['sign']}.png"):
            errors.append(f"{q['nr']}: Sign fehlt: {q['sign']}")
        for direction in ('forward', 'reverse'):
            b = q.get(direction)
            if not b:
                continue
            if not b.get('prompt'):
                errors.append(f"{q['nr']}: {direction} ohne prompt")
            opts = b.get('options', [])
            if len(opts) != 4:
                errors.append(f"{q['nr']}: {direction} hat {len(opts)} Optionen")
            ci = b.get('correctIndex')
            if not isinstance(ci, int) or not 0 <= ci <= 3:
                errors.append(f"{q['nr']}: {direction} correctIndex {ci!r}")
        rev = q.get('reverse')
        if rev and not q.get('sign'):
            # Textfrage: reverse-Optionen sind Begriffe -> ok
            pass
        if rev and q.get('sign'):
            for o in rev['options']:
                if re.fullmatch(r'[a-z0-9_]+', o) and \
                        not os.path.exists(f"{SIGNS}/{o}.png"):
                    errors.append(f"{q['nr']}: reverse-Option ohne Bild: {o}")

dupes = {n for n in nrs if nrs.count(n) > 1}
if dupes:
    errors.append(f'doppelte nr: {sorted(dupes)}')

print(f'{os.path.basename(path)}: {n_questions} Fragen, '
      f'{len(errors)} Fehler')
for e in errors:
    print(f'  FEHLER: {e}')
sys.exit(1 if errors else 0)
