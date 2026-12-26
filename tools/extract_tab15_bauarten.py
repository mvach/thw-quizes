#!/usr/bin/env python3
"""Extrahiert alle 13 Zeichen aus Tab. 15 "Darstellung von Bauarten"
(S. 61-62, Seitenindex 60/61, Kapitel 5.3) fuer Fragen 5-32 ff.

Ersetzt die bisherigen bau_*.png (die nicht aus dem PDF stammten und
defekt waren, z. B. Holzbalkendecke als grosser I-Traeger statt Linie
mit Balkenschraffur).

Technik wie extract_tab14_schaeden.py: 400 DPI rendern, Hintergrund-
entfernung anhand der Eckenfarbe (Zellschattierung, je Zelle einheitlich,
auch in eingeschlossenen Flaechen), Crop auf Tinte (getbbox), 18 px Rand.

Zellen: S. 61 Spaltenbereich x 269..376 (Trennlinie 267.9, Tabellenrand
377), Zeilen y 180.7 + n*30.4; S. 62 Spaltenbereich x 241..340 (Trennlinie
239.5, Tabellenrand 348.6), Zeilen y 95.6/126.1. Crop mit 1.5 pt Rand innen.
"""
import os
import pymupdf
from PIL import Image
import io

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
OUT = '/home/matthias/workspace/thw/page/signs'
DPI = 400
PAD = 18

# (Name, Seitenindex, Crop-Rect in pt)
SIGNS = [
    # S. 61 (idx 60)
    ('bau_holzbalkendecke', 60, (269.0, 182.2, 376.0, 209.6)),
    ('bau_traegerdecke', 60, (269.0, 212.6, 376.0, 240.0)),
    ('bau_gewoelbedecke', 60, (269.0, 243.0, 376.0, 270.4)),
    ('bau_vollplattendecke', 60, (269.0, 273.4, 376.0, 300.8)),
    ('bau_freistehend', 60, (269.0, 303.9, 376.0, 331.3)),
    ('bau_einseitig', 60, (269.0, 334.3, 376.0, 361.7)),
    ('bau_beidseitig', 60, (269.0, 364.7, 376.0, 392.1)),
    ('bau_obere', 60, (269.0, 395.2, 376.0, 422.6)),
    ('bau_mittlere', 60, (269.0, 425.6, 376.0, 453.0)),
    ('bau_untere', 60, (269.0, 456.0, 376.0, 483.4)),
    ('bau_skelettbau', 60, (269.0, 486.4, 376.0, 513.8)),
    # S. 62 (idx 61)
    ('bau_stahlskelettbau', 61, (241.0, 97.1, 340.0, 124.5)),
    ('bau_hochfachwerk', 61, (241.0, 127.6, 340.0, 155.0)),
]


def remove_bg_corner(img, tol=45):
    """Entfernt die einheitliche Zellfarbe global (anhand der Ecke) – auch
    in eingeschlossenen Flaechen. Weiss gefuellte Flaechen bleiben opak."""
    img = img.convert('RGBA')
    w, h = img.size
    corner = img.getpixel((1, 1))[:3]
    px = img.load()
    for y in range(h):
        for x in range(w):
            p = px[x, y]
            d = sum((p[i] - corner[i]) ** 2 for i in range(3)) ** 0.5
            if d < tol:
                px[x, y] = (p[0], p[1], p[2], 0)
    return img


doc = pymupdf.open(PDF)
for name, pidx, rect in SIGNS:
    page = doc[pidx]
    pix = page.get_pixmap(matrix=pymupdf.Matrix(DPI / 72, DPI / 72), clip=pymupdf.Rect(*rect))
    img = Image.open(io.BytesIO(pix.tobytes('png')))
    img = remove_bg_corner(img)
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)
    canvas = Image.new('RGBA', (img.width + 2 * PAD, img.height + 2 * PAD), (0, 0, 0, 0))
    canvas.paste(img, (PAD, PAD))
    path = os.path.join(OUT, name + '.png')
    canvas.save(path)
    print(f'{name}: {canvas.size[0]}x{canvas.size[1]} -> {path}')
