#!/usr/bin/env python3
"""Analysiert bestehende Zeichen-PNGs: Groesse, opake Pixel, Bounding-Box."""
from PIL import Image
import os

os.chdir('/home/matthias/workspace/thw')
for n in ('groesse_trupp', 'groesse_staffel', 'groesse_gruppe', 'groesse_zug',
          'groesse_vbd1', 'vs_gemeinde', 'richtung', 'gz_person', 'person_basis',
          'sammeln', 'zwei_richtungen'):
    p = f'page/signs/{n}.png'
    if not os.path.exists(p):
        print(n, 'FEHLT')
        continue
    im = Image.open(p).convert('RGBA')
    w, h = im.size
    px = im.load()
    minx, miny, maxx, maxy = w, h, -1, -1
    cnt = 0
    for y in range(h):
        for x in range(w):
            if px[x, y][3] > 40:
                cnt += 1
                if x < minx:
                    minx = x
                if y < miny:
                    miny = y
                if x > maxx:
                    maxx = x
                if y > maxy:
                    maxy = y
    print(f'{n:16} {w}x{h}  opak={cnt:6}  bbox=({minx},{miny},{maxx},{maxy})')
