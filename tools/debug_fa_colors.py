#!/usr/bin/env python3
"""Debug: Farbwerte im rohen (nicht transparent gemachten) Crop renders."""
import collections
import io

import pymupdf
from PIL import Image

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
doc = pymupdf.open(PDF)
page = doc[30]
# Lotsen-Bereich grob (aus Extraktionsreport: bbox ~ (286,86)-(346,155)? pt=60.1x68.7)
r = pymupdf.Rect(313, 86, 349, 155)
pix = page.get_pixmap(matrix=pymupdf.Matrix(2, 2), clip=r, alpha=False)
img = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB')
cnt = collections.Counter(img.getdata())
print('Lotsen-Region Top-Farben:')
for c, n in cnt.most_common(8):
    print(f'  {c}: {n}')

page = doc[30]
r = pymupdf.Rect(280, 120, 320, 180)  # Verpflegung-Bereich
pix = page.get_pixmap(matrix=pymupdf.Matrix(2, 2), clip=r, alpha=False)
img = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB')
cnt = collections.Counter(img.getdata())
print('Verpflegung-Region Top-Farben:')
for c, n in cnt.most_common(8):
    print(f'  {c}: {n}')

# Zeichnungen mit Fuellungen in der Verpflegung-Zeile suchen
for dr in page.get_drawings():
    r = dr['rect']
    if dr.get('fill') and 440 < (r.y0 + r.y1) / 2 < 520 and r.x0 > 280:
        print('fill-drawing:', [round(v, 1) for v in r], 'fill=', dr['fill'])
