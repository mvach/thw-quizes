"""Detail-Analyse fuer die neuen Farbgebungs-Zeichen:
1. Wo genau steht "Fw" im Feuerwehr-Formationzeichen auf Seite 24 (Abb. 10)?
2. Wie sehen die bestehenden Extrakte org_fw.png / formation.png aus?
"""
import pymupdf
from PIL import Image

doc = pymupdf.open("FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf")
page = doc[23]  # Seite 24
print("===== Woerter auf Seite 24, Region y=70..130 und y=230..300 =====")
for w in page.get_text("words"):
    x0, y0, x1, y1, word = w[0], w[1], w[2], w[3], w[4]
    if (70 < y0 < 130) or (230 < y0 < 300):
        print(f"  ({x0:.0f},{y0:.0f})-({x1:.0f},{y1:.0f}) {word!r}")

for name in ("org_fw", "gz_formation", "org_hiorg"):
    img = Image.open(f"/home/matthias/workspace/thw/page/signs/{name}.png").convert("RGBA")
    colors = img.getcolors(maxcolors=100000)
    colors.sort(reverse=True)
    print(f"===== {name}.png {img.size} top-Farben (anzahl, rgba) =====")
    for n, c in colors[:6]:
        print(f"  {n}: {c}")
