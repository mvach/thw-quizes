#!/usr/bin/env python3
"""Kompakter Dump der kap5-Fragen: nr, sign, forward-richtig, reverse-richtig."""
import json

src = open('/home/matthias/workspace/thw/page/chapter/chap5.js', encoding='utf-8').read()
i = src.index('CATEGORIES_DATA.push(')
cat = json.loads(src[i + len('CATEGORIES_DATA.push('):src.rindex(');')])
for q in cat['questions']:
    fwd = q.get('forward')
    rev = q.get('reverse')
    f_ok = fwd['options'][fwd['correctIndex']] if fwd else '-'
    r_ok = rev['options'][rev['correctIndex']] if rev else '-'
    r_txt = rev.get('text', '') if rev else ''
    match = 'OK' if (not rev or not fwd or r_txt == f_ok) else 'TEXT!=FWD'
    print(f"{q['nr']:6} {q.get('sign', '(Text)'):22} fwd={f_ok!r:45} "
          f"rev-txt={r_txt!r:40} rev={r_ok!r} {match}")
