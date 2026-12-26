#!/usr/bin/env python3
"""Extrahiert die Beispiel-Zeichen aus Abb. 5-9 (S. 19-22) fuer Kapitel 2.1.
Feste Crop-Rechtecke (aus Layout-Dump ermittelt), Technik wie extract_todo_signs.py:
400 DPI rendern, Hintergrund per Eckfarbe transparent, trimmen, padden.
Rechtecke umfassen je das komplette Zeichen inkl. zugehoeriger Text-Labels
(Herkunft/Name), aber ohne die Bildunterschriften des Handbuchs.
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

# (name, page_idx, rect) -- PDF-Punkte; 2 pt Rand, damit remove_bg weisse
# Ecken sieht (Eckfarbe = Hintergrund). Personen-Zeichen Abb. 6: unten kein
# Rand (Bildunterschrift beginnt bei y=138.7).
TARGETS = [
    # Abb. 5, S. 19 (idx 18): Trupp / Zug / Zugtrupp
    ('bsp_trupp',              18, (139.2,  87.1, 202.3, 134.2)),
    ('bsp_zug',                18, (222.6,  87.1, 285.7, 134.2)),
    ('bsp_zugtrupp',           18, (308.4, 180.5, 364.0, 222.1)),
    # Abb. 6, S. 20 (idx 19): Personen-Fuehrungskraefte
    ('bsp_truppfuehrer',       19, ( 94.4,  86.2, 142.3, 138.6)),
    ('bsp_verbandsfuehrer1',   19, (168.0,  85.9, 216.0, 138.6)),
    ('bsp_fuehrungskraft_kreis', 19, (241.7, 85.9, 289.6, 138.6)),
    # Abb. 7, S. 20 (idx 19): Herkunft/Name 1
    ('bsp_trupp_a_stadt',      19, ( 62.2, 388.7, 110.0, 434.5)),
    ('bsp_fst_verbau',         19, (186.5, 389.9, 232.1, 429.2)),
    ('bsp_stelle_west',        19, (292.2, 388.0, 343.8, 434.6)),
    # Abb. 8, S. 21 (idx 20): Herkunft/Name 2
    ('bsp_fz_a_dorf',          20, ( 89.5,  73.6, 148.1, 121.3)),
    ('bsp_halle_a',            20, (181.2,  73.4, 233.0, 121.3)),
    ('bsp_tier_hund',          20, (250.9,  77.0, 294.6, 121.3)),
    ('bsp_truppfuehrer_maier', 20, (328.2,  71.4, 369.9, 121.3)),
    # Abb. 9, S. 22 (idx 21): Richtungsangaben-Beispiele
    ('bsp_person_deichkm13',   21, ( 62.4,  87.7, 135.8, 124.6)),
    ('bsp_gruppe_b_dorf',      21, (214.6,  83.2, 292.3, 125.6)),
    ('bsp_tier_veterinaer',    21, ( 58.8, 173.5, 134.5, 207.1)),
    ('bsp_flaeche_suedost',    21, (156.8, 167.5, 198.4, 205.3)),
    ('bsp_fz_pendel',          21, (247.0, 164.5, 320.2, 207.6)),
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
