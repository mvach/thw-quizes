#!/usr/bin/env python3
"""Farb-Check der frisch extrahierten Tab.-12-Zeichen."""
from collections import Counter
from PIL import Image

for n in ('g_gefahr', 'g_vermutete_gefahr', 'g_akute_gefahr'):
    img = Image.open(f'/home/matthias/workspace/thw/page/signs/{n}.png').convert('RGBA')
    c = Counter(p for p in img.getdata() if p[3] > 200)
    print(n, c.most_common(4))
