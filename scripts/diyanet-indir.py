"""Diyanet mushaf yazımındaki Kur'an metnini indirir.
Kaynak: github.com/alperenugus/Kuran (CC BY 4.0) — metnin kaynağı Diyanet İşleri Başkanlığı
(kuran.diyanet.gov.tr/mushaf). Türkiye mushafı imlâsı, esre-i memdûde, Secâvendî vakıf işaretleri
ve Diyanet mushafının sayfa/cüz düzeni.
"""
import json, os, urllib.request
B = 'https://raw.githubusercontent.com/alperenugus/Kuran/main'
os.makedirs('data/diyanet', exist_ok=True)
def al(yol):
    with urllib.request.urlopen(B + yol, timeout=60) as r:
        return json.loads(r.read().decode('utf-8'))
sureler = al('/surahs.json')
json.dump(sureler, open('data/diyanet/sureler.json', 'w', encoding='utf-8'), ensure_ascii=False)
for n in range(1, 115):
    d = al(f'/by_surah/{n:03d}.json')
    ayetler = d.get('ayahs') if isinstance(d, dict) else d
    out = [{'n': a['ayah'], 't': a.get('text_unicode') or a.get('text'), 'p': a.get('printed_page'), 'j': a.get('juz'), 's': bool(a.get('sajda'))} for a in ayetler]
    json.dump(out, open(f'data/diyanet/{n}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('Sure', n, len(out))
print('Örnek:', json.load(open('data/diyanet/1.json', encoding='utf-8'))[:2])
print('Sure kaydı örneği:', json.dumps(sureler[0] if isinstance(sureler, list) else list(sureler.items())[0], ensure_ascii=False)[:400])
