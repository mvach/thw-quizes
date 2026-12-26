#!/usr/bin/env python3
"""Farben der Tab.-12-Zeichnungen auf S. 56 (idx 55) aus den Vektorpfaden."""
import pymupdf

doc = pymupdf.open('/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf')
page = doc[55]
for dr in page.get_drawings():
    r = dr['rect']
    if r.y1 > 490 or r.width > 100 or r.width < 1:
        continue
    print(f'[{r.x0:6.1f},{r.y0:6.1f},{r.x1:6.1f},{r.y1:6.1f}] type={dr["type"]} color={dr.get("color")} fill={dr.get("fill")}')
