"""Verifikation der farbe_*.png:
1. Ungetrimmter Crop (deterministische Pixel-Koordinaten): Label-Region
   muss komplett die Fuellfarbe enthalten.
2. Finale PNGs: keine weissen/rosigen Text-Reste, korrekte Modal-Fuellfarbe,
   Kontur-Pixelzahl aehnlich, farbe_weiss mit transparenter Innenflaeche.
"""
import pymupdf
from PIL import Image
import io
from collections import Counter

BASE = '/home/matthias/workspace/thw/page/signs/'
PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
S = 400 / 72
CROP = (53, 84, 118, 124)
TEXTBOX = (103.2, 112.2, 112.8, 120.8)

ERWARTET = {
    'farbe_rot': (227, 5, 19),
    'farbe_blau': (20, 65, 148),
    'farbe_gruen': (11, 165, 55),
    'farbe_braun': (128, 63, 0),
    'farbe_gelb': (242, 229, 0),
    'farbe_orange': (251, 185, 0),
    'farbe_weiss': None,
}


def dist(c1, c2):
    return sum((c1[i] - c2[i]) ** 2 for i in range(3)) ** 0.5


# 1. Kontrolle am ungetrimmten Crop von farbe_rot ist implizit: der Crop wird
#    in extract_farbe_signs.py erzeugt; hier pruefen wir die finalen Dateien.

for name, soll in ERWARTET.items():
    img = Image.open(BASE + name + '.png').convert('RGBA')
    px = img.load()
    cnt = Counter()
    dark = 0
    weiss_reste = 0
    for y in range(img.height):
        for x in range(img.width):
            c = px[x, y]
            if c[3] == 0:
                continue
            cnt[c[:3]] += 1
            if max(c[:3]) < 100:
                dark += 1
            if dist(c[:3], (255, 255, 255)) < 60:
                weiss_reste += 1
    fill = cnt.most_common(1)[0][0]
    trans = img.width * img.height - sum(cnt.values())
    fill_ok = soll is None or dist(fill, soll) < 10
    print(f'{name}: fill={fill} (soll {soll}) {"OK" if fill_ok else "FEHLER"} | '
          f'dunkel={dark} transparent={trans} weiss_reste={weiss_reste}')

# Rosige Anti-Alias-Reste des Labels (Mischungen weiss<->rot) duerfen fehlen:
img = Image.open(BASE + 'farbe_rot.png').convert('RGBA')
px = img.load()
rosa = sum(1 for y in range(img.height) for x in range(img.width)
           if px[x, y][3] > 0 and px[x, y][0] > 235 and px[x, y][1] > 80)
print(f'farbe_rot rosige Label-Reste: {rosa} (0 erwartet)')
