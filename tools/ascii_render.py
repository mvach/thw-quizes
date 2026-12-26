#!/usr/bin/env python3
"""ASCII-Render der Darstellungs-Spalte mit Farbklassen:
. weiss | l hellblau | m mittelblau | B dunkelblau | # schwarz/grau
"""
import io
import sys

import pymupdf
from PIL import Image

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'


def cls(p):
    r, g, b = p[:3]
    if r > 240 and g > 240 and b > 240:
        return '.'
    if b > 200 and r < 220 and g < 230:
        if r > 190:
            return 'l'   # (211,221,242) hellblau
        if r > 120:
            return 'm'   # (164,181,221) mittelblau
        return 'B'       # (20,65,148) dunkelblau
    return '#'


def render(idx, rect, w=110):
    doc = pymupdf.open(PDF)
    page = doc[idx]
    r = pymupdf.Rect(*rect)
    scale = w / r.width
    h = max(6, int(r.height * scale / 2.1))
    pix = page.get_pixmap(matrix=pymupdf.Matrix(4, 4), clip=r, alpha=False)
    img = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB').resize((w, h))
    px = img.load()
    for y in range(h):
        print(''.join(cls(px[x, y]) for x in range(w)))


if __name__ == '__main__':
    idx = int(sys.argv[1])
    rect = tuple(float(v) for v in sys.argv[2:6])
    render(idx, rect)
