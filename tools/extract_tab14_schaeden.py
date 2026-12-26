#!/usr/bin/env python3
"""Extrahiert alle 16 Zeichen aus Tab. 14 "Darstellung von Schäden"
(S. 59-60, Seitenindex 58/59, Kapitel 5.2) fuer Fragen 5-16 ff.

Ersetzt die zehn bisherigen s_*.png (die nicht aus dem PDF stammten, sondern
defekt waren) und ergaenzt die sechs bisher fehlenden Zeichen der
Tabellenseite 60 (ausgefuellter Raum kleinbroecklig/Schichtung/Wasser,
Randtruemmer, schwierig befahrbar/teilblockiert, nicht befahrbar/blockiert).

Technik wie extract_fachaufgaben.py (gleiche Zellschattierung wie Tab. 5):
400 DPI rendern, Hintergrundentfernung anhand der Eckenfarbe (Zellfarbe ist
je Zelle einheitlich) – global, damit auch eingeschlossene Rechteck-Innen-
flaechen transparent werden (die zeigen im PDF die Zellschattierung),
Crop auf Tinte (getbbox), 18 px Rand.

Zellen: S. 59 Spaltenbereich x 269..376 (Trennlinie 267.9, Tabellenrand 377),
Zeilen y 180.7 + n*30.4; S. 60 Spaltenbereich x 241..340 (Trennlinie 239.5,
Tabellenrand 348.6), Zeilen y 95.6 + n*30.4. Crop mit 1.5 pt Rand innen.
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
    # S. 59 (idx 58)
    ('s_angeschlagen', 58, (269.0, 182.2, 376.0, 210.0)),
    ('s_teilzerstoert', 58, (269.0, 212.6, 376.0, 240.4)),
    ('s_totalzerstoert', 58, (269.0, 243.0, 376.0, 270.8)),
    ('s_versperrt', 58, (269.0, 273.4, 376.0, 301.2)),
    ('s_angeschlagen_raum', 58, (269.0, 303.9, 376.0, 331.7)),
    ('s_halbiert', 58, (269.0, 334.3, 376.0, 362.1)),
    ('s_schwalbennest', 58, (269.0, 364.7, 376.0, 392.5)),
    ('s_rutschflaeche', 58, (269.0, 395.2, 376.0, 423.0)),
    ('s_schichtung', 58, (269.0, 425.6, 376.0, 453.4)),
    ('s_ausgefuellt', 58, (269.0, 456.0, 376.0, 483.8)),
    # S. 60 (idx 59)
    ('s_ausgefuellt_kleinbroecklig', 59, (241.0, 97.1, 340.0, 124.9)),
    ('s_ausgefuellt_schichtung', 59, (241.0, 127.6, 340.0, 155.4)),
    ('s_ausgefuellt_wasser', 59, (241.0, 158.0, 340.0, 185.8)),
    ('s_randtruemmer', 59, (241.0, 188.4, 340.0, 216.2)),
    ('s_schwierig_befahrbar', 59, (241.0, 218.8, 340.0, 246.6)),
    ('s_nicht_befahrbar', 59, (241.0, 249.3, 340.0, 277.1)),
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
