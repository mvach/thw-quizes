#!/usr/bin/env python3
"""kap21.js: Kategorie-prompts entfernen und prompt-Objekte an alle Fragen ziehen.
Vorhandene per-Frage-prompts (2.1-34..39) bleiben unberuehrt."""

import json
import re

P = '/home/matthias/workspace/thw/page/kategorien/kap21.js'
txt = open(P).read()

# 1) Kategorie-prompts-Block entfernen (2-Space-schliessende Klammer)
txt, n = re.subn(r'\n  "prompts": \{[\s\S]*?\n  \},', '', txt, count=1)
assert n == 1, 'prompts-Block nicht gefunden'

SIGN_BOTH = '''      "prompt": {
        "forward": "Was bedeutet dieses Zeichen?",
        "reverse": "Welches Zeichen steht für diese Bedeutung?"
      },
'''
SIGN_FWD = '''      "prompt": {
        "forward": "Was bedeutet dieses Zeichen?"
      },
'''
TEXT_BOTH = '''      "prompt": {
        "forward": "Was ist hier richtig?",
        "reverse": "Welcher Begriff passt dazu?"
      },
'''

SIGN_REV = ['2.1-1', '2.1-2', '2.1-3', '2.1-4', '2.1-5', '2.1-6', '2.1-7',
            '2.1-22', '2.1-23', '2.1-24', '2.1-25', '2.1-26',
            '2.1-28', '2.1-29', '2.1-30', '2.1-31', '2.1-32', '2.1-33']
SIGN_FWD_ONLY = ['2.1-40', '2.1-41', '2.1-42', '2.1-43', '2.1-44', '2.1-45',
                 '2.1-46', '2.1-47', '2.1-48', '2.1-49', '2.1-50', '2.1-51']
TEXT = ['2.1-9', '2.1-10', '2.1-11', '2.1-13', '2.1-14', '2.1-15', '2.1-16',
        '2.1-17', '2.1-18', '2.1-20', '2.1-21', '2.1-27']


def insert_prompt(txt, nr, prompt_block):
    pat = re.compile(r'("nr": "' + re.escape(nr) + r'",\n      "(?:sign|text)": "[^"]*",\n)')
    new, n = pat.subn(lambda m: m.group(1) + prompt_block, txt, count=1)
    assert n == 1, f'Einfuegepunkt nicht gefunden: {nr}'
    return new


for nr in SIGN_REV:
    txt = insert_prompt(txt, nr, SIGN_BOTH)
for nr in SIGN_FWD_ONLY:
    txt = insert_prompt(txt, nr, SIGN_FWD)
for nr in TEXT:
    txt = insert_prompt(txt, nr, TEXT_BOTH)

open(P, 'w').write(txt)

# Gegenprobe: JSON, jede Frage hat prompt, keine Kategorie-prompts mehr
s = txt.index('"questions"')
body = txt[s:]
body = body[:body.rindex(']') + 1]
data = json.loads('{' + body + '}')
missing = [q['nr'] for q in data['questions'] if not q.get('prompt')]
print(f'JSON ok: {len(data["questions"])} Fragen')
print('Fragen ohne prompt:', missing or 'keine')
print('Kategorie-prompts entfernt:', '"prompts"' not in txt.split('"questions"')[0])
