#!/usr/bin/env python3
"""Extrahiert die Versorgungsstelle Materialerhaltung aus Abb. 13
(S. 26, Seitenindex 25) fuer ein Beispiel in Kapitel 2.2.
Technik wie extract_abb5_9.py: 400 DPI rendern, Hintergrund per Eckfarbe
transparent, trimmen, padden.

Crop umfasst den ungewollt (schwarz/weiss) gezeichneten Stelle-Kreis inkl.
Materialerhaltungs-Symbol (liegender Doppel-T-Balken) und dem schwarzen
Balken am unteren Rand (Teil der Fuehrungsorganisation), aber ohne die
Bildunterschrift des Handbuchs ("Versorgungsstelle Materialerhaltung",
Text beginnt bei y=128.6).
"""
import os
import pymupdf
from PIL import Image
import io

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
OUT = '/home/matthias/workspace/thw/page/signs'
DPI = 400
PAD = 18

# Zeicheninhalt lt. Layout-Dump: Kreis x 294.5..324.8 y 90.2..120.5
# (schwarz umrandet, ungefuellt), Materialerhaltungs-Symbol x 300.7..318.8
# y 103.5..108.9, Fuehrungsbalken x 297.9..321.5 y 114.8..120.5 –
# Crop mit 2 pt Rand
RECT = (292.5, 88.2, 326.8, 122.5)
NAME = 'bsp_versorgungsstelle_materialerhaltung'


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
