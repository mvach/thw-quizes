#!/usr/bin/env python3
"""Debug: Rendert die Problem-Regionen (bsp_fst_verbau, bsp_stelle_west, und zum
Vergleich bsp_trupp_a_stadt) und analysiert die Pixel-/Farbverteilung."""
import pymupdf
from PIL import Image
import io
from collections import Counter

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
doc = pymupdf.open(PDF)

REGIONS = [
    ('bsp_trupp_a_stadt', 19, (64.2, 390.7, 108.0, 432.5)),
    ('bsp_fst_verbau',    19, (188.5, 391.9, 230.1, 427.2)),
    ('bsp_stelle_west',   19, (294.2, 390.0, 341.8, 432.6)),
    ('umgebung_abb7',     19, (56.0, 384.0, 350.0, 440.0)),
]

for name, idx, rect in REGIONS:
    page = doc[idx]
    pix = page.get_pixmap(matrix=pymupdf.Matrix(400 / 72, 400 / 72), clip=pymupdf.Rect(rect))
    img = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB')
    w, h = img.size
    cnt = Counter(img.getdata())
    print(f'--- {name} ({w}x{h}) ---')
    for color, n in cnt.most_common(6):
        print(f'   {color}: {n}')
    # dunkle Pixel (Schrift/Strich) zaehlen und BBox
    px = img.load()
    minx, miny, maxx, maxy = w, h, -1, -1
    dark = 0
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            if r + g + b < 600:
                dark += 1
                if x < minx:
                    minx = x
                if y < miny:
                    miny = y
                if x > maxx:
                    maxx = x
                if y > maxy:
                    maxy = y
    print(f'   dunkle Pixel: {dark}, bbox=({minx},{miny},{maxx},{maxy})')
