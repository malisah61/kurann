"""Diyanet metnindeki kelimeleri uygulamadaki kelime listesiyle (kelime meali/kök) eşler.

Eşleşen ayetlere 'w' (kelime kelime Diyanet yazımı) ekler; 'w' dizisi uygulamadaki
kelime sayısı kadardır. Türkiye mushafı bazı kelimeleri farklı birleştirir/ayırır:
  - Diyanet tek kelime, uygulama iki kelime (ذُوالْفَضْلِ = ذُو + الْفَضْلِ, كُلَّمَا = كُلَّ + مَا):
    ilk kelimeye Diyanet yazımı konur, sonrakilere "" (boş = önceki kelimeyle birlikte yazılır).
  - Diyanet iki kelime, uygulama tek kelime (یَٓا اَیُّهَا, اَیْنَ مَا, بَعْدَ مَا):
    iki Diyanet kelimesi arada boşlukla tek kelimeye konur.
Eşleştirme, harekesiz harf iskeletleri üzerinden dinamik programlamayla yapılır."""
import json
from hizalama import HARF, hizala


def main():
    esit = birlesik = basarisiz = 0
    for n in range(1, 115):
        f = f'data/diyanet/{n}.json'
        d = json.load(open(f, encoding='utf-8')); s = json.load(open(f'data/sure/{n}.json', encoding='utf-8'))
        for a, b in zip(d, s['ayetler']):
            dtok = [x for x in a['t'].split() if HARF.search(x)]
            qtok = [w.get('a') or w.get('ai') or '' for w in b['kelimeler']]  # Türkçe karşılık/okunuşla aynı bölümleme
            w = hizala(dtok, qtok) if qtok else None
            if w is None:
                a.pop('w', None); basarisiz += 1
                print('Eşlenemedi:', f'{n}:{a["n"]}', len(dtok), len(qtok))
                continue
            a['w'] = w
            if len(dtok) == len(qtok) and '' not in w and not any(' ' in x for x in w): esit += 1
            else: birlesik += 1
        json.dump(d, open(f, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(f'Kelime kelime eşlenen ayet: {esit + birlesik} (birleşik/ayrık yazımlı: {birlesik}), eşlenemeyen: {basarisiz}')


if __name__ == '__main__':
    main()
