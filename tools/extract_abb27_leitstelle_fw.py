#!/usr/bin/env python3
"""Extrahiert die ortsfeste Leitstelle der Feuerwehr (gelber Kreis, schwarze
obere Haelfte, Dach-Dreieck, "LSt" im Zeichen, "Fw" unten rechts) aus
Abb. 27 "Beispiel Stellen" (S. 42, Seitenindex 41) fuer ein Beispiel in
Kapitel 2.2. Technik wie extract_abb27_meldekopf.py: 400 DPI rendern
(ohne alpha), Hintergrund per Eckfarbe transparent, trimmen, padden.

Der Vektor-Layer enthaelt das Zeichen doppelt (identische Kopien bei
y 130.6..164.9 und y 163.9..200.2 ueberlappend); im Render ist nur die
untere Instanz sichtbar, die obere wird nicht gezeichnet – Crop auf die
untere. "Fw" (Organisations-Label, x 323.8..333.2) gehoert zum Zeichen,
die Bildunterschrift ("Leitstelle der Feuerwehr, ortsfest", ab y=205.8)
nicht.

Crop lt. Layout-Daten mit 2 pt Rand:
- Dach (nur Strich):        (290.5, 163.9, 330.0, 174.1)
- Kreis gelb mit Kontur:   (295.7, 167.7, 326.2, 198.2)
- obere Haelfte schwarz:   (297.7, 166.9, 324.4, 175.4)
- "LSt":                   (304.5, 178.1, 318.3, 189.9)
- "Fw":                    (323.8, 191.4, 333.2, 200.2)
"""
import os
import pymupdf
from PIL import Image
import io

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
OUT = '/home/matthias/workspace/thw/page/signs'
DPI = 400
PAD = 18

# Vereinigung Dach..Kreis..Fw mit 2 pt Rand
RECT = (288.5, 161.9, 335.2, 202.2)
NAME = 'bsp_leitstelle_fw'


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
