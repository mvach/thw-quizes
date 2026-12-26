#!/usr/bin/env python3
"""Extrahiert die Brauchwasserstelle aus Abb. 19 "Beispiel Generierung von
Taktischen Zeichen 1" (S. 33, Seitenindex 32) fuer ein Beispiel in
Kapitel 2.2. Technik wie extract_abb5_9.py (400 DPI, trimmen, padden);
remove_bg per Flood-Fill vom Bildrand – Weiss innerhalb des Zeichens
bleibt opak (Anleitung Schritt 2.3).

Crop umfasst den Stelle-Kreis inkl. Brauchwasser-Symbol (drei
Wellenbaeuche) – aber ohne die Bildunterschrift des Handbuchs
("Stelle Brauchwasser", Text beginnt bei y=395.5).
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

# Zeicheninhalt lt. Kontrolle (ASCII-Render): Kreis x 167.6..202.8
# y 356.4..391.6 (schwarz umrandet – die sichtbare Kopie; get_drawings
# liefert diese Seite doppelt, sichtbar ist nur die +10 pt versetzte
# Kopie), Brauchwasser-Symbol x 172.4..199.2 y 372.5..375.9 –
# Crop mit 2 pt Rand
RECT = (165.6, 354.4, 204.8, 393.6)
NAME = 'bsp_brauchwasserstelle'


def remove_bg(img, tol=45):
    """Nur den von aussen erreichbaren Hintergrund transparent machen;
    eingeschlossene weisse Flaechen bleiben opak (Anleitung Schritt 2.3)."""
    img = img.convert('RGBA')
    w, h = img.size
    bg = img.getpixel((0, 0))[:3]
    px = img.load()
    cand = [[False] * w for _ in range(h)]
    for y in range(h):
        for x in range(w):
            p = px[x, y]
            if sum((p[i] - bg[i]) ** 2 for i in range(3)) ** 0.5 < tol:
                cand[y][x] = True
    seen = [[False] * w for _ in range(h)]
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if cand[y][x] and not seen[y][x]:
                seen[y][x] = True
                q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if cand[y][x] and not seen[y][x]:
                seen[y][x] = True
                q.append((x, y))
    while q:
        x, y = q.popleft()
        px[x, y] = (px[x, y][0], px[x, y][1], px[x, y][2], 0)
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nx, ny = x + dx, y + dy
            if 0 <= nx < w and 0 <= ny < h and cand[ny][nx] and not seen[ny][nx]:
                seen[ny][nx] = True
                q.append((nx, ny))
    return img


doc = pymupdf.open(PDF)
page = doc[32]
pix = page.get_pixmap(matrix=pymupdf.Matrix(DPI / 72, DPI / 72), clip=pymupdf.Rect(*RECT))
img = Image.open(io.BytesIO(pix.tobytes('png')))
img = remove_bg(img)
bbox = img.getbbox()
if bbox:
    img = img.crop(bbox)
canvas = Image.new('RGBA', (img.width + 2 * PAD, img.height + 2 * PAD), (0, 0, 0, 0))
canvas.paste(img, (PAD, PAD))
path = os.path.join(OUT, NAME + '.png')
canvas.save(path)
print(f'{NAME}: {canvas.size[0]}x{canvas.size[1]} -> {path}')
