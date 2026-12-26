#!/usr/bin/env python3
"""Layout-Dump Seiten 61+62 (idx 60/61): Textzeilen + Tabellenlinien (Tab. 15)."""
import pymupdf

doc = pymupdf.open('/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf')
for idx in (60, 61):
    page = doc[idx]
    print(f'===== PAGE idx {idx} (S. {idx + 1}) =====')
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
        # nur Linien und kleine Objekte (keine Text-Glyphen-Fuellungen im Kopf)
        if (r.width < 1.5 or r.height < 1.5) and r.width < 400 and r.height < 400:
            print(f'  D [{r[0]:6.1f},{r[1]:6.1f},{r[2]:6.1f},{r[3]:6.1f}] w={r.width:.1f} h={r.height:.1f} type={dr["type"]}')
