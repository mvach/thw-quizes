#!/usr/bin/env python3
"""Extrahiert das Beispiel "vermutlich eine tote Person" aus Abb. 33
"Beispiel Zusatzinformationen Personen" (S. 49, Seitenindex 48, Kapitel 3)
fuer ein Beispiel in Kapitel 3. Technik wie extract_abb33_drei_verletzte.py:
400 DPI rendern, Hintergrund per Flood-Fill vom Bildrand transparent.

Zweites der drei Abb.-33-Beispiele (Raute + Vertikale + Horizontale =
tote Person, "? 1" ausserhalb des Zeichens unten links: Fragezeichen
vor der Zahl = "vermutlich", gelesen von links nach rechts – lt.
ACHTUNG-Notiz "das Fragezeichen steht daher direkt vor der Information
die unklar ist"). Die Bildunterschrift "vermutlich eine tote Person"
(kursiv, ab y=414.2) gehoert NICHT zum Zeichen.

Layout lt. Seiten-Analyse (Seitenindex 48):
- Raute:        (196.9,376.5,225.1,404.7), Strichbreite 1.0
- Vertikale:    x=211.0, y 376.5..404.7, Strichbreite 1.0
- Horizontale:  y=385.5, x 201.8..220.2, Strichbreite 1.0
- Text "? 1":   (189.2,398.7,200.4,410.3), BundesSansOffice-Bold 10pt
Crop mit 2 pt Rand; Nachbar-Beispiele liegen weit entfernt (erstes
endet bei x~121, drittes beginnt bei x~294).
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

# Raute (inkl. Strichbreite 0.5) x 196.4..225.6, y 376.0..405.2
# + Text "? 1" x 189.2..200.4, y 398.7..410.3, je 2 pt Rand
RECT = (187.2, 374.0, 227.6, 412.3)
NAME = 'bsp_vermutlich_tote_person'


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
                seen[y * w + x] =1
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
page = doc[48]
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
