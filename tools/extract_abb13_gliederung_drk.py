#!/usr/bin/env python3
"""Extrahiert die taktische Gliederung der Logistik betrieben durch das
Deutsche Rote Kreuz aus Abb. 13 (S. 26, Seitenindex 25) fuer ein Beispiel
in Kapitel 2.2. Technik wie extract_abb5_9.py: 400 DPI rendern, Hintergrund
per Eckfarbe transparent, trimmen, padden.

Crop umfasst das breite Gliederungs-Rechteck inkl. Aufdruck "DRK" und dem
schwarzen Balken am unteren Rand, aber ohne die Bildunterschrift des
Handbuchs ("Taktische Gliederung der Logistik betrieben durch das Deutsche
Rote Kreuz", Text beginnt bei y=128.6).
"""
import os
import pymupdf
from PIL import Image
import io

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
OUT = '/home/matthias/workspace/thw/page/signs'
DPI = 400
PAD = 18

# Zeicheninhalt lt. Layout-Dump: Rechteck x 173.8..233.5 y 88.8..123.5
# (schwarz umrandet), Aufdruck DRK x 220.1..231.5 y 112.1..119.0,
# Balken x 174.1..233.3 y 119.4..123.7 – Crop mit 2 pt Rand
RECT = (171.8, 86.8, 235.5, 125.5)
NAME = 'bsp_gliederung_logistik_drk'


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
