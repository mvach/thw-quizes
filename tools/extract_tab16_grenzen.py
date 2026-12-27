#!/usr/bin/env python3
"""Extrahiert die 5 Zeichen aus Tab. 16 "Darstellung der Grenzen von
Einsatzraeumen" (gedruckte S. 66, Kapitel 6.1) fuer Fragen 6-1 bis 6-5.

Ersetzt die bisherigen grenze_*.png, die defekt waren: bei allen fünf war
der rechte Linienstrich abgeschnitten (42 px statt 144 px = 26 pt wie links),
grenze_tel.png enthielt zusaetzlich einen blauen Balken aus der Nachbarzelle
und enorme Leerflaechen.

Technik gemaess AGENTS.md:
- Zelle aus den PDF-Daten lokalisieren (Zeilen ueber die weissen
  Trennlinien der Zeichenspalte, Zuordnung ueber die Label-Texte der
  Bedeutung-Spalte)
- mit 400 DPI rendern, OHNE alpha=True
- Crop exakt auf die Zelle begrenzen (Zebra-Hintergrund!)
- Hintergrund nur per Flood-Fill vom Bildrand entfernen (Weiss innerhalb
  des Zeichens bleibt opak)
- auf Tinte trimmen (getbbox), 18 px Padding

Aufruf: /usr/bin/python3.12 tools/extract_tab16_grenzen.py [--info]
(braucht pymupdf + Pillow; --info zeigt nur die gefundene Geometrie)
"""
import os
import sys
from collections import deque
import pymupdf
from PIL import Image
import io

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PDF = os.path.join(ROOT, 'FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf')
OUT = os.path.join(ROOT, 'page', 'signs')
DPI = 400
PAD = 18
TOL = 45
INSET = 0.75  # pt innen, vermeidet Antialiasing an den Zellraendern

# Zeilen der Tabelle (Reihenfolge = von oben nach unten)
ROWS = [
    ('grenze_gruppe', 'Grenze des Einsatzraumes der Gruppe'),
    ('grenze_zug', 'Grenze des Einsatzraumes des Zuges'),
    ('grenze_uea', 'Grenze der Untereinsatzabschnitte'),
    ('grenze_ea', 'Grenze der Einsatzabschnitte'),
    ('grenze_tel', 'Grenze des Einsatzraumes der Technischen'),
]


def find_page(doc):
    for i, page in enumerate(doc):
        t = page.get_text()
        if 'Tab. 16' in t and 'Grenze des Einsatzraumes der Gruppe' in t:
            return i, page
    raise SystemExit('Tab. 16 (Tabellenseite) nicht gefunden')


def table_geometry(page):
    """Liefert (zellen, spalte_x0, spalte_x1): Zeilen-Rechtecke der
    Darstellung-Spalte aus den weissen Trennlinien und dem Tabellenrand."""
    seps = []   # weisse vertikale Trennlinien (Spalten-Trenner)
    fills = []  # grosse Hintergrund-Fuellrechtecke (Tabellenrand)
    for d in page.get_drawings():
        r = d['rect']
        col = d.get('color')
        if col == (1.0, 1.0, 1.0) and r.width == 0 and r.height > 15:
            seps.append(r)
        if d.get('fill') is not None and r.width > 250 and r.height > 100:
            fills.append(r)
    if not seps or not fills:
        raise SystemExit('Trennlinien/Tabellenrand nicht gefunden')
    sep_x = seps[0].x0
    # Zeilengrenzen = Endpunkte der Trennlinien-Segmente
    bounds = sorted({round(r.y0, 1) for r in seps} | {round(r.y1, 1) for r in seps})
    x0 = min(r.x0 for r in fills)
    cells = [(x0, bounds[i], sep_x, bounds[i + 1]) for i in range(len(bounds) - 1)]
    return cells, x0, sep_x, bounds


def remove_bg_floodfill(img, tol=TOL):
    """Entfernt den Zellhintergrund per Flood-Fill vom Bildrand.
    Weiss innerhalb des Zeichens (nicht mit dem Rand verbunden) bleibt opak."""
    img = img.convert('RGBA')
    w, h = img.size
    px = img.load()
    bg = px[0, 0][:3]

    def is_bg(p):
        return sum((p[i] - bg[i]) ** 2 for i in range(3)) ** 0.5 < tol

    seen = bytearray(w * h)
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if not seen[y * w + x] and is_bg(px[x, y]):
                seen[y * w + x] = 1
                q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if not seen[y * w + x] and is_bg(px[x, y]):
                seen[y * w + x] = 1
                q.append((x, y))
    while q:
        x, y = q.popleft()
        p = px[x, y]
        px[x, y] = (p[0], p[1], p[2], 0)
        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= nx < w and 0 <= ny < h and not seen[ny * w + nx] and is_bg(px[nx, ny]):
                seen[ny * w + nx] = 1
                q.append((nx, ny))
    return img


def main():
    info_only = '--info' in sys.argv
    doc = pymupdf.open(PDF)
    pidx, page = find_page(doc)
    print(f'Tab. 16 auf PDF-Seite {pidx + 1} (Index {pidx})')

    cells, x0, sep_x, bounds = table_geometry(page)
    print(f'Darstellung-Spalte x {x0:.1f}..{sep_x:.1f}, Zeilengrenzen: {bounds}')
    for c in cells:
        print(f'  Zelle ({c[0]:.1f},{c[1]:.1f})-({c[2]:.1f},{c[3]:.1f})')

    # Zeilen ueber die Label-Texte verifizieren
    for name, label in ROWS:
        hits = page.search_for(label)
        yc = (hits[0].y0 + hits[0].y1) / 2 if hits else None
        print(f'  Label "{label}": y-Mitte {yc}')

    if info_only:
        return

    # Zeilen ueber die Label-Texte den Zellen zuordnen (Kopfzeile faellt
    # dabei automatisch heraus, sie enthaelt kein Daten-Label)
    assigned = []
    for name, label in ROWS:
        hits = page.search_for(label)
        if not hits:
            raise SystemExit(f'Label nicht gefunden: {label}')
        yc = (hits[0].y0 + hits[0].y1) / 2
        match = [c for c in cells if c[1] - 2 <= yc <= c[3] + 2]
        if len(match) != 1:
            raise SystemExit(f'Label "{label}" (y {yc:.1f}) matcht {len(match)} Zellen – Abbruch.')
        assigned.append((name, match[0]))
        print(f'{name}: Label-y {yc:.1f} -> Zelle ({match[0][0]:.1f},{match[0][1]:.1f})-({match[0][2]:.1f},{match[0][3]:.1f})')

    for name, cell in assigned:
        clip = pymupdf.Rect(cell[0] + INSET, cell[1] + INSET,
                            cell[2] - INSET, cell[3] - INSET)
        pix = page.get_pixmap(matrix=pymupdf.Matrix(DPI / 72, DPI / 72), clip=clip)
        img = Image.open(io.BytesIO(pix.tobytes('png')))
        img = remove_bg_floodfill(img)
        bbox = img.getbbox()
        if bbox:
            img = img.crop(bbox)
        canvas = Image.new('RGBA', (img.width + 2 * PAD, img.height + 2 * PAD), (0, 0, 0, 0))
        canvas.paste(img, (PAD, PAD))
        path = os.path.join(OUT, name + '.png')
        canvas.save(path)
        print(f'{name}: {canvas.size[0]}x{canvas.size[1]} -> {path}')


if __name__ == '__main__':
    main()
