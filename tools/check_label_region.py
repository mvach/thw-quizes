"""Gezielte Pruefung: Label-Region in farbe_rot.png muss komplett Füll-Rot sein.
Region: 'Fw'-BBox (104,113)-(112,120) pt relativ zur Kontur-BBox (55,86)-(116,122).
"""
from PIL import Image

S = 400 / 72
img = Image.open('/home/matthias/workspace/thw/page/signs/farbe_rot.png').convert('RGBA')
px = img.load()
# Bild: Padding 18, Inhalt = Kontur-BBox 61x36 pt -> 339x200 px
lx0 = int(18 + (104 - 55) * S)
ly0 = int(18 + (113 - 86) * S)
lx1 = int(18 + (112 - 55) * S)
ly1 = int(18 + (120 - 86) * S)
schlecht = 0
for y in range(ly0, ly1):
    for x in range(lx0, lx1):
        c = px[x, y]
        d = sum((c[i] - (227, 5, 19)[i]) ** 2 for i in range(3)) ** 0.5
        if c[3] != 255 or d > 20:
            schlecht += 1
print(f'Label-Region ({lx0},{ly0})-({lx1},{ly1}): {schlecht} abweichende Pixel (0 erwartet)')
