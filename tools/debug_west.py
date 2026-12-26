#!/usr/bin/env python3
"""Debug bsp_stelle_west: Eckfarben des gepadueten Crops und Farbverteilung."""
import pymupdf
from PIL import Image
import io
from collections import Counter

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
doc = pymupdf.open(PDF)
page = doc[19]
rect = pymupdf.Rect(292.2, 388.0, 343.8, 434.6)
pix = page.get_pixmap(matrix=pymupdf.Matrix(400 / 72, 400 / 72), clip=rect)
img = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB')
w, h = img.size
print('size:', w, h)
print('Ecken:', img.getpixel((0, 0)), img.getpixel((w - 1, 0)), img.getpixel((0, h - 1)), img.getpixel((w - 1, h - 1)))
cnt = Counter(img.getdata())
for color, n in cnt.most_common(8):
    print(' ', color, n)
# wo liegen dunkle Pixel?
px = img.load()
rows = {}
for y in range(h):
    dark = sum(1 for x in range(w) if sum(px[x, y]) < 600)
    if dark:
        rows[y] = dark
ys = sorted(rows)
print('dunkle Zeilen von', ys[0], 'bis', ys[-1], '- Anzahl Zeilen mit Inhalt:', len(ys))
