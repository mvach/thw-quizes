#!/usr/bin/env python3
"""Extrahiert die Person- und Tier-Zeichen der ersten drei Zeilen von
Tab. 9 "Zusatzinformationen Personen/Tiere" (S. 48, Seitenindex 47).

Bisher enthielten person_basis/verletzt/tot.png beide Zeichen einer
Zeile nebeneinander (ganze Zellbreite). Auf Wunsch werden Person und
Tier einzeln behandelt: Die Person-Zeichen werden als eigene Crops
neu extrahiert (gleiche Dateinamen, jetzt nur die Raute) und die
Tier-Zeichen kommen als tier_basis/tier_verletzt/tier_tot hinzu.

Die Tabelle hat einen blau-zebra-Hintergrund (Zeilen 1-3: blau) mit
weissen Trennlinien; alle Crops bleiben komplett innerhalb einer
Zelle, der Hintergrund ist damit einheitlich hellblau und wird per
Eckfarben-Loeschung transparent (Technik wie bei den fachaufgaben-_
Zeichen; Einschliessungen innerhalb der Strichpiktogramme sind
Zellen-Hintergrund, kein Zeichen-Weiss – sie werden wie bisher im
gesamten Projekt bei Tabellen-Zeichen mit entfernt).

Der Vektor-Layer enthaelt jedes Zeichen doppelt (ueberlappend); im
Render sichtbar sind laut Layout-Analyse (Seitenrender je Zeile):
- Zeile 1 (Zelle y 243.0..273.5): Raute (217.8,247.7,239.7,269.6);
  Tier (308.8,250.6,327.1,266.1)
- Zeile 2 (y 273.5..303.9): Raute (217.8,278.5,239.7,300.4) +
  Vertikale (228.7,278.8,300.1); Tier (308.8,283.4,327.1,298.9) +
  Vertikale (318.0,279.8,288.0)
- Zeile 3 (y 303.9..334.3): Raute (217.8,308.6,239.7,330.5) +
  Horizontale (222.3,315.0,235.5,315.0); Tier (308.8,313.5,327.1,329.0)
  + Vertikale (318.0,309.9,318.1) + Horizontale (315.4,311.1,320.8,311.1)
Crops mit 2 pt Rand, innerhalb der Zellgrenzen.
"""
import os
import pymupdf
from PIL import Image
import io

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
OUT = '/home/matthias/workspace/thw/page/signs'
DPI = 400
PAD = 18

# name -> (crop-rect, beschreibung)
CROPS = {
    # Zeile 1: Grundsymbol
    'person_basis':   ((215.8, 245.7, 241.7, 271.6), 'Raute (Person), Zeile 1'),
    'tier_basis':     ((306.8, 248.6, 329.1, 268.1), 'Tier-Silhouette, Zeile 1'),
    # Zeile 2: verletzt
    'verletzt':       ((215.8, 276.5, 241.7, 302.4), 'Raute + Vertikale (Person), Zeile 2'),
    'tier_verletzt':  ((306.8, 277.8, 329.1, 300.9), 'Tier + Vertikale, Zeile 2'),
    # Zeile 3: tot
    'tot':            ((215.8, 306.6, 241.7, 332.5), 'Raute + Horizontale (Person), Zeile 3'),
    'tier_tot':       ((306.8, 307.9, 329.1, 331.0), 'Tier + Kreuz, Zeile 3'),
}


def remove_bg(img, tol=45):
    img = img.convert('RGBA')
    w, h = img.size
    bg = img.getpixel((0, 0))[:3]
    px = img.load()
    for y in range(h):
        for x in range(w):
            p = px[x, y]
            d = sum((p[i] - bg[i]) ** 2 for i in range(3)) ** 0.5
            if d < tol:
                px[x, y] = (p[0], p[1], p[2], 0)
    return img


doc = pymupdf.open(PDF)
page = doc[47]
for name, (rect, desc) in CROPS.items():
    pix = page.get_pixmap(matrix=pymupdf.Matrix(DPI / 72, DPI / 72), clip=pymupdf.Rect(*rect))
    img = Image.open(io.BytesIO(pix.tobytes('png')))
    img = remove_bg(img)
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)
    canvas = Image.new('RGBA', (img.width + 2 * PAD, img.height + 2 * PAD), (0, 0, 0, 0))
    canvas.paste(img, (PAD, PAD))
    path = os.path.join(OUT, name + '.png')
    canvas.save(path)
    print(f'{name} ({desc}): {canvas.size[0]}x{canvas.size[1]} -> {path}')
