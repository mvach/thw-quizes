#!/usr/bin/env python3
"""Verifiziert die Tab.-14-Extraktion: Tinte-BBox der PDF-Zelle (in pt,
nach Eckfarben-Entfernung) gegen Inhalt-BBox des extrahierten PNGs (in pt).
Stimmen die Groessen ueberein, ist das Zeichen vollstaendig extrahiert."""
import io
import os

import pymupdf
from PIL import Image

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
SIGNS = '/home/matthias/workspace/thw/page/signs'
DPI = 400
PAD = 18

CELLS = [
    ('s_angeschlagen', 58, (269.0, 182.2, 376.0, 210.0)),
    ('s_teilzerstoert', 58, (269.0, 212.6, 376.0, 240.4)),
    ('s_totalzerstoert', 58, (269.0, 243.0, 376.0, 270.8)),
    ('s_versperrt', 58, (269.0, 273.4, 376.0, 301.2)),
    ('s_angeschlagen_raum', 58, (269.0, 303.9, 376.0, 331.7)),
    ('s_halbiert', 58, (269.0, 334.3, 376.0, 362.1)),
    ('s_schwalbennest', 58, (269.0, 364.7, 376.0, 392.5)),
    ('s_rutschflaeche', 58, (269.0, 395.2, 376.0, 423.0)),
    ('s_schichtung', 58, (269.0, 425.6, 376.0, 453.4)),
    ('s_ausgefuellt', 58, (269.0, 456.0, 376.0, 483.8)),
    ('s_ausgefuellt_kleinbroecklig', 59, (241.0, 97.1, 340.0, 124.9)),
    ('s_ausgefuellt_schichtung', 59, (241.0, 127.6, 340.0, 155.4)),
    ('s_ausgefuellt_wasser', 59, (241.0, 158.0, 340.0, 185.8)),
    ('s_randtruemmer', 59, (241.0, 188.4, 340.0, 216.2)),
    ('s_schwierig_befahrbar', 59, (241.0, 218.8, 340.0, 246.6)),
    ('s_nicht_befahrbar', 59, (241.0, 249.3, 340.0, 277.1)),
]

doc = pymupdf.open(PDF)
scale = DPI / 72.0
for name, pidx, rect in CELLS:
    page = doc[pidx]
    pix = page.get_pixmap(matrix=pymupdf.Matrix(scale, scale), clip=pymupdf.Rect(*rect))
    img = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGBA')
    w, h = img.size
    corner = img.getpixel((1, 1))[:3]
    px = img.load()
    minx, miny, maxx, maxy = w, h, -1, -1
    for y in range(h):
        for x in range(w):
            p = px[x, y]
            d = sum((p[i] - corner[i]) ** 2 for i in range(3)) ** 0.5
            if d >= 45:
                minx, miny = min(minx, x), min(miny, y)
                maxx, maxy = max(maxx, x), max(maxy, y)
    cell_w = (maxx - minx + 1) / scale
    cell_h = (maxy - miny + 1) / scale
    sign = Image.open(os.path.join(SIGNS, name + '.png'))
    sign_w = (sign.size[0] - 2 * PAD) / scale
    sign_h = (sign.size[1] - 2 * PAD) / scale
    ok = abs(cell_w - sign_w) < 1.2 and abs(cell_h - sign_h) < 1.2
    print(f'{name:28} Zelle {cell_w:5.1f}x{cell_h:5.1f}pt  Zeichen {sign_w:5.1f}x{sign_h:5.1f}pt  '
          f'{"OK" if ok else "ABWEICHUNG"}')
