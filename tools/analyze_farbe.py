"""Analyse von PDF-Seite 23/24: Farbgebung-Tabelle (Tab. 4) und Abb. 10.

Sucht farbige Vektorflaechen (Tabellenzellen / Beispielzeichen) und ordnet sie
den Textpositionen der Organisationsnamen zu, um die exakten PDF-Farbwerte je
Organisation zu bestimmen.
"""
import pymupdf

doc = pymupdf.open("FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf")

for pno in (22, 23):  # 0-based: PDF-Seiten 23 und 24
    page = doc[pno]
    print(f"===== PDF-SEITE {pno+1} =====")
    for b in page.get_text("blocks"):
        x0, y0, x1, y1, text = b[0], b[1], b[2], b[3], b[4]
        t = text.strip().replace("\n", " | ")[:90]
        keys = ("Farbgebung", "Organisation", "Abb. 10", "Feuerwehr", "Technisches",
                "Polizeien", "Bundeswehr", "Hilfsorganisationen", "Führung", "sonstige")
        if any(k in text for k in keys):
            print(f"TEXT ({x0:.0f},{y0:.0f})-({x1:.0f},{y1:.0f}): {t}")
    for d in page.get_drawings():
        r = d["rect"]
        for kind in ("fill", "color"):
            c = d.get(kind)
            if c and tuple(round(x, 3) for x in c) not in ((0, 0, 0), (1, 1, 1)):
                print(f"DRAW {kind}={tuple(round(x, 3) for x in c)} "
                      f"rect=({r.x0:.0f},{r.y0:.0f})-({r.x1:.0f},{r.y1:.0f})")
