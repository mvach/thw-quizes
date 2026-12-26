#!/usr/bin/env python3
"""Nur-Lese-Analyse: ASCII-Render des DRK-Zeichens in Abb. 12 (S. 25,
Seitenindex 24). Bereich x 310..360 pt, y 85..135 pt, Ausgabe auf stdout."""
import pymupdf
from PIL import Image
import io

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'

doc = pymupdf.open(PDF)
page = doc[24]
pix = page.get_pixmap(dpi=300, clip=pymupdf.Rect(310, 85, 360, 135))
img = Image.open(io.BytesIO(pix.tobytes('png'))).convert('L')
chars = ' .:-=+*#%@'
w, h = 72, 42
im = img.resize((w, h))
px = im.load()
for y in range(h):
    print(''.join(chars[min(9, (255 - px[x, y]) * 10 // 256)] for x in range(w)))
