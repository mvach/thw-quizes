#!/usr/bin/env python3
"""Extrahiert das Beispiel-Zeichen "geplante Grenze Einsatzabschnitt"
aus Abb. 43 "Beispiel Darstellung Planung 1" (gedruckte S. 68,
Seitenindex 67, Kapitel 6.2) fuer eine Beispiel-Frage in Kapitel 6.

Crop umfasst die gestrichelte Linie (Planungszustand) mit dem Label
"EA" in der Mitte – ohne die kursive Bildunterschrift (beginnt bei
y=137.5) und ohne das Nachbar-Beispiel JUH (rechts bis x=267.2).

Linie laut Vektordaten: zwei gestrichelte Pfade bei y=107.3,
x 298.7..315.5 und 325.6..342.5; Label "EA" (316.4,103.9)-(323.1,110.6)
– Crop mit 2 pt Rand.

Technik gemaess AGENTS.md (wie tools/extract_abb43_einsatznachsorgeteam.py):
400 DPI rendern (ohne alpha), Hintergrund per Flood-Fill vom Bildrand
entfernen, auf Tinte trimmen, 18 px Padding.

Aufruf: /usr/bin/python3.12 tools/extract_abb43_grenze_ea.py
"""
import os
import sys
from collections import deque
import pymupdf
from PIL import Image
import io

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PDF = os.path.join(ROOT, 'FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf')
OUT = os.path.join(ROOT, 'page', 'signs')
DPI = 400
PAD = 18
TOL = 45

NAME = 'bsp_grenze_einsatzabschnitt_geplant'
PAGE_INDEX = 67  # gedruckte S. 68
# Linie+Label (298.7,103.9)-(342.5,110.6) + 2 pt Rand
RECT = (296.7, 101.9, 344.5, 112.6)


def remove_bg_floodfill(img, tol=TOL):
    """Entfernt den Seitenhintergrund per Flood-Fill vom Bildrand."""
    img = img.convert('RGBA')
    w, h = img.size
    px = img.load()
    bg = px[0, 0][:3]

    def is_bg(p):
        return sum((p[i] - bg[i]) ** 2 for i in range(3)) ** 0.5 < tol

    seen = bytearray(w * h)
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if not seen[y * w + x] and is_bg(px[x, y]):
                seen[y * w + x] = 1
                q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if not seen[y * w + x] and is_bg(px[x, y]):
                seen[y * w + x] = 1
                q.append((x, y))
    while q:
        x, y = q.popleft()
        p = px[x, y]
        px[x, y] = (p[0], p[1], p[2], 0)
        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= nx < w and 0 <= ny < h and not seen[ny * w + nx] and is_bg(px[nx, ny]):
                seen[ny * w + nx] = 1
                q.append((nx, ny))
    return img


def main():
    doc = pymupdf.open(PDF)
    page = doc[PAGE_INDEX]
    words = [(w[4], pymupdf.Rect(w[:4])) for w in page.get_text('words')]
    crop = pymupdf.Rect(*RECT)

    def inside(r):
        return RECT[0] <= r.x0 and r.x1 <= RECT[2] and RECT[1] <= r.y0 and r.y1 <= RECT[3]

    # Sanity-Check: Label muss im Crop liegen
    hits = [r for w, r in words if w == 'EA']
    if not hits:
        raise SystemExit('Label-Wort "EA" nicht gefunden')
    if not any(inside(r) for r in hits):
        raise SystemExit(f'Label "EA" liegt nicht im Crop: {hits}')
    # Bildunterschrift und Nachbar-Beispiele duerfen nicht im Crop liegen
    for intruder in ('geplante', 'Grenze', 'Einsatz-', 'abschnitt', 'JUH'):
        for w, r in words:
            if w == intruder and not r.intersect(crop).is_empty:
                raise SystemExit(f'"{intruder}" ragt in den Crop: {r}')

    pix = page.get_pixmap(matrix=pymupdf.Matrix(DPI / 72, DPI / 72), clip=crop)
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


if __name__ == '__main__':
    sys.exit(main())
