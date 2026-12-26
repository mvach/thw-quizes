#!/usr/bin/env python3
"""Extrahiert den Geraetekraftwagen des Technischen Hilfswerks aus Abb. 14
"Beispiel Invertzeichen" (S. 26, Seitenindex 25) fuer ein Beispiel in
Kapitel 2.2. Technik wie extract_abb5_9.py: 400 DPI rendern, Hintergrund
per Eckfarbe transparent, trimmen, padden.

Das Invertzeichen ist eine blaue Linienzeichnung statt Fuellung;
remove_bg entfernt nur die weisse Hintergrundfarbe.

Crop umfasst die Fahrzeugkarosserie (blaue Kontur) inkl. der drei Raeder,
der Aufdrucke "GKW" und "THW" – aber ohne die Bildunterschrift des
Handbuchs ("Geraetekraftwagen des Technischen Hilfswerks", Text beginnt
bei y=405.8).
"""
import os
import pymupdf
from PIL import Image
import io

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
OUT = '/home/matthias/workspace/thw/page/signs'
DPI = 400
PAD = 18

# Zeicheninhalt lt. Layout-Dump: Karosserie x 277.6..332.6 y 362.3..394.7
# (blaue Kontur), Raeder y 394.9..400.4 (x 281.8..287.3, 302.2..307.7,
# 322.6..328.2), Aufdruck GKW x 294.5..315.8 y 373.6..385.1, Aufdruck THW
# x 313.6..328.1 y 385.2..393.0 – Crop mit 2 pt Rand
RECT = (275.6, 360.3, 334.6, 402.4)
NAME = 'bsp_gkw_thw_invert'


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
