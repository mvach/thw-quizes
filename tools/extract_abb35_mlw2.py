#!/usr/bin/env python3
"""Extrahiert das Beispiel "Mannschaftslastwagen II des Technischen
Hilfswerks, geländegängig" aus Abb. 35 "Beispiel Fahrzeuge THW"
(S. 54, Seitenindex 53, Kapitel 4) fuer ein Beispiel in Kapitel 4.
Technik wie extract_abb35_fkh.py: 400 DPI rendern, Hintergrund per
Flood-Fill vom Bildrand transparent.

Das "THW"-Label unter dem Fahrzeugzeichen ist die Organisationszugehoerigkeit
und gehoert zum Zeichen; die kursive Beschreibung "Mannschaftslastwagen II /
des Technischen Hilfswerks, / geländegängig" (ab y=125.0) ist Bildunterschrift
und bleibt ausserhalb des Crops.

Layout lt. Seiten-Analyse (Seitenindex 53, Strichbreite 1.0):
- Aufbaurechteck (oben konkav): (193.5,92.4,232.7,115.5)
- Raeder (3): (196.5,115.7,200.4,119.6), (211.1,115.7,215.0,119.6),
  (225.6,115.7,229.6,119.6)
- "MLW II": (202.0,100.5,224.1,108.6), Bold 7.0 pt
- "THW":    (219.8,108.9,230.1,114.4), Bold 4.8 pt
Crop mit 2 pt Rand.
"""
import os
from collections import deque
import pymupdf
from PIL import Image
import io

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
OUT = '/home/matthias/workspace/thw/page/signs'
DPI = 400
PAD = 18

# Tinte x 193.5..232.7, y 92.4..119.6, 2 pt Rand
RECT = (191.5, 90.4, 234.7, 121.6)
NAME = 'bsp_mlw2_thw'


def remove_bg_floodfill(img, tol=45):
    """Entfernt Hintergrundfarbe nur dort, wo sie vom Bildrand aus
    erreichbar ist (Flood-Fill). Eingeschlossene Flaechen bleiben opak."""
    img = img.convert('RGBA')
    w, h = img.size
    bg = img.getpixel((0, 0))[:3]
    px = img.load()
    seen = bytearray(w * h)
    queue = deque()

    def close(x, y):
        p = px[x, y]
        return sum((p[i] - bg[i]) ** 2 for i in range(3)) ** 0.5 < tol

    for x in range(w):
        for y in (0, h - 1):
            if close(x, y) and not seen[y * w + x]:
                seen[y * w + x] = 1
                queue.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if close(x, y) and not seen[y * w + x]:
                seen[y * w + x] = 1
                queue.append((x, y))
    while queue:
        x, y = queue.popleft()
        p = px[x, y]
        px[x, y] = (p[0], p[1], p[2], 0)
        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= nx < w and 0 <= ny < h and not seen[ny * w + nx] and close(nx, ny):
                seen[ny * w + nx] = 1
                queue.append((nx, ny))
    return img


doc = pymupdf.open(PDF)
page = doc[53]
pix = page.get_pixmap(matrix=pymupdf.Matrix(DPI / 72, DPI / 72), clip=pymupdf.Rect(*RECT))
img = Image.open(io.BytesIO(pix.tobytes('png')))
img = remove_bg_floodfill(img)
bbox = img.getbbox()
if bbox:
    img = img.crop(bbox)
canvas = Image.new('RGBA', (img.width + 2 * PAD, img.height + 2 * PAD), (0, 0, 0, 0))
canvas.paste(img, (PAD, PAD))
path = os.path.join(OUT, NAME + '.png')
canvas.save(path)
print(f'{NAME}: {canvas.size[0]}x{canvas.size[1]} -> {path}')
