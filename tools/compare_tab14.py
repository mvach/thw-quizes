#!/usr/bin/env python3
"""Vergleich: PDF-Zelle (Tab. 14) vs. vorhandenes Zeichen-PNG, je Zeile gross gerendert.
Aufruf: python3 compare_tab14.py 59   (oder 60)"""
import io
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


def render_rect(idx, rect, w=120):
    doc = pymupdf.open(PDF)
    page = doc[idx]
    r = pymupdf.Rect(*rect)
    scale = w / r.width
    h = max(6, int(r.height * scale / 2.1))
    pix = page.get_pixmap(matrix=pymupdf.Matrix(4, 4), clip=r, alpha=False)
    img = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB').resize((w, h))
    px = img.load()
    return [''.join(cls(px[x, y]) for x in range(w)) for y in range(h)]


def render_sign(name, w=120):
    img = Image.open(f'{SIGNS}/{name}.png').convert('RGBA')
    a = img.getchannel('A').resize((w, max(6, int(w * img.height / img.width / 2.1))))
    px = a.load()
    return [''.join('#' if px[x, y] > 100 else ('+' if px[x, y] > 40 else '.') for x in range(w))
            for y in range(a.height)]


def show(title, lines):
    print('--- ' + title + ' ---')
    for l in lines:
        print(l)


ROWS_59 = [
    ('angeschlagen', 180.7, 's_angeschlagen'),
    ('teilzerstoert', 211.1, 's_teilzerstoert'),
    ('totalzerstoert', 241.5, 's_totalzerstoert'),
    ('versperrter Raum', 271.9, 's_versperrt'),
    ('angeschlagener Raum', 302.4, 's_angeschlagen_raum'),
    ('halbierter Raum', 332.8, 's_halbiert'),
    ('Schwalbennest', 363.2, 's_schwalbennest'),
    ('Rutschflaeche', 393.7, 's_rutschflaeche'),
    ('Schichtung', 424.1, 's_schichtung'),
    ('ausgefuellter Raum', 454.5, 's_ausgefuellt'),
]
ROWS_60 = [
    ('ausgefuellt kleinbroecklig', 95.5, 's_ausgefuellt_kleinbroecklig'),
    ('ausgefuellt Schichtung', 125.9, 's_ausgefuellt_schichtung'),
    ('ausgefuellt Wasser', 156.3, 's_ausgefuellt_wasser'),
    ('Randtruemmer', 186.7, 's_randtruemmer'),
    ('schwierig befahrbar', 217.1, 's_schwierig_befahrbar'),
    ('nicht befahrbar', 247.5, 's_nicht_befahrbar'),
]

which = sys.argv[1]
rows = ROWS_59 if which == '59' else ROWS_60
idx = 58 if which == '59' else 59
x0 = 267.9 if which == '59' else 239.5
x1 = 377 if which == '59' else 380
for label, y, sign in rows:
    import os
    show(f'PDF S.{which} {label}', render_rect(idx, (x0, y + 1, x1, y + 29.4)))
    if os.path.exists(f'{SIGNS}/{sign}.png'):
        show(f'SIGN {sign}', render_sign(sign))
    else:
        print(f'--- SIGN {sign} FEHLT ---')
    print()
