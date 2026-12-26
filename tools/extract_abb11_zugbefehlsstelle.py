#!/usr/bin/env python3
"""Extrahiert die Zugbefehlsstelle eines Technischen Zuges aus Abb. 11
(S. 25, Seitenindex 24) fuer das Beispiel 2.2-108 in Kapitel 2.2.
Technik wie extract_abb5_9.py: 400 DPI rendern, Hintergrund per Eckfarbe
transparent, trimmen, padden.

Crop umfasst das komplette Zeichen inkl. Größenangabe (drei Punkte) und
der Aufdrucke THW/TZ, aber ohne die Bildunterschrift des Handbuchs
("Zugbefehlsstelle eines Technischen Zuges des Technischen Hilfswerks",
Text beginnt bei y=352.4).
"""
import os
import pymupdf
from PIL import Image
import io

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
OUT = '/home/matthias/workspace/thw/page/signs'
DPI = 400
PAD = 18

# Zeicheninhalt lt. Layout-Dump: Punkte x 263.5..292.7 y 294.1..299.1,
# Befehlsstellen-Rechteck x 252.4..303.8 y 301.3..343.7 – Crop mit 2 pt Rand
RECT = (250.4, 292.1, 305.8, 346.5)
NAME = 'bsp_zugbefehlsstelle_tz'


def remove_bg(img, tol=45):
    img = img.convert('RGBA')
    w, h = img.size
    bg = img.getpixel((0, 0))[:3]
    px = img.load()
    for y in range(h):
        for x in range(w):
            p = px[x, y]
            d = sum((p[i] - bg[i]) ** 2 for i in range(3)) ** 0.5
            if d < tol:
                px[x, y] = (p[0], p[1], p[2], 0)
    return img


doc = pymupdf.open(PDF)
page = doc[24]
pix = page.get_pixmap(matrix=pymupdf.Matrix(DPI / 72, DPI / 72), clip=pymupdf.Rect(*RECT))
img = Image.open(io.BytesIO(pix.tobytes('png')))
img = remove_bg(img)
bbox = img.getbbox()
if bbox:
    img = img.crop(bbox)
canvas = Image.new('RGBA', (img.width + 2 * PAD, img.height + 2 * PAD), (0, 0, 0, 0))
canvas.paste(img, (PAD, PAD))
path = os.path.join(OUT, NAME + '.png')
canvas.save(path)
print(f'{NAME}: {canvas.size[0]}x{canvas.size[1]} -> {path}')
