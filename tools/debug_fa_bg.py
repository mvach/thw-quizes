#!/usr/bin/env python3
"""Debug: Woher kommt der blaue Hintergrund in der Darstellungs-Spalte?"""
import pymupdf

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
doc = pymupdf.open(PDF)
for idx in (28, 29, 30, 31):
    page = doc[idx]
    print(f'=== idx {idx}: images ===')
    for im in page.get_images(full=True):
        xref = im[0]
        try:
            rects = page.get_image_rects(xref)
        except Exception as e:
            rects = [f'Fehler {e}']
        print(f'  xref={xref} name={im[7]!r} rects={[tuple(round(v,1) for v in r) for r in rects]}')
    # Zeichnungen mit nicht-weisser Fuellung in der Symbolspalte
    fills = []
    for dr in page.get_drawings():
        r = dr['rect']
        f = dr.get('fill')
        if f and not all(c > 0.95 for c in f) and r.x0 > 250 and r.width > 20:
            fills.append((tuple(round(v, 1) for v in r), tuple(round(c, 2) for c in f)))
    print(f'  fill-Zeichnungen (x0>250, w>20): {len(fills)}')
    for fr, fc in fills[:10]:
        print(f'    {fr} fill={fc}')
