#!/usr/bin/env python3
"""Layout-Dump Seite 56 (idx 55): Textzeilen + Vektorzeichnungen (Tab. 12)."""
import pymupdf

doc = pymupdf.open('/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf')
page = doc[55]
print('===== PAGE idx 55 (S. 56) =====')
d = page.get_text('dict')
for b in d['blocks']:
    if b['type'] != 0:
        continue
    for l in b['lines']:
        txt = ''.join(s['text'] for s in l['spans']).strip()
        if not txt:
            continue
        r = l['bbox']
        print(f'  T [{r[0]:6.1f},{r[1]:6.1f},{r[2]:6.1f},{r[3]:6.1f}] {txt!r}')
for dr in page.get_drawings():
    r = dr['rect']
    print(f'  D [{r[0]:6.1f},{r[1]:6.1f},{r[2]:6.1f},{r[3]:6.1f}] w={r.width:.1f} h={r.height:.1f} type={dr["type"]}')
