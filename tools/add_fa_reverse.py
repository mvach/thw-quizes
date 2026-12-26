#!/usr/bin/env python3
"""Erweitert die 31 THW-Abkuerzungs-Fragen (2.2-48..2.2-78, Tab. 6) um
Rueckwaertsbloecke: Abkuerzung zeigen -> passende Fachaufgabe waehlen.

Die Distraktoren der Rueckrichtung sind die Fachaufgaben der selben
Verwechsel-Familie wie vorwaerts (z. B. B/BrB/SB/Sp -> Bergung/Brueckenbau/
Schwere Bergung/Sprengen). Der Rueckwaertsblock wird im Editor-Format
eingefuegt, indem der exakt generierte Vorwaerts-only-Block durch die
Version mit reverse ersetzt wird.
"""
import json

PATH = '/home/matthias/workspace/thw/page/kategorien/kap22.js'

# (Fachaufgabe kanonisch laut Tab. 6, Abkuerzung, [3 Distraktor-Abkuerzungen])
ROWS = [
    ('Bergung', 'B', ['BrB', 'SB', 'Sp']),
    ('Brückenbau', 'BrB', ['B', 'SB', 'Sp']),
    ('Einsatznachsorgeteam', 'ENT', ['ESS', 'E', 'N']),
    ('Einsatzstellensicherung', 'ESS', ['ENT', 'E', 'Sp']),
    ('Elektroversorgung', 'E', ['ENT', 'ESS', 'N']),
    ('Fachzug', 'FZ', ['TZ', 'FK', 'TS']),
    ('Führung und Kommunikation', 'FK', ['FZ', 'FLgr', 'E']),
    ('Infrastruktur', 'I', ['O', 'N', 'E']),
    ('Logistik', 'Log', ['Log-M', 'Log-V', 'Log-MW']),
    ('Logistik-Materialerhaltung', 'Log-M', ['Log', 'Log-MW', 'Log-V']),
    ('Logistik-Materialwirtschaft', 'Log-MW', ['Log-M', 'Log', 'Log-VG']),
    ('Logistik-Verbrauchsgüterversorgung', 'Log-VG', ['Log-MW', 'Log-V', 'Log-M']),
    ('Logistik-Verpflegung', 'Log-V', ['Log-VG', 'Log', 'Log-M']),
    ('Mobiler Hochwasserpegel', 'MHP', ['W', 'WP', 'TW']),
    ('Notversorgung und Notinstandsetzung', 'N', ['O', 'I', 'E']),
    ('Ortung', 'O', ['I', 'N', 'B']),
    ('Ölschaden', 'Öl', ['O', 'W', 'WP']),
    ('Räumen', 'R', ['B', 'Sp', 'SB']),
    ('Schnell-Einsatz-Einheit-Bergung-Ausland', 'SEEBA', ['SEEWA', 'SEElift', 'SB']),
    ('Schnell-Einsatz-Einheit für Logistikabwicklung im Lufttransportfall', 'SEElift', ['SEEBA', 'SEEWA', 'TS']),
    ('Schnell-Einsatz-Einheit-Wasser-Ausland', 'SEEWA', ['SEEBA', 'SEElift', 'WP']),
    ('Schwere Bergung', 'SB', ['B', 'Sp', 'SEEBA']),
    ('Schwerer Transport', 'TS', ['TZ', 'TW', 'FZ']),
    ('Sprengen', 'Sp', ['R', 'SB', 'B']),
    ('System Bereitstellungsraum 500', 'SysBR', ['SB', 'TS', 'SEEBA']),
    ('Technischer Zug', 'TZ', ['FZ', 'TS', 'TW']),
    ('Trinkwasserversorgung', 'TW', ['TS', 'WP', 'W']),
    ('Unbemannte Luftfahrtsysteme', 'UL', ['FLgr', 'FK', 'FZ']),
    ('Feldlager', 'FLgr', ['FZ', 'FK', 'Log']),
    ('Wassergefahren', 'W', ['WP', 'TW', 'Öl']),
    ('Wasserschaden/Pumpen', 'WP', ['W', 'TW', 'MHP']),
]

PROMPT_FWD = 'Welche Abkürzung verwendet das THW für diese Fachaufgabe?'
PROMPT_REV = 'Was bedeutet diese Abkürzung?'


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
    fach_by_abk = {abk: fach for fach, abk, _ in ROWS}
    with open(PATH, encoding='utf-8') as f:
        text = f.read()

    for i, (fach, abk, ds) in enumerate(ROWS):
        ci_fwd = i % 4
        ci_rev = (i + 2) % 4
        # exakter Block, wie ihn insert_thw_abk_questions.py erzeugt hat
        old = block_text({
            'nr': f'2.2-{48 + i}',
            'forward': {'prompt': PROMPT_FWD, 'text': f'Fachaufgabe: {fach}',
                        'options': place(abk, ds, ci_fwd), 'correctIndex': ci_fwd},
        })
        new = block_text({
            'nr': f'2.2-{48 + i}',
            'forward': {'prompt': PROMPT_FWD, 'text': f'Fachaufgabe: {fach}',
                        'options': place(abk, ds, ci_fwd), 'correctIndex': ci_fwd},
            'reverse': {'prompt': PROMPT_REV, 'text': f'THW-Abkürzung: {abk}',
                        'options': place(fach, [fach_by_abk[d] for d in ds], ci_rev),
                        'correctIndex': ci_rev},
        })
        assert text.count(old) == 1, f'Block 2.2-{48 + i} nicht eindeutig gefunden'
        text = text.replace(old, new)

    with open(PATH, 'w', encoding='utf-8') as f:
        f.write(text)
    print(f'{len(ROWS)} Rueckwaertsbloecke eingefuegt (2.2-48..2.2-{47 + len(ROWS)})')


if __name__ == '__main__':
    main()
