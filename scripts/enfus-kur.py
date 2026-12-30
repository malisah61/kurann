#!/usr/bin/env python3
"""Enfüs (insandaki karşılıklar) kataloğunu kurar.

Kaynak: scripts/enfus/*.py (her modülde KAYITLAR listesi).
Çıktı:  data/enfus.json      — katalog (kayıtlar, türler, eserler, açıklama)
        data/enfus-yer.json  — her kaydın Kur'an'da geçtiği yerler (kelime: "s:a:i", aralık: "s:a-b")

Denetimler: kimlik tekliği, ilişkilerin varlığı, işârî alıntının (ar) o eserin o ayet kaydında
gerçekten geçmesi (harekesiz karşılaştırma), aralıkların geçerliliği.
"""
import importlib.util, json, os, re, sys, glob

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VERI = os.path.join(KOK, 'data')

ESERLER = {
    'kasani': "Abdürrezzâk el-Kâşânî, Te'vîlâtü'l-Kur'ân (ö. 736/1335; İbn Arabî tefsiri adıyla da basılır)",
    'necmiyye': "et-Te'vîlâtü'n-Necmiyye (Necmeddîn-i Dâye, ö. 654/1256; Alâüddevle-i Simnânî'nin tamamlamasıyla)",
    'bursevi': "İsmâil Hakkı Bursevî, Rûhu'l-Beyân (ö. 1137/1725)",
    'ibnacibe': "İbn Acîbe, el-Bahrü'l-Medîd (ö. 1224/1809)",
    'kuseyri': "Kuşeyrî, Letâifü'l-İşârât (ö. 465/1072)",
    'tusteri': "Sehl b. Abdullah et-Tüsterî, Tefsîru'l-Kur'âni'l-azîm (ö. 283/896)",
    'sulemi': "Sülemî, Hakâiku't-Tefsîr (ö. 412/1021)",
    'bakli': "Rûzbihân-ı Baklî, Arâisü'l-Beyân (ö. 606/1209)",
    'geylani': "Tefsîrü'l-Geylânî (Abdülkādir-i Geylânî'ye nispet edilir; nispeti tartışmalıdır)",
    'nisaburi': "Nîzâmüddîn en-Nîsâbûrî, Garâibü'l-Kur'ân (ö. 850/1446 civarı)",
    'gazali': "Gazâlî, el-Maksadü'l-esnâ fî şerhi esmâillâhi'l-hüsnâ (ö. 505/1111)",
}
ISARI = {'kasani', 'necmiyye', 'bursevi', 'ibnacibe', 'kuseyri', 'tusteri', 'sulemi', 'bakli', 'geylani', 'nisaburi'}
TURLER = [
    {'id': 'kissa', 'ad': 'Kıssalar ve olaylar', 'simge': '📜'},
    {'id': 'kisi', 'ad': 'Peygamberler ve kişiler', 'simge': '👤'},
    {'id': 'kavim', 'ad': 'Kavimler ve topluluklar', 'simge': '👥'},
    {'id': 'mekan', 'ad': 'Mekânlar', 'simge': '🕌'},
    {'id': 'mesel', 'ad': 'Meseller (benzetmeler)', 'simge': '🪔'},
    {'id': 'tasvir', 'ad': 'Tasvirler, varlıklar ve semboller', 'simge': '🌙'},
    {'id': 'esma', 'ad': "Esmâ-i Hüsnâ", 'simge': '✦'},
]
HAR = re.compile('[\u064B-\u065F\u0670\u0640\u06D6-\u06ED]')


def normh(c):
    if HAR.match(c): return ''
    return {'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا', 'ى': 'ي', 'ة': 'ه'}.get(c, c)


def norm_harita(t):
    """Harekesiz metin ve her harfin özgün metindeki yeri."""
    out, yer = [], []
    for i, c in enumerate(t):
        n = normh(c)
        if not n: continue
        if n.isspace():
            if out and out[-1] == ' ': continue
            n = ' '
        out.append(n); yer.append(i)
    return ''.join(out), yer


def isari_metin(eser, s, a):
    for f in glob.glob(os.path.join(VERI, 'isari', eser, f'{s}_*.json')):
        d = json.load(open(f))
        if str(a) in d: return d[str(a)]
    return None


HATA, UYARI = [], []


def alinti_bul(eser, s, a, ar):
    t = isari_metin(eser, s, a)
    if t is None:
        HATA.append(f'{eser} {s}:{a} kaydı yok'); return None
    t2 = re.sub(r'[|*#{}\[\]]+', ' ', t)
    n, yer = norm_harita(t2)
    q, _ = norm_harita(re.sub(r'[{}\[\]]+', ' ', ar))
    q = q.strip()
    i = n.find(q)
    if i < 0:
        HATA.append(f'{eser} {s}:{a} alıntı bulunamadı: {ar[:60]}'); return None
    return t2[yer[i]: yer[i + len(q) - 1] + 1].strip()


# --- Kur'an kelimeleri ---
HAREKE = re.compile('[\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF\u0640]')
ELIF = str.maketrans({'\u0671': 'ا', '\u0623': 'ا', '\u0625': 'ا', '\u0622': 'ا'})


def iskelet(a):
    """Eşleştirme iskeleti: tatvil atılır, üstün-ü memdûde (ـٰ) elif olur (هَٰرُون → هارون, قَٰرُون ≠ قُرُون),
    harekeler atılır, elif biçimleri ve ى → ي birleşir."""
    s = (a or '').replace('\u0640', '').replace('\u0670', 'ا')
    s = HAREKE.sub('', s).translate(ELIF).replace('ى', 'ي')
    s = re.sub('[^\u0621-\u064A]', '', s)
    if len(s) > 2 and re.match('^[وف]\u064E', a or '') and s[0] in 'وف': s = s[1:]
    return s


EK = '(?:ه|ها|هم|هما|هن|ك|كم|كما|كن|نا|ي|ا|ين|ان|ون|ات)?'


def kalip(bul):
    """bul.kel: temel iskeletler (ön ek: يا/ي çağrı, ب ل ك, ال; son ek: zamir); bul.re: hazır düzenli ifade."""
    pats = []
    for k in bul.get('kel', []):
        pats.append('^(?:يا|ي)?(?:[بلك])?(?:ال|ل)?' + k.replace('ى', 'ي') + EK + '$')
    pats += bul.get('re', [])
    return [re.compile(p) for p in pats]


def main():
    kayitlar = []
    for f in sorted(glob.glob(os.path.join(KOK, 'scripts', 'enfus', '*.py'))):
        if os.path.basename(f).startswith('_'): continue
        spec = importlib.util.spec_from_file_location(os.path.basename(f)[:-3], f)
        m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
        kayitlar += getattr(m, 'KAYITLAR', [])
    ids = {}
    for k in kayitlar:
        if k['id'] in ids: HATA.append(f"kimlik iki kez: {k['id']}")
        ids[k['id']] = k
        if k['tur'] not in {t['id'] for t in TURLER}: HATA.append(f"{k['id']}: tür {k['tur']}")
        for x in ('ad', 'insanda'):
            if not k.get(x): HATA.append(f"{k['id']}: {x} yok")
        for o in k.get('okumalar', []):
            if o['k'] not in ESERLER: HATA.append(f"{k['id']}: eser {o['k']}")
            if o['k'] in ISARI:
                s, a = map(int, o['r'].split(':'))
                if o.get('ar'):
                    bul = alinti_bul(o['k'], s, a, o['ar'])
                    if bul: o['ar'] = bul
                elif isari_metin(o['k'], s, a) is None:
                    HATA.append(f"{k['id']}: {o['k']} {o['r']} kaydı yok")
    for k in kayitlar:
        for r in k.get('iliski', []):
            if r not in ids: UYARI.append(f"{k['id']}: ilişki {r} yok")
        for rol in k.get('roller', []):
            if rol.get('id') and rol['id'] not in ids: UYARI.append(f"{k['id']}: rol {rol['id']} yok")
    # yerler
    sureler = {}
    for n in range(1, 115):
        sureler[n] = json.load(open(os.path.join(VERI, 'sure', f'{n}.json')))
    yer = {'kel': {}, 'aralik': {}}
    kaliplar = {k['id']: kalip(k.get('bul', {})) for k in kayitlar}
    haric = {k['id']: set(k.get('bul', {}).get('haric', [])) for k in kayitlar}
    for n, sv in sureler.items():
        for a in sv['ayetler']:
            for i, w in enumerate(a.get('kelimeler') or []):
                isk = iskelet(w.get('a'))
                for kid, ps in kaliplar.items():
                    if ps and any(p.match(isk) for p in ps) and f"{n}:{a['n']}" not in haric[kid]:
                        yer['kel'].setdefault(kid, []).append(f"{n}:{a['n']}:{i}")
    for k in kayitlar:
        ar = k.get('bul', {}).get('aralik', [])
        for x in ar:
            m = re.match(r'^(\d+):(\d+)(?:-(\d+))?$', x)
            if not m: HATA.append(f"{k['id']}: aralık {x}"); continue
            s, b, e = int(m.group(1)), int(m.group(2)), int(m.group(3) or m.group(2))
            son = max(a['n'] for a in sureler[s]['ayetler'])
            if not (1 <= b <= e <= son): HATA.append(f"{k['id']}: aralık {x} sure dışında")
        if ar: yer['aralik'][k['id']] = ar
        if not ar and not yer['kel'].get(k['id']) and k['tur'] != 'esma':
            UYARI.append(f"{k['id']}: Kur'an'da yeri bulunamadı")
    yer['kel'] = {k: ' '.join(v) for k, v in yer['kel'].items()}
    for k in kayitlar: k.pop('bul', None)
    cikti = {
        'aciklama': getattr(sys.modules.get('__main__'), 'ACIKLAMA', None) or ACIKLAMA,
        'turler': TURLER, 'eserler': ESERLER, 'kayitlar': kayitlar,
    }
    json.dump(cikti, open(os.path.join(VERI, 'enfus.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    json.dump(yer, open(os.path.join(VERI, 'enfus-yer.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    if '-v' in sys.argv:
        for k in kayitlar:
            n = len(yer['kel'].get(k['id'], '').split()) if yer['kel'].get(k['id']) else 0
            print(f"  {k['id']:24} kelime:{n:4}  aralık:{','.join(yer['aralik'].get(k['id'], []))[:60]}")
    for u in UYARI: print('uyarı:', u)
    for h in HATA: print('HATA:', h)
    say = {}
    for k in kayitlar: say[k['tur']] = say.get(k['tur'], 0) + 1
    print(len(kayitlar), 'kayıt', say, '·', sum(len(v.split()) for v in yer['kel'].values()), 'kelime yeri,', len(yer['aralik']), 'aralıklı kayıt')
    sys.exit(1 if HATA else 0)


ACIKLAMA = [
    "Kur'an, ayetlerini “hem dış dünyada (âfâk) hem insanın kendi nefsinde (enfüs)” göstereceğini söyler (Fussilet 41:53). Ehl-i işaret bu yüzden Kur'an'daki her kıssayı, kişiyi, mekânı ve tasviri bir de insanın iç dünyasında okumuştur: Mûsâ kalp, Firavun nefs-i emmâre, Mısır beden şehri…",
    "B sırrıyla bakınca bu okuma bir adım daha ilerler: anlatılan her şey, O'nun isimlerinin anlamları olarak insanın kendi varlığında bulunur ve oradan açığa çıkar. Kıssa dışarıda bir kez yaşanmış bir olay olduğu kadar, okuyanın içinde her an yaşanan bir hâldir.",
    "Bu katmandaki işârî okumalar klasik eserlerin Arapça asıllarından alınmıştır; her okumanın eseri ve ayeti gösterilir, Arapça cümlesi denetlenerek konur ve Tasavvufî sekmesinde tamamı okunabilir. “B sırrıyla”, “Hikmeti” ve tefekkür soruları ise bu okumalara dayanan yorumlardır (Claude) ve öyle etiketlenir.",
    "Ölçü: İşârî okuma ayetin zahirini kaldırmaz. Kâşânî Kehf'teki Mûsâ–Hızır kıssasına başlarken bunu açıkça söyler: “Zahiri kıssalarda anlatıldığı gibidir ve mucizeleri inkâra yol yoktur; bâtınına gelince…” (Te'vîlât, 18:60).",
]

if __name__ == '__main__':
    main()
