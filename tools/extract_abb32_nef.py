#!/usr/bin/env python3
"""Extrahiert das Notarzteinsatzfahrzeug (NEF) aus Abb. 32 "Beispiel
Zusatzinformationen" (S. 47, Seitenindex 46, Abschnitt 2.2.2.4) fuer ein
Beispiel in Kapitel 2.2. Technik wie extract_abb27_stelle_entsorgung.py:
400 DPI rendern, Hintergrund per Flood-Fill vom Bildrand transparent –
die Innenflaeche des Fahrzeug-Umrisses ist eingeschlossen und bleibt
opak weiss.

Der Vektor-Layer enthaelt das Zeichen doppelt (obere Instanz y 221.2..255.7,
untere y 255.3..289.7); im Render ist nur die UNTERE sichtbar (das
Label "NEF" liegt bei y 265.1..271.9 in ihr) – Crop auf die untere.

Crop lt. Layout-Daten mit 2 pt Rand (untere Instanz, Strichbreite 1.0):
- Fahrzeug-Umriss (oberkante Windschutzscheibe-Kurve): (300.8, 255.3, 350.3, 284.6)
- Mittelvertikale:               x=325.8, y 260.6..284.3
- Horizontalteiler:              y=272.2, x 300.8..350.8
- kurzer Strich (Emblem):       y=278.2, x 319.8..331.8
- Raeder (Kreise):               (304.5,284.7,309.5,289.7), (341.4,284.7,346.4,289.7)
- Label "NEF":                   (302.2,265.1,312.6,271.9)
Bildunterschrift "Notarzteinsatzfahrzeug" beginnt bei y=295.5.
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

# Vereinigung Umriss/Raeder/Label mit 2 pt Rand
RECT = (298.8, 253.3, 352.8, 291.7)
NAME = 'bsp_fz_nef'


def remove_bg_floodfill(img, tol=45):
    """Entfernt Hintergrundfarbe nur dort, wo sie vom Bildrand aus
    erreichbar ist (Flood-Fill). Eingeschlossene Flaechen (Weiss
    innerhalb des Fahrzeug-Umrisses) bleiben unberuehrt."""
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
