#!/usr/bin/env python3
"""Extrahiert die 20 Zeichen aus Tab. 18 "Darstellung Telekommunikationszeichen"
(gedruckte S. 70-72, Kapitel 7) fuer Fragen 7-1 bis 7-20.

Ersetzt die tk_*.png aus dem Initial-Import, die gegen die AGENTS.md-Regeln
verstiessen (Zebra-Hintergrund eingebrannt, Fragmente der Nachbarzeilen im
Crop, teils falsche Crop-Geometrie).

Technik gemaess AGENTS.md (wie tools/extract_tab17_tendenz.py):
- Zeilen aus den weissen vertikalen Trennlinien des Spalten-Trenners,
  Zuordnung ueber die Label-Texte der Bedeutung-Spalte (LINKE Spalte;
  die Darstellung-Spalte liegt hier RECHTS vom Trenner, bei Tab. 17 links)
- mit 400 DPI rendern, OHNE alpha=True
- Crop exakt auf die Zelle begrenzen (Zebra-Hintergrund! Zeilen grenzen
  direkt aneinander, Farbabstand hell/dunkel ~65 > TOL)
- Hintergrund nur per Flood-Fill vom Bildrand entfernen (Weiss innerhalb
  des Zeichens – z. B. Inneres des Endgeraet-Quadrats – bleibt opak)
- auf Tinte trimmen (getbbox), 18 px Padding

Zeichen mit Text im Bild (Fax, 10'', 30'', L, A) werden trotzdem extrahiert;
die zugehoerigen Fragen haben gemaess AGENTS.md keinen reverse-Block.

Aufruf: /usr/bin/python3.12 tools/extract_tab18_tk.py [--info]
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

# (PDF-Seite finden ueber, [(zeichen-id, label in der Bedeutung-Spalte), ...])
PAGES = [
    (('Datenübertragung', 'Relaisfunkbetrieb'), [
        ('tk_datenuebertragung', 'Datenübertragung'),
        ('tk_fax', 'Fax'),
        ('tk_fernsprechen', 'Fernsprechen'),
        ('tk_sprechfunk', 'Sprechfunkverbindung'),
        ('tk_relaisfunk', 'Relaisfunkbetrieb'),
        ('tk_richtbetrieb', 'Richtbetrieb'),
    ]),
    (('Wechselverkehr', 'Kreuzung von Verbindung'), [
        ('tk_wechselverkehr', 'Wechselverkehr'),
        ('tk_gegenverkehr', 'Gegenverkehr'),
        ('tk_kabelbau', 'Kabelbau'),
        ('tk_antenne', 'Antenne'),
        ('tk_feldkabel', 'Feldkabel (FKb)'),
        ('tk_feldfernkabel', 'Feldfernkabel (FFKb)'),
        ('tk_anschlusskabel', 'Anschlusskabel (AKb)'),
        ('tk_verbindungskabel', 'Verbindungskabel (VKb)'),
        ('tk_laengenverbindung', 'Längenverbindung'),
        ('tk_anschlusspunkt', 'Anschlusspunkt'),
        ('tk_abholpunkt', 'Abholpunkt'),
        ('tk_kreuzung', 'Kreuzung von Verbindung'),
    ]),
    (('Tab. 18', 'Netzübergang'), [
        ('tk_netzuebergang', 'Netzübergang'),
        ('tk_endgeraet', 'Endgerät'),
    ]),
]


def find_page(doc, markers):
    for i, page in enumerate(doc):
        t = page.get_text()
        if all(m in t for m in markers):
            return i, page
    raise SystemExit(f'Tabellenseite nicht gefunden (Marker: {markers})')


def table_geometry(page):
    """Liefert (zellen, spalte_x0, spalte_x1, bounds): Zeilen-Rechtecke der
    Darstellung-Spalte (rechts vom weissen Spalten-Trenner) aus den
    Trennlinien-Segmenten und dem Tabellenrand."""
    seps = []   # weisse vertikale Trennlinien (Spalten-Trenner, pro Zeile ein Segment)
    fills = []  # Hintergrund-Fuellrechtecke (Tabellenrand / Zebra-Zeilen)
    for d in page.get_drawings():
        r = d['rect']
        col = d.get('color')
        if col == (1.0, 1.0, 1.0) and r.width == 0 and r.height > 15:
            seps.append(r)
        if d.get('fill') is not None and r.width > 250:
            fills.append(r)
    if not seps or not fills:
        raise SystemExit('Trennlinien/Tabellenrand nicht gefunden')
    sep_x = seps[0].x0
    if any(abs(r.x0 - sep_x) > 0.5 for r in seps):
        raise SystemExit('uneinheitliche Trennlinien-x – Abbruch')
    bounds = sorted({round(r.y0, 1) for r in seps} | {round(r.y1, 1) for r in seps})
    # Tabellenrand: Fuellrechtecke, die den Trenner x ueberspannen und den
    # Tabellen-y-Bereich schneiden (Zebra-Flaechen spanning die volle Breite)
    tb = [r for r in fills if r.x0 <= sep_x <= r.x1
          and r.y1 > bounds[0] and r.y0 < bounds[-1]]
    if not tb:
        raise SystemExit('Tabellenrand-Rechteck nicht gefunden')
    x0 = min(r.x0 for r in tb)
    x1 = max(r.x1 for r in tb)
    # Darstellung-Spalte = rechts vom Trenner; Zellen = Zeilenintervalle
    cells = [(sep_x, bounds[i], x1, bounds[i + 1]) for i in range(len(bounds) - 1)]
    return cells, x0, sep_x, x1, bounds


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


def whiten_enclosed_bg(img, tol=TOL):
    """Eingeschlossene Zellhintergrund-Flaechen (Innenraeume wie das
    Endgeraet-Quadrat, Buchstabenzaehler wie das 'a' in 'Fax') werden opak
    WEISS (255/255/255/255) – Repo-Konvention wie tools/fix_enclosed_white.py
    und die tendenz_*-Zeichen. Nach dem Rand-Flood-Fill ist jedes opake
    hintergrundfarbene Pixel per Definition eingeschlossen (nicht vom Rand
    aus erreichbar). Liefert (bild, anzahl_geaenderter_pixel)."""
    img = img.convert('RGBA')
    w, h = img.size
    px = img.load()
    bg = px[0, 0][:3]  # RGB bleibt nach dem Flood-Fill erhalten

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

    for markers, rows in PAGES:
        pidx, page = find_page(doc, markers)
        print(f'=== PDF-Seite {pidx + 1} (Index {pidx}), Marker {markers} ===')
        cells, x0, sep_x, x1, bounds = table_geometry(page)
        print(f'Tabellenrand x {x0:.1f}..{x1:.1f}, Trenner x={sep_x:.1f}, '
              f'Darstellung-Spalte {sep_x:.1f}..{x1:.1f}')
        print(f'Zeilengrenzen: {bounds}')

        assigned = []
        for name, label in rows:
            # Label-Treffer nur in der Bedeutung-Spalte (links vom Trenner)
            # und innerhalb des Tabellen-y-Bereichs (Text unter der Tabelle
            # wie "Endgeraeten" in Fliesstext/Caption wird so ausgeschlossen)
            hits = [h for h in page.search_for(label)
                    if h.x1 < sep_x + 1
                    and bounds[0] - 2 <= (h.y0 + h.y1) / 2 <= bounds[-1] + 2]
            if not hits:
                raise SystemExit(f'Label nicht gefunden: {label}')
            yc = (hits[0].y0 + hits[0].y1) / 2
            match = [c for c in cells if c[1] - 2 <= yc <= c[3] + 2]
            if len(match) != 1:
                raise SystemExit(f'Label "{label}" (y {yc:.1f}) matcht '
                                 f'{len(match)} Zellen – Abbruch.')
            assigned.append((name, label, match[0]))
            print(f'  {name}: "{label}" y={yc:.1f} -> Zelle '
                  f'({match[0][0]:.1f},{match[0][1]:.1f})-({match[0][2]:.1f},{match[0][3]:.1f})')

        if info_only:
            continue

        for name, label, cell in assigned:
            clip = pymupdf.Rect(cell[0] + INSET, cell[1] + INSET,
                                cell[2] - INSET, cell[3] - INSET)
            pix = page.get_pixmap(matrix=pymupdf.Matrix(DPI / 72, DPI / 72), clip=clip)
            img = Image.open(io.BytesIO(pix.tobytes('png')))
            img = remove_bg_floodfill(img)
            img, n_white = whiten_enclosed_bg(img)
            bbox = img.getbbox()
            if not bbox:
                raise SystemExit(f'{name}: keine Tinte gefunden – Abbruch.')
            # Warnung, wenn Tinte den Crop-Rand beruehrt (moeglich abgeschnitten)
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
