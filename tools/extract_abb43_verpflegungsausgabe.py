#!/usr/bin/env python3
"""Extrahiert das Beispiel-Zeichen "geplante Stelle Verpflegungsausgabe"
aus Abb. 43 "Beispiel Darstellung Planung 1" (gedruckte S. 68,
Seitenindex 67, Kapitel 6.2) fuer eine Beispiel-Frage in Kapitel 6.

Crop umfasst den gestrichelten Kreis (Planungszustand), das Pac-Man-
Symbol und das Label "Ausgabe Verpflegung" – ohne die kursive
Bildunterschrift (beginnt bei y=137.8) und ohne das Nachbar-Beispiel
"ENT THW" (blauer Rahmen ab x=134.7).

Technik gemaess AGENTS.md (wie tools/extract_tab17_tendenz.py):
400 DPI rendern (ohne alpha), Hintergrund per Flood-Fill vom Bildrand
entfernen, auf Tinte trimmen, 18 px Padding.

Aufruf: /usr/bin/python3.12 tools/extract_abb43_verpflegungsausgabe.py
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

NAME = 'bsp_verpflegungsausgabe_geplant'
PAGE_INDEX = 67  # gedruckte S. 68
# Kreis (63.3,87.4)-(93.5,117.7) + Label (61.9,118.1)-(95.2,133.4), je 2 pt Rand
RECT = (59.9, 85.4, 97.2, 135.4)


def remove_bg_floodfill(img, tol=TOL):
    """Entfernt den Seitenhintergrund per Flood-Fill vom Bildrand.
    Eingeschlossenes Weiss bleibt opak; offenes Weiss (Pac-Man-Inneres)
    ist mit dem Rand verbunden und wird transparent – auf weissem
    Quiz-Hintergrund sieht das identisch aus."""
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
    # Sanity-Check ueber exakte Wortmatches: Label muss im Crop liegen,
    # die kursive Bildunterschrift ("Verpflegungs-"/"ausgabe") nicht.
    words = {w[4]: pymupdf.Rect(w[:4]) for w in page.get_text('words')}
    for label in ('Ausgabe', 'Verpflegung'):
        r = words.get(label)
        if r is None:
            raise SystemExit(f'Label-Wort nicht gefunden: {label}')
        if not (RECT[0] <= r.x0 and r.x1 <= RECT[2] and RECT[1] <= r.y0 and r.y1 <= RECT[3]):
            raise SystemExit(f'Label "{label}" liegt nicht im Crop: {r}')
    for cap in ('Verpflegungs-', 'ausgabe', 'geplante'):
        r = words.get(cap)
        if r is not None and r.y0 < RECT[3] and r.x0 < RECT[2]:
            raise SystemExit(f'Bildunterschrift "{cap}" ragt in den Crop: {r}')

    pix = page.get_pixmap(matrix=pymupdf.Matrix(DPI / 72, DPI / 72),
                          clip=pymupdf.Rect(*RECT))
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
