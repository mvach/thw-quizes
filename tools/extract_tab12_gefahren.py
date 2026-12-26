#!/usr/bin/env python3
"""Extrahiert die drei Zeichen aus Tab. 12 "Zusatzinformationen
Gefahrenzeichen" (S. 56, Seitenindex 55, Kapitel 5.1) fuer Fragen in
Kapitel 5: "Gefahr", "vermutete Gefahr" (?-Zeichen) und "akute Gefahr"
(!-Zeichen). Technik wie extract_abb35_fkh.py: 400 DPI rendern,
Hintergrund per Flood-Fill vom Bildrand transparent.

Die Zeichen sind rote Umriss-Dreiecke mit weisser Fuellung (Fill weiss,
Stroke rot); das "?" bzw. "!" ist ebenfalls rot und liegt innerhalb der
Dreieckflaeche. Die im Inhaltsstrom doppelt vorhandenen, um 8.5 pt
versetzten Kopien werden von der PDF-Clip-Pfad nicht gerendert und
fehlen daher im Pixelpuffer.

Layout lt. Seiten-Analyse (Seitenindex 55, sichtbare Tinte):
- Gefahr:           Dreieck (282.6,284.1,302.4,300.7)
- vermutete Gefahr: Dreieck (284.6,314.6,304.0,331.3) + "?" (282.6,321.7,288.3,333.8)
- akute Gefahr:     Dreieck (284.6,344.0,304.1,360.6) + "!" (283.4,344.9,285.9,363.2)
Crops mit 2 pt Rand.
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

# (Name, Crop-Rect in pt)
SIGNS = [
    ('g_gefahr', (280.6, 282.1, 304.4, 302.7)),
    ('g_vermutete_gefahr', (280.6, 312.6, 306.0, 335.8)),
    ('g_akute_gefahr', (281.4, 342.0, 306.1, 365.2)),
]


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
page = doc[55]
for name, rect in SIGNS:
    pix = page.get_pixmap(matrix=pymupdf.Matrix(DPI / 72, DPI / 72), clip=pymupdf.Rect(*rect))
    img = Image.open(io.BytesIO(pix.tobytes('png')))
    img = remove_bg_floodfill(img)
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)
    canvas = Image.new('RGBA', (img.width + 2 * PAD, img.height + 2 * PAD), (0, 0, 0, 0))
    canvas.paste(img, (PAD, PAD))
    path = os.path.join(OUT, name + '.png')
    canvas.save(path)
    print(f'{name}: {canvas.size[0]}x{canvas.size[1]} -> {path}')
