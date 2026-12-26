#!/usr/bin/env python3
"""Extrahiert die/den Zugfuehrer/in eines Fachzuges Logistik des
Technischen Hilfswerks aus Abb. 17 (S. 29, Seitenindex 28) fuer ein
Beispiel in Kapitel 2.2. Technik wie extract_abb5_9.py: 400 DPI rendern,
Hintergrund per Eckfarbe transparent, trimmen, padden.

Crop umfasst das Quadrat (schwarze Kontur, blaues Feld mit weissem
Aufdruck "Log"), die drei Groessenpunkte darueber und den Aufdruck "THW"
unten rechts (ueberlappend zur Kante) – aber ohne die Bildunterschrift des
Handbuchs ("Zugfuehrer/in eines Fachzuges Logistik des Technischen
Hilfswerks", Text beginnt bei y=131.9).
"""
import os
import pymupdf
from PIL import Image
import io

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
OUT = '/home/matthias/workspace/thw/page/signs'
DPI = 400
PAD = 18

# Zeicheninhalt lt. Layout-Dump: Punkte x 282.2..298.7 y 91.0..95.0,
# Quadrat x 274.1..306.6 y 96.8..129.3 (schwarz umrandet), blaues Feld
# x 276.8..303.9 y 104.6..126.6, Aufdruck Log x 283.6..297.4 y 107.3..117.7,
# Aufdruck THW x 299.3..313.4 y 120.2..127.7 – Crop mit 2 pt Rand
RECT = (272.1, 89.0, 315.4, 131.3)
NAME = 'bsp_zugfuehrer_fachzug_logistik'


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
page = doc[28]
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
