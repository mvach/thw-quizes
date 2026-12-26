#!/usr/bin/env python3
"""Extrahiert die Schnelle-Einsatz-Gruppe Sanitaetsdienst des ASB aus
A-STADT aus Abb. 32 "Beispiel Zusatzinformationen" (S. 47, Seitenindex 46,
Abschnitt 2.2.2.4) fuer ein Beispiel in Kapitel 2.2. Technik wie
extract_abb27_stelle_entsorgung.py: 400 DPI rendern, Hintergrund per
Flood-Fill vom Bildrand transparent – die Zell-Innenflaechen des Rasters
sind eingeschlossen und bleiben opak weiss.

Der Vektor-Layer enthaelt das Zeichen doppelt (obere Instanz y 214.2..250.3,
untere y 248.2..284.3); im Render ist nur die UNTERE sichtbar (die Labels
"SEG"/"ASB" und "A-STADT" liegen in/ihr) – Crop auf die untere.

Crop lt. Layout-Daten mit 2 pt Rand (untere Instanz, Strichbreite 1.0):
- Punkte (gefuellte Kreise): (151.8,248.2,156.7,253.1), (175.0,248.2,179.9,253.1)
- Rechteck:                  (141.6,255.5,191.3,284.3)
- Mittelvertikale:           x=166.5, y 255.6..284.3
- Horizontalteiler:           y=270.2, x 141.6..191.5
- "SEG":                     (143.0,256.1,152.9,262.9)
- "ASB":                     (180.0,277.3,190.1,284.2)
- "A-STADT" (Herkunft, gehoert zum Zeichen): (153.7,285.5,177.8,292.8)
Bildunterschrift "Schnelle-Einsatz-Gruppe Sanitaetsdienst ..." beginnt
bei y=295.5 – unterer Crop-Rand bleibt darunter.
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

# Vereinigung Punkte/Raster/A-STADT mit 2 pt Rand
RECT = (139.6, 246.2, 193.5, 294.8)
NAME = 'bsp_seg_asb_a_stadt'


def remove_bg_floodfill(img, tol=45):
    """Entfernt Hintergrundfarbe nur dort, wo sie vom Bildrand aus
    erreichbar ist (Flood-Fill). Eingeschlossene Flaechen (Zell-Innen-
    flaechen) bleiben unberuehrt."""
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
page = doc[46]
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
