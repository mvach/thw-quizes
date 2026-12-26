#!/usr/bin/env python3
"""Extrahiert den Meldekopf (gelber Kreis mit schwarzem "M") aus
Abb. 27 "Beispiel Stellen" (S. 42, Seitenindex 41) fuer ein Beispiel
in Kapitel 2.2. Technik wie extract_abb13_versorgungsstelle.py:
400 DPI rendern (ohne alpha), Hintergrund per Eckfarbe transparent,
trimmen, padden.

Crop umfasst nur den gelben Kreis mit schwarzer Umrandung und dem
Buchstaben "M" – ohne die Bildunterschrift ("Meldekopf als Teil der
Fuehrungsorganisation", Text beginnt bei y=205.8) und ohne das
Absatz-Textstueck darueber ("Beispiel:", endet bei y=155.2).

Der Kreis laut Vektordaten: fill-Rechteck (50.2, 163.6, 87.2, 200.7),
gelb (1.0, 0.9487, 0.0), schwarzer Strich 0.84 pt, Bezier-Punkte
bestaetigen Durchmesser 37.0 pt – Crop mit 2 pt Rand.
"""
import os
import pymupdf
from PIL import Image
import io

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
OUT = '/home/matthias/workspace/thw/page/signs'
DPI = 400
PAD = 18

# Kreis x 50.2..87.2 y 163.6..200.7 – Crop mit 2 pt Rand
RECT = (48.2, 161.6, 89.2, 202.7)
NAME = 'bsp_meldekopf'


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
page = doc[41]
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
