#!/usr/bin/env python3
"""Listet alle Fragen (nr, sign/text, richtige Antwort) aller Kategorien."""
import json, glob

for f in sorted(glob.glob('/home/matthias/workspace/thw/page/kategorien/kap*.js')):
    txt = open(f).read()
    s = txt.index('"questions"')
    body = txt[s:]
    body = body[:body.rindex(']')+1]
    data = json.loads('{' + body + '}')
    print('###', f.split('/')[-1])
    for q in data['questions']:
        ident = q.get('sign', '(Text)')
        print(f"  {q['nr']:8} {ident:28} -> {q['options'][q['correctIndex']]}")
