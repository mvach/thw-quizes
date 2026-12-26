#!/usr/bin/env python3
"""Fuegt die 40 Fachaufgaben-Fragen (Tab. 5, Kap. 2.2.2) in kap22.js ein.

- Einfuegen NACH Frage 2.2-7 (Farbgebung 2.2.1 ist mit 2.2-1..2.2-7 abgedeckt),
  neue Fragen bekommen die Nummern 2.2-8 .. 2.2-47 in Script-Reihenfolge.
- Bestehende Fragen 2.2-8 .. 2.2-60 werden um 40 nach hinten verschoben
  (2.2-48 .. 2.2-100), damit die laufenden Nummern mit der Reihenfolge
  uebereinstimmen.
- Format: identisch zum Editor-Format (2-Space-JSON im questions-Array).
"""
import json
import os
import re

PATH = '/home/matthias/workspace/thw/page/kategorien/kap22.js'
SIGNS = '/home/matthias/workspace/thw/page/signs'

MEANING = {
    'fa_abstuetzen_aussteifen': 'Abstützen, Aussteifen',
    'fa_abwehr_wassergefahren': 'Abwehr von Wassergefahren, Deichverteidigung',
    'fa_aerztliche_versorgung': 'ärztliche Versorgung',
    'fa_beleuchten': 'Beleuchten',
    'fa_bergen': 'Bergen',
    'fa_bergrettung': 'Bergrettung',
    'fa_brandbekaempfung': 'Brandbekämpfung',
    'fa_brueckenbau': 'Brückenbau',
    'fa_umweltschaeden_wasser': 'Beseitigung von Umweltschäden auf dem Wasser, z. B. Ölschadenbekämpfung',
    'fa_betreuung': 'Betreuung',
    'fa_dekontamination': 'Dekontamination',
    'fa_luftfahrzeuge': 'Einsatz von Luftfahrzeugen',
    'fa_wasserfahrzeuge': 'Einsatz von Wasserfahrzeugen',
    'fa_entschaerfung_kampfmittel': 'Entschärfung, Kampfmittelbeseitigung',
    'fa_erkunden': 'Erkunden',
    'fa_cbrn_schutz': 'Gefahrenabwehr bei gefährlichen Stoffen und Gütern/CBRN-Schutz',
    'fa_heben_lasten': 'Heben von Lasten',
    'fa_hoehlenrettung': 'Höhlenrettung',
    'fa_information_kommunikation': 'Information und Kommunikation',
    'fa_instandsetzung': 'Instandsetzung',
    'fa_lotsen': 'Lotsen',
    'fa_messen_spueren': 'Messen, Spüren',
    'fa_pumpen_lenzen': 'Pumpen, Lenzen, Beseitigen von Wasserschäden',
    'fa_raeumen': 'Räumen',
    'fa_retten_hoehen_tiefen': 'Retten aus Höhen und Tiefen',
    'fa_rettungswesen': 'Rettungswesen, Gesundheitswesen, Sanitätsdienst',
    'fa_sandsackbefuellung': 'Sandsackbefüllung',
    'fa_sandsackverbau': 'Sandsackverbau',
    'fa_schlachten': 'Schlachten',
    'fa_seelsorge': 'Seelsorge',
    'fa_sprengen': 'Sprengen',
    'fa_suchen_orten': 'Suchen und Orten',
    'fa_technische_hilfeleistung': 'Technische Hilfeleistung',
    'fa_transport': 'Transport',
    'fa_unterbringung': 'Unterbringung',
    'fa_verpflegung': 'Verpflegung',
    'fa_versorgung_betriebsstoffe': 'Versorgung mit Betriebsstoffen und Verbrauchsgütern',
    'fa_warnen': 'Warnen',
    'fa_wasserrettung': 'Wasserrettung (einschließlich Tauchen)',
    'fa_wasserversorgung': 'Wasserversorgung und Förderung',
}

# (id, [3 Distraktor-Ids]) in Script-Reihenfolge (Tab. 5, S. 29-32)
ROWS = [
    ('fa_abstuetzen_aussteifen', ['fa_heben_lasten', 'fa_brueckenbau', 'fa_instandsetzung']),
    ('fa_abwehr_wassergefahren', ['fa_pumpen_lenzen', 'fa_sandsackverbau', 'fa_wasserversorgung']),
    ('fa_aerztliche_versorgung', ['fa_rettungswesen', 'fa_betreuung', 'fa_seelsorge']),
    ('fa_beleuchten', ['fa_erkunden', 'fa_information_kommunikation', 'fa_warnen']),
    ('fa_bergen', ['fa_bergrettung', 'fa_wasserrettung', 'fa_suchen_orten']),
    ('fa_bergrettung', ['fa_bergen', 'fa_hoehlenrettung', 'fa_wasserrettung']),
    ('fa_brandbekaempfung', ['fa_beleuchten', 'fa_warnen', 'fa_sprengen']),
    ('fa_brueckenbau', ['fa_instandsetzung', 'fa_heben_lasten', 'fa_abstuetzen_aussteifen']),
    ('fa_umweltschaeden_wasser', ['fa_wasserfahrzeuge', 'fa_pumpen_lenzen', 'fa_abwehr_wassergefahren']),
    ('fa_betreuung', ['fa_seelsorge', 'fa_aerztliche_versorgung', 'fa_unterbringung']),
    ('fa_dekontamination', ['fa_umweltschaeden_wasser', 'fa_cbrn_schutz', 'fa_betreuung']),
    ('fa_luftfahrzeuge', ['fa_wasserfahrzeuge', 'fa_transport', 'fa_suchen_orten']),
    ('fa_wasserfahrzeuge', ['fa_luftfahrzeuge', 'fa_wasserrettung', 'fa_transport']),
    ('fa_entschaerfung_kampfmittel', ['fa_sprengen', 'fa_cbrn_schutz', 'fa_raeumen']),
    ('fa_erkunden', ['fa_suchen_orten', 'fa_messen_spueren', 'fa_beleuchten']),
    ('fa_cbrn_schutz', ['fa_dekontamination', 'fa_entschaerfung_kampfmittel', 'fa_umweltschaeden_wasser']),
    ('fa_heben_lasten', ['fa_bergen', 'fa_abstuetzen_aussteifen', 'fa_brueckenbau']),
    ('fa_hoehlenrettung', ['fa_bergrettung', 'fa_retten_hoehen_tiefen', 'fa_bergen']),
    ('fa_information_kommunikation', ['fa_beleuchten', 'fa_warnen', 'fa_erkunden']),
    ('fa_instandsetzung', ['fa_brueckenbau', 'fa_abstuetzen_aussteifen', 'fa_heben_lasten']),
    ('fa_lotsen', ['fa_information_kommunikation', 'fa_transport', 'fa_suchen_orten']),
    ('fa_messen_spueren', ['fa_erkunden', 'fa_suchen_orten', 'fa_lotsen']),
    ('fa_pumpen_lenzen', ['fa_wasserversorgung', 'fa_abwehr_wassergefahren', 'fa_wasserfahrzeuge']),
    ('fa_raeumen', ['fa_bergen', 'fa_schlachten', 'fa_instandsetzung']),
    ('fa_retten_hoehen_tiefen', ['fa_hoehlenrettung', 'fa_bergrettung', 'fa_wasserrettung']),
    ('fa_rettungswesen', ['fa_aerztliche_versorgung', 'fa_betreuung', 'fa_seelsorge']),
    ('fa_sandsackbefuellung', ['fa_sandsackverbau', 'fa_abwehr_wassergefahren', 'fa_pumpen_lenzen']),
    ('fa_sandsackverbau', ['fa_sandsackbefuellung', 'fa_abwehr_wassergefahren', 'fa_abstuetzen_aussteifen']),
    ('fa_schlachten', ['fa_verpflegung', 'fa_seelsorge', 'fa_betreuung']),
    ('fa_seelsorge', ['fa_betreuung', 'fa_rettungswesen', 'fa_aerztliche_versorgung']),
    ('fa_sprengen', ['fa_entschaerfung_kampfmittel', 'fa_raeumen', 'fa_brandbekaempfung']),
    ('fa_suchen_orten', ['fa_erkunden', 'fa_messen_spueren', 'fa_bergen']),
    ('fa_technische_hilfeleistung', ['fa_instandsetzung', 'fa_raeumen', 'fa_heben_lasten']),
    ('fa_transport', ['fa_luftfahrzeuge', 'fa_wasserfahrzeuge', 'fa_heben_lasten']),
    ('fa_unterbringung', ['fa_betreuung', 'fa_verpflegung', 'fa_versorgung_betriebsstoffe']),
    ('fa_verpflegung', ['fa_unterbringung', 'fa_versorgung_betriebsstoffe', 'fa_betreuung']),
    ('fa_versorgung_betriebsstoffe', ['fa_verpflegung', 'fa_wasserversorgung', 'fa_unterbringung']),
    ('fa_warnen', ['fa_information_kommunikation', 'fa_beleuchten', 'fa_erkunden']),
    ('fa_wasserrettung', ['fa_wasserfahrzeuge', 'fa_bergrettung', 'fa_pumpen_lenzen']),
    ('fa_wasserversorgung', ['fa_pumpen_lenzen', 'fa_versorgung_betriebsstoffe', 'fa_wasserrettung']),
]

PROMPT_FWD = 'Was bedeutet dieses Zeichen?'
PROMPT_REV = 'Welches Zeichen steht für diese Bedeutung?'


def place(options, correct, distractors, correct_index):
    """4 Optionen bauen: richtige an correct_index, Distraktoren dahinter/davor."""
    assert 0 <= correct_index <= 3
    opts = [None] * 4
    opts[correct_index] = correct
    it = iter(distractors)
    for i in range(4):
        if opts[i] is None:
            opts[i] = next(it)
    return opts


def block(nr, sign, meaning, distractors, ci_fwd, ci_rev):
    fwd_opts = place(None, MEANING[sign], [MEANING[d] for d in distractors], ci_fwd)
    rev_opts = place(None, sign, distractors, ci_rev)
    q = {
        'nr': nr,
        'sign': sign,
        'forward': {'prompt': PROMPT_FWD, 'options': fwd_opts, 'correctIndex': ci_fwd},
        'reverse': {'prompt': PROMPT_REV, 'text': MEANING[sign], 'options': rev_opts, 'correctIndex': ci_rev},
    }
    return json.dumps(q, ensure_ascii=False, indent=2)


def main():
    for sid, ds in ROWS:
        assert sid in MEANING, sid
        assert len(ds) == 3 and len(set(ds)) == 3 and sid not in ds, sid
        for d in ds:
            assert d in MEANING, d
        assert os.path.exists(os.path.join(SIGNS, sid + '.png')), sid
    for sid in MEANING:
        assert os.path.exists(os.path.join(SIGNS, sid + '.png')), sid

    with open(PATH, encoding='utf-8') as f:
        text = f.read()

    # 1) Bestehende Fragen ab 2.2-8 um 40 nach hinten schieben
    def shift(m):
        n = int(m.group(2))
        if n >= 8:
            n += 40
        return m.group(1) + str(n)

    text, n_shift = re.subn(r'("nr": "2\.2-)(\d+)', shift, text)
    print(f'verschoben: {n_shift} Fragen-Nummern angepasst')

    # 2) Neue Fragen als Text bauen (Editor-Format: 4/6-Space-Einzug)
    parts = []
    for i, (sid, ds) in enumerate(ROWS):
        ci_fwd = i % 4
        ci_rev = (i + 2) % 4
        raw = block(f'2.2-{8 + i}', sid, MEANING[sid], ds, ci_fwd, ci_rev)
        indented = '\n'.join('    ' + line if line else line for line in raw.splitlines())
        parts.append(indented.rstrip(','))
    insert = ',\n'.join(parts) + ',\n'

    # 3) Vor der (ehemaligen) Frage 2.2-8 -- jetzt 2.2-48 -- einfuegen
    marker = '    {\n      "nr": "2.2-48",'
    assert text.count(marker) == 1, 'Einfuegemarke nicht eindeutig gefunden'
    text = text.replace(marker, insert + marker)

    with open(PATH, 'w', encoding='utf-8') as f:
        f.write(text)
    print(f'eingefuegt: {len(ROWS)} Fragen (2.2-8 bis 2.2-{7 + len(ROWS)})')


if __name__ == '__main__':
    main()
