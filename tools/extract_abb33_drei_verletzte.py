#!/usr/bin/env python3
"""Extrahiert das Beispiel "drei verletzte Personen" aus Abb. 33
"Beispiel Zusatzinformationen Personen" (S. 49, Seitenindex 48, Kapitel 3)
fuer ein Beispiel in Kapitel 3. Technik wie extract_abb32_seg_asb.py:
400 DPI rendern, Hintergrund per Flood-Fill vom Bildrand transparent.

Erstes der drei Abb.-33-Beispiele (Raute + Vertikale = verletzte Person,
Ziffer "3" ausserhalb des Zeichens unten links = Anzahl; lt. Handbuch-
Text "koennen ausserhalb des Zeichens Informationen ueber die Anzahl
und Wahrscheinlichkeit angebracht werden"). Die Bildunterschrift
"drei verletzte Personen" (kursiv, ab y=414.2) gehoert NICHT zum
Zeichen und bleibt unterhalb des Crop-Rands.

Layout lt. Seiten-Analyse (Seitenindex 48):
- Raute:        (92.5,376.5,120.7,404.7), Strichbreite 1.0
- Vertikale:    x=106.6, y 376.5..404.7, Strichbreite 1.0
- Ziffer "3":   (89.0,398.7,94.0,410.3), BundesSansOffice-Bold 10pt
Crop mit 2 pt Rand um die sichtbare Tinte (Raute inkl. Strichbreite,
Ziffer); die Nachbar-Beispiele ("? 1" ab x=189.2) liegen weit entfernt.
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

# Raute (inkl. Strichbreite 0.5) x 92.0..121.2, y 376.0..405.2
# + Ziffer "3" x 89.0..94.0, y 398.7..410.3, je 2 pt Rand
RECT = (87.0, 374.0, 123.2, 412.3)
NAME = 'bsp_drei_verletzte_personen'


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
