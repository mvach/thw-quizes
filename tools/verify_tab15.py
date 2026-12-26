#!/usr/bin/env python3
"""Verifiziert die Tab.-15-Extraktion: Tinte-BBox der PDF-Zelle (in pt,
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
    ('bau_holzbalkendecke', 60, (269.0, 182.2, 376.0, 209.6)),
    ('bau_traegerdecke', 60, (269.0, 212.6, 376.0, 240.0)),
    ('bau_gewoelbedecke', 60, (269.0, 243.0, 376.0, 270.4)),
    ('bau_vollplattendecke', 60, (269.0, 273.4, 376.0, 300.8)),
    ('bau_freistehend', 60, (269.0, 303.9, 376.0, 331.3)),
    ('bau_einseitig', 60, (269.0, 334.3, 376.0, 361.7)),
    ('bau_beidseitig', 60, (269.0, 364.7, 376.0, 392.1)),
    ('bau_obere', 60, (269.0, 395.2, 376.0, 422.6)),
    ('bau_mittlere', 60, (269.0, 425.6, 376.0, 453.0)),
    ('bau_untere', 60, (269.0, 456.0, 376.0, 483.4)),
    ('bau_skelettbau', 60, (269.0, 486.4, 376.0, 513.8)),
    ('bau_stahlskelettbau', 61, (241.0, 97.1, 340.0, 124.5)),
    ('bau_hochfachwerk', 61, (241.0, 127.6, 340.0, 155.0)),
]

doc = pymupdf.open(PDF)
scale = DPI / 72.0
bad = 0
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
    if not ok:
        bad += 1
    print(f'{name:24} Zelle {cell_w:5.1f}x{cell_h:5.1f}pt  Zeichen {sign_w:5.1f}x{sign_h:5.1f}pt  '
          f'{"OK" if ok else "ABWEICHUNG"}')
print('ABWEICHUNGEN:', bad)
