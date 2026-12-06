"""İndirilmiş veriyi çevrimdışı zenginleştirir (API isteği yapmaz):
1. Açık Kuran'ın ayrı Türkçe karşılık vermediği edat/harf kelimelerine Türkçe karşılık (edat-sozlugu.py).
2. Her kök için Kur'an'daki farklı Türkçe karşılıklarının listesi (kokler.json -> 'kullanimlar').
"""
import json, os, re, collections, runpy
KOK = 'data'
SOZLUK = runpy.run_path(os.path.join(os.path.dirname(__file__), 'edat-sozlugu.py'))['SOZLUK']

def turkce(e):
    e = (e or '').strip()
    if e in SOZLUK: return SOZLUK[e]
    if re.fullmatch(r'\[[^\]]*\]', e): return ''
    return None

bos = dolu = 0
kullan = collections.defaultdict(lambda: collections.defaultdict(lambda: {'n': 0, 'yer': []}))
for s in range(1, 115):
    f = f'{KOK}/sure/{s}.json'
    sv = json.load(open(f, encoding='utf-8'))
    for a in sv['ayetler']:
        for w in a['kelimeler']:
            if not w.get('t') or w.get('tk'):
                t = turkce(w.get('e'))
                if t is not None:
                    w['t'] = t; w['tk'] = 1; dolu += 1
                else:
                    bos += 1
            if w.get('r') and w.get('t') and not w.get('tk'):
                k = kullan[w['r']][w['t'].strip()]
                k['n'] += 1
                if len(k['yer']) < 3: k['yer'].append(f"{s}:{a['n']}")
    json.dump(sv, open(f, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

kf = f'{KOK}/kokler.json'
kokler = json.load(open(kf, encoding='utf-8'))
for r, d in kokler.items():
    u = kullan.get(r, {})
    d['kullanimlar'] = [{'t': t, 'n': v['n'], 'yer': v['yer']} for t, v in sorted(u.items(), key=lambda x: -x[1]['n'])][:40]
json.dump(kokler, open(kf, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(f'Edat karşılığı eklendi: {dolu}, hâlâ Türkçesi olmayan: {bos}')
