#!/usr/bin/env python3
"""kap21.js: optionSigns-Bloecke entfernen und noReverse:true fuer 2.1-37..51 setzen."""
import re

P = '/home/matthias/workspace/thw/page/kategorien/kap21.js'
txt = open(P).read()

NRS = ['2.1-37', '2.1-38', '2.1-39', '2.1-40', '2.1-41', '2.1-42', '2.1-43',
       '2.1-44', '2.1-45', '2.1-46', '2.1-47', '2.1-48', '2.1-49', '2.1-50', '2.1-51']

changed = 0
for nr in NRS:
    pat = re.compile(
        r'("nr": "' + re.escape(nr) + r'"[\s\S]*?"correctIndex": \d+),\s*\n\s*"optionSigns": \{[\s\S]*?\n\s*\}')
    new, n = pat.subn(r'\1,\n      "noReverse": true', txt, count=1)
    if n != 1:
        print(f'FEHLER bei {nr}')
    else:
        txt = new
        changed += 1

open(P, 'w').write(txt)
print(f'{changed}/15 Fragen umgestellt, optionSigns entfernt: "optionSigns" nicht mehr enthalten:', '"optionSigns"' not in txt)
