#!/usr/bin/env python3
"""Debug: alpha=True-Render der Regionen, Eckpixel im RGBA-Format."""
import pymupdf
from PIL import Image
import io

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
doc = pymupdf.open(PDF)
page = doc[19]
for name, rect in [
    ('bsp_trupp_a_stadt', (62.2, 388.7, 110.0, 434.5)),
    ('bsp_fst_verbau',    (186.5, 389.9, 232.1, 429.2)),
    ('bsp_stelle_west',   (292.2, 388.0, 343.8, 434.6)),
]:
    pix = page.get_pixmap(matrix=pymupdf.Matrix(400 / 72, 400 / 72), clip=pymupdf.Rect(rect), alpha=True)
    img = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGBA')
    w, h = img.size
    print(name, w, h)
    for p in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1), (w // 2, 2)]:
        print('   ', p, img.getpixel(p))
