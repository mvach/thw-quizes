#!/usr/bin/env python3
"""Layout-Analyse PDF-Seite 54 (Seitenindex 53): Text und Vektorzeichnungen,
um die Crop-Region fuer das FKH-Zeichen aus Abb. 35 zu bestimmen."""
import pymupdf

doc = pymupdf.open('/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf')
page = doc[53]
print("== TEXT ==")
for b in page.get_text('dict')['blocks']:
    for l in b.get('lines', []):
        for s in l['spans']:
            print(f"({s['bbox'][0]:.1f},{s['bbox'][1]:.1f},{s['bbox'][2]:.1f},{s['bbox'][3]:.1f}) "
                  f"size={s['size']:.1f} font={s['font']} '{s['text']}'")
print("== DRAWINGS ==")
for d in page.get_drawings():
    r = d['rect']
    print(f"({r.x0:.1f},{r.y0:.1f},{r.x1:.1f},{r.y1:.1f}) type={d['type']} "
          f"fill={d.get('fill')} color={d.get('color')} w={d.get('width')}")
