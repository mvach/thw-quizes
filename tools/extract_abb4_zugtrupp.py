#!/usr/bin/env python3
"""Extrahiert das Zugtrupp-Zeichen aus Abb. 4 (S. 17, Lagekarte Zugtrupp):
blaue Befehlsstelle (Stelle-Grundzeichen, THW-Blau) mit Größenordnung Zug
(3 weisse Kreise) und Trupp-Punkt ueber dem Zeichen, weissem 'TZ'/'THW'
sowie Herkunfts-/Stärkeangabe 'A-STADT' / '1/1/2/4' unter dem Zeichen.
Technik wie extract_abb5_9.py: 400 DPI rendern, Hintergrund per Eckfarbe
transparent, trimmen, padden.
"""
import os
import pymupdf
from PIL import Image
import io

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
OUT = '/home/matthias/workspace/thw/gen/extract_abb5_9'
DPI = 400
PAD = 18
os.makedirs(OUT, exist_ok=True)

# Abb. 4, S. 17 (idx 16), rechtes Zeichen (Lagekarte Zugtrupp):
# Punkt ueber Zeichen y131.3-136.8, Rahmen y139.6-172.1,
# Labels A-STADT y173.3-181.5 und 1/1/2/4 y181.7-190.0; x 283.7-339.8
TARGETS = [
    ('bsp_zugtrupp_a_stadt', 16, (281.7, 129.3, 341.8, 192.0)),
]


def remove_bg(img, tol=45):
    img = img.convert('RGBA')
    w, h = img.size
    corners = [img.getpixel(p) for p in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]]
    bg = corners[0][:3]
    px = img.load()
    for y in range(h):
        for x in range(w):
            p = px[x, y]
            d = sum((p[i] - bg[i]) ** 2 for i in range(3)) ** 0.5
            if d < tol:
                px[x, y] = (p[0], p[1], p[2], 0)
    return img


def save_trimmed(img, name):
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)
    canvas = Image.new('RGBA', (img.width + 2 * PAD, img.height + 2 * PAD), (0, 0, 0, 0))
    canvas.paste(img, (PAD, PAD))
    path = os.path.join(OUT, name + '.png')
    canvas.save(path)
    print(f'{name}: {canvas.size[0]}x{canvas.size[1]}')


doc = pymupdf.open(PDF)
for name, idx, rect in TARGETS:
    page = doc[idx]
    clip = pymupdf.Rect(rect)
    pix = page.get_pixmap(matrix=pymupdf.Matrix(DPI / 72, DPI / 72), clip=clip)
    img = Image.open(io.BytesIO(pix.tobytes('png')))
    save_trimmed(remove_bg(img), name)

print('FERTIG')
