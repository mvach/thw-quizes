#!/usr/bin/env python3
"""Extrahiert Zeichen aus dem PDF fuer die TODO-Kapitel.
Technik wie beim Erstlauf: Tabellen-Zeile per get_text('dict') lokalisieren,
Vektorzeichnungen (get_drawings) in der Zeichen-Spalte gruppieren, Region bei
400 DPI rendern, per PIL Hintergrund transparent machen, trimmen, padden.
Piktogramme: feste Crop-Rechte (Vektor-Cluster bzw. eingebettete Bilder).
"""
import os
import pymupdf
from PIL import Image
import io

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
OUT = '/home/matthias/workspace/thw/gen/extract_new'
DPI = 400
PAD = 18
os.makedirs(OUT, exist_ok=True)

doc = pymupdf.open(PDF)

# (name, page_idx, label_text) -> Tabellen-Zeile; Zeichen-Spalte x0=230..345
TABLE_TARGETS = [
    # Tab. 15 Bauarten, S. 61 (idx 60)
    ('bau_holzbalkendecke', 60, 'Holzbalkendecke'),
    ('bau_traegerdecke', 60, 'Trägerdecke'),
    ('bau_gewoelbedecke', 60, 'Gewölbedecke'),
    ('bau_vollplattendecke', 60, 'Vollplattendecke'),
    ('bau_freistehend', 60, 'freistehendes Haus'),
    ('bau_einseitig', 60, 'einseitig angebautes Haus'),
    ('bau_beidseitig', 60, 'beidseitig angebautes Haus'),
    ('bau_obere', 60, 'obere Geschosse'),
    ('bau_mittlere', 60, 'mittlere Geschosse'),
    ('bau_untere', 60, 'untere Geschosse'),
    ('bau_skelettbau', 60, 'Skelettbau'),
    # Tab. 15 Bauarten, S. 62 (idx 61)
    ('bau_stahlskelettbau', 61, 'Stahlskelettbau'),
    ('bau_hochfachwerk', 61, 'Hochfachwerk'),
    # Tab. 18 Telekom, S. 70 (idx 69)
    ('tk_datenuebertragung', 69, 'Datenübertragung'),
    ('tk_fax', 69, 'Fax'),
    ('tk_fernsprechen', 69, 'Fernsprechen'),
    ('tk_sprechfunk', 69, 'Sprechfunkverbindung'),
    ('tk_relaisfunk', 69, 'Relaisfunkbetrieb'),
    ('tk_richtbetrieb', 69, 'Richtbetrieb'),
    # Tab. 18 Telekom, S. 71 (idx 70)
    ('tk_wechselverkehr', 70, 'Wechselverkehr'),
    ('tk_gegenverkehr', 70, 'Gegenverkehr'),
    ('tk_kabelbau', 70, 'Kabelbau'),
    ('tk_antenne', 70, 'Antenne'),
    ('tk_feldkabel', 70, 'Feldkabel (FKb)'),
    ('tk_feldfernkabel', 70, 'Feldfernkabel (FFKb)'),
    ('tk_anschlusskabel', 70, 'Anschlusskabel (AKb)'),
    ('tk_verbindungskabel', 70, 'Verbindungskabel (VKb)'),
    ('tk_laengenverbindung', 70, 'Längenverbindung'),
    ('tk_anschlusspunkt', 70, 'Anschlusspunkt'),
    ('tk_abholpunkt', 70, 'Abholpunkt'),
    ('tk_kreuzung', 70, 'Kreuzung von Verbindung'),
    # Tab. 18 Telekom, S. 72 (idx 71)
    ('tk_netzuebergang', 71, 'Netzübergang'),
    ('tk_endgeraet', 71, 'Endgerät'),
]

# (name, page_idx, rect) -> feste Crop-Rechte fuer Vektor-Piktogramme (Abb. 35, S. 54)
PIKTO_TARGETS = [
    ('pikto_fkh', 53, (72, 87, 123, 121)),    # FKH
    ('pikto_mlw2', 53, (188, 87, 238, 121)),  # MLW II
    ('pikto_mzb', 53, (285, 92, 330, 121)),   # MzB
]

# Eingebettete Bilder auf S. 55 (Abb. 36): xref -> (name, crop-Box in Bildpixeln oder None)
# Im2 (xref 1558, 524x80): Streifen mit FMK (links) + MZw (rechts), Trennlinie ~x=261
# Im0 (xref 1556, 524x67): Streifen mit GKW
EMBED_TARGETS = [
    ('pikto_fmk', 1558, (0, 0, 261, 80)),
    ('pikto_mzw', 1558, (261, 0, 524, 80)),
    ('pikto_gkw', 1556, None),
]


def find_row_rect(page, label):
    d = page.get_text('dict')
    for b in d['blocks']:
        if b['type'] != 0:
            continue
        for l in b['lines']:
            txt = ''.join(s['text'] for s in l['spans']).strip()
            if txt == label:
                return pymupdf.Rect(l['bbox'])
    return None


def sign_bbox_in_region(page, region):
    """Union aus Vektorzeichnungen und Text, die vollstaendig in der Region liegen.
    Hintergrundfuellungen der Tabellenzellen reichen ueber die Region hinaus und
    werden ausgeschlossen; ebenso lange Haarlinien (Tabellenränder)."""
    bbox = None
    for dr in page.get_drawings():
        r = dr['rect']
        if r.width < 1.5 and r.height > 40:   # senkrechte Tabellenlinie
            continue
        if r.height < 1.5 and r.width > 60:   # waagerechte Tabellenlinie
            continue
        if (r.x0 >= region.x0 - 1 and r.x1 <= region.x1 + 1 and
                r.y0 >= region.y0 - 1 and r.y1 <= region.y1 + 1 and
                max(r.width, r.height) >= 1):
            bbox = r if bbox is None else (bbox | r)
    d = page.get_text('dict')
    for b in d['blocks']:
        if b['type'] != 0:
            continue
        for l in b['lines']:
            r = pymupdf.Rect(l['bbox'])
            cx, cy = (r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2
            if region.contains(pymupdf.Point(cx, cy)) and r.x0 > 225:
                bbox = r if bbox is None else (bbox | r)
    return bbox


def remove_bg(img, tol=45):
    """Macht den Hintergrund anhand der Eckenfarbe per Farbdistanz transparent."""
    img = img.convert('RGBA')
    w, h = img.size
    corners = [img.getpixel(p) for p in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]]
    bg = corners[0][:3]
    px = img.load()
    for y in range(h):
        for x in range(w):
            p = px[x, y]
            d = sum((p[i] - bg[i]) ** 2 for i in range(3)) ** 0.5
            if d < tol:
                px[x, y] = (p[0], p[1], p[2], 0)
    return img


def save_trimmed(img, name):
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)
    canvas = Image.new('RGBA', (img.width + 2 * PAD, img.height + 2 * PAD), (0, 0, 0, 0))
    canvas.paste(img, (PAD, PAD))
    path = os.path.join(OUT, name + '.png')
    canvas.save(path)
    print(f'{name}: {canvas.size[0]}x{canvas.size[1]}')


def render_crop(page, rect, name):
    clip = pymupdf.Rect(rect)
    pix = page.get_pixmap(matrix=pymupdf.Matrix(DPI / 72, DPI / 72), clip=clip, alpha=True)
    img = Image.open(io.BytesIO(pix.tobytes('png')))
    save_trimmed(remove_bg(img), name)


for name, idx, label in TABLE_TARGETS:
    page = doc[idx]
    row = find_row_rect(page, label)
    if row is None:
        print(f'FEHLER: Label nicht gefunden: {label} (idx {idx})')
        continue
    region = pymupdf.Rect(230, row.y0 - 16, 345, row.y1 + 16)
    bbox = sign_bbox_in_region(page, region)
    if bbox is None:
        print(f'FEHLER: keine Zeichnung in Region fuer {name}')
        continue
    bbox += (-4, -4, 4, 4)
    render_crop(page, bbox, name)

for name, idx, rect in PIKTO_TARGETS:
    page = doc[idx]
    render_crop(page, pymupdf.Rect(*rect), name)

for name, xref, box in EMBED_TARGETS:
    raw = doc.extract_image(xref)
    img = Image.open(io.BytesIO(raw['image']))
    if box:
        img = img.crop(box)
    save_trimmed(remove_bg(img), name)

print('FERTIG')
