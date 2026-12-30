#!/usr/bin/env python3
"""Kelime biçimi dizini: aynı kelimenin (harekesiz iskeletine göre) Kur'an'da geçtiği bütün yerler.

Uygulama, dokunulan kelimenin "geçtiği diğer ayetler"ini bu dizinden gösterir ve
o ayetlerde ayetin tamamını değil yalnız o kelimeyi vurgular.

Anahtar: quran.com Osmanlı imlâsındaki kelime (w.a); kısa harekeler, Kur'an işaretleri ve
tatvil atılır, şedde ve uzun a (ـٰ) korunur, elif biçimleri birleştirilir, baştaki ve/fe bağlacı
(kökün harfi değilse) atılır; bi/li/ke gibi harf-i cerler kelimenin parçası sayılır.
Uygulamadaki yerAnahtari() aynı kuralı uygular.
Yalnız en az iki kez geçen biçimler yazılır.

Çıktı: data/kelime-yer.json  {"iskelet": "s:a:i s:a:i ..."}
Kullanım: python3 scripts/kelime-dizini.py
"""
import json
import re

HAREKE = re.compile('[\u064B-\u0650\u0652-\u065F\u06D6-\u06ED\u08D3-\u08FF\u0640]')
ELIF = str.maketrans({'\u0671': '\u0627', '\u0623': '\u0627', '\u0625': '\u0627', '\u0622': '\u0627'})
SEDDE = '\u0651'


def iskelet(a, ra=None):
    """Kelimenin dizin anahtarı: ünsüz iskeleti + şedde + uzun a (üstün-ü memdûde ـٰ elif sayılır).

    Kısa harekeler (i'rab dahil) atılır, böylece رَبُّكَ / رَبِّكَ aynı kelimedir; ama şedde ve uzun a
    kalır, böylece بِقَدَرٍ (bi-kader) ile بِقَـٰدِرٍ (bi-kâdir), عَلِمَ ile عَلَّمَ ayrı tutulur.
    """
    s = (a or '').replace('\u0640', '').replace('\u0670', '\u0627')
    s = HAREKE.sub('', s).translate(ELIF)
    s = re.sub('[^\u0621-\u064A\u0651]', '', s)
    # baştaki ve/fe bağlacı: üstünlü وَ / فَ ve kökün kendi harfi değilse (فِرْعَوْن, فِيهِ, وَجَدَ korunur)
    if len(s.replace(SEDDE, '')) > 2 and re.match('^[وف]\u064E', a or '') and s[0] in 'وف' and not (ra and ra[0] == s[0]):
        s = s[1:]
    # besmeledeki بسم elifsiz, öbür yerlerdeki باسم elifli yazılır: aynı kelime
    if s.startswith('باسم'):
        s = 'بسم' + s[4:]
    return s


dizin = {}
for sure in range(1, 115):
    ayetler = json.load(open(f'data/sure/{sure}.json', encoding='utf-8'))['ayetler']
    for a in ayetler:
        for i, w in enumerate(a.get('kelimeler', [])):
            k = iskelet(w.get('a'), w.get('ra'))
            if len(k) >= 2:
                dizin.setdefault(k, []).append(f"{sure}:{a['n']}:{i}")

cikti = {k: ' '.join(v) for k, v in dizin.items() if len(v) >= 2}
json.dump(cikti, open('data/kelime-yer.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(f'{len(dizin)} biçim, {len(cikti)} tanesi en az iki kez geçiyor; toplam {sum(len(v) for v in dizin.values())} kelime')
