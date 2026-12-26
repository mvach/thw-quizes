#!/usr/bin/env python3
"""Layout-Dump der Seiten idx 18-21 (S. 19-22): Textzeilen + Vektorzeichnungen."""
import pymupdf

doc = pymupdf.open('/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf')
for idx in (18, 19, 20, 21):
    page = doc[idx]
    print(f'===== PAGE idx {idx} (S. {idx+1}) =====')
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
        if r.width < 1.5 and r.height > 40:
            continue
        if r.height < 1.5 and r.width > 60:
            continue
        print(f'  D [{r[0]:6.1f},{r[1]:6.1f},{r[2]:6.1f},{r[3]:6.1f}] w={r.width:.1f} h={r.height:.1f} type={dr["type"]}')
