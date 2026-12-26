#!/usr/bin/env python3
"""ASCII-Render aller Tab.-14-Zellen (S. 59 idx 58, S. 60 idx 59)."""
import io
import sys

import pymupdf
from PIL import Image

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'


def cls(p):
    r, g, b = p[:3]
    if r > 240 and g > 240 and b > 240:
        return '.'
    if b > 200 and r < 220 and g < 230:
        if r > 190:
            return 'l'
        if r > 120:
            return 'm'
        return 'B'
    return '#'


def render(idx, rect, w=90):
    doc = pymupdf.open(PDF)
    page = doc[idx]
    r = pymupdf.Rect(*rect)
    scale = w / r.width
    h = max(6, int(r.height * scale / 2.1))
    pix = page.get_pixmap(matrix=pymupdf.Matrix(4, 4), clip=r, alpha=False)
    img = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB').resize((w, h))
    px = img.load()
    for y in range(h):
        print(''.join(cls(px[x, y]) for x in range(w)))


ROWS_59 = [
    ('angeschlagen', 180.7), ('teilzerstoert', 211.1), ('totalzerstoert', 241.5),
    ('versperrter Raum', 271.9), ('angeschlagener Raum', 302.4),
    ('halbierter Raum', 332.8), ('Schwalbennest', 363.2), ('Rutschflaeche', 393.7),
    ('Schichtung', 424.1), ('ausgefuellter Raum', 454.5),
]
ROWS_60 = [
    ('ausgefuellt kleinbröcklig', 95.5), ('ausgefuellt Schichtung', 125.9),
    ('ausgefuellt Wasser', 156.3), ('Randtruemmer', 186.7),
    ('schwierig befahrbar', 217.1), ('nicht befahrbar', 247.5),
]

which = sys.argv[1]
if which == '59':
    for name, y in ROWS_59:
        print(f'--- S.59 {name} (y {y:.1f}) ---')
        render(58, (267.9, y + 1, 377, y + 29.4))
else:
    for name, y in ROWS_60:
        print(f'--- S.60 {name} (y {y:.1f}) ---')
        render(59, (239.5, y + 1, 380, y + 29.4))
