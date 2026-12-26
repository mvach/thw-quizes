#!/usr/bin/env python3
"""Entfernt icon, page und modes aus allen Kategoriedateien (kap*.js):
die Felder werden nirgends mehr angezeigt (App zeigt nur den Kategorienamen,
der Editor zeigt keine Meta-Felder mehr, die Sortierung laeuft allein ueber nr)."""
import glob
import re

for path in sorted(glob.glob('/home/matthias/workspace/thw/page/kategorien/kap*.js')):
    with open(path, encoding='utf-8') as f:
        lines = f.read().split('\n')
    out = []
    skip_modes = False
    removed = []
    for line in lines:
        if re.match(r'^  "icon": .*,$', line):
            removed.append('icon')
            continue
        if re.match(r'^  "page": .*,$', line):
            removed.append('page')
            continue
        if re.match(r'^  "modes": \{$', line):
            skip_modes = True
            removed.append('modes')
            continue
        if skip_modes:
            if line == '  },':
                skip_modes = False
            continue
        out.append(line)
    assert not skip_modes, f'{path}: modes-Block nicht geschlossen'
    with open(path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(out))
    print(f'{path.split("/")[-1]}: {", ".join(removed) or "nichts"} entfernt')
