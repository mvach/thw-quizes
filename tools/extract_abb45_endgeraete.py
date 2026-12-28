#!/usr/bin/env python3
"""Extrahiert die beiden Endgeraete-Beispiele aus Abb. 45
"Beispiel Telekommunikation Endgeraete" (PDF-Seite 72, Kapitel 7):
- tk_sprechfunkgeraet_analog: Rahmen mit Sprechfunk-Zickzack und
  Geraetekennung "8b-1" (Sprechfunkgeraet analog)
- tk_fernsprechvermittlung_ob10: Rahmen mit "C" und "OB 10"
  (Fernsprechvermittlung Ortsbatteriebetrieb 10 Teilnehmer/innen)

Technik gemaess AGENTS.md (wie tools/extract_tab18_tk.py):
- Rahmen-Rechtecke aus den PDF-Drawings lokalisieren (annaehernd
  quadratisch, im Abb.-45-Bereich), Zuordnung ueber die innere
  Kennung (Textmitte im Rahmen), Crop mit ~2 pt Rand um den Rahmen
- mit 400 DPI rendern, OHNE alpha=True
- Hintergrund nur per Flood-Fill vom Bildrand entfernen (Weiss innerhalb
  des Rahmens bleibt opak)
- eingeschlossener Hintergrund -> opak weiss (Repo-Konvention)
- auf Tinte trimmen (getbbox), 18 px Padding

Beide Zeichen enthalten Text im Bild – sie werden als Beispiel-Fragen
(example: true) gefuehrt, nicht als Quizfragen.

Aufruf: /usr/bin/python3 tools/extract_abb45_endgeraete.py [--info]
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
MARGIN = 2.0  # pt Rand um den Rahmen, damit die Ecken sicher Hintergrund sind

# (zeichen-id, Kennung im Bild, die zur Rahmen-Zuordnung dient)
SIGNS = [
    ('tk_sprechfunkgeraet_analog', '8b-1'),
    ('tk_fernsprechvermittlung_ob10', 'OB 10'),
]


def find_page(doc, markers):
    for i, page in enumerate(doc):
        t = page.get_text()
        if all(m in t for m in markers):
            return i, page
    raise SystemExit(f'Seite nicht gefunden (Marker: {markers})')


def find_frames(page):
    """Kandidaten für die Abb.-45-Rahmen: annaehernd quadratische
    Drawings im y-Bereich der Abbildung."""
    frames = []
    for d in page.get_drawings():
        r = d['rect']
        if 20 < r.width < 60 and 20 < r.height < 60 and 300 < r.y0 < 310:
            frames.append(r)
    if not frames:
        raise SystemExit('keine Rahmen-Kandidaten gefunden')
    return frames


def find_frame(page, marker, frames):
    """Rahmen, dessen Inneres die Kennung enthaelt (Textmitte im Rahmen;
    die Bildunterschrift liegt ausserhalb und matcht so nicht)."""
    for h in page.search_for(marker):
        cx, cy = (h.x0 + h.x1) / 2, (h.y0 + h.y1) / 2
        match = [r for r in frames if r.x0 <= cx <= r.x1 and r.y0 <= cy <= r.y1]
        if len(match) == 1:
            return match[0], h
    raise SystemExit(f'Rahmen für Kennung "{marker}" nicht eindeutig gefunden')


def remove_bg_floodfill(img, tol=TOL):
    """Entfernt den Hintergrund per Flood-Fill vom Bildrand.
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


def whiten_enclosed_bg(img, tol=TOL):
    """Eingeschlossene Hintergrund-Flaechen (Innenraum des Rahmens) werden
    opak WEISS – Repo-Konvention wie tools/extract_tab18_tk.py."""
    img = img.convert('RGBA')
    w, h = img.size
    px = img.load()
    bg = px[0, 0][:3]

    def is_bg(p):
        return sum((p[i] - bg[i]) ** 2 for i in range(3)) ** 0.5 < tol

    n = 0
    for y in range(h):
        for x in range(w):
            p = px[x, y]
            if p[3] > 0 and is_bg(p):
                px[x, y] = (255, 255, 255, 255)
                n += 1
    return img, n


def main():
    info_only = '--info' in sys.argv
    doc = pymupdf.open(PDF)
    pidx, page = find_page(doc, ('Abb. 45', 'Sprechfunkgerät (analog)'))
    print(f'=== PDF-Seite {pidx + 1} (Index {pidx}) ===')
    frames = find_frames(page)

    assigned = []
    for name, marker in SIGNS:
        frame, inner = find_frame(page, marker, frames)
        print(f'  {name}: Rahmen ({frame.x0:.1f},{frame.y0:.1f})-({frame.x1:.1f},{frame.y1:.1f}), '
              f'Kennung "{marker}" ({inner.x0:.1f},{inner.y0:.1f})-({inner.x1:.1f},{inner.y1:.1f})')
        assigned.append((name, frame))

    if info_only:
        return

    for name, frame in assigned:
        clip = pymupdf.Rect(frame.x0 - MARGIN, frame.y0 - MARGIN,
                            frame.x1 + MARGIN, frame.y1 + MARGIN)
        pix = page.get_pixmap(matrix=pymupdf.Matrix(DPI / 72, DPI / 72), clip=clip)
        img = Image.open(io.BytesIO(pix.tobytes('png')))
        img = remove_bg_floodfill(img)
        img, n_white = whiten_enclosed_bg(img)
        bbox = img.getbbox()
        if not bbox:
            raise SystemExit(f'{name}: keine Tinte gefunden – Abbruch.')
        m = (bbox[0], bbox[1], img.width - bbox[2], img.height - bbox[3])
        if min(m) < 4:
            print(f'  WARNUNG {name}: Tinte nahe am Crop-Rand (Abstaende px {m})')
        img = img.crop(bbox)
        canvas = Image.new('RGBA', (img.width + 2 * PAD, img.height + 2 * PAD), (0, 0, 0, 0))
        canvas.paste(img, (PAD, PAD))
        path = os.path.join(OUT, name + '.png')
        canvas.save(path)
        print(f'  {name}: {canvas.size[0]}x{canvas.size[1]}'
              + (f', {n_white} Px eingeschlossener Hintergrund -> weiss' if n_white else '')
              + f' -> {path}')


if __name__ == '__main__':
    main()
