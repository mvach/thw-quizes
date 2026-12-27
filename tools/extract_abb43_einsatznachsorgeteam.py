#!/usr/bin/env python3
"""Extrahiert das Beispiel-Zeichen "geplantes Einsatznachsorgeteam des
THW" aus Abb. 43 "Beispiel Darstellung Planung 1" (gedruckte S. 68,
Seitenindex 67, Kapitel 6.2) fuer eine Beispiel-Frage in Kapitel 6.

Crop umfasst den blauen gestrichelten Rahmen (Planungszustand) mit den
Labels "ENT" und "THW" – ohne die kursive Bildunterschrift (beginnt bei
y=137.5) und ohne die Nachbar-Beispiele (Verpflegungsausgabe links bis
x=95.2, JUH rechts ab x=234.5).

Rahmen laut Vektordaten: blaue Strich-Zeichnungen, Union
x 134.7..189.1, y 89.7..121.3 – Crop mit 2 pt Rand.

Technik gemaess AGENTS.md (wie tools/extract_abb43_verpflegungsausgabe.py):
400 DPI rendern (ohne alpha), Hintergrund per Flood-Fill vom Bildrand
entfernen, auf Tinte trimmen, 18 px Padding.

Aufruf: /usr/bin/python3.12 tools/extract_abb43_einsatznachsorgeteam.py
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

NAME = 'bsp_einsatznachsorgeteam_thw_geplant'
PAGE_INDEX = 67  # gedruckte S. 68
# Rahmen (134.7,89.7)-(189.1,121.3) + 2 pt Rand
RECT = (132.7, 87.7, 191.1, 123.3)


def remove_bg_floodfill(img, tol=TOL):
    """Entfernt den Seitenhintergrund per Flood-Fill vom Bildrand.
    Durch die Strichluecken verbundnes Weiss (Rahmen-Inneres) wird
    transparent – auf weissem Quiz-Hintergrund identisch zum PDF."""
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

    def inside(r):
        return RECT[0] <= r.x0 and r.x1 <= RECT[2] and RECT[1] <= r.y0 and r.y1 <= RECT[3]

    # Sanity-Check: Labels muessen im Crop liegen ("THW" kommt auf der
    # Seite mehrfach vor – irgendein Treffer muss passen)
    for label in ('ENT', 'THW'):
        hits = [r for w, r in words if w == label]
        if not hits:
            raise SystemExit(f'Label-Wort nicht gefunden: {label}')
        if not any(inside(r) for r in hits):
            raise SystemExit(f'Label "{label}" liegt nicht im Crop: {hits}')
    # Bildunterschrift und Nachbar-Beispiele duerfen nicht im Crop liegen
    for intruder in ('geplantes', 'Einsatznachsorge-', 'JUH', 'geplante/r'):
        for w, r in words:
            if w == intruder and r.intersect(pymupdf.Rect(*RECT)) and not r.is_empty:
                raise SystemExit(f'"{intruder}" ragt in den Crop: {r}')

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
