#!/usr/bin/env python3
"""Extrahiert das Krankenhaus aus Abb. 31 "Beispiel Gebäude" (S. 46,
Seitenindex 45, Abschnitt 2.2.2.3) fuer ein Beispiel in Kapitel 2.2.
Technik wie extract_abb27_stelle_entsorgung.py: 400 DPI rendern,
Hintergrund per Flood-Fill vom Bildrand transparent – die Innenflaeche
des Haus-Umrisses ist eingeschlossen und bleibt opak weiss.

Reine Strichzeichnung (keine Fuellung, keine Doppel-Instanz), Strich-
breite 1.0:
- Haus-Umriss (Satteldach + Rechteck): (128.6, 304.9, 177.3, 337.5)
- First-/Trennlinie:                  y=314.7, x 128.6..177.3
- Mittelvertikale:                    x=153.1, y 314.7..338.0
- Mittelhorizontale:                  y=326.0, x 128.6..177.1
- kleine Vertikale links:             x=141.0, y 320.7..332.0
- kleine Vertikale rechts:            x=165.2, y 320.7..332.0

Bildunterschrift "Krankenhaus" beginnt bei y=352.4, Absatz-"Beispiel:"
darueber endet bei y=295.8 – beides ausserhalb des Crops.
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

# Vereinigung aller Strichzeichnungen mit 2 pt Rand
RECT = (126.6, 302.9, 179.3, 340.0)
NAME = 'bsp_krankenhaus'


def remove_bg_floodfill(img, tol=45):
    """Entfernt Hintergrundfarbe nur dort, wo sie vom Bildrand aus
    erreichbar ist (Flood-Fill). Eingeschlossene Flaechen (Weiss
    innerhalb des Haus-Umrisses) bleiben unberuehrt."""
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
page = doc[45]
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
