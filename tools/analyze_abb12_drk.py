#!/usr/bin/env python3
"""Nur-Lese-Analyse: Vektorgeometrie des DRK-Zeichens in Abb. 12 (S. 25,
Seitenindex 24, Bereich y 85..185). Klrt, ob die Führungsperson des DRK dort
einen Balken ueber dem Kreis hat und wo das 'DRK'-Label steht."""
import pymupdf

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'

doc = pymupdf.open(PDF)
page = doc[24]
for d in page.get_drawings():
    r = d['rect']
    if r.y0 >= 80 and r.y1 <= 190:
        print('rect', [round(v, 1) for v in r],
              'fill', d.get('fill'), 'color', d.get('color'),
              'w', d.get('width'), 'items', [i[0] for i in d['items']][:8])
