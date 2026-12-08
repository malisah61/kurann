#!/usr/bin/env python3
"""Mushaf sayfa dizini: her sayfanın ilk ayeti ve cüzü.

tr: Diyanet (Türkiye) mushafı sayfa düzeni — data/diyanet/*.json içindeki 'p' (sayfa) ve 'j' (cüz)
md: Medine Mushafı sayfa düzeni — data/sure/*.json içindeki 'sayfa' ve 'cuz' (quran.com)

Çıktı: data/sayfalar.json  {"tr": [[sure, ayet, cüz], ... 604 sayfa], "md": [...]}
Uygulama sayfa sayfa (kitap gibi) okurken bu dizini kullanır.
"""
import json
import sys

tr, md = {}, {}
for s in range(1, 115):
    try:
        dy = json.load(open(f'data/diyanet/{s}.json', encoding='utf-8'))
    except (FileNotFoundError, ValueError):
        dy = []
    sv = json.load(open(f'data/sure/{s}.json', encoding='utf-8'))['ayetler']
    for k, a in enumerate(sv):
        if a.get('sayfa'):
            md.setdefault(a['sayfa'], [s, a['n'], a.get('cuz')])
        if k < len(dy) and dy[k].get('p'):
            tr.setdefault(dy[k]['p'], [s, a['n'], dy[k].get('j')])

cikti = {}
for ad, d in (('tr', tr), ('md', md)):
    if sorted(d) != list(range(1, 605)):
        print(f'{ad}: sayfa dizini eksik ({len(d)} sayfa), atlandı', file=sys.stderr)
        continue
    liste = [d[p] for p in range(1, 605)]
    if any(liste[i][:2] >= liste[i + 1][:2] for i in range(603)):
        print(f'{ad}: sayfalar sıralı değil, atlandı', file=sys.stderr)
        continue
    cikti[ad] = liste
    print(f'{ad}: 604 sayfa; cüz başları', [p for p in range(1, 605) if p == 1 or liste[p - 1][2] != liste[p - 2][2]][:30])

if not cikti:
    sys.exit('sayfa dizini çıkarılamadı')
json.dump(cikti, open('data/sayfalar.json', 'w', encoding='utf-8'), separators=(',', ':'))
