#!/usr/bin/env python3
"""Extrahiert die Massnahme "Retten aus Hoehen u. Tiefen" aus Abb. 18
"Beispiel Darstellung Fachaufgaben" (S. 32, Seitenindex 31) fuer ein
Beispiel in Kapitel 2.2. Technik wie extract_abb5_9.py: 400 DPI rendern,
Hintergrund per Eckfarbe transparent, trimmen, padden.

Crop umfasst das Dreieck (schwarze Kontur) inkl. des Retten-Symbols
(kleines Quadrat mit diagonal abgehender Linie) – aber ohne die
Bildunterschrift des Handbuchs ("Massnahme Retten aus Hoehen u. Tiefen",
Text beginnt bei y=298.9).
"""
import os
import pymupdf
from PIL import Image
import io

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
OUT = '/home/matthias/workspace/thw/page/signs'
DPI = 400
PAD = 18

# Zeicheninhalt lt. Layout-Dump: Dreieck x 133.5..170.9 y 259.1..292.3
# (schwarz umrandet), Quadrat x 152.2..158.5 y 272.9..279.2, Diagonale
# x 139.7..152.2 y 279.2..290.5 – Crop mit 2 pt Rand
RECT = (131.5, 257.1, 172.9, 294.3)
NAME = 'bsp_massnahme_retten_hoehen_tiefen'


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
page = doc[31]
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
