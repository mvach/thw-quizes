#!/usr/bin/env python3
"""Extrahiert die Stelle Entsorgung (schwarzer Kreis, gruene Mulltonnen-
Piktogramm) aus Abb. 27 "Beispiel Stellen" (S. 42, Seitenindex 41) fuer
ein Beispiel in Kapitel 2.2. Technik wie extract_abb27_meldekopf.py,
aber Hintergrund per Flood-Fill vom Bildrand: Das Weisz zwischen
Piktogramm und Kreis ist EINGESCHLOSSEN und bleibt opak weisz
(Regel: Weiss innerhalb eines Zeichens nie transparent).

Der Vektor-Layer enthaelt das Zeichen doppelt (y 360.5..397.6 und
393.8..430.9 ueberlappend); im Render ist nur die OBERE Instanz
sichtbar (die Bildunterschrift "Stelle Entsorgung" liegt bei
y 401.1..410.7 und kollidierte mit der unsichtbaren unteren Kopie) –
Crop auf die obere.

Crop lt. Layout-Daten mit 2 pt Rand:
- Kreis nur Strich, w 0.675: (68.1, 360.5, 105.3, 397.6)
- Piktogramm (Tonnen-Koerper): (74.1, 365.7, 99.6, 392.2) und Anbauteile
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

# Kreis x 68.1..105.3 y 360.5..397.6 – Crop mit 2 pt Rand
RECT = (66.1, 358.5, 107.3, 399.6)
NAME = 'bsp_stelle_entsorgung'


def remove_bg_floodfill(img, tol=45):
    """Entfernt Hintergrundfarbe nur dort, wo sie vom Bildrand aus
    erreichbar ist (Flood-Fill). Eingeschlossene Flaechen (Weiss innerhalb
    der Kreislinie) bleiben unberuehrt."""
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
page = doc[41]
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
