#!/usr/bin/env python3
"""Prueft die Konsistenz rund um page/signs/metadata.js (window.SIGN_METADATA:
Zeichen-Dateiname ohne .png -> { meaning }) – Pflicht vor jedem Commit:

1. Jede Frage, die ein Zeichen nutzt (kein Beispiel), hat einen Map-Eintrag,
   dessen "meaning" exakt der richtigen Vorwaertsoption bzw. reverse.text
   entspricht.
2. Jeder Map-Eintrag hat eine vorhandene PNG-Datei (keine toten Eintraege).
3. Jedes in Fragen als "sign" genutzte Zeichen ist in der Map vorhanden.
4. Kein Options-String in forward/reverse ist leer ("") – gegen ploetzlich
   leere Optionen im Editor/Quiz.

Abweichungen werden gemeldet, Exit-Code 1. Aufruf:
    python3 tools/check_sign_meanings.py
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIGNS = os.path.join(ROOT, 'page', 'signs')
INDEX = os.path.join(ROOT, 'page', 'index.html')
METADATA = os.path.join(SIGNS, 'metadata.js')
PUSH = 'CATEGORIES_DATA.push('


def load_categories():
    html = open(INDEX, encoding='utf-8').read()
    order = re.findall(r'chapter/(chap[^"/]+)\.js', html)
    cats = []
    for name in order:
        src = open(os.path.join(ROOT, 'page', 'chapter', name + '.js'),
                   encoding='utf-8').read()
        i = src.index(PUSH)
        cats.append(json.loads(src[i + len(PUSH):src.rindex(');')]))
    return cats


def _no_dupes(pairs):
    d = {}
    for k, v in pairs:
        if k in d:
            raise ValueError(f'doppelter Eintrag: {k}')
        d[k] = v
    return d


def load_metadata():
    """Liest window.SIGN_METADATA aus page/signs/metadata.js als Objekt
    (sign -> { meaning, ... }). Laedt den Objekt-Koerper als JSON – robust
    gegen mehrzeilige Eintraege und zukuenftige Properties; doppelte
    Schluessel (Kopierfehler bei Handpflege) sind ein Fehler."""
    src = open(METADATA, encoding='utf-8').read()
    marker = 'window.SIGN_METADATA ='
    start = src.index(marker) + len(marker)
    end = src.rindex('}')
    body = src[start:end].strip().rstrip(',')  # letzte Zeile hat Komma
    return json.loads(body + '}', object_pairs_hook=_no_dupes)


def main():
    errors = []
    if not os.path.exists(METADATA):
        print('FEHLER: page/signs/metadata.js fehlt')
        sys.exit(1)
    meta = load_metadata()
    pngs = {f[:-4] for f in os.listdir(SIGNS) if f.endswith('.png')}
    checked = 0

    for c in load_categories():
        for q in c.get('questions', []):
            # Regel 4: leere Optionen (alle Fragen, beide Richtungen)
            for d in ('forward', 'reverse'):
                b = q.get(d)
                if not b:
                    continue
                for idx, o in enumerate(b.get('options', [])):
                    if not isinstance(o, str) or not o.strip():
                        errors.append(f"{q.get('nr')}: {d}.options[{idx}] ist leer")

            sign = q.get('sign')
            if not sign or q.get('example'):
                continue
            # Regel 3: genutztes Zeichen muss in der Map sein
            if sign not in meta:
                errors.append(f"{q['nr']}: {sign} fehlt in metadata.js")
                continue
            if sign not in pngs:
                continue  # fehlende PNG meldet validate_kap.py
            entry = meta[sign]
            if (not isinstance(entry, dict) or not isinstance(entry.get('meaning'), str)
                    or not entry['meaning'].strip()):
                errors.append(f"metadata.js: Eintrag {sign} ohne gueltiges 'meaning'")
                continue
            # Regel 1: Map-Bedeutung == Frage
            expected = None
            fwd = q.get('forward')
            if fwd and isinstance(fwd.get('options'), list) \
                    and isinstance(fwd.get('correctIndex'), int) \
                    and 0 <= fwd['correctIndex'] < len(fwd['options']):
                expected = fwd['options'][fwd['correctIndex']]
            elif q.get('reverse') and q['reverse'].get('text'):
                expected = q['reverse']['text']
            if not expected:
                continue
            checked += 1
            if entry['meaning'] != expected:
                errors.append(f"{q['nr']}: metadata.js {entry['meaning']!r} "
                              f"!= Frage {expected!r} ({sign})")

    # Regel 2: Map-Eintraege ohne PNG
    for sign in sorted(set(meta) - pngs):
        errors.append(f'metadata.js: Eintrag {sign} ohne PNG-Datei')

    print(f'{checked} Zeichen-Fragen gegen metadata.js geprueft, '
          f'{len(errors)} Abweichungen')
    for e in errors:
        print(f'  FEHLER: {e}')
    sys.exit(1 if errors else 0)


if __name__ == '__main__':
    main()
