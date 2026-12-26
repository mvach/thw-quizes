"""Prueft die Pixel im Bereich des 'Fw'-Labels (unbearbeiteter Render):
Welche Farbe hat der Text dort? Und hat org_fw.png an der Stelle ein Loch?
"""
import pymupdf
from PIL import Image
import io
from collections import Counter

PDF = '/home/matthias/workspace/thw/FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf'
S = 400 / 72
CROP = (53, 84, 118, 124)
TEXTBOX = (103.2, 112.2, 112.8, 120.8)

doc = pymupdf.open(PDF)
page = doc[23]
pix = page.get_pixmap(matrix=pymupdf.Matrix(S, S), clip=pymupdf.Rect(*CROP),
                      alpha=False)
img = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB')

tx0 = int((TEXTBOX[0] - CROP[0]) * S)
ty0 = int((TEXTBOX[1] - CROP[1]) * S)
tx1 = int((TEXTBOX[2] - CROP[0]) * S)
ty1 = int((TEXTBOX[3] - CROP[1]) * S)
print(f"Textregion px: ({tx0},{ty0})-({tx1},{ty1}), Bild {img.size}")
cnt = Counter()
for y in range(ty0, ty1):
    for x in range(tx0, tx1):
        cnt[img.getpixel((x, y))] += 1
print("Farben im Label-Bereich (ungefiltert):")
for c, n in cnt.most_common(8):
    print(f"  {n}: {c}")

# org_fw.png: wie sieht die Stelle dort aus? (selbe Geometrie annehmen)
org = Image.open('/home/matthias/workspace/thw/page/signs/org_fw.png').convert('RGBA')
print(f"org_fw.png {org.size}")
# Label liegt im getrimmten Bild bei ca. x=(104-55)*S+18, y=(113-86)*S+18
lx0, ly0 = int((104 - 55) * S) + 18, int((113 - 86) * S) + 18
cnt2 = Counter()
for y in range(ly0, ly0 + 40):
    for x in range(lx0, lx0 + 45):
        if x < org.width and y < org.height:
            cnt2[org.getpixel((x, y))] += 1
print("Farben im Label-Bereich von org_fw.png:")
for c, n in cnt2.most_common(8):
    print(f"  {n}: {c}")
