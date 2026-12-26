#!/usr/bin/env python3
"""Nur-Lese-Analyse: Woerter + Vektorgeometrie in Abb. 10 (S. 24,
Seitenindex 23, Bereich y 70..160). Findet das DRK-Person-Zeichen und seine
Position, um es mit org_hiorg.png abzugleichen."""
import pymupdf

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'

doc = pymupdf.open(PDF)
page = doc[23]
print('--- Woerter y 70..170:')
for w in page.get_text('words'):
    x0, y0, x1, y1, word = w[0], w[1], w[2], w[3], w[4]
    if 70 < y0 < 170:
        print(f'  ({x0:.1f},{y0:.1f})-({x1:.1f},{y1:.1f}) {word!r}')
print('--- Drawings y 70..170:')
for d in page.get_drawings():
    r = d['rect']
    if r.y0 >= 70 and r.y1 <= 170:
        print('rect', [round(v, 1) for v in r],
              'fill', d.get('fill'), 'color', d.get('color'),
              'w', d.get('width'), 'items', [i[0] for i in d['items']][:8])
