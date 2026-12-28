#!/usr/bin/env python3
"""Fuegt die 19 Abkuerzungs-Fragen zu Tab. 19 "Telekommunikationsabkürzungen"
(S. 73-74, Kapitel 7) in chap7.js ein: Begriff -> Abkuerzung (forward) und
Abkuerzung -> Begriff (reverse), Distraktoren = echte Eintraege derselben
Tabelle in Verwechsel-Familien (OB/ZB, O/U, G/bG, TMO/DMO, FuG/HFuG,
MRT/HRT, RS/HVt/AK).

- Einfuegen NACH Frage 7-20 (Tab.-18-Zeichen), neue Fragen bekommen die
  Nummern 7-21 .. 7-39 in Tabellen-Reihenfolge (erst S. 73, dann S. 74).
- Die beiden Beispiel-Fragen (Abb. 45) werden von 7-21/7-22 auf 7-40/7-41
  hochgezaehlt.
- Sonderfaelle:
  * "W" ist in Tab. 19 doppelt belegt (Wählbetrieb UND Wechselverkehr) –
    die Rueckrichtung waere mehrdeutig, deshalb haben beide W-Eintraege
    keinen reverse-Block (nur forward).
  * Repeater/Gateway: Abkuerzung ist identisch mit dem Begriff (Tab. 19
    fuehrt sie so) – die Fragen sind daher in beiden Richtungen trivial.

Aufruf: /usr/bin/python3 tools/insert_tab19_abk_fragen.py
"""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PATH = os.path.join(ROOT, 'page', 'chapter', 'chap7.js')

FWD_PROMPT = 'Welche Abkürzung steht für diesen Begriff?'
REV_PROMPT = 'Welcher Begriff steht hinter dieser Abkürzung?'

# (Begriff, Abkürzung, forward-Optionen, forward-correctIndex,
#  reverse-Optionen oder None, reverse-correctIndex)
ROWS = [
    ('Ortsbatteriebetrieb', 'OB',
     ['ZB', 'OB', 'HVt', 'AK'], 1,
     ['Zentralbatteriebetrieb', 'Ortsbatteriebetrieb', 'Hauptverteiler', 'Anschaltkasten'], 1),
    ('Zentralbatteriebetrieb', 'ZB',
     ['OB', 'HVt', 'ZB', 'AK'], 2,
     ['Ortsbatteriebetrieb', 'Hauptverteiler', 'Zentralbatteriebetrieb', 'Anschaltkasten'], 2),
    ('Wählbetrieb', 'W',
     ['O', 'W', 'U', 'G'], 1,
     None, None),  # W doppelt belegt -> keine Rueckrichtung
    ('Oberband', 'O',
     ['U', 'O', 'W', 'G'], 1,
     ['Unterband', 'Oberband', 'Wählbetrieb', 'Gegenverkehr'], 1),
    ('Unterband', 'U',
     ['O', 'W', 'U', 'G'], 2,
     ['Oberband', 'Wechselverkehr', 'Unterband', 'bedingtes Gegensprechen'], 2),
    ('Wechselverkehr', 'W',
     ['G', 'W', 'bG', 'O'], 1,
     None, None),  # W doppelt belegt -> keine Rueckrichtung
    ('Gegenverkehr', 'G',
     ['bG', 'G', 'W', 'U'], 1,
     ['bedingtes Gegensprechen', 'Gegenverkehr', 'Wechselverkehr', 'Wählbetrieb'], 1),
    ('bedingtes Gegensprechen', 'bG',
     ['G', 'W', 'bG', 'O'], 2,
     ['Gegenverkehr', 'Wählbetrieb', 'bedingtes Gegensprechen', 'Unterband'], 2),
    ('Trunked Mode Operation', 'TMO',
     ['DMO', 'TMO', 'MRT', 'HRT'], 1,
     ['Direct Mode Operation', 'Trunked Mode Operation',
      'Mobile Radio Terminal (digital)', 'Handheld Radio Terminal (digital)'], 1),
    ('Direct Mode Operation', 'DMO',
     ['TMO', 'MRT', 'DMO', 'HRT'], 2,
     ['Trunked Mode Operation', 'Mobile Radio Terminal (digital)',
      'Direct Mode Operation', 'Handheld Radio Terminal (digital)'], 2),
    ('Repeater', 'Repeater',
     ['Gateway', 'Repeater', 'TMO', 'DMO'], 1,
     ['Gateway', 'Repeater', 'Trunked Mode Operation', 'Direct Mode Operation'], 1),
    ('Gateway', 'Gateway',
     ['Repeater', 'TMO', 'Gateway', 'DMO'], 2,
     ['Repeater', 'Trunked Mode Operation', 'Gateway', 'Direct Mode Operation'], 2),
    ('Sprechfunkgerät', 'FuG',
     ['HFuG', 'FuG', 'MRT', 'HRT'], 1,
     ['Handsprechfunkgerät', 'Sprechfunkgerät',
      'Mobile Radio Terminal (digital)', 'Handheld Radio Terminal (digital)'], 1),
    ('Handsprechfunkgerät', 'HFuG',
     ['FuG', 'MRT', 'HFuG', 'HRT'], 2,
     ['Sprechfunkgerät', 'Mobile Radio Terminal (digital)',
      'Handsprechfunkgerät', 'Handheld Radio Terminal (digital)'], 2),
    ('Mobile Radio Terminal (digital)', 'MRT',
     ['HRT', 'MRT', 'TMO', 'DMO'], 1,
     ['Handheld Radio Terminal (digital)', 'Mobile Radio Terminal (digital)',
      'Trunked Mode Operation', 'Direct Mode Operation'], 1),
    ('Handheld Radio Terminal (digital)', 'HRT',
     ['MRT', 'TMO', 'HRT', 'DMO'], 2,
     ['Mobile Radio Terminal (digital)', 'Trunked Mode Operation',
      'Handheld Radio Terminal (digital)', 'Direct Mode Operation'], 2),
    ('Relaistellenbetrieb', 'RS',
     ['HVt', 'RS', 'AK', 'OB'], 1,
     ['Hauptverteiler', 'Relaistellenbetrieb', 'Anschaltkasten', 'Zentralbatteriebetrieb'], 1),
    ('Hauptverteiler', 'HVt',
     ['RS', 'AK', 'HVt', 'ZB'], 2,
     ['Anschaltkasten', 'Relaistellenbetrieb', 'Hauptverteiler', 'Ortsbatteriebetrieb'], 2),
    ('Anschaltkasten', 'AK',
     ['RS', 'HVt', 'AK', 'OB'], 2,
     ['Hauptverteiler', 'Anschaltkasten', 'Relaistellenbetrieb', 'Zentralbatteriebetrieb'], 1),
]

FIRST_NEW_NR = 21   # neue Fragen: 7-21 .. 7-39
EXAMPLE_OLD = ['7-21', '7-22']
EXAMPLE_NEW = ['7-40', '7-41']


def build_questions():
    questions = []
    for i, (begriff, abk, fwd_opts, fwd_ci, rev_opts, rev_ci) in enumerate(ROWS):
        q = {
            'nr': f'7-{FIRST_NEW_NR + i}',
            'forward': {
                'prompt': FWD_PROMPT,
                'text': begriff,
                'options': fwd_opts,
                'correctIndex': fwd_ci,
            },
        }
        if rev_opts is not None:
            q['reverse'] = {
                'prompt': REV_PROMPT,
                'text': abk,
                'options': rev_opts,
                'correctIndex': rev_ci,
            }
        questions.append(q)
    return questions


def check_rows():
    abbrs = {abk for _, abk, _, _, _, _ in ROWS}
    begriffe = {b for b, _, _, _, _, _ in ROWS}
    assert len(ROWS) == 19 and len(abbrs) == 18, 'Tab. 19 hat 19 Eintraege, 18 verschiedene Abkuerzungen (W doppelt)'
    for begriff, abk, fwd_opts, fwd_ci, rev_opts, rev_ci in ROWS:
        assert len(fwd_opts) == 4 and len(set(fwd_opts)) == 4, begriff
        assert fwd_opts[fwd_ci] == abk, begriff
        for d in fwd_opts:
            assert d in abbrs, (begriff, d)
        if rev_opts is None:
            continue
        assert len(rev_opts) == 4 and len(set(rev_opts)) == 4, begriff
        assert rev_opts[rev_ci] == begriff, begriff
        for d in rev_opts:
            assert d in begriffe, (begriff, d)
        # Eindeutigkeit: kein Distraktor-Begriff darf dieselbe Abkuerzung haben
        abk_of = {b: a for b, a, _, _, _, _ in ROWS}
        for d in rev_opts:
            if d != begriff:
                assert abk_of[d] != abk, (begriff, d)


def main():
    check_rows()
    with open(PATH, encoding='utf-8') as f:
        text = f.read()

    # 1) Beispiele hochzaehlen (7-21/7-22 -> 7-40/7-41)
    for old, new in zip(EXAMPLE_OLD, EXAMPLE_NEW):
        marker = f'"nr": "{old}"'
        assert text.count(marker) == 1, f'{marker} nicht eindeutig'
        text = text.replace(marker, f'"nr": "{new}"')

    # 2) Neue Fragen als JSON-Bloecke im Dateistil rendern (4 Spaces Einrueckung)
    blocks = []
    for q in build_questions():
        dumped = json.dumps(q, ensure_ascii=False, indent=2)
        blocks.append('\n'.join('    ' + line for line in dumped.split('\n')))
    insert = ',\n'.join(blocks) + ',\n'

    # 3) Einfuegen vor dem ersten Beispiel-Block (jetzt 7-40)
    anchor = '    {\n      "nr": "7-40",'
    assert text.count(anchor) == 1, 'Anker (Beispiel 7-40) nicht eindeutig'
    text = text.replace(anchor, insert + anchor)

    with open(PATH, 'w', encoding='utf-8') as f:
        f.write(text)
    print(f'{len(ROWS)} Fragen (7-{FIRST_NEW_NR}..7-{FIRST_NEW_NR + len(ROWS) - 1}) '
          f'eingefuegt, Beispiele -> {EXAMPLE_NEW} -> {PATH}')


if __name__ == '__main__':
    main()
