#!/usr/bin/env python3
"""Extrahiert den Verpflegungstrupp des Malteser Hilfsdienstes aus Abb. 18
"Beispiel Darstellung Fachaufgaben" (S. 32, Seitenindex 31) fuer ein
Beispiel in Kapitel 2.2. Technik wie extract_abb5_9.py (400 DPI, trimmen,
padden) – mit einer Ausnahme gem. Anleitung Schritt 2.3:

remove_bg entfernt nur den von aussen erreichbaren Hintergrund (Flood-Fill
vom Bildrand ueber die Hintergrundfarben-Kandidaten). Weiss INNERHALB des
Zeichens (hier: der weisse Innenraum des Rechtecks) bleibt opak.

Crop umfasst das Rechteck mit schwarzem Balken am unteren Rand, das
Verpflegungs-Symbol (Kreis mit Keil), den Groessenpunkt darueber und den
Aufdruck "MHD" – aber ohne die Bildunterschrift des Handbuchs
("Trupp Verpflegung des Malteser Hilfsdienstes", Text beginnt bei y=396.1).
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

# Zeicheninhalt lt. Layout-Dump: Rechteck x 280.2..331.3 y 362.5..392.0
# (schwarz umrandet), Balken x 279.9..331.3 y 388.8..392.0, Punkt
# x 303.7..308.2 y 355.5..360.1, Verpflegungs-Symbol x 298.6..312.9
# y 366.0..381.5, Aufdruck MHD x 319.2..330.3 y 383.0..388.8 –
# Crop mit 2 pt Rand
RECT = (277.9, 353.5, 333.3, 394.0)
NAME = 'bsp_trupp_verpflegung_mhd'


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
page = doc[31]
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
