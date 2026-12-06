"""Klasik tasavvufî (işârî) tefsirlerin Arapça asıl metinlerini indirir ve ayet ayet eşler.

Kaynak: Hugging Face "MohamedRashad/Quran-Tafseer" veri seti (Apache-2.0; metinler altafsir.com'dan,
Royal Aal al-Bayt Institute). Veri setinde ayet numarası yok; her satırdaki ayet metni, uygulamadaki
ayetlerle harf iskeleti karşılaştırılarak eşlenir.

Çıktı: data/isari/<kod>/<sure>.json  ->  {"<ayet>": "metin" | "=<ayet>"}  ("=n": n. ayetle aynı metin)
       data/isari/kitaplar.json       ->  eser bilgisi ve kapsama
GitHub Actions'ta çalışır (pip install pyarrow).
"""
import json, os, re, sys, urllib.request, collections, difflib
import pyarrow.parquet as pq

KAYNAK = 'https://datasets-server.huggingface.co/parquet?dataset=MohamedRashad/Quran-Tafseer'

# (kod, tafsir_book içinde aranacak ifade, sadece "التأويل" bölümünü al)
ESERLER = [
    ('tusteri',   'التستري',      False),
    ('sulemi',    'السلمي',       False),
    ('kuseyri',   'القشيري',      False),
    ('bakli',     'البقلي',       False),
    ('necmiyye',  'النجمي',       False),
    ('kasani',    'ابن عربي',     False),
    ('geylani',   'الجيلاني',     False),
    ('bursevi',   'حقي',          False),
    ('ibnacibe',  'ابن عجيبة',    False),
    ('nisaburi',  'غرائب',        True),
    ('maturidi',  'الماتريدي',    False),
]

ISARET = re.compile(r'[ؐ-ًؚ-ٰٟۖ-ۭـ]')
def iskelet(t):
    t = ISARET.sub('', t or '')
    for a, b in (('ٱ', 'ا'), ('أ', 'ا'), ('إ', 'ا'), ('آ', 'ا'), ('ى', 'ي'), ('ی', 'ي'), ('ة', 'ه'), ('ؤ', 'و'), ('ئ', 'ي'), ('ء', '')):
        t = t.replace(a, b)
    t = re.sub(r'[^ء-ي]', '', t)
    return re.sub(r'[اوي]', '', t)

TEVIL = {k: t for k, _, t in ESERLER}

def eser_kodu(baslik):
    for kod, ifade, _ in ESERLER:
        if ifade in baslik and not (kod == 'kasani' and 'ابن العربي' in baslik):
            return kod
    return None

# --- uygulamadaki ayetlerin iskelet dizini
dizin = collections.defaultdict(list)
sure_iskelet = {}
for s in range(1, 115):
    sv = json.load(open(f'data/sure/{s}.json', encoding='utf-8'))
    for a in sv['ayetler']:
        sk = iskelet(a.get('ai') or a.get('ar'))
        dizin[sk].append((s, a['n']))
        sure_iskelet[(s, a['n'])] = sk

def esle(metin, son):
    """Satırdaki ayet metnini (sure, ayet)'e çevirir. son: bu eserde son eşlenen (s, a)."""
    sk = iskelet(metin)
    aday = dizin.get(sk)
    if aday:
        if len(aday) == 1: return aday[0]
        ss, sa = son or (0, 0)
        ileri = [x for x in aday if x > (ss, sa)]
        return min(ileri) if ileri else aday[0]
    # yaklaşık eşleme: son konumdan sonraki 40 ayet içinde en benzeri
    if not son: return None
    adaylar = [k for k in sure_iskelet if k > son][:40]
    en, oran = None, 0.0
    for k in adaylar:
        r = difflib.SequenceMatcher(None, sk, sure_iskelet[k]).ratio()
        if r > oran: en, oran = k, r
    return en if oran >= 0.85 else None

liste = json.loads(urllib.request.urlopen(KAYNAK, timeout=60).read().decode())
dosyalar = [x['url'] for x in (liste.get('parquet_files') if isinstance(liste, dict) else liste)]
print('Parquet dosyaları:', len(dosyalar))

veri = collections.defaultdict(lambda: collections.defaultdict(dict))  # kod -> s -> {a: metin}
son = {}
basliklar = collections.Counter()
eslenmedi = collections.Counter()
ornek_eslenmedi = []
for i, url in enumerate(dosyalar):
    yol = f'/tmp/tefsir-{i}.parquet'
    print('İndiriliyor', url, flush=True)
    urllib.request.urlretrieve(url, yol)
    pf = pq.ParquetFile(yol)
    for parti in pf.iter_batches(batch_size=5000, columns=['surah_name', 'ayah', 'tafsir_book', 'tafsir_content']):
        d = parti.to_pydict()
        for sn, ayet, kitap, icerik in zip(d['surah_name'], d['ayah'], d['tafsir_book'], d['tafsir_content']):
            basliklar[kitap] += 1
            kod = eser_kodu(kitap or '')
            if not kod or not (icerik or '').strip(): continue
            yer = esle(ayet, son.get(kod))
            if not yer:
                eslenmedi[kod] += 1
                if len(ornek_eslenmedi) < 15: ornek_eslenmedi.append((kod, sn, (ayet or '')[:60]))
                continue
            son[kod] = yer
            metin = icerik.strip()
            if TEVIL[kod]:
                j = metin.find('التأويل')
                if j < 0: continue
                metin = metin[j:]
            s, a = yer
            onceki = veri[kod][s]
            if str(a) in onceki: onceki[str(a)] += '\n\n' + metin
            else: onceki[str(a)] = metin
    os.remove(yol)

print('\n=== Veri setindeki eserler ===')
for k, n in basliklar.most_common(): print(n, k, '->', eser_kodu(k or ''))

import shutil
PARCA = 20  # her dosyada 20 ayet: büyük surelerde bile bir ayet için az veri indirilir
os.makedirs('data/isari', exist_ok=True)
ozet = {}
for kod, sureler in veri.items():
    shutil.rmtree(f'data/isari/{kod}', ignore_errors=True)
    os.makedirs(f'data/isari/{kod}', exist_ok=True)
    dizin_kod, ayet_say, bayt = {}, 0, 0
    for s, ayetler in sureler.items():
        sirali = sorted(ayetler, key=int)
        dizin_kod[s] = [int(a) for a in sirali]
        parcalar = collections.defaultdict(dict)
        onceki_a, onceki_m = None, None
        for a in sirali:
            m = ayetler[a]
            c = (int(a) - 1) // PARCA
            if m == onceki_m and onceki_a in parcalar[c]: parcalar[c][a] = '=' + onceki_a
            else: parcalar[c][a] = m; onceki_a, onceki_m = a, m
        for c, icerik in parcalar.items():
            j = json.dumps(icerik, ensure_ascii=False, separators=(',', ':'))
            open(f'data/isari/{kod}/{s}_{c}.json', 'w', encoding='utf-8').write(j)
            bayt += len(j.encode())
        ayet_say += len(sirali)
    json.dump(dizin_kod, open(f'data/isari/{kod}/dizin.json', 'w', encoding='utf-8'), separators=(',', ':'))
    ozet[kod] = {'ayet': ayet_say, 'sure': len(sureler), 'mb': round(bayt / 1e6, 1)}
json.dump(ozet, open('data/isari/kapsam.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('\n=== Kapsam ===')
for k, v in ozet.items(): print(k, v, 'eşlenemeyen:', eslenmedi[k])
print('Eşlenemeyen örnekler:', ornek_eslenmedi)

# --- Fâtiha bu veri setinde yok. Quranpedia'nın Rûhu'l-Beyân dökümünün yapısını tanımak için deneme.
import gzip
for url in ['https://quranpedia.net/dumps/tafsir-book-336.json.gz', 'https://quranpedia.net/dumps/files/tafsir-book-336.json.gz',
            'https://quranpedia.net/storage/dumps/tafsir-book-336.json.gz', 'https://quranpedia.net/api/dumps/tafsir-book-336.json.gz']:
    try:
        ham = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'kurann'}), timeout=60).read()
        try: ham = gzip.decompress(ham)
        except OSError: pass
        print('QURANPEDIA OK', url, len(ham)); print(ham[:1500].decode('utf-8', 'replace'))
        open('/tmp/qp336.json', 'wb').write(ham)
        break
    except Exception as e:
        print('QURANPEDIA HATA', url, e)
