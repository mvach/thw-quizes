"""Sucht im ganzen PDF nach Vektorflaechen in den Org-Farben aus Tab. 4
und listet, auf welchen Seiten (und wo) farbige Zeichen vorkommen.
"""
import pymupdf

doc = pymupdf.open("FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf")

PALETTE = {
    "rot": (0.93, 0.111, 0.141),
    "blau": (0.028, 0.304, 0.635),
    "gruen": (0.044, 0.695, 0.295),
    "braun": (0.499, 0.231, 0.0),
    "gelb": (0.931, 0.911, 0.136),
    "orange": (0.993, 0.724, 0.073),
    "gelb2": (1.0, 0.949, 0.0),
}


def close(c, p):
    return c and all(abs(a - b) < 0.02 for a, b in zip(c, p))


for pno in range(len(doc)):
    page = doc[pno]
    hits = []
    for d in page.get_drawings():
        r = d["rect"]
        if r.y0 < 55 or r.y1 > 540:   # Kopf-/Fussbereich (Logo, Trennlinie)
            continue
        for name, p in PALETTE.items():
            for kind in ("fill", "color"):
                c = d.get(kind)
                if close(c, p) and r.width > 3 and r.height > 3:
                    hits.append((name, kind, r))
    if hits:
        print(f"--- Seite {pno+1} ---")
        for name, kind, r in hits:
            print(f"  {name} {kind} ({r.x0:.0f},{r.y0:.0f})-({r.x1:.0f},{r.y1:.0f})")
