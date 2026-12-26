"""Exakter Struktur-Dump des Kontur-Layers in Crop-Koordinaten:
Zeilenprofil bei einer Mittelspalte (x=180) – Alpha/Farbe je Zeile,
um obere/untere Linie, Luecken und Abstaende exakt zu vermessen.
"""
import pymupdf
from PIL import Image
import io

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
S = 400 / 72
CROP = (53, 84, 118, 124)
FILL_RECT = (57, 88, 114, 120)
ROT = (227, 5, 19)
DUNKEL = (28, 28, 27)


def dist(c1, c2):
    return sum((c1[i] - c2[i]) ** 2 for i in range(3)) ** 0.5


doc = pymupdf.open(PDF)
pix = doc[23].get_pixmap(matrix=pymupdf.Matrix(S, S),
                          clip=pymupdf.Rect(*CROP), alpha=False)
img = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGBA')
bg = img.getpixel((0, 0))[:3]
px = img.load()
for y in range(img.height):
    for x in range(img.width):
        p = px[x, y]
        if dist(p[:3], bg) < 45:
            px[x, y] = (p[0], p1 := p[1], p[2], 0)
# Kontur-Layer
for y in range(img.height):
    for x in range(img.width):
        c = px[x, y]
        if c[3] > 0 and dist(c[:3], ROT) < dist(c[:3], DUNKEL):
            px[x, y] = (c[0], c[1], c[2], 0)

x_mid = 180
print('crop-Zeilenprofil bei x=180 (Alpha, RGB):')
for y in range(0, 223):
    c = px[x_mid, y]
    if c[3] > 0:
        print(f'  y={y:3d}: alpha={c[3]:3d} rgb={c[:3]}')
print(f'fill_top={int((FILL_RECT[1]-CROP[1])*S)} fill_bottom={int((FILL_RECT[3]-CROP[1])*S)}')
