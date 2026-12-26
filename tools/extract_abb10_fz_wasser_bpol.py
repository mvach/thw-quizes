#!/usr/bin/env python3
"""Extrahiert das wassergebundene Fahrzeug der Bundespolizei aus Abb. 10
(S. 24, Seitenindex 23) fuer das Beispiel 2.2-109 in Kapitel 2.2.
Technik wie extract_abb5_9.py: 400 DPI rendern, Hintergrund per Eckfarbe
transparent, trimmen, padden.

Crop umfasst die gruen gefuellte Bootsform (Farbgebung BPOL) inkl. des
Aufdrucks "BPOL", aber ohne die Bildunterschrift des Handbuchs
("wassergebundenes Fahrzeug der Bundespolizei", Text beginnt bei y=341.7)
und ohne die Trennlinie bei y=285.4.
"""
import os
import pymupdf
from PIL import Image
import io

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
OUT = '/home/matthias/workspace/thw/page/signs'
DPI = 400
PAD = 18

# Zeicheninhalt lt. Layout-Dump: Bootsform x 163.2..198.9 y 258.5..276.3
# (Grund-Strichrahmen), Gruenfuellung x 164.9..197.5 y 259.9..274.7,
# Aufdruck BPOL x 196.5..211.2 y 267.9..275.1 – Crop mit 2 pt Rand
RECT = (161.2, 256.5, 213.2, 278.3)
NAME = 'bsp_fz_wasser_bpol'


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
page = doc[23]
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
