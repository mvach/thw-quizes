#!/usr/bin/env python3
"""Vergleich: PDF-Zelle (Tab. 15, S. 61+62) vs. vorhandenes bau_*-Zeichen."""
import io
import os
import sys

import pymupdf
from PIL import Image

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
SIGNS = '/home/matthias/workspace/thw/page/signs'


def cls(p):
    r, g, b = p[:3]
    if r > 240 and g > 240 and b > 240:
        return '.'
    if b > 200 and r < 220 and g < 230:
        if r > 190:
            return 'l'
        if r > 120:
            return 'm'
        return 'B'
    return '#'


def render_rect(idx, rect, w=100):
    doc = pymupdf.open(PDF)
    page = doc[idx]
    r = pymupdf.Rect(*rect)
    scale = w / r.width
    h = max(6, int(r.height * scale / 2.1))
    pix = page.get_pixmap(matrix=pymupdf.Matrix(4, 4), clip=r, alpha=False)
    img = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB').resize((w, h))
    px = img.load()
    return [''.join(cls(px[x, y]) for x in range(w)) for y in range(h)]


def render_sign(name, w=100):
    img = Image.open(f'{SIGNS}/{name}.png').convert('RGBA')
    a = img.getchannel('A').resize((w, max(6, int(w * img.height / img.width / 2.1))))
    px = a.load()
    return [''.join('#' if px[x, y] > 100 else ('+' if px[x, y] > 40 else '.') for x in range(w))
            for y in range(a.height)]


def show(title, lines):
    print('--- ' + title + ' ---')
    for l in lines:
        print(l)


ROWS_61 = [
    ('Holzbalkendecke', 180.7, 'bau_holzbalkendecke'),
    ('Traegerdecke', 211.1, 'bau_traegerdecke'),
    ('Gewoelbedecke', 241.5, 'bau_gewoelbedecke'),
    ('Vollplattendecke', 271.9, 'bau_vollplattendecke'),
    ('freistehendes Haus', 302.4, 'bau_freistehend'),
    ('einseitig angebautes Haus', 332.8, 'bau_einseitig'),
    ('beidseitig angebautes Haus', 363.2, 'bau_beidseitig'),
    ('obere Geschosse', 393.7, 'bau_obere'),
    ('mittlere Geschosse', 424.1, 'bau_mittlere'),
    ('untere Geschosse', 454.5, 'bau_untere'),
    ('Skelettbau', 484.9, 'bau_skelettbau'),
]
ROWS_62 = [
    ('Stahlskelettbau', 95.6, 'bau_stahlskelettbau'),
    ('Hochfachwerk', 126.1, 'bau_hochfachwerk'),
]

which = sys.argv[1] if len(sys.argv) > 1 else '61'
rows = ROWS_61 if which == '61' else ROWS_62
idx = 60 if which == '61' else 61
x0, x1 = (269.0, 376.0) if which == '61' else (241.0, 340.0)
for label, y, sign in rows:
    show(f'PDF S.{which} {label}', render_rect(idx, (x0, y + 1.0, x1, y + 29.4)))
    if os.path.exists(f'{SIGNS}/{sign}.png'):
        show(f'SIGN {sign}', render_sign(sign))
    else:
        print(f'--- SIGN {sign} FEHLT ---')
    print()
