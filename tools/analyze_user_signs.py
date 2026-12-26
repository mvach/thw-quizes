"""Analysiert die vom Benutzer ueberarbeiteten farbe_*.png:
Groesse, Fuell-/Weiss-/Transparent-Anteile, Proben auf Innenflaeche,
Luecke zwischen Fuellung und Kontur, Aussenbereich.
"""
from PIL import Image
from collections import Counter

BASE = '/home/matthias/workspace/thw/page/signs/'


def dist(c1, c2):
    return sum((c1[i] - c2[i]) ** 2 for i in range(3)) ** 0.5


for name in ('farbe_rot', 'farbe_weiss', 'farbe_blau'):
    img = Image.open(BASE + name + '.png').convert('RGBA')
    px = img.load()
    cnt = Counter()
    for y in range(img.height):
        for x in range(img.width):
            c = px[x, y]
            if c[3] == 0:
                cnt['transparent'] += 1
            elif dist(c[:3], (255, 255, 255)) < 10:
                cnt['weiss_opak'] += 1
            else:
                cnt[c[:3]] += 1
    print(f'===== {name}.png {img.size} =====')
    for k, n in cnt.most_common(5):
        print(f'  {n}: {k}')
    # Proben: Mitte, Luecke oben (zwischen Linie und Fuellung), Aussen-Ecke
    w, h = img.size
    print(f'  Mitte (w/2, h/2): {px[w // 2, h // 2]}')
    print(f'  Ecke (2, 2): {px[2, 2]}')
    # erste/opaque Zeilen
    ys = [y for y in range(h) for x in range(w) if px[x, y][3] > 0]
    print(f'  opake Zeilen: {min(ys)}..{max(ys)}')
