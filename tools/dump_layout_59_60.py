#!/usr/bin/env python3
"""Layout-Dump Seiten 59+60 (idx 58/59): Textzeilen + Vektorzeichnungen (Tab. 14)."""
import pymupdf

doc = pymupdf.open('/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf')
for idx in (58, 59):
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
        if r.width > 200 and r.height > 200:
            continue
        print(f'  D [{r[0]:6.1f},{r[1]:6.1f},{r[2]:6.1f},{r[3]:6.1f}] w={r.width:.1f} h={r.height:.1f} type={dr["type"]}')
