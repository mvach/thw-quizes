#!/usr/bin/env python3
"""Farbanalyse pro Fachaufgaben-Zeile: welche Farbfamilien kommen vor?"""
import collections
import io

import pymupdf
from PIL import Image

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'

# Regionen grob: (page_idx, y0, y1) der Tabellenzeilen (Symbolspalte)
ROWS = [
    (28, 410, 445), (28, 435, 470), (28, 460, 495), (28, 485, 520),
    (29, 88, 128), (29, 113, 153), (29, 138, 178), (29, 163, 203),
    (29, 188, 235), (29, 228, 268), (29, 253, 293), (29, 278, 318),
    (29, 303, 343), (29, 328, 368), (29, 353, 393), (29, 378, 425),
    (29, 403, 448), (29, 428, 468), (29, 453, 493), (29, 478, 518),
    (30, 88, 132), (30, 113, 153), (30, 138, 178), (30, 163, 203),
    (30, 188, 228), (30, 213, 260), (30, 238, 278), (30, 263, 303),
    (30, 288, 328), (30, 313, 353), (30, 338, 378), (30, 363, 403),
    (30, 388, 428), (30, 413, 453), (30, 438, 478), (30, 463, 503),
    (30, 488, 528),
    (31, 88, 143), (31, 133, 173), (31, 158, 198), (31, 183, 223),
]

doc = pymupdf.open(PDF)


def fam(c):
    r, g, b = c
    if r > 240 and g > 240 and b > 240:
        return 'weiss'
    if b > 200 and r < 220:
        if r > 190:
            return 'hellblau'
        if r > 120:
            return 'mittelblau'
        return 'dunkelblau'
    if abs(r - g) < 25 and abs(g - b) < 25 and r < 100:
        return 'schwarz'
    if abs(r - g) < 30 and abs(g - b) < 30:
        return 'grau'
    return f'sonst={c}'


for i, (idx, y0, y1) in enumerate(ROWS):
    page = doc[idx]
    x0 = 286 if idx in (28, 30) else 258
    pix = page.get_pixmap(matrix=pymupdf.Matrix(2, 2), clip=pymupdf.Rect(x0, y0, 400 if idx != 30 else 420, y1), alpha=False)
    img = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB')
    cnt = collections.Counter(fam(p) for p in img.getdata())
    sonst = [c for c in cnt if c.startswith('sonst')]
    print(f'Zeile {i+1} (idx {idx}, y {y0}-{y1}): ' + ', '.join(f'{k}={v}' for k, v in cnt.most_common(6)) + (f' | {sonst}' if sonst else ''))
