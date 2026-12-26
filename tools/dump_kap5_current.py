#!/usr/bin/env python3
"""Dump kap5.js: nr, sign, Bloecke, Prompts."""
import json

src = open('/home/matthias/workspace/thw/page/chapter/chap5.js', encoding='utf-8').read()
i = src.index('CATEGORIES_DATA.push(')
cat = json.loads(src[i + len('CATEGORIES_DATA.push('):src.rindex(');')])
for q in cat['questions']:
    fwd = q.get('forward')
    rev = q.get('reverse')
    parts = [q['nr'], q.get('sign') or '(Text)']
    parts.append('F' if fwd else '-')
    parts.append('R' if rev else '-')
    if fwd:
        parts.append(fwd['prompt'][:45])
    if rev:
        parts.append('| rev: ' + rev['prompt'][:40])
    print('  '.join(parts))
print('Kopf:', cat['name'])
