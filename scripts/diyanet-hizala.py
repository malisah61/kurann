"""Diyanet metnindeki kelimeleri uygulamadaki kelime listesiyle (kelime meali/kök) eşler.
Eşleşen ayetlere 'w' (kelime kelime Diyanet yazımı) ekler. Türkiye mushafında ayrı yazılan
nidâ/tenbîh edatları (یَا، هَا) sonraki kelimeyle birleştirilir."""
import json, re
HARF = re.compile(r'[ء-يیٱ]')
def hizala(tok, k):
    tok = tok[:]; i = 0
    while len(tok) > k and i < len(tok) - 1:
        if re.sub(r'[^ء-يی]', '', tok[i]) in ('یا', 'ها', 'ای', 'وا'):
            tok[i:i + 2] = [tok[i] + ' ' + tok[i + 1]]
        else: i += 1
    return tok
esit = 0
for n in range(1, 115):
    f = f'data/diyanet/{n}.json'
    d = json.load(open(f, encoding='utf-8')); s = json.load(open(f'data/sure/{n}.json', encoding='utf-8'))
    for a, b in zip(d, s['ayetler']):
        tok = hizala([x for x in a['t'].split() if HARF.search(x)], len(b['kelimeler']))
        # kelimeden ayrı yazılmış işaret/harf parçalarını önceki kelimeye ekle
        if len(tok) == len(b['kelimeler']): a['w'] = tok; esit += 1
        else: a.pop('w', None)
    json.dump(d, open(f, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('Kelime kelime eşlenen ayet:', esit)
