#!/usr/bin/env python3
"""Extrahiert die Versorgungsstelle Verpflegung (Teil der Fuehrungsorganisation)
aus Abb. 13 (S. 26, Seitenindex 25) fuer ein Beispiel in Kapitel 2.2.
Technik wie extract_abb5_9.py: 400 DPI rendern, Hintergrund per Eckfarbe
transparent, trimmen, padden.

Crop umfasst den gelben Stelle-Kreis inkl. Verpflegungs-Symbol und dem
schwarzen Balken am unteren Rand (Teil der Fuehrungsorganisation), aber ohne
die Bildunterschrift des Handbuchs ("Versorgungsstelle Verpflegung als Teil
der Fuehrungsorganisation", Text beginnt bei y=128.6).
"""
import os
import pymupdf
from PIL import Image
import io

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
OUT = '/home/matthias/workspace/thw/page/signs'
DPI = 400
PAD = 18

# Zeicheninhalt lt. Layout-Dump: Kreis x 71.3..101.6 y 90.2..120.5
# (gelb gefuellt, schwarz umrandet), Verpflegungs-Symbol x 77.7..94.7
# y 94.4..112.9, Fuehrungsbalken x 74.7..98.3 y 114.8..120.5 – Crop mit 2 pt Rand
RECT = (69.3, 88.2, 103.6, 122.5)
NAME = 'bsp_versorgungsstelle_verpflegung'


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
page = doc[25]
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
