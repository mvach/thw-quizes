"""Misst pro Spalte den DUNKLEN Kern der Kontur (sichtbare Linie):
oberste/unterste dunkle Pixelzeile je Spalte, fuer obere und untere Linie.
"""
from PIL import Image

for name in ('farbe_weiss',):
    img = Image.open(f'/home/matthias/workspace/thw/page/signs/{name}.png').convert('RGBA')
    px = img.load()

    def dark(x, y):
        c = px[x, y]
        return c[3] > 0 and max(c[:3]) < 100

    top_core = {}
    bot_core = {}
    for x in range(img.width):
        ys = [y for y in range(img.height) if dark(x, y)]
        if ys:
            # obere Linie: zusammenhaengend von min(y) anfangend
            t = ys[0]
            while t + 1 in ys:
                t += 1
            top_core[x] = (ys[0], t)
            b = ys[-1]
            while b - 1 in ys:
                b -= 1
            bot_core[x] = (b, ys[-1])
    xs = sorted(top_core)
    print(f'===== {name}.png {img.size} =====')
    print('x   : topCore(y0..y1)  botCore(y0..y1)')
    for x in xs[::20]:
        print(f'{x:4d}: {top_core[x][0]}..{top_core[x][1]}'
              f'          {bot_core[x][0]}..{bot_core[x][1]}')
    # Statistik ueber die volle Breite (Ecken weglassen: x 30..350)
    mitte = [x for x in xs if 30 <= x <= 350]
    tops0 = [top_core[x][0] for x in mitte]
    tops1 = [top_core[x][1] for x in mitte]
    bots0 = [bot_core[x][0] for x in mitte]
    bots1 = [bot_core[x][1] for x in mitte]
    print(f'obere Linie  Kern y: {min(tops0)}..{max(tops1)}  '
          f'(Start {min(tops0)}..{max(tops0)}, Ende {min(tops1)}..{max(tops1)})')
    print(f'untere Linie Kern y: {min(bots0)}..{max(bots1)}  '
          f'(Start {min(bots0)}..{max(bots0)}, Ende {min(bots1)}..{max(bots1)})')
