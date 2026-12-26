#!/usr/bin/env python3
"""Schaerft die Pfeile unterhalb der Rauten in pers_zu_transportieren.png
und pers_transportiert.png (Tab. 9, Zeilen 7-8, manuell überarbeitet).

Die Pfeile waren nach der Überarbeitung an Kanten und im Inneren von
voll-deckenden (alpha>=220) "ausgewaschenen" Grau-Pixeln durchsetzt
(RGB ~52/59/63/72 statt der Kernfarbe 28/28/27) – ein weiches
Hochskalieren hatte die Kantenfarben verwaschen. Das liest sich als
Unschärfe, während z. B. der Balken in pers_verschuettet sauber ist
(dunkler Kern + 1px-Antialiasing-Rand).

Fix: Im Pfeilbereich (Raute unangetastet!) werden nur voll-deckende
Pixel mit Auswasch-Luminanz 45..235 auf die Kernfarbe (28,28,27)
gesetzt. Halbtransparente Antialiasing-Pixel (alpha<220) und die
Raute bleiben exakt wie sie sind – Geometrie, Groesse und Position
des Zeichens aendern sich nicht (die Korrektur entfernt nur den
Farbverwasch innerhalb vorhandener Tinte).

Pfeilbereich (aus Pixel-Analyse, Bild 208x205, Raute y38..162):
- y 157..162: nur Spalten x>=140 (Pfeilspitze rechts; Rautenspitze
  liegt mittig bei x~92..112 und bleibt unberuehrt)
- y 163..178: ganze Bildbreite (Schaft y163..167 + Spitzen unten,
  transportiert: Endstrich bis y178); darunter ist das Bild leer.
"""
import numpy as np
from PIL import Image

SIGNS = '/home/matthias/workspace/thw/page/signs'
CORE = (28, 28, 27)          # Strich-Kernfarbe der überarbeiteten Zeichen
CORE_LUM_MIN = 45            # Luminanz ab der "ausgewaschen" gilt
CORE_LUM_MAX = 235
ALPHA_MIN = 220               # nur (fast) deckende Pixel anfassen
HEAD_TOP_Y, HEAD_X_MIN = 157, 140   # obere Pfeilspitze rechts der Rautenspitze
REGION_Y_MAX = 178

FILES = ['pers_zu_transportieren', 'pers_transportiert']


def fix(name):
    path = f'{SIGNS}/{name}.png'
    img = Image.open(path).convert('RGBA')
    assert img.size == (208, 205), f'{name}: unerwartete Groesse {img.size}'
    a = np.array(img)
    lum = a[:, :, :3].astype(int).sum(axis=2) / 3.0
    changed = 0
    for y in range(HEAD_TOP_Y, REGION_Y_MAX + 1):
        x_min = HEAD_X_MIN if y < 163 else 0
        for x in range(x_min, img.width):
            px = a[y, x]
            if px[3] >= ALPHA_MIN and CORE_LUM_MIN <= lum[y, x] < CORE_LUM_MAX:
                a[y, x, 0], a[y, x, 1], a[y, x, 2] = CORE
                changed += 1
    Image.fromarray(a, 'RGBA').save(path)
    print(f'{name}: {changed} Pixel auf Kernfarbe geschaerft')


for f in FILES:
    fix(f)
