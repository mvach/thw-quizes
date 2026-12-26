#!/usr/bin/env python3
"""Erzeugt page/signs-manifest.js: Liste aller Zeichen-Dateinamen (ohne .png)
in page/signs/. Wird von editor.html geladen und speist die Zeichen-Sidebar
(alle Zeichen, auch unbenutzte) des Fragen-Editors.

Aufruf:  python3 tools/build_sign_manifest.py
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SIGNS_DIR = os.path.join(HERE, "..", "page", "signs")
OUT = os.path.join(HERE, "..", "page", "signs-manifest.js")


def main():
    names = sorted(
        f[:-4] for f in os.listdir(SIGNS_DIR) if f.lower().endswith(".png")
    )
    with open(OUT, "w", encoding="utf-8") as fh:
        fh.write("// Automatisch generiert von tools/build_sign_manifest.py - nicht von Hand editieren.\n")
        fh.write("// Alle Zeichen in page/signs/ (Dateinamen ohne .png), alphabetisch.\n")
        fh.write("window.SIGNS_MANIFEST = ")
        fh.write(json.dumps(names, ensure_ascii=True, indent=0).replace("\n", ""))
        fh.write(";\n")
    print(f"{OUT}: {len(names)} Zeichen")


if __name__ == "__main__":
    sys.exit(main())
