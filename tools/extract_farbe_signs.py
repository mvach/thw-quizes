"""Erzeugt die 7 Farbgebungs-Zeichen (Tab. 4, S. 23): Taktische Formation
in der Organisationsfarbe, ohne Abkuerzung – Optik wie org_fw.

Quelle: Abb. 10 (S. 24): Feuerwehr-Formation. PDF-Vektorgeometrie:
  Kontur-Rechteck (55,86)-(116,122), Strichfarbe dunkel (~28,28,27)
  Fuell-Rechteck  (57,88)-(114,120), Original rot (227,5,19 gerendert)
  weisses Label "Fw" bei (104,113)-(112,120) – liegt in der Fuellung

Aufbau (kontur und Fuellung getrennt, keine Pixel-Umfaerbung der Fuellung):
1. Kontur-Layer: Crop rendern (400 DPI, ohne alpha), Hintergrund transparent;
   alle Pixel, die dem Rot naeher sind als der Konturfarbe (Fuellung,
   Label, deren Anti-Aliasing) -> transparent. Ubrig bleibt die reine
   Kontur inkl. ihres Anti-Aliasing.
2. Fuell-Layer: exaktes Rechteck der Vektor-Geometrie (57,88)-(114,120)
   in der Zielfarbe. Zielfarben = gerenderte Tab.-4-Swatch-Zellen (S. 23),
   rot = Original-Fuellfarbe aus Abb. 10.
3. Komposition: Fuell-Layer, Kontur-Layer darueber. Der ~1pt Zwischenraum
   zwischen Fuellung und Kontur bleibt transparent (wie bei org_fw.png).
4. farbe_weiss: nur Kontur-Layer (weiss = keine Faerbung, Muster org_hiorg).

Ausgabe: page/signs/farbe_{rot,blau,gruen,braun,weiss,gelb,orange}.png
Danach: python3 gen/build_sign_manifest.py
"""
import os
import pymupdf
from PIL import Image, ImageDraw
import io

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
OUT = os.environ.get('THW_SIGNS_OUT',
                     '/home/matthias/workspace/thw/page/signs')
DPI = 400
PAD = 18
S = DPI / 72  # pt -> px

doc = pymupdf.open(PDF)
page24 = doc[23]   # Abb. 10
page23 = doc[22]   # Tab. 4 mit Swatch-Zellen

CROP = (53, 84, 118, 124)                 # Kontur-BBox + 2pt Rand
FILL_RECT = (57, 88, 114, 120)            # Vektor-Geometrie der Fuellung
ROT = (227, 5, 19)                        # gerenderte Original-Fuellfarbe
DUNKEL = (28, 28, 27)                     # Konturfarbe


def dist(c1, c2):
    return sum((c1[i] - c2[i]) ** 2 for i in range(3)) ** 0.5


def px_of(x_pt, y_pt):
    return int(round((x_pt - CROP[0]) * S)), int(round((y_pt - CROP[1]) * S))


# Pixel-Rechteck der Fuellung (Vektor-Geometrie)
fx0, fy0 = px_of(FILL_RECT[0], FILL_RECT[1])
fx1, fy1 = px_of(FILL_RECT[2], FILL_RECT[3])


# --- 1. Kontur-Layer ---

pix = page24.get_pixmap(matrix=pymupdf.Matrix(S, S),
                        clip=pymupdf.Rect(*CROP), alpha=False)
img = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGBA')

# Hintergrund (Eckfarbe weiss) transparent
bg = img.getpixel((0, 0))[:3]
px = img.load()
for y in range(img.height):
    for x in range(img.width):
        p = px[x, y]
        if dist(p[:3], bg) < 45:
            px[x, y] = (p[0], p[1], p[2], 0)

# alles, was rot-nah ist (Fuellung, Label, Anti-Aliasing dazwischen) raus
outline = img.copy()
op = outline.load()
removed = 0
for y in range(outline.height):
    for x in range(outline.width):
        c = op[x, y]
        if c[3] == 0:
            continue
        if dist(c[:3], ROT) < dist(c[:3], DUNKEL):
            op[x, y] = (c[0], c[1], c[2], 0)
            removed += 1
print(f'Kontur-Layer: {removed} rot-nahe Pixel entfernt '
      f'(Fuellung + Label + AA)')

# --- 2. Obere Linie geradeziehen (Original leicht schief, Abstand zur
# Fuellung ungleich: oben 5 Reihen Luecke, unten 8). Neue obere Linie:
# gleiche Dicke, Luecke zur Fuellung exakt wie unten (8 Reihen), gerade.
# Linien sind im Render scharf (5 Reihen Kern (28,28,27), kein AA). ---

W, H = img.size
x_mid = (fx0 + fx1) // 2


def opaque_rows(x, y0, y1):
    return [y for y in range(y0, y1) if op[x, y][3] > 0]


# Struktur bei x_mid vermessen
top_rows = opaque_rows(x_mid, 0, fy0)              # 12..16
bot_rows = opaque_rows(x_mid, fy1 + 1, H)          # 209..213
b_first, b_last = bot_rows[0], bot_rows[-1]
t_first, t_last = top_rows[0], top_rows[-1]
thickness = t_last - t_first + 1
gap_bot = b_first - fy1 - 1                        # transparente Reihen unten
t_last_new = fy0 - gap_bot - 1                     # Kernende der neuen Linie
t_first_new = t_last_new - thickness + 1
print(f'obere Linie: {t_first}..{t_last} -> {t_first_new}..{t_last_new} '
      f'(Luecke {gap_bot} Reihen wie unten, Dicke {thickness})')

# Spalten der senkrechten Konturen (ecken): opak weit unterhalb der Linie
y_probe = (b_first + t_last) // 2
stroke_cols = set(x for x in range(W) if op[x, y_probe][3] > 0)

# Breite der Linie (aussenkanten) aus der unteren Linie ablesen
y_scan = b_first + 2
xs_line = [x for x in range(W) if op[x, y_scan][3] > 0]
x_left, x_right = xs_line[0], xs_line[-1]
print(f'Linie x: {x_left}..{x_right}, Senkrechte-Spalten: {len(stroke_cols)}')

# Alte obere Linie entfernen:
# - Senkrechte-Spalten: nur bis Oberkante der neuen Linie (Verbindung bleibt)
# - sonst: alles oberhalb der Fuellung
for x in range(W):
    limit = t_last_new if x in stroke_cols else fy0
    for y in range(0, limit):
        op[x, y] = (0, 0, 0, 0)

# Neue obere Linie zeichnen (satt, gleiche Farbe/Dicke wie unten)
line = ImageDraw.Draw(outline)
line.rectangle((x_left, t_first_new, x_right, t_last_new),
                fill=(*DUNKEL, 255))

# Verification der geradegezogenen Linie (auf dem Kontur-Layer)
ok_line = True
for x in range(x_left + 30, x_right - 30):
    rows = opaque_rows(x, 0, fy0)
    if rows != list(range(t_first_new, t_last_new + 1)):
        print(f'FEHLER: Spalte {x} obere Linie {rows}')
        ok_line = False
        break
    gap = [y for y in range(t_last_new + 1, fy0) if op[x, y][3] > 0]
    if gap:
        print(f'FEHLER: Spalte {x} Luecke enthaelt {len(gap)} Pixel')
        ok_line = False
        break
for xcol in (x_left + 3, x_right - 3):   # Ecken: durchgehend dunkel
    if any(op[xcol, y][3] == 0 for y in range(t_first_new, t_last + 20)):
        print(f'FEHLER: Senkrechte bei x={xcol} unterbrochen')
        ok_line = False
if ok_line:
    print(f'Obere Linie gerade: Reihen {t_first_new}..{t_last_new} '
          f'in allen Spalten, Ecken durchgehend')
if not ok_line:
    raise SystemExit('LINIE FEHLGESCHLAGEN')

# --- 3. Zielfarben ---

SWATCHES = {             # Zellen-Rechtecke der Spalte Farbgebung (S. 23)
    'blau': (326, 260, 372, 274),
    'gruen': (328, 285, 372, 298),
    'braun': (326, 310, 372, 323),
    'gelb': (326, 359, 372, 372),
    'orange': (326, 384, 372, 397),
}
targets = {'rot': ROT, 'weiss': (255, 255, 255)}
for name, r in SWATCHES.items():
    sp = page23.get_pixmap(matrix=pymupdf.Matrix(S, S),
                           clip=pymupdf.Rect(*r), alpha=False)
    sim = Image.open(io.BytesIO(sp.tobytes('png'))).convert('RGB')
    targets[name] = sim.getpixel((sim.width // 2, sim.height // 2))
    print(f'Swatch {name}: {targets[name]}')

# --- 3. Komposition ---


def verify(composite, color, name):
    """Prueft den ungetrimmten Composite an exakten Crop-Koordinaten."""
    p = composite.load()
    fehler = []

    def at(x_pt, y_pt):
        x, y = px_of(x_pt, y_pt)
        return p[x, y]

    # Fuellung in der Mitte
    c = at(85, 104)
    if c[3] != 255 or dist(c[:3], color) > 10:
        fehler.append(f'Mitte ist {c}, nicht {color}')
    # Ring zwischen Fuellung und Kontur: opak weiss (nicht transparent)
    for probe in ((85, 87.2), (85, 120.5), (56.4, 104)):
        c = at(*probe)
        if c != (255, 255, 255, 255):
            fehler.append(f'Ring bei {probe} ist nicht weiss: {c}')
    # Konturstrich (oben/unten/links)
    c = at(85, 86.0)
    if c[3] == 0 or max(c[:3]) > 100:
        fehler.append(f'Kontur oben fehlt: {c}')
    c = at(85, 122)
    if c[3] == 0 or max(c[:3]) > 100:
        fehler.append(f'Kontur unten fehlt: {c}')
    c = at(55, 104)
    if c[3] == 0 or max(c[:3]) > 100:
        fehler.append(f'Kontur links fehlt: {c}')
    # Label-Bereich komplett Fuellfarbe (etwas eingezogen)
    lx0, ly0 = px_of(104.5, 113)
    lx1, ly1 = px_of(112, 119.5)
    bad = 0
    for y in range(ly0, ly1):
        for x in range(lx0, lx1):
            c = p[x, y]
            if c[3] != 255 or dist(c[:3], color) > 10:
                bad += 1
    if bad:
        fehler.append(f'{bad} Pixel im Label-Bereich weichen ab')
    # Fuell-Pixelzahl
    n_fill = sum(1 for y in range(composite.height)
                 for x in range(composite.width)
                 if p[x, y][3] == 255 and dist(p[x, y][:3], color) < 10)
    if n_fill < 50000:
        fehler.append(f'nur {n_fill} Fuell-Pixel')
    if fehler:
        print(f'farbe_{name}: FEHLER {fehler}')
    else:
        print(f'farbe_{name}: Verification OK ({n_fill} Fuell-Pixel)')
    return not fehler


def trimmed(img):
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)
    canvas = Image.new('RGBA', (img.width + 2 * PAD, img.height + 2 * PAD),
                       (0, 0, 0, 0))
    canvas.paste(img, (PAD, PAD))
    return canvas


ok = True
for name, color in targets.items():
    # Weisser Grund ueber die ganze Zeichen-BBox: die Kontur (oben
    # aufkomponiert) deckt den Ring ab, innen bleibt der Ring zwischen
    # Fuellung und Kontur weiss statt transparent (Nicht-Transparent-Weiss).
    base = Image.new('RGBA', img.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(base)
    draw.rectangle((x_left, t_first_new, x_right, b_last),
                   fill=(255, 255, 255, 255))
    draw.rectangle((fx0, fy0, fx1, fy1), fill=(*color, 255))
    result = Image.alpha_composite(base, outline)
    ok = verify(result, color, name) and ok
    result = trimmed(result)
    result.save(os.path.join(OUT, f'farbe_{name}.png'))
    print(f'farbe_{name}: {result.size} Fuellung {color}')

# weiss: Kontur-Layer muss farblos bleiben (Fuellung wird als weisses
# Rechteck wie bei den Farben hinzugefuegt, siehe targets)
wp = outline.load()
farbig = sum(1 for y in range(outline.height) for x in range(outline.width)
             if wp[x, y][3] > 0 and (abs(wp[x, y][0] - wp[x, y][1]) > 25
                                     or abs(wp[x, y][1] - wp[x, y][2]) > 25))
print(f'Kontur-Layer: {farbig} farbige Pixel (0 erwartet)')
ok = ok and farbig == 0

if not ok:
    raise SystemExit('VERIFICATION FEHLGESCHLAGEN')
print('FERTIG – jetzt: python3 gen/build_sign_manifest.py')
