#!/usr/bin/env python3
"""Derin okuma verisini (data/derin.json, data/kok-akraba.json) denetler.

Her ayet kaydında: başlık, kelimeler (Arapça, okunuş, kök, güven düzeyi), sentez ve en az bir kaynak bulunmalı;
güven düzeyi yalnız 'sözlükte sabit' / 'sözlük aktarımı' / 'tefsirde nakledilen' / 'tartışmalı' / 'yorum' olabilir; ayet numarası ve kök
Kur'an verisinde bulunmalıdır. Hata varsa çıkış kodu 1'dir (veri iş akışında yayın öncesi çalıştırılabilir).
Kullanım: python3 scripts/derin-dogrula.py
"""
import json
import re
import sys

GUVEN = {'sözlükte sabit', 'sözlük aktarımı', 'tefsirde nakledilen', 'tartışmalı', 'yorum'}
hatalar, uyarilar = [], []

d = json.load(open('data/derin.json', encoding='utf-8'))
ak = json.load(open('data/kok-akraba.json', encoding='utf-8'))

ayet_sayisi = {}
kokler_veride = set()
for s in range(1, 115):
    sv = json.load(open(f'data/sure/{s}.json', encoding='utf-8'))['ayetler']
    ayet_sayisi[s] = len(sv)
    for a in sv:
        for w in a.get('kelimeler', []):
            if w.get('ra'):
                kokler_veride.add(w['ra'])

for alan in ('aciklama', 'mercekler', 'etiketler', 'ayetler'):
    if not d.get(alan):
        hatalar.append(f'derin.json: "{alan}" boş')

for ref, g in d.get('ayetler', {}).items():
    m = re.fullmatch(r'(\d+):(\d+)(?:-(\d+))?', ref)
    if not m:
        hatalar.append(f'{ref}: anahtar biçimi "sure:ayet" ya da "sure:ayet-ayet" olmalı')
        continue
    s, a1, a2 = int(m[1]), int(m[2]), int(m[3] or m[2])
    if not (1 <= s <= 114 and 1 <= a1 <= a2 <= ayet_sayisi.get(s, 0)):
        hatalar.append(f'{ref}: böyle bir ayet yok')
    for alan in ('b', 'kel', 'sentez', 'kaynak'):
        if not g.get(alan):
            hatalar.append(f'{ref}: "{alan}" eksik')
    for i, x in enumerate(g.get('kel', [])):
        for alan in ('ar', 'o', 'g'):
            if not x.get(alan):
                hatalar.append(f'{ref} kelime {i + 1}: "{alan}" eksik')
        if x.get('g') and x['g'] not in GUVEN:
            hatalar.append(f'{ref} kelime {i + 1}: güven düzeyi "{x["g"]}" geçersiz')
        if x.get('kok') and x['kok'] not in kokler_veride:
            uyarilar.append(f'{ref} kelime {i + 1}: kök {x["kok"]} Kur\'an verisindeki kök listesinde yok')
    for k in g.get('klasik', []):
        if not k.get('k'):
            hatalar.append(f'{ref}: klasik okumada atıf (k) eksik: {k.get("t", "")[:40]}')
    for k in g.get('kaynak', []):
        if not (k.get('ad') or k.get('url')):
            hatalar.append(f'{ref}: boş kaynak')

for kok, v in d.get('kokler', {}).items():
    if not v.get('asl'):
        hatalar.append(f'kökler/{kok}: "asl" eksik')
    if kok not in kokler_veride:
        uyarilar.append(f'kökler/{kok}: Kur\'an verisindeki kök listesinde yok')

for kok, lst in ak.get('kokler', {}).items():
    if kok not in kokler_veride:
        uyarilar.append(f'akraba/{kok}: Kur\'an verisindeki kök listesinde yok')
    for x in lst:
        if not x.get('k'):
            hatalar.append(f'akraba/{kok}: kelime boş')

# aynı kökte hem akraba hem "yanlış akraba" olarak geçen kelime çelişkidir (başka kökün yanlış akrabası olabilir)
yanlis_kok = {(x['kelime'], (x.get('sanilan') or '').replace('-', '').replace(' ', '')) for x in ak.get('yanlis', [])}
yanlis = {k for k, _ in yanlis_kok}
for kok, lst in ak.get('kokler', {}).items():
    for x in lst:
        if (x.get('k'), kok) in yanlis_kok:
            hatalar.append(f'akraba/{kok}: "{x["k"]}" aynı kökün yanlış akrabaları listesinde de var')

print(f'{len(d.get("ayetler", {}))} ayet kaydı, {len(d.get("kokler", {}))} kök aslı, {len(ak.get("kokler", {}))} kökün Türkçe akrabaları, {len(yanlis)} yanlış akraba')
for u in uyarilar:
    print('uyarı:', u)
for e in hatalar:
    print('HATA:', e)
sys.exit(1 if hatalar else 0)
