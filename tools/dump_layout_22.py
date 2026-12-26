"""Layout-Dump PDF-Seite 22 (idx 21): alle Textbloecke + Zeichnungen,
um die Tabelle mit den Organisations-Zeichen (org_fw etc.) zu finden.
"""
import pymupdf

doc = pymupdf.open("FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf")
page = doc[21]
print("===== PDF-SEITE 22 TEXT =====")
for b in page.get_text("blocks"):
    x0, y0, x1, y1, text = b[0], b[1], b[2], b[3], b[4]
    t = text.strip().replace("\n", " | ")[:100]
    print(f"TEXT ({x0:.0f},{y0:.0f})-({x1:.0f},{y1:.0f}): {t}")
print("===== PDF-SEITE 22 ZEICHNUNGEN =====")
for d in page.get_drawings():
    r = d["rect"]
    fill = d.get("fill")
    color = d.get("color")
    print(f"DRAW fill={fill} color={color} rect=({r.x0:.0f},{r.y0:.0f})-({r.x1:.0f},{r.y1:.0f})")
