#!/usr/bin/env python3
"""Extrahiert die Bergungsgruppe des Technischen Hilfswerks aus Abb. 14
"Beispiel Invertzeichen" (S. 26, Seitenindex 25) fuer ein Beispiel in
Kapitel 2.2. Technik wie extract_abb5_9.py: 400 DPI rendern, Hintergrund
per Eckfarbe transparent, trimmen, padden.

Das Invertzeichen hat eine blaue Kontur statt Fuellung; remove_bg entfernt
nur die weisse Hintergrundfarbe, die blauen Linien und Texte bleiben.

Crop umfasst das Gruppenzeichen inkl. der zwei Groessenpunkte ueber dem
Rechteck, des Aufdrucks "B" und des Aufdrucks "THW" – aber ohne die
Bildunterschrift des Handbuchs ("Bergungsgruppe des Technischen
Hilfswerks", Text beginnt bei y=405.8).
"""
import os
import pymupdf
from PIL import Image
import io

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
OUT = '/home/matthias/workspace/thw/page/signs'
DPI = 400
PAD = 18

# Zeicheninhalt lt. Layout-Dump: Rechteck x 59.9..107.9 y 371.7..399.6
# (blaue Kontur), Punkte x 69.6..96.9 y 364.6..369.3 (schwarz), Aufdruck B
# x 79.9..87.4 y 376.3..391.2, Aufdruck THW x 91.7..104.1 y 391.8..398.4 –
# Crop mit 2 pt Rand
RECT = (57.9, 362.6, 109.9, 401.6)
NAME = 'bsp_bergungsgruppe_thw_invert'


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
