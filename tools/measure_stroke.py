"""Misst die Kontur von farbe_weiss.png: pro Spalte oberster/unterster
deckender Pixel – ist die obere Linie schief relativ zur unteren?
"""
from PIL import Image

for name in ('farbe_weiss', 'farbe_rot', 'org_fw'):
    img = Image.open(f'/home/matthias/workspace/thw/page/signs/{name}.png').convert('RGBA')
    px = img.load()
    top = {}
    bot = {}
    for x in range(img.width):
        ys = [y for y in range(img.height) if px[x, y][3] > 0]
        if ys:
            top[x] = ys[0]
            bot[x] = ys[-1]
    xs = sorted(top)
    # nur der Bereich der Formation (ohne Padding-Schwankungen): volle Breite
    print(f'===== {name}.png {img.size} =====')
    print('  x : top  (Schrittweite ~30px)')
    row = ' '.join(f'{x}:{top[x]}' for x in xs[::30])
    print(f'  top: {row}')
    row = ' '.join(f'{x}:{bot[x]}' for x in xs[::30])
    print(f'  bot: {row}')
    tops = [top[x] for x in xs]
    bots = [bot[x] for x in xs]
    print(f'  top min..max: {min(tops)}..{max(tops)}  '
          f'bot min..max: {min(bots)}..{max(bots)}')
    # Linienstaerke pro Spalte (obere Linie): opake Pixel zwischen top und
    # erster Luecke
    print()
