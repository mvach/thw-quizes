#!/usr/bin/env python3
"""Extrahiert das Beispiel "Lastkraftwagen Kipper aus A-DORF mit dem
Kennzeichen AD-DD 123" aus Abb. 34 "Beispiel Zusatzinformationen Kfz"
(S. 51, Seitenindex 50, Kapitel 4) fuer ein Beispiel in Kapitel 4.
Technik wie extract_abb33_drei_verletzte.py: 400 DPI rendern,
Hintergrund per Flood-Fill vom Bildrand transparent.

Lt. Handbuchtext (S. 51) kann "neben der Herkunft des Fahrzeuges, ein
Kfz-Kennzeichen hinzugefuegt" werden – "Beides wird unter dem
Taktischen Zeichen notiert": Die Zeilen "A-DORF" und "AD-DD 123"
gehoeren also zum Zeichen, die kursive Beschreibung "Lastkraftwagen
Kipper aus A-DORF / mit dem Kennzeichen AD-DD 123" (ab y=422.5) ist
Bildunterschrift und bleibt ausserhalb des Crops (Render-Check:
letzte Tinte im Crop ist die Glyph-Unterkante von "AD-DD 123" bei
y~419.6).

Layout lt. Seiten-Analyse (Seitenindex 50, Strichbreite 0.63):
- Aufbaurechteck (Sattelprofil): (199.0,371.7,249.1,401.3)
- Raeder (3): (202.8,401.5,207.8,406.5), (221.4,401.5,226.4,406.5),
  (240.0,401.5,245.1,406.5)
- "LKW-K":    (211.7,384.1,236.4,393.6), Bold 8.2 pt
- "A-DORF":   (214.1,407.6,234.1,414.2), Bold 5.7 pt
- "AD-DD 123":(210.6,414.4,237.6,421.0), Bold 5.7 pt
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

# Tinte x 198.7..249.4, y 371.4..419.6 (Glyph-Unterkante), 2 pt Rand
RECT = (196.7, 369.4, 251.4, 421.6)
NAME = 'bsp_lkw_kipper_a_dorf'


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
page = doc[50]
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
