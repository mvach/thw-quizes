#!/usr/bin/env python3
"""Validiert chap*.js gegen die App-Validierungsregeln (wie app.js validateCategory)
und prueft, dass die Datei syntaktisch gueltiges JS (JSON im push) ist."""
import glob
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

errs = []
for f in sorted(glob.glob(os.path.join(ROOT, 'page', 'chapter', 'chap*.js'))):
    txt = open(f, encoding='utf-8').read()
    name = f.split('/')[-1]
    # Syntax: push(...) enthaelt ein JSON-Objekt
    try:
        start = txt.index('CATEGORIES_DATA.push(') + len('CATEGORIES_DATA.push(')
        end = txt.rindex(');')
        cat = json.loads(txt[start:end])
    except Exception as e:
        errs.append(f'{name}: SYNTAXFEHLER {e}')
        continue
    qs = cat.get('questions', [])
    seen = set()
    for q in qs:
        label = q.get('nr', 'ohne nr')
        if q.get('nr'):
            if q['nr'] in seen:
                errs.append(f'{name}: {label}: doppelte nr')
            seen.add(q['nr'])
        # Beispiel: nur Zeichen + Erklaerung, weder forward- noch reverse-Block
        if q.get('example'):
            if not str(q.get('text', '')).strip():
                errs.append(f'{name}: {label}: text (Erklaerung) fehlt beim Beispiel')
            if q.get('forward'):
                errs.append(f'{name}: {label}: forward-Block unzulaessig bei Beispiel')
            if q.get('reverse'):
                errs.append(f'{name}: {label}: Beispiel hat nie eine Rueckfrage')
            continue
        fwd = q.get('forward')
        rev = q.get('reverse')
        if not fwd and not rev:
            errs.append(f'{name}: {label}: weder forward- noch reverse-Block')
            continue
        for blkname, blk in (('forward', fwd), ('reverse', rev)):
            if blk is None:
                continue
            if not str(blk.get('prompt', '')).strip():
                errs.append(f'{name}: {label}: {blkname}.prompt fehlt')
            opts = blk.get('options')
            ci = blk.get('correctIndex')
            if not isinstance(opts, list) or len(opts) != 4 or not all(isinstance(o, str) for o in opts):
                errs.append(f'{name}: {label}: {blkname}.options braucht genau 4 Strings')
            elif not (isinstance(ci, int) and 0 <= ci < 4):
                errs.append(f'{name}: {label}: {blkname}.correctIndex ungueltig ({ci})')
        if fwd:
            if not q.get('sign') and not fwd.get('text'):
                errs.append(f'{name}: {label}: forward.text fehlt bei Textfrage')
            if q.get('sign') and 'text' in fwd:
                errs.append(f'{name}: {label}: forward.text bei Zeichenfrage unzulaessig')
        if rev:
            if not rev.get('text'):
                errs.append(f'{name}: {label}: reverse.text fehlt')
            if q.get('sign'):
                # Ableitung nur mit forward-Block ("nur Rueckfrage" hat freies text)
                if fwd and rev.get('text') != fwd['options'][fwd['correctIndex']]:
                    errs.append(f'{name}: {label}: reverse.text != richtige Vorwaertsoption')
                if rev['options'][rev['correctIndex']] != q['sign']:
                    errs.append(f'{name}: {label}: richtige reverse-Option != sign')
    print(f'{name}: {len(qs)} Fragen, Nr. {qs[0]["nr"]}..{qs[-1]["nr"]}')

if errs:
    print('\nFEHLER:')
    for e in errs:
        print(' ', e)
    sys.exit(1)
print('\nAlle Kategorien valide.')
