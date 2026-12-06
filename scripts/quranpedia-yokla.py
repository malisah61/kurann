"""Quranpedia döküm yapısını ve tasavvufî eserleri tanımak için tanı betiği (çıktı: data/isari/quranpedia-log.txt)."""
import json, gzip, urllib.request
def al(url):
    ham = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'kurann'}), timeout=120).read()
    try: return gzip.decompress(ham)
    except OSError: return ham
m = json.loads(al('https://quranpedia.net/dumps/manifest.json'))
print('Manifest üst anahtarlar:', list(m.keys()) if isinstance(m, dict) else type(m))
kayitlar = m.get('files') or m.get('datasets') or m.get('items') or (m if isinstance(m, list) else [])
if isinstance(m, dict) and not kayitlar:
    for k, v in m.items():
        if isinstance(v, list): kayitlar = v; print('liste anahtarı:', k); break
print('Kayıt sayısı:', len(kayitlar))
for r in kayitlar:
    if isinstance(r, dict) and r.get('section') == 'tafsir_books':
        print(r.get('name'), '|', r.get('title'), '|', r.get('bytes'))
d = json.loads(al('https://quranpedia.net/dumps/tafsir-book-336.json.gz'))
print('\n336 üst anahtarlar:', list(d.keys()) if isinstance(d, dict) else type(d))
for k, v in (d.items() if isinstance(d, dict) else []):
    if k == 'license': continue
    print('ANAHTAR', k, type(v).__name__, (len(v) if hasattr(v, '__len__') else ''))
    if isinstance(v, list) and v: print(json.dumps(v[0], ensure_ascii=False)[:1500]); print(json.dumps(v[1], ensure_ascii=False)[:800])
    elif isinstance(v, dict):
        ks = list(v.keys())[:5]; print('alt anahtarlar', ks)
        print(json.dumps(v[ks[0]], ensure_ascii=False)[:1500] if ks else '')
    else: print(json.dumps(v, ensure_ascii=False)[:500])
