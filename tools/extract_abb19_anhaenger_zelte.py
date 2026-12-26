#!/usr/bin/env python3
"""Extrahiert den Anhaenger mit Zelten aus Abb. 19 "Beispiel Generierung
von Taktischen Zeichen 1" (S. 33, Seitenindex 32) fuer ein Beispiel in
Kapitel 2.2. Technik wie extract_abb5_9.py (400 DPI, trimmen, padden);
remove_bg per Flood-Fill vom Bildrand – Weiss innerhalb des Zeichens
bleibt opak (Anleitung Schritt 2.3).

Crop umfasst die Anhaenger-Karosserie (konkaver Dachbogen) inkl.
Deichsel-Balken links und Zelt-Dreieck – aber ohne die Bildunterschrift
des Handbuchs ("Anhaenger Zelte", Text beginnt bei y=294.2).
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

# Zeicheninhalt lt. Layout-Dump: Karosserie x 306.9..361.5 y 254.4..286.7
# (konkaver Dachbogen), Deichsel x 300.9..306.9 y 271.4..273.1,
# Zelt-Dreieck x 327.0..340.7 y 265.1..281.5 – Crop mit 2 pt Rand
RECT = (298.9, 252.4, 363.5, 288.7)
NAME = 'bsp_anhaenger_zelte'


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
