#!/usr/bin/env python3
"""Repariert die reverse-Bloecke in kap21.js: schliessende Klammer fehlt."""

import re

P = '/home/matthias/workspace/thw/page/kategorien/kap21.js'
txt = open(P).read()

# Der reverse-Block endet korrekt mit seiner eigenen } plus der } der Frage
pat = re.compile(r'("reverse": \{[\s\S]*?"correctIndex": \d+)\n    \},')
txt, n = pat.subn(r'\1\n      }\n    },', txt)
open(P, 'w').write(txt)
print(f'{n} reverse-Bloecke repariert')

# JSON-Gegenprobe
s = txt.index('"questions"')
body = txt[s:]
body = body[:body.rindex(']') + 1]
import json
data = json.loads('{' + body + '}')
n_rev = sum(1 for q in data['questions'] if q.get('reverse'))
print(f'JSON ok: {len(data["questions"])} Fragen, {n_rev} mit reverse-Block')
