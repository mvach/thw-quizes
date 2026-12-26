#!/usr/bin/env python3
"""Fuegt die 28 Funktions-Abkuerzungs-Fragen (Tab. 7, S. 38-40) in kap22.js ein,
direkt nach Frage 2.2-78 (also hinter dem Tab.-6-Block):

- vorwaerts: Funktion zeigen -> Abkuerzung waehlen
  (prompt wie bei Tab. 6, text = nackte Funktion)
- rueckwaerts: Abkuerzung zeigen -> Funktion waehlen
  (prompt "Was bedeutet diese Funktionen Abkuerzung?", text = nackte Abkuerzung)
- neue Nummern 2.2-79 .. 2.2-106 in Script-Reihenfolge; bestehende Fragen
  2.2-79 .. 2.2-131 werden um 28 nach hinten geschoben (2.2-107 .. 2.2-159).
- PDF-Typo "stellvertretende/r Ortbeauftragte/r" -> "Ortsbeauftragte/r"
  (kanonisch, wie OB-Zeile derselben Tabelle und Rest des Quiz).
"""
import json
import re

PATH = '/home/matthias/workspace/thw/page/kategorien/kap22.js'

# (Funktion kanonisch laut Tab. 7, Abkuerzung, [3 Distraktor-Abkuerzungen])
ROWS = [
    ('Ausbildungsbeauftragte/r', 'AB', ['BA', 'AGT', 'BÖ']),
    ('Atemschutzgeräteträger/in', 'AGT', ['AB', 'BÖ', 'SanHe']),
    ('Bediener/in', 'Bed', ['Ko', 'Masch', 'SprFu']),
    ('Beauftragte/r für Öffentlichkeitsarbeit', 'BÖ', ['AB', 'OJB', 'VwB']),
    ('Befähigte Person', 'BP', ['BA', 'AB', 'Bed']),
    ('Bereichsausbilder/in', 'BA', ['AB', 'OJB', 'BP']),
    ('Bootsführer/in', 'BoFü', ['FmFü', 'LkrFü', 'SprFu']),
    ('Fachberater/in', 'FaBe', ['TeBe', 'VerP', 'SpBe']),
    ('Führungsgehilfe/gehilfin', 'FüGeh', ['FmFü', 'LogFü', 'NwFü']),
    ('Fernmeldeführer/in', 'FmFü', ['FüGeh', 'SprFu', 'LdF']),
    ('Koch/Köchin', 'Ko', ['Bed', 'Masch', 'SanHe']),
    ('Ladekranführer/in', 'LkrFü', ['BoFü', 'Masch', 'LdF']),
    ('Leiter/in des Fernmeldebetriebs', 'LdF', ['FmFü', 'Ltr', 'SprFu']),
    ('Leiter/in', 'Ltr', ['LdF', 'SGL', 'LogFü']),
    ('Logistikführer/in', 'LogFü', ['LkrFü', 'FmFü', 'LdF']),
    ('Maschinist/in', 'Masch', ['Ko', 'Bed', 'SM']),
    ('Ortsbeauftragte/r', 'OB', ['OJB', 'stv. OB', 'VwB']),
    ('Ortsjugendbeauftragte/r', 'OJB', ['OB', 'AB', 'BÖ']),
    ('Nachweisführer/in', 'NwFü', ['FüGeh', 'SprFu', 'LogFü']),
    ('Sachgebietsleiter/in', 'SGL', ['Ltr', 'LdF', 'VwB']),
    ('Sanitätshelfer/in', 'SanHe', ['Ko', 'Bed', 'SM']),
    ('Schirrmeister/in', 'SM', ['Masch', 'Ko', 'SanHe']),
    ('Sprechfunker/in', 'SprFu', ['FmFü', 'LdF', 'Bed']),
    ('Sprengberechtigte/r', 'SpBe', ['FaBe', 'TeBe', 'SM']),
    ('stellvertretende/r Ortsbeauftragte/r', 'stv. OB', ['OB', 'OJB', 'AB']),
    ('Technische/r Berater/in', 'TeBe', ['FaBe', 'VerP', 'SpBe']),
    ('Verbindungsperson', 'VerP', ['FaBe', 'TeBe', 'VwB']),
    ('Verwaltungsbeauftragte/r', 'VwB', ['AB', 'BÖ', 'OJB']),
]

PROMPT_FWD = 'Welche Abkürzung verwendet das THW für diese Funktion?'
PROMPT_REV = 'Was bedeutet diese Funktionen Abkürzung?'


def place(correct, distractors, correct_index):
    opts = [None] * 4
    opts[correct_index] = correct
    it = iter(distractors)
    for j in range(4):
        if opts[j] is None:
            opts[j] = next(it)
    return opts


def block_text(q):
    raw = json.dumps(q, ensure_ascii=False, indent=2)
    return '\n'.join('    ' + line if line else line for line in raw.splitlines())


def main():
    abk_by_fkt = {fkt: abk for fkt, abk, _ in ROWS}
    fkt_by_abk = {abk: fkt for fkt, abk, _ in ROWS}
    assert len(abk_by_fkt) == 28 and len(fkt_by_abk) == 28
    for fkt, abk, ds in ROWS:
        assert len(ds) == 3 and len(set(ds)) == 3 and abk not in ds, fkt
        for d in ds:
            assert d in fkt_by_abk, (fkt, d)

    with open(PATH, encoding='utf-8') as f:
        text = f.read()

    # 1) Bestehende Fragen ab 2.2-79 um 28 nach hinten schieben
    def shift(m):
        n = int(m.group(2))
        if n >= 79:
            n += 28
        return m.group(1) + str(n)

    text, n_matches = re.subn(r'("nr": "2\.2-)(\d+)', shift, text)
    print(f'nummernverschoben: {n_matches} Treffer geprueft')

    # 2) Neue Fragen (beide Richtungen)
    parts = []
    for i, (fkt, abk, ds) in enumerate(ROWS):
        ci_fwd = i % 4
        ci_rev = (i + 2) % 4
        q = {
            'nr': f'2.2-{79 + i}',
            'forward': {'prompt': PROMPT_FWD, 'text': fkt,
                        'options': place(abk, ds, ci_fwd), 'correctIndex': ci_fwd},
            'reverse': {'prompt': PROMPT_REV, 'text': abk,
                        'options': place(fkt, [fkt_by_abk[d] for d in ds], ci_rev),
                        'correctIndex': ci_rev},
        }
        parts.append(block_text(q).rstrip(','))
    insert = ',\n'.join(parts) + ',\n'

    # 3) Vor der (ehemaligen) Frage 2.2-79 -- jetzt 2.2-107 -- einfuegen
    marker = '    {\n      "nr": "2.2-107",'
    assert text.count(marker) == 1, 'Einfuegemarke nicht eindeutig gefunden'
    text = text.replace(marker, insert + marker)

    with open(PATH, 'w', encoding='utf-8') as f:
        f.write(text)
    print(f'eingefuegt: {len(ROWS)} Fragen (2.2-79 bis 2.2-{78 + len(ROWS)})')


if __name__ == '__main__':
    main()
