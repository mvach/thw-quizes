#!/usr/bin/env python3
"""ASCII-Vorschau eines Zeichens aus page/signs (Alpha-Kanal).
Aufruf: python3 preview_sign.py <name> [breite]"""
import os
import sys
from PIL import Image

OUT = '/home/matthias/workspace/thw/page/signs'


def show(name, w=76):
    img = Image.open(os.path.join(OUT, name + '.png')).convert('RGBA')
    a = img.getchannel('A').resize((w, max(6, int(w * img.height / img.width / 2.4))))
    px = a.load()
    print(f'--- {name} {img.size} ---')
    for y in range(a.height):
        print(''.join('#' if px[x, y] > 100 else ('+' if px[x, y] > 40 else ' ') for x in range(w)))


show(sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 76)
