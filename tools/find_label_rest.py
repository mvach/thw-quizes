"""Findet die weissen/rosigen Rest-Pixel in farbe_rot.png und rechnet ihre
Position in PDF-Punkte zurueck (Kontur-Start im getrimmten Bild messen).
"""
from PIL import Image

img = Image.open('/home/matthias/workspace/thw/page/signs/farbe_rot.png').convert('RGBA')
px = img.load()
S = 400 / 72


def dist(c1, c2):
    return sum((c1[i] - c2[i]) ** 2 for i in range(3)) ** 0.5


pts = []
for y in range(img.height):
    for x in range(img.width):
        c = px[x, y]
        if c[3] > 0 and dist(c[:3], (255, 255, 255)) < 100:
            pts.append((x, y))
print(f'Reste gesamt: {len(pts)}')
xs = [p[0] for p in pts]
ys = [p[1] for p in pts]
print(f'x: {min(xs)}..{max(xs)}  y: {min(ys)}..{max(ys)}')
# erste deckende Pixel = Kontur-Anfang im Bild
op = [(x, y) for y in range(img.height) for x in range(img.width) if px[x, y][3] > 0]
x0 = min(p[0] for p in op)
y0 = min(p[1] for p in op)
# Kontur-Anfang in PDF-Pt: ~55/86 (Stroke-Aussenseite etwas frueher, messen wir indirekt)
print(f'Bild-Offset (erste deckende Pixel): ({x0},{y0})')
for (x, y) in [(min(xs), min(ys)), (max(xs), max(ys))]:
    # zurueckrechnen: Bild x = PAD + (pdf_x - trim_x0)*S, trim_x0 ~ (54.??-53)*S
    # einfacher: Bereich relativ zur Kontur-BBox (55,86)-(116,122) angeben
    print(f'  Rest bei Bild ({x},{y}) -> rel. zur Kontur-BBox: '
          f'({x - x0 - 18:.0f}, {y - y0 - 18:.0f}) px')
