#!/usr/bin/env python3
"""Extrahiert die Hoehenrettungsgruppe der Feuerwehr aus Abb. 14
"Beispiel Invertzeichen" (S. 26, Seitenindex 25) fuer ein Beispiel in
Kapitel 2.2. Technik wie extract_abb5_9.py: 400 DPI rendern, Hintergrund
per Eckfarbe transparent, trimmen, padden.

Das Invertzeichen hat eine rote Kontur statt Fuellung; remove_bg entfernt
nur die weisse Hintergrundfarbe, die roten Linien bleiben erhalten.

Crop umfasst das Gruppenzeichen inkl. der zwei Groessenpunkte ueber dem
Zeichen, des Hoehenrettungs-Symbols (Winkel mit Fahne und Pfeil), des
Aufdrucks "Fw" – aber ohne die Bildunterschrift des Handbuchs
("Hoehenrettungsgruppe der Feuerwehr", Text beginnt bei y=496.8).
"""
import os
import pymupdf
from PIL import Image
import io

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
OUT = '/home/matthias/workspace/thw/page/signs'
DPI = 400
PAD = 18

# Zeicheninhalt lt. Layout-Dump: Gruppe x 59.9..110.4 y 459.1..490.2
# (rote Kontur), Punkte x 71.3..99.1 y 451.9..456.7, Symbol x 74.5..90.5
# y 466.2..482.6, Aufdruck Fw x 100.3..107.5 y 483.1..489.9 –
# Crop mit 2 pt Rand
RECT = (57.9, 449.9, 112.4, 492.2)
NAME = 'bsp_hoehenrettungsgruppe_fw'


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
