#!/usr/bin/env python3
"""Repariert die Zeichen-PNGs: Weiss INNERHALB eines Zeichens darf nie
transparent sein. Die Eckfarben-Transparenz der Extraktion hat frueher
JEDES Pixel in Hintergrundfarbe entfernt – auch eingeschlossene weisse
Flaechen (Schrift auf blauem Grund, Innenraeume).

Fix: Flood-Fill vom Bildrand ueber alle transparenten Pixel – nur der von
aussen erreichbare Hintergrund bleibt transparent, alle eingeschlossenen
transparenten Pixel werden wieder opak weiss (255/255/255/255).
"""
import os
from collections import deque
from PIL import Image

SIGNS = '/home/matthias/workspace/thw/page/signs'


def fix(path):
    img = Image.open(path).convert('RGBA')
    w, h = img.size
    px = img.load()
    seen = [[False] * w for _ in range(h)]
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if px[x, y][3] == 0 and not seen[y][x]:
                seen[y][x] = True
                q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if px[x, y][3] == 0 and not seen[y][x]:
                seen[y][x] = True
                q.append((x, y))
    while q:
        x, y = q.popleft()
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nx, ny = x + dx, y + dy
            if 0 <= nx < w and 0 <= ny < h and not seen[ny][nx] and px[nx, ny][3] == 0:
                seen[ny][nx] = True
                q.append((nx, ny))
    n = 0
    for y in range(h):
        for x in range(w):
            if px[x, y][3] == 0 and not seen[y][x]:
                px[x, y] = (255, 255, 255, 255)
                n += 1
    if n:
        img.save(path)
    return n


fixed = 0
for f in sorted(os.listdir(SIGNS)):
    if f.endswith('.png'):
        n = fix(os.path.join(SIGNS, f))
        if n:
            print(f'{f}: {n} Pixel wieder opak weiss')
            fixed += 1
print(f'{fixed} Dateien repariert')
