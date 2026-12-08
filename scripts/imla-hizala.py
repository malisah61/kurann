"""quran.com imlâî kelimelerini (w.ai) uygulamadaki kelimelerle (w.a; Türkçe karşılık ve okunuşla aynı
bölümleme) harf iskeletine göre yeniden eşler. Açık Kuran ile quran.com kelimeleri farklı bölündüğünde
(ör. یَٓا اَیُّهَا tek/iki kelime) sıra numarasıyla yapılan eşleme kayabiliyordu."""
import json, glob, os
from hizalama import hizala, iskelet

KOK = os.path.join(os.path.dirname(__file__), '..', 'data', 'sure')
duzelen = 0
for f in glob.glob(os.path.join(KOK, '*.json')):
    sv = json.load(open(f, encoding='utf-8'))
    degisti = False
    for a in sv['ayetler']:
        K = a.get('kelimeler') or []
        if not K or not all(w.get('ai') for w in K): continue
        if all(iskelet(w['ai']) == iskelet(w.get('a', '')) for w in K): continue
        sira = [w['ai'] for w in K]
        yeni = hizala(sira, [w.get('a', '') for w in K])
        if not yeni or yeni == sira: continue
        for w, x in zip(K, yeni):
            if x: w['ai'] = x
            else: w.pop('ai', None)
        duzelen += 1; degisti = True
    if degisti:
        json.dump(sv, open(f, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('İmlâî kelimeleri yeniden eşlenen ayet:', duzelen)
