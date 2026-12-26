#!/usr/bin/env python3
"""Baut die synthetischen Distraktor-Zeichen fuer Kapitel 2.1.

Prinzip: Bei beschrifteten Zeichen darf das Label die Antwort nicht verraten -
deshalb bekommt eine Frage als Distraktoren Zeichen mit derselben Beschriftung,
aber anderem Grundzeichen / anderen Groessenordnungspunkten / anderem Pfeil.
Diese Zeichen existieren so nicht im Handbuch und werden daher aus
PDF-extrahierten Teilen (Grundzeichen, Punkte, Balken) + pymupdf-Zeichnung
(Pfeile) + pymupdf-Text (Labels, Helvetica-Bold) zusammengesetzt - gleiche
Render-Pipeline (400 DPI, Hintergrund transparent, trimmen, padden) wie bei
allen anderen Zeichen.
"""
import os
import io
import math
import pymupdf
from PIL import Image

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
SIGNS = '/home/matthias/workspace/thw/page/signs'
PARTS = '/home/matthias/workspace/thw/gen/parts'
OUT = '/home/matthias/workspace/thw/gen/synth'
DPI = 400
S = DPI / 72
PAD = 18
FS = 8                 # Label-Schriftgroesse (pt)
INK = (28 / 255, 28 / 255, 27 / 255)
FONT = 'hebo'          # Helvetica-Bold (Base-14)

os.makedirs(PARTS, exist_ok=True)
os.makedirs(OUT, exist_ok=True)
src = pymupdf.open(PDF)


def content_bbox(img):
    """BBox nicht-weisser Pixel (RGB-Bild ohne Alpha)."""
    rgb = img.convert('RGB')
    px = rgb.load()
    w, h = rgb.size
    minx, miny, maxx, maxy = w, h, -1, -1
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            if r + g + b < 700:
                if x < minx: minx = x
                if y < miny: miny = y
                if x > maxx: maxx = x
                if y > maxy: maxy = y
    return (minx, miny, maxx + 1, maxy + 1)


def render_pdf_crop(idx, rect):
    page = src[idx]
    pix = page.get_pixmap(matrix=pymupdf.Matrix(S, S), clip=pymupdf.Rect(rect))
    return Image.open(io.BytesIO(pix.tobytes('png')))


def pdf_part(name, idx, rect):
    """PDF-Crop als Teil: auf Inhalt trimmen. Gibt (datei, w_pt, h_pt)."""
    img = render_pdf_crop(idx, rect)
    img = img.crop(content_bbox(img))
    path = os.path.join(PARTS, name + '.png')
    img.save(path)
    return (path, img.size[0] / S, img.size[1] / S)


def sign_part(name, scale=None):
    """Bestehendes Zeichen aus page/signs als Teil: Padding entfernen,
    optional auf Zielhohe (pt) skalieren."""
    img = Image.open(os.path.join(SIGNS, name + '.png')).convert('RGBA')
    img = img.crop(img.getbbox())
    if scale:
        f = scale / (img.size[1] / S)
        img = img.resize((round(img.size[0] * f), round(img.size[1] * f)),
                         Image.LANCZOS)
    path = os.path.join(PARTS, name + '_part.png')
    img.save(path)
    return (path, img.size[0] / S, img.size[1] / S)


# ---- Teile -------------------------------------------------------------
P_RECT_M = pdf_part('rect_m', 19, (62.2, 395.2, 110.0, 422.7))     # Rechteck 43.8x25.4 (Abb.7)
P_RECT_S = pdf_part('rect_s', 21, (215.6, 90.0, 256.8, 114.7))     # Rechteck 39.2x22.7 (Abb.9)
P_FZ = pdf_part('fz', 20, (89.5, 73.6, 148.1, 108.5))              # landgeb. Fahrzeug (Abb.8)
P_GEB = pdf_part('gebaeude', 20, (181.2, 73.4, 233.0, 108.5))      # Gebaeude (Abb.8)
P_TIER = pdf_part('gz_tier', 20, (250.9, 77.0, 294.6, 108.5))         # Tier (Abb.8)
P_BALKEN = pdf_part('balken', 19, (105.8, 92.9, 130.9, 107.2))     # Fuehrungsbalken (Abb.6)
P_BAR = pdf_part('bar', 17, (147.1, 256.2, 158.7, 279.0))          # Verband-Stufe-I-Strich (Tab.2)
P_KREIS = sign_part('gz_stelle', scale=32)                            # Stelle-Kreis, skaliert auf 32 pt
P_PERSON = sign_part('gz_person', scale=26)                          # Person-Kreis, skaliert auf 26 pt
P_FLAECHE = sign_part('gz_flaeche', scale=24.9)                       # Flaeche, skaliert auf 24.9 pt
P_DOT = sign_part('groesse_trupp')                                # einzelner Punkt (Tab.2)

DOT, DOT_GAP, GAP_DS = P_DOT[1], 2.8, 2.9   # Punktgroesse, Spalte, Abstand Punkt->Zeichen


def text_w(s):
    return pymupdf.get_text_length(s, fontname=FONT, fontsize=FS)


def remove_bg(img, tol=45):
    img = img.convert('RGBA')
    w, h = img.size
    bg = img.getpixel((0, 0))[:3]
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
    canvas.save(os.path.join(OUT, name + '.png'))
    print(f'{name}: {canvas.size[0]}x{canvas.size[1]}')


def put(page, part, x, y):
    page.insert_image(pymupdf.Rect(x, y, x + part[1], y + part[2]), filename=part[0])


def dots_row(page, n, cx, y_bottom):
    """n Punkte zentriert um cx, Unterkante bei y_bottom."""
    total = n * DOT + (n - 1) * DOT_GAP
    x = cx - total / 2
    for i in range(n):
        put(page, P_DOT, x + i * (DOT + DOT_GAP), y_bottom - DOT)


def bar_above(page, cx, y_bottom):
    """Verband-Stufe-I-Strich zentriert ueber cx."""
    put(page, P_BAR, cx - P_BAR[1] / 2, y_bottom - P_BAR[2])


def arrow(page, x0, x1, y, kind):
    """Waagerechter Pfeil. kind: 'plain'|'start'|'end'|'double'|'sammeln'."""
    hw, hl = 2.2, 4.5
    page.draw_line(pymupdf.Point(x0, y), pymupdf.Point(x1, y), color=INK, width=0.8)
    if kind in ('plain', 'start', 'sammeln'):
        page.draw_polyline([pymupdf.Point(x1, y), pymupdf.Point(x1 - hl, y - hw),
                            pymupdf.Point(x1 - hl, y + hw)],
                           color=INK, fill=INK, width=0.1, closePath=True)
    if kind == 'double':
        for xe, d in ((x1, -1), (x0, 1)):
            page.draw_polyline([pymupdf.Point(xe, y), pymupdf.Point(xe + d * hl, y - hw),
                                pymupdf.Point(xe + d * hl, y + hw)],
                               color=INK, fill=INK, width=0.1, closePath=True)
    if kind in ('start', 'double'):
        page.draw_line(pymupdf.Point(x0, y - 2.7), pymupdf.Point(x0, y + 2.7), color=INK, width=0.8)
    if kind == 'end':
        page.draw_line(pymupdf.Point(x1, y - 2.7), pymupdf.Point(x1, y + 2.7), color=INK, width=0.8)
    if kind == 'sammeln':
        page.draw_rect(pymupdf.Rect(x1 + 0.5, y - 2.15, x1 + 4.8, y + 2.15),
                       color=INK, fill=INK, width=0.1)


def diag_arrow(page, x, y, dx, dy):
    """Diagonaler Pfeil ab (x,y) in Richtung (dx,dy), Laenge wie Abb. 9 (~15.8 pt)."""
    l = math.hypot(dx, dy)
    ux, uy = dx / l, dy / l
    qx, qy = -uy, ux
    length, hw, hl = 15.8, 2.2, 4.5
    ex, ey = x + ux * length, y + uy * length
    page.draw_line(pymupdf.Point(x, y), pymupdf.Point(ex, ey), color=INK, width=0.8)
    page.draw_polyline([pymupdf.Point(ex + ux * hl, ey + uy * hl),
                        pymupdf.Point(ex - qx * hw, ey - qy * hw),
                        pymupdf.Point(ex + qx * hw, ey + qy * hw)],
                       color=INK, fill=INK, width=0.1, closePath=True)


def label(page, s, x, baseline):
    page.insert_text(pymupdf.Point(x, baseline), s, fontname=FONT, fontsize=FS, color=INK)


# ---- Layout 1: beschriftetes Zeichen ------------------------------------
def synth_labeled(name, base, dots=0, balken=False, bar=False, text=''):
    bw, bh = base[1], base[2]
    lw = text_w(text) if text else 0
    above = (DOT + GAP_DS) if dots else 0
    if bar:
        above = P_BAR[2] + GAP_DS
    m = 3
    W = max(bw, lw) + 2 * m
    H = m + above + bh + (8.3 if text else 0) + m
    doc = pymupdf.open()
    page = doc.new_page(width=W, height=H)
    x_b = (W - bw) / 2
    y_b = m + above
    if dots:
        dots_row(page, dots, W / 2, y_b - GAP_DS)
    if bar:
        bar_above(page, W / 2, y_b - GAP_DS)
    put(page, base, x_b, y_b)
    if balken:
        put(page, P_BALKEN, x_b + bw / 2 - P_BALKEN[1] / 2, y_b + 0.2)
    if text:
        label(page, text, (W - lw) / 2, y_b + bh + 6.1)
    save_trimmed(remove_bg(render(page)), name)
    doc.close()


# ---- Layout 2: Fuehrungsstelle (Rechteck + Strich unten links + Name) ----
def synth_fst(name, text):
    bw, bh = P_RECT_M[1], P_RECT_M[2]
    lw = text_w(text)
    m = 3
    W = max(bw, 2 + lw) + 2 * m
    H = m + bh + 9.4 + 4 + m
    doc = pymupdf.open()
    page = doc.new_page(width=W, height=H)
    x_b, y_b = m, m
    put(page, P_RECT_M, x_b, y_b)
    page.draw_line(pymupdf.Point(x_b, y_b + bh), pymupdf.Point(x_b, y_b + bh + 9.4),
                   color=INK, width=0.8)
    label(page, text, x_b + 2, y_b + bh + 6.1)
    save_trimmed(remove_bg(render(page)), name)
    doc.close()


# ---- Layout 3: Zeichen mit Pfeil (Abb.-9-Stil) ---------------------------
def synth_arrow_example(name, base, kind, text, layout, dots=0, bar=False):
    """layout: 'deich'  Label links vom Pfeilstart, Querstrich am Start
                'bdorf' Sammeln-Quadrat am Pfeilende, Label rechts davon
                'vet'   Querstrich am Ende, Label rechts davon
                'pendel' Doppelpfeil, Labels flankieren (text: 'A|B')
                'ab'    einfacher Pfeil, Labels flankieren (text: 'A|B')"""
    bw, bh = base[1], base[2]
    above = (DOT + GAP_DS) if dots else 0
    if bar:
        above = P_BAR[2] + GAP_DS
    m = 3
    if layout in ('deich', 'bdorf', 'vet'):
        alen = 26 if layout in ('deich', 'vet') else 38
        lw = text_w(text)
        W = max(bw, alen + lw + 8) + 2 * m
    else:
        alen = 11
        parts = text.split('|')
        W = max(bw, text_w(parts[0]) + alen + text_w(parts[1]) + 8) + 2 * m
    H = m + above + bh + 5.5 + 4.5 + m
    doc = pymupdf.open()
    page = doc.new_page(width=W, height=H)
    x_b = m
    y_b = m + above
    if dots:
        dots_row(page, dots, x_b + bw / 2, y_b - GAP_DS)
    if bar:
        bar_above(page, x_b + bw / 2, y_b - GAP_DS)
    put(page, base, x_b, y_b)
    ay = y_b + bh + 5.5
    if layout == 'deich':
        ax0 = m + text_w(text) + 2.5
        arrow(page, ax0, ax0 + alen, ay, kind)
        label(page, text, m, ay + 2.9)
    elif layout == 'bdorf':
        ax0 = x_b
        arrow(page, ax0, ax0 + alen, ay, kind)
        label(page, text, ax0 + alen + 6.3, ay + 2.9)
    elif layout == 'vet':
        ax0 = x_b
        arrow(page, ax0, ax0 + alen, ay, kind)
        label(page, text, ax0 + alen + 2.5, ay + 2.9)
    elif layout in ('pendel', 'ab'):
        parts = text.split('|')
        cx = W / 2
        ax0, ax1 = cx - alen / 2, cx + alen / 2
        arrow(page, ax0, ax1, ay, kind)
        label(page, parts[0], ax0 - 1.8 - text_w(parts[0]), ay + 2.9)
        label(page, parts[1], ax1 + 1.8, ay + 2.9)
    save_trimmed(remove_bg(render(page)), name)
    doc.close()


# ---- Layout 4: Flaeche mit diagonalem Pfeil ------------------------------
def synth_flaeche_dir(name, dx, dy):
    bw, bh = P_FLAECHE[1], P_FLAECHE[2]
    m = 8
    W = bw + 2 * m + 14
    H = bh + 2 * m + 14
    doc = pymupdf.open()
    page = doc.new_page(width=W, height=H)
    x_b, y_b = m, m
    put(page, P_FLAECHE, x_b, y_b)
    sx = x_b + bw / 2 + 0.3 * bw * dx
    sy = y_b + bh / 2 + 0.3 * bh * dy
    diag_arrow(page, sx, sy, dx, dy)
    save_trimmed(remove_bg(render(page)), name)
    doc.close()


def render(page):
    pix = page.get_pixmap(matrix=pymupdf.Matrix(S, S))
    return Image.open(io.BytesIO(pix.tobytes('png')))


# ========================================================================
# 1) A-STADT-Familie (2.1-40)
synth_labeled('synth_gruppe_a_stadt', P_RECT_M, dots=2, text='A-STADT')
synth_labeled('synth_stelle_a_stadt', P_KREIS, text='A-STADT')
synth_labeled('synth_fz_a_stadt', P_FZ, text='A-STADT')

# 2) VERBAU-Familie (2.1-41)
synth_labeled('synth_stelle_verbau', P_KREIS, text='VERBAU')
synth_labeled('synth_gebaeude_verbau', P_GEB, text='VERBAU')
synth_labeled('synth_fz_verbau', P_FZ, text='VERBAU')

# 3) WEST-Familie (2.1-42)
synth_fst('synth_fst_west', 'WEST')
synth_labeled('synth_gebaeude_west', P_GEB, text='WEST')
synth_labeled('synth_fz_west', P_FZ, text='WEST')

# 4) A-DORF-Familie (2.1-43)
synth_labeled('synth_trupp_a_dorf', P_RECT_M, dots=1, text='A-DORF')
synth_labeled('synth_gruppe_a_dorf', P_RECT_M, dots=2, text='A-DORF')
synth_labeled('synth_stelle_a_dorf', P_KREIS, text='A-DORF')

# 5) HALLE-A-Familie (2.1-44)
synth_labeled('synth_stelle_halle_a', P_KREIS, text='HALLE A')
synth_fst('synth_fst_halle_a', 'HALLE A')
synth_labeled('synth_fz_halle_a', P_FZ, text='HALLE A')

# 6) HUND-Familie (2.1-45)
synth_labeled('synth_trupp_hund', P_RECT_M, dots=1, text='HUND')
synth_labeled('synth_person_hund', P_PERSON, text='HUND')
synth_labeled('synth_stelle_hund', P_KREIS, text='HUND')

# 7) MAIER-Familie (2.1-46)
synth_labeled('synth_trupp_maier', P_RECT_M, dots=1, text='MAIER')
synth_labeled('synth_gruppenfuehrer_maier', P_PERSON, dots=2, balken=True, text='MAIER')
synth_labeled('synth_stelle_maier', P_KREIS, text='MAIER')

# 7b) Fuehrungskraefte (2.1-37 bis 2.1-39): Gruppenfuehrer/in ohne Label
synth_labeled('synth_gruppenfuehrer', P_PERSON, dots=2, balken=True, text='')

# 8) Deich-km-13-Familie (2.1-47)
synth_arrow_example('synth_gruppe_deichkm13', P_RECT_S, 'start', 'Deich-km 13', 'deich', dots=2)
synth_arrow_example('synth_tier_deichkm13', P_TIER, 'start', 'Deich-km 13', 'deich')
synth_arrow_example('synth_fz_deichkm13', P_FZ, 'start', 'Deich-km 13', 'deich')

# 9) B-DORF-Familie (2.1-48)
synth_arrow_example('synth_trupp_b_dorf', P_RECT_S, 'sammeln', 'B-DORF', 'bdorf', dots=1)
synth_arrow_example('synth_zug_b_dorf', P_RECT_S, 'sammeln', 'B-DORF', 'bdorf', dots=3)
synth_arrow_example('synth_vbd1_b_dorf', P_RECT_S, 'sammeln', 'B-DORF', 'bdorf', bar=True)

# 10) VETERINAER-Familie (2.1-49)
synth_arrow_example('synth_person_veterinaer', P_PERSON, 'end', 'VETERINÄR', 'vet')
synth_arrow_example('synth_fz_veterinaer', P_FZ, 'end', 'VETERINÄR', 'vet')
synth_arrow_example('synth_tier_veterinaer_ausgang', P_TIER, 'start', 'VETERINÄR', 'deich')

# 11) Flaeche-Richtungen (2.1-50)
synth_flaeche_dir('synth_flaeche_nordwest', -1, -1)
synth_flaeche_dir('synth_flaeche_suedwest', -1, 1)
synth_flaeche_dir('synth_flaeche_nordost', 1, -1)

# 12) A-DORF/B-STADT-Familie (2.1-51)
synth_arrow_example('synth_fz_adorf_bstadt', P_FZ, 'plain', 'A-DORF|B-STADT', 'ab')
synth_arrow_example('synth_trupp_pendel', P_RECT_M, 'double', 'A-DORF|B-STADT', 'pendel', dots=1)
synth_arrow_example('synth_gruppe_pendel', P_RECT_M, 'double', 'A-DORF|B-STADT', 'pendel', dots=2)

print('FERTIG')
