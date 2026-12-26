#!/usr/bin/env python3
"""ASCII-Vorschau der extrahierten Fachaufgaben-PNGs (Alpha-Kanal)."""
import os
import sys

from PIL import Image

OUT = '/home/matthias/workspace/thw/gen/extract_fachaufgaben'


def show(name, w=76):
    img = Image.open(os.path.join(OUT, name + '.png')).convert('RGBA')
    a = img.getchannel('A').resize((w, max(6, int(w * img.height / img.width / 2.4))))
    px = a.load()
    print(f'--- {name} {img.size} ---')
    for y in range(a.height):
        print(''.join('#' if px[x, y] > 100 else ('+' if px[x, y] > 40 else ' ') for x in range(w)))


for n in sys.argv[1:]:
    show(n)
