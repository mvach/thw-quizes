#!/usr/bin/env python3
"""Spielt Nutzer-Korrekturen ein, die ueber die Quiz-App erzeugt und per
THW-Messenger Hermine geschickt wurden (siehe page/correction.js).

Die Nachricht enthaelt einen maschinenlesbaren Block:

    ===KORREKTUR-NICHT-VERÄNDERN===
    version: 1
    type: meaning
    cat: chap5
    catName: Gefahren/Schaeden/Kennzeichnung
    nr: 5-3
    dir: forward
    sign: g_akute_gefahr
    old: Akute Gefahr
    new: Akute Gefahr (erkannt)
    beschreibung: ...
    ---KORREKTUR-NICHT-VERÄNDERN---

Unterstützte Typen (alles andere wird nur formatiert ausgegeben, Exit-Code 3):

  meaning  – Bedeutung/richtige Antwort eines Zeichens ist falsch.
             Aktualisiert page/signs/metadata.js UND alle Fragen, die das
             Zeichen nutzen (richtige Vorwaertsoption + reverse.text), damit
             die Validatoren (Bedeutung == richtige Option) gruen bleiben.
             Danach werden Vorkommen des alten Begriffs als Distraktor/Text
             in allen anderen Fragen mit-umbenannt (Regel "ein kanonischer
             Name pro Begriff" aus AGENTS.md) – die Validatoren fangen
             danebenlaufende Umbenennungen ab (Rollback).
  prompt   – Fragetext einer Frage ist falsch (eine Richtung, forward/reverse).
  option   – Tippfehler in einer Antwortoption (eine Richtung, per index);
             nur Text-Optionen, Dubletten-sicher (Vorkommen im Block muss
             eindeutig sein, neue Option darf keine andere duplizieren).
  example-text – Erklärung einer Beispiel-Frage ist falsch (reine Anzeige,
             keine Block-Invarianten).

Ablauf: Werte gegen den Ist-Zustand pruefen (old muss exakt stimmen, sonst
Abbruch – die Meldung ist dann veraltet), Aenderungen anwenden, danach
validate_kategorien.py und check_sign_meanings.py laufen lassen. Schlagen die
fehl, werden alle angefassten Dateien aus dem In-Memory-Backup wiederhergestellt
(kein git checkout – der Working Tree kann uncommittete Aenderungen enthalten).
Vor dem Commit selbst sichten: --commit nimmt die Aenderung direkt auf.

Aufruf:
    python3 tools/apply_correction.py nachricht.txt [--commit]
    python3 tools/apply_correction.py - < nachricht.txt

Exit-Codes: 0 = angewendet, 1 = Fehler, 3 = nur manuell bearbeitbar.
"""
import argparse
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUSH = 'CATEGORIES_DATA.push('
VALIDATORS = [
    [sys.executable, os.path.join(ROOT, 'tools', 'validate_kategorien.py')],
    [sys.executable, os.path.join(ROOT, 'tools', 'check_sign_meanings.py')],
]

START_MARK = '===KORREKTUR-NICHT-VERÄNDERN==='
END_MARK = '---KORREKTUR-NICHT-VERÄNDERN---'


def die(msg, code=1):
    print(f'FEHLER: {msg}')
    sys.exit(code)


def js(value):
    """JSON-Darstellung eines Strings inkl. Anfuehrungszeichen, wie sie auch
    in den chap-Dateien steht (UTF-8, nicht \\u escaped)."""
    return json.dumps(value, ensure_ascii=False)


def parse_message(text):
    """Liest den ===KORREKTUR-NICHT-VERÄNDERN===-Block und gibt die
    Key/Value-Werte zurueck."""
    lines = text.splitlines()
    if START_MARK not in [l.strip() for l in lines]:
        die(f'kein Korrekturblock gefunden ({START_MARK} ... {END_MARK})')
    fields = {}
    inside = False
    for line in lines:
        s = line.strip()
        if s == START_MARK:
            inside = True
            continue
        if inside:
            # Block-Ende: der ---Marker; zur Toleranz beendet auch jede
            # weitere ===-Zeile den Block (legacy ===ENDE===)
            if s.startswith(END_MARK) or s.startswith('==='):
                break
            if not s:
                continue
            if ':' not in s:
                die(f'unverstaendliche Zeile im Korrekturblock: {line!r}')
            key, _, value = s.partition(':')
            fields[key.strip()] = value.strip()
    if 'type' not in fields:
        die('Korrekturblock ohne "type"')
    return fields


def load_categories():
    """Alle Kategorien analog check_sign_meanings.py: Dateireihenfolge aus
    page/index.html, push-Koerper als JSON parsen."""
    html = open(os.path.join(ROOT, 'page', 'index.html'), encoding='utf-8').read()
    cats = []
    for name in re.findall(r'chapter/(chap[^"/]+)\.js', html):
        path = os.path.join(ROOT, 'page', 'chapter', name + '.js')
        src = open(path, encoding='utf-8').read()
        i = src.index(PUSH)
        cat = {'id': name, 'path': path, 'src': src,
               'data': json.loads(src[i + len(PUSH):src.rindex(');')])}
        cat['data']['id'] = cat['data'].get('id', name)
        cats.append(cat)
    return cats


def load_metadata_src():
    path = os.path.join(ROOT, 'page', 'signs', 'metadata.js')
    return path, open(path, encoding='utf-8').read()


def load_metadata(src):
    marker = 'window.SIGN_METADATA ='
    start = src.index(marker) + len(marker)
    end = src.rindex('}')
    body = src[start:end].strip().rstrip(',')
    return json.loads(body + '}')


def question_span(src, nr):
    """Text-Spanne einer Frage in der chap-Quelldatei: von ihrer "nr"-Zeile bis
    zur "nr"-Zeile der Folgetfrage (bzw. Dateiende bei der letzten Frage)."""
    needle = f'"nr": {js(nr)}'
    start = src.find(needle)
    if start < 0:
        return None
    nxt = src.find('"nr": "', start + len(needle))
    return start, (nxt if nxt >= 0 else len(src))


def replace_in_span(src, span, old, new, what):
    """Ersetzt im Span die exakte JSON-Darstellung (inkl. Anfuehrungszeichen)
    von old durch new. Rueckgabe: (neuer Text, Anzahl Ersetzungen)."""
    a, b = span
    chunk = src[a:b]
    needle, repl = js(old), js(new)
    count = chunk.count(needle)
    if count == 0:
        die(f'{what}: Wert {old!r} im erwarteten Bereich nicht gefunden '
            '(Datei weicht von der Meldung ab)')
    if count > 2:
        print(f'  HINWEIS: {what}: {old!r} kommt {count}-mal in der Frage vor '
              '- alle Vorkommen ersetzt (Diff pruefen!)')
    return src[:a] + chunk.replace(needle, repl) + src[b:], count


def run_validators():
    ok = True
    for cmd in VALIDATORS:
        r = subprocess.run(cmd, capture_output=True, text=True, cwd=ROOT)
        out = (r.stdout + r.stderr).strip()
        if out:
            print('  ' + out.replace('\n', '\n  '))
        if r.returncode != 0:
            ok = False
    return ok


def apply_meaning(fields, touched):
    sign, old, new = fields.get('sign'), fields.get('old'), fields.get('new')
    if not sign or not old or not new:
        die('meaning-Korrektur braucht sign, old und new')
    if old == new:
        die('meaning-Korrektur: old und new sind identisch')

    # 1. metadata.js
    mpath, msrc = load_metadata_src()
    meta = load_metadata(msrc)
    if sign not in meta:
        die(f'Zeichen {sign!r} unbekannt (nicht in metadata.js)')
    current = meta[sign].get('meaning')
    if current != old:
        die(f'metadata.js: Bedeutung von {sign} ist {current!r}, Meldung sagt {old!r} '
            '- die Meldung ist veraltet oder das Zeichen wurde bereits korrigiert')
    pat = re.compile(r'("' + re.escape(sign) + r'":\s*\{\s*"meaning":\s*)"'
                     + re.escape(json.dumps(old, ensure_ascii=False)[1:-1]) + r'"')
    msrc2, n = pat.subn(lambda m: m.group(1) + js(new), msrc, count=1)
    if n != 1:
        die(f'metadata.js: Eintrag {sign} nicht im erwarteten Format gefunden')
    print(f'  metadata.js: {sign}: {old!r} -> {new!r}')
    touched[mpath] = msrc2

    # 2. alle Fragen, die das Zeichen nutzen (richtige Antwort + reverse.text)
    for cat in load_categories():
        questions = cat['data'].get('questions', [])
        hits = [q for q in questions if q.get('sign') == sign and not q.get('example')]
        if not hits:
            continue
        src = touched.get(cat['path'], open(cat['path'], encoding='utf-8').read())
        for q in hits:
            # Ist-Zustand pruefen: jede Frage mit dem Zeichen muss old als
            # richtige Vorwaertsoption bzw. reverse.text haben (Validatoren-
            # Invariante) – sonst ist die Meldung nicht mehr aktuell.
            fwd = q.get('forward')
            if fwd:
                ci, opts = fwd.get('correctIndex'), fwd.get('options')
                if isinstance(opts, list) and isinstance(ci, int) and 0 <= ci < len(opts) \
                        and opts[ci] != old:
                    die(f"{q.get('nr')}: richtige Option ist nicht {old!r} - Meldung veraltet")
            rev = q.get('reverse')
            if rev and rev.get('text') != old:
                die(f"{q.get('nr')}: reverse.text ist nicht {old!r} - Meldung veraltet")
            span = question_span(src, q.get('nr'))
            if not span:
                die(f"{cat['path']}: Frage {q.get('nr')} nicht gefunden")
            src, n = replace_in_span(src, span, old, new,
                                     f"{cat['path']} {q.get('nr')}")
            print(f"  {os.path.basename(cat['path'])} {q.get('nr')}: {n}x ersetzt")
        touched[cat['path']] = src

    # 3. kanonischer Name: old auch als Distraktor/Text anderer Fragen
    #    umbenennen (nur exakte, vollstaendige Strings – keine Teilworte).
    #    Andere Zeichen mit derselben Bedeutung bleiben unberuehrt (siehe
    #    Hinweis unten); die Validatoren wuerden eine falsche Umbenennung
    #    (Bedeutung != richtige Option) mit Rollback abfangen.
    renamed = 0
    for cat in load_categories():
        path, data = cat['path'], cat['data']
        src = touched.get(path, open(path, encoding='utf-8').read())
        if js(old) not in src:
            continue
        for q in data.get('questions', []):
            nr = q.get('nr')
            if not nr:
                continue
            span = question_span(src, nr)
            if not span:
                continue
            a, b = span
            chunk = src[a:b]
            count = chunk.count(js(old))
            if not count:
                continue
            if js(new) in chunk:
                die(f'{nr}: Umbenennung {old!r} -> {new!r} wuerde eine doppelte '
                    f'Option erzeugen ({new!r} kommt dort schon vor) - manuell klaeren')
            src = src[:a] + chunk.replace(js(old), js(new)) + src[b:]
            renamed += count
            print(f'  {os.path.basename(path)} {nr}: {count}x Distraktor/Text '
                  f'{old!r} -> {new!r}')
        touched[path] = src
    if renamed:
        print(f'  {renamed} weitere Vorkommen von {old!r} als Distraktor/Text '
              'mit-umbenannt (kanonischer Name)')

    # 4. Hinweis: andere Zeichen, die weiterhin die alte Bedeutung tragen
    #    (Beispiel-Zeichen pruefen die Validatoren nicht – ggf. nachziehen)
    for s, e in meta.items():
        if s != sign and e.get('meaning') == old:
            print(f'  HINWEIS: {s} hat weiterhin die Bedeutung {old!r} '
                  '- manuell pruefen (Beispiel-Zeichen?)')


def _load_question(cat_id, nr):
    """Laedt die Kategorien-Datei und sucht die Frage mit der nr – gemeinsamer
    Vorab-Check der Typen prompt/option (Rueckgabe: path, src, frage)."""
    path = os.path.join(ROOT, 'page', 'chapter', cat_id + '.js')
    if not os.path.exists(path):
        die(f'Kategorie-Datei {path} existiert nicht (cat aus der Meldung pruefen)')
    src = open(path, encoding='utf-8').read()
    cat = json.loads(src[src.index(PUSH) + len(PUSH):src.rindex(');')])
    q = next((x for x in cat.get('questions', []) if x.get('nr') == nr), None)
    if not q:
        die(f'Frage {nr!r} in {cat_id} nicht gefunden')
    return path, src, q


def _block_span(src, span, direction):
    """Text-Spanne eines forward-/reverse-Blocks innerhalb des Frage-Spans:
    vom Block-Marker bis zum naechsten Block-Marker bzw. Frage-Ende."""
    a, b = span
    marker = js(direction) + ': {'
    bs = src.find(marker, a, b)
    if bs < 0:
        return None
    nxt = src.find('"reverse": {', bs + len(marker), b)
    nxt2 = src.find('"forward": {', bs + len(marker), b)
    ends = [e for e in (nxt, nxt2) if e >= 0]
    return bs, (min(ends) if ends else b)


def apply_prompt(fields, touched):
    cat_id, nr, direction = fields.get('cat'), fields.get('nr'), fields.get('dir')
    old, new = fields.get('old'), fields.get('new')
    if not (cat_id and nr and direction and old and new):
        die('prompt-Korrektur braucht cat, nr, dir, old und new')
    if direction not in ('forward', 'reverse'):
        die(f'prompt-Korrektur: dir muss forward oder reverse sein (ist {direction!r})')
    if old == new:
        die('prompt-Korrektur: old und new sind identisch')

    path, src, q = _load_question(cat_id, nr)
    block = q.get(direction)
    if not block:
        die(f'Frage {nr} hat keinen {direction}-Block')
    if block.get('prompt') != old:
        die(f'{nr}: {direction}.prompt ist {block.get("prompt")!r}, '
            f'Meldung sagt {old!r} - Meldung veraltet')
    span = question_span(src, nr)
    if not span:
        die(f'{path}: Frage {nr} nicht gefunden')
    src, n = replace_in_span(src, span, old, new, f'{cat_id} {nr} {direction}.prompt')
    print(f'  {cat_id}.js {nr}: {direction}.prompt -> {new!r}')
    touched[path] = src


def apply_option(fields, touched):
    cat_id, nr, direction = fields.get('cat'), fields.get('nr'), fields.get('dir')
    idx_s, old, new = fields.get('index'), fields.get('old'), fields.get('new')
    if not (cat_id and nr and direction and old and new):
        die('option-Korrektur braucht cat, nr, dir, old und new')
    if direction not in ('forward', 'reverse'):
        die(f'option-Korrektur: dir muss forward oder reverse sein (ist {direction!r})')
    try:
        idx = int(idx_s)
    except (TypeError, ValueError):
        die(f'option-Korrektur: index fehlt oder ungueltig ({idx_s!r})')
    if old == new:
        die('option-Korrektur: old und new sind identisch')

    path, src, q = _load_question(cat_id, nr)
    block = q.get(direction)
    if not block:
        die(f'Frage {nr} hat keinen {direction}-Block')
    opts = block.get('options')
    if not isinstance(opts, list) or not (0 <= idx < len(opts)):
        die(f'{nr}: {direction}.options[{idx}] existiert nicht')
    if opts[idx] != old:
        die(f'{nr}: {direction}.options[{idx}] ist {opts[idx]!r}, '
            f'Meldung sagt {old!r} - Meldung veraltet')
    if new in [o for i, o in enumerate(opts) if i != idx]:
        die(f'{nr}: {new!r} kommt als andere Option bereits vor - '
            'Korrektur wuerde eine Dublette erzeugen, manuell klaeren')

    span = question_span(src, nr)
    if not span:
        die(f'{path}: Frage {nr} nicht gefunden')
    bspan = _block_span(src, span, direction)
    if not bspan:
        die(f'{path}: {direction}-Block der Frage {nr} nicht gefunden')
    a, b = bspan
    chunk = src[a:b]
    count = chunk.count(js(old))
    if count == 0:
        die(f'{nr}: {old!r} im {direction}-Block nicht gefunden')
    if count > 1:
        die(f'{nr}: {old!r} kommt {count}-mal im {direction}-Block vor '
            '(z. B. auch als reverse.text) - manuell klaeren')
    src = src[:a] + chunk.replace(js(old), js(new)) + src[b:]
    print(f'  {cat_id}.js {nr}: {direction}.options[{idx}] {old!r} -> {new!r}')
    touched[path] = src


def apply_example_text(fields, touched):
    cat_id, nr = fields.get('cat'), fields.get('nr')
    old, new = fields.get('old'), fields.get('new')
    if not (cat_id and nr and old and new):
        die('example-text-Korrektur braucht cat, nr, old und new')
    if old == new:
        die('example-text-Korrektur: old und new sind identisch')

    path, src, q = _load_question(cat_id, nr)
    if not q.get('example'):
        die(f'Frage {nr} ist kein Beispiel (example-text nur fuer Beispiele)')
    if q.get('text') != old:
        die(f'{nr}: Beispiel-Erklaerung ist {q.get("text")!r}, '
            f'Meldung sagt {old!r} - Meldung veraltet')
    span = question_span(src, nr)
    if not span:
        die(f'{path}: Frage {nr} nicht gefunden')
    src, n = replace_in_span(src, span, old, new, f'{cat_id} {nr} Beispiel-Erklaerung')
    print(f'  {cat_id}.js {nr}: Beispiel-Erklaerung -> {new!r}')
    touched[path] = src


def show_manual(fields, text):
    print('Manuell zu bearbeitende Korrektur (kein automatisches Einspielen):')
    print('=' * 60)
    for key in ('type', 'cat', 'catName', 'nr', 'dir', 'sign', 'index',
                'old', 'new', 'beschreibung'):
        if fields.get(key):
            print(f'  {key:<12} {fields[key]}')
    print('=' * 60)
    print('Vollstaendige Nachricht:')
    print(text.strip())
    print('=' * 60)
    sys.exit(3)


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument('message', help="Datei mit der Korrektur-Nachricht, '-' = stdin")
    ap.add_argument('--commit', action='store_true',
                    help='Aenderung nach erfolgreichem Einspielen direkt committen')
    args = ap.parse_args()

    text = (sys.stdin.read() if args.message == '-'
            else open(args.message, encoding='utf-8').read())
    fields = parse_message(text)
    ctype = fields.get('type')
    print(f'Korrektur-Meldung: type={ctype}, nr={fields.get("nr")}, '
          f'cat={fields.get("cat")}, sign={fields.get("sign")}, '
          f'beschreibung={fields.get("beschreibung")!r}')

    if ctype not in ('meaning', 'prompt', 'option', 'example-text'):
        show_manual(fields, text)

    touched = {}  # Pfad -> neuer Inhalt (erst schreiben, wenn alles passt)
    appliers = {
        'meaning': apply_meaning,
        'prompt': apply_prompt,
        'option': apply_option,
        'example-text': apply_example_text,
    }
    appliers[ctype](fields, touched)

    # Schreiben + Validieren; bei Validierungsfehler alles zurueckrollen
    backups = {p: open(p, encoding='utf-8').read() for p in touched}
    for path, content in touched.items():
        with open(path, 'w', encoding='utf-8') as f:
            f.write(content)
    print('Validatoren:')
    if not run_validators():
        print('Validierung fehlgeschlagen - Aenderungen werden zurueckgerollt.')
        for path, backup in backups.items():
            with open(path, 'w', encoding='utf-8') as f:
                f.write(backup)
        sys.exit(1)

    files = ', '.join(os.path.relpath(p, ROOT) for p in touched)
    print(f'Angewendet auf: {files}')

    if args.commit:
        r = subprocess.run(['git', 'add', *touched.keys()], cwd=ROOT)
        if r.returncode != 0:
            die('git add fehlgeschlagen')
        msg = (f'Korrektur via Hermine: {ctype} '
               f'{fields.get("nr") or fields.get("sign")} '
               f'{fields.get("old")!r} -> {fields.get("new")!r}')
        if fields.get('beschreibung'):
            msg += f"\n\n{fields['beschreibung']}"
        r = subprocess.run(['git', 'commit', '-m', msg], cwd=ROOT)
        if r.returncode != 0:
            die('git commit fehlgeschlagen (Diff liegt im Working Tree)')
    else:
        print('Diff ansehen: git diff  (mit --commit haette das Skript committet)')


if __name__ == '__main__':
    main()
