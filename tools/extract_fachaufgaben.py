#!/usr/bin/env python3
"""Extrahiert die Fachaufgaben-Symbole aus Tab. 5 (Kap. 2.2.2, S. 29-32).

Design der Tabelle: Darstellungs-Spalte mit blau-zebra-gestreiften Zellen
(hellblau/mittelblau im Wechsel), Symbole als schwarze Strichzeichnungen,
unter dem Tabellenkopf je Seite eine dunkelblaue Linie. Deshalb:
- Crop exakt auf die Zelle (Zellgrenzen aus den weissen Trennlinien der
  Darstellungs-Spalte), keine Zuordnung ueber Zeilenmittelpunkte -- die
  wuerde die Kopflinie und Nachbar-Zellen einsammeln.
- Hintergrundentfernung anhand der Eckenfarbe (Zellfarbe ist je Zelle
  einheitlich), Rendern ohne alpha=True (Lessons Learned).
"""
import io
import os

import pymupdf
from PIL import Image

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
OUT = '/home/matthias/workspace/thw/gen/extract_fachaufgaben'
DPI = 400
PAD = 18
os.makedirs(OUT, exist_ok=True)

# (id, page_idx, label_anfang)
ROWS = [
    ('fa_abstuetzen_aussteifen', 28, 'Abstützen, Aussteifen'),
    ('fa_abwehr_wassergefahren', 28, 'Abwehr von Wassergefahren'),
    ('fa_aerztliche_versorgung', 28, 'ärztliche Versorgung'),
    ('fa_beleuchten', 28, 'Beleuchten'),
    ('fa_bergen', 29, 'Bergen'),
    ('fa_bergrettung', 29, 'Bergrettung'),
    ('fa_brandbekaempfung', 29, 'Brandbekämpfung'),
    ('fa_brueckenbau', 29, 'Brückenbau'),
    ('fa_umweltschaeden_wasser', 29, 'Beseitigung von Umweltschäden'),
    ('fa_betreuung', 29, 'Betreuung'),
    ('fa_dekontamination', 29, 'Dekontamination'),
    ('fa_luftfahrzeuge', 29, 'Einsatz von Luftfahrzeugen'),
    ('fa_wasserfahrzeuge', 29, 'Einsatz von Wasserfahrzeugen'),
    ('fa_entschaerfung_kampfmittel', 29, 'Entschärfung, Kampfmittelbeseitigung'),
    ('fa_erkunden', 29, 'Erkunden'),
    ('fa_cbrn_schutz', 29, 'Gefahrenabwehr bei gefährlichen'),
    ('fa_heben_lasten', 29, 'Heben von Lasten'),
    ('fa_hoehlenrettung', 29, 'Höhlenrettung'),
    ('fa_information_kommunikation', 29, 'Information und Kommunikation'),
    ('fa_instandsetzung', 29, 'Instandsetzung'),
    ('fa_lotsen', 30, 'Lotsen'),
    ('fa_messen_spueren', 30, 'Messen, Spüren'),
    ('fa_pumpen_lenzen', 30, 'Pumpen, Lenzen'),
    ('fa_raeumen', 30, 'Räumen'),
    ('fa_retten_hoehen_tiefen', 30, 'Retten aus Höhen und Tiefen'),
    ('fa_rettungswesen', 30, 'Rettungswesen, Gesundheitswesen,'),
    ('fa_sandsackbefuellung', 30, 'Sandsackbefüllung'),
    ('fa_sandsackverbau', 30, 'Sandsackverbau'),
    ('fa_schlachten', 30, 'Schlachten'),
    ('fa_seelsorge', 30, 'Seelsorge'),
    ('fa_sprengen', 30, 'Sprengen'),
    ('fa_suchen_orten', 30, 'Suchen und Orten'),
    ('fa_technische_hilfeleistung', 30, 'Technische Hilfeleistung'),
    ('fa_transport', 30, 'Transport'),
    ('fa_unterbringung', 30, 'Unterbringung'),
    ('fa_verpflegung', 30, 'Verpflegung'),
    ('fa_versorgung_betriebsstoffe', 31, 'Versorgung mit Betriebsstoffen'),
    ('fa_warnen', 31, 'Warnen'),
    ('fa_wasserrettung', 31, 'Wasserrettung (einschließlich'),
    ('fa_wasserversorgung', 31, 'Wasserversorgung und Förderung'),
]

# Crop-Region der Darstellungs-Spalte (PDF-Punkte), je Seite
CROP = {28: (285.5, 355.0), 29: (257.5, 340.0), 30: (285.5, 355.0), 31: (257.5, 340.0)}


def clean(s):
    return s.replace('\xad', '').strip()


def label_lines(page):
    out = []
    d = page.get_text('dict')
    for b in d['blocks']:
        if b['type'] != 0:
            continue
        for l in b['lines']:
            txt = clean(''.join(s['text'] for s in l['spans']))
            if txt:
                out.append((pymupdf.Rect(l['bbox']), txt))
    return out


def is_white(color):
    return bool(color) and all(c > 0.95 for c in color)


def cell_segments(page):
    """Zellgrenzen der Darstellungs-Spalte aus den weissen Trennlinien."""
    segs = []
    for dr in page.get_drawings():
        r = dr['rect']
        if r.width < 1 and r.height > 10 and is_white(dr.get('color')):
            segs.append(r)
    return sorted(segs, key=lambda r: r.y0)


def main():
    doc = pymupdf.open(PDF)
    segs_by_page = {i: cell_segments(doc[i]) for i in (28, 29, 30, 31)}
    for i in (28, 29, 30, 31):
        print(f'idx {i}: {len(segs_by_page[i])} weisse Trennlinien')
    report = []
    for name, idx, label_start in ROWS:
        page = doc[idx]
        tls = label_lines(page)
        x0c, x1c = CROP[idx]
        first = None
        for r, t in tls:
            if r.x0 < x0c - 10 and clean(t).startswith(label_start):
                first = r
                break
        if first is None:
            report.append((name, 'LABEL NICHT GEFUNDEN'))
            continue
        group = [first]
        for r, t in tls:
            if r.x0 < x0c - 10 and group[-1].y1 <= r.y0 <= group[-1].y1 + 10 and r is not first:
                group.append(r)
        cy = (min(r.y0 for r in group) + max(r.y1 for r in group)) / 2
        seg = None
        for s in segs_by_page[idx]:
            if s.y0 - 2 <= cy <= s.y1 + 2:
                seg = s
                break
        if seg is None:
            report.append((name, f'KEINE ZELLE fuer y={round(cy,1)}'))
            continue
        clip = pymupdf.Rect(x0c, seg.y0 + 1.0, x1c, seg.y1 - 1.0)
        pix = page.get_pixmap(matrix=pymupdf.Matrix(DPI / 72, DPI / 72), clip=clip, alpha=False)
        img = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGBA')
        w, h = img.size
        corner = img.getpixel((1, 1))[:3]
        px = img.load()
        for y in range(h):
            for x in range(w):
                p = px[x, y]
                d = sum((p[i] - corner[i]) ** 2 for i in range(3)) ** 0.5
                if d < 45:
                    px[x, y] = (p[0], p[1], p[2], 0)
        bb = img.getbbox()
        if bb is None:
            report.append((name, 'LEER'))
            continue
        img = img.crop(bb)
        canvas = Image.new('RGBA', (img.width + 2 * PAD, img.height + 2 * PAD), (0, 0, 0, 0))
        canvas.paste(img, (PAD, PAD))
        canvas.save(os.path.join(OUT, name + '.png'))
        ink = sum(canvas.getchannel('A').getdata())
        report.append((name, f'ok zelle=({round(seg.y0,1)},{round(seg.y1,1)}) px={canvas.size[0]}x{canvas.size[1]} ink={ink}'))
    for name, msg in report:
        print(f'{name}: {msg}')


if __name__ == '__main__':
    main()
