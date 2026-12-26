#!/usr/bin/env python3
"""Tinten-Statistik eines Zeichens: Anteil opaker Pixel, davon farbig (Tinte)
vs. weiss (Innenflaeche). Aufruf: python3 ink_stats.py <name>"""
import os
import sys
from PIL import Image

OUT = '/home/matthias/workspace/thw/page/signs'

img = Image.open(os.path.join(OUT, sys.argv[1] + '.png')).convert('RGBA')
w, h = img.size
px = img.load()
opak = tint = weiss = 0
for y in range(h):
    for x in range(w):
        r, g, b, a = px[x, y]
        if a > 40:
            opak += 1
            if r > 230 and g > 230 and b > 230:
                weiss += 1
            else:
                tint += 1
print(f'{sys.argv[1]}: {w}x{h}, opak={opak}, Tinte={tint}, Innenweiss={weiss}')
