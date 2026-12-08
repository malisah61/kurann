"""Kelime hizalama yardımcıları: Arapça kelime dizilerini harekesiz harf iskeletleriyle eşler."""
import re, unicodedata

HARF = re.compile(r'[ء-يیٱ]')
def iskelet(s):
    s = ''.join(c for c in s if not unicodedata.category(c).startswith('M') and c not in 'ـ‌‍')
    s = s.translate(str.maketrans({'ی': 'ي', 'ى': 'ي', 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا', 'ؤ': 'و', 'ئ': 'ي', 'ة': 'ه', 'ك': 'ك'}))
    s = re.sub(r'[^ء-ي]', '', s)  # yalnız harfler (۞ gibi işaretler atılır)
    s = re.sub(r'[اويء]', '', s)
    s = re.sub(r'(.)\1+', r'\1', s)  # şeddeli/çift yazılan harfler (اللّیل / الّیل)
    return s


def birlestir(parcalar):
    """İskeletleri birleştirir; kelime sınırındaki nûn idğamını (مِنْ مَا → مِمَّا, اَنْ لَوْ → اَلَّوْ) hesaba katar."""
    out = ''
    for p in parcalar:
        if out and out.endswith('ن') and p[:1] in ('م', 'ل', 'ر', 'ن'): out = out[:-1]
        out += p
    return re.sub(r'(.)\1+', r'\1', out)


def uzaklik(a, b):
    if a == b: return 0.0
    if not a or not b: return 1.0
    onceki = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        simdi = [i]
        for j, cb in enumerate(b, 1):
            simdi.append(min(onceki[j] + 1, simdi[j - 1] + 1, onceki[j - 1] + (ca != cb)))
        onceki = simdi
    return onceki[-1] / max(len(a), len(b))


ADIMLAR = [(1, 1, 0.0), (1, 2, 0.05), (2, 1, 0.05), (1, 3, 0.1), (3, 1, 0.1)]


def hizala(dtok, qtok):
    """dtok: Diyanet kelimeleri, qtok: uygulama kelimeleri. Başarılıysa len(qtok) uzunlukta liste döner."""
    D = [iskelet(x) for x in dtok]; Q = [iskelet(x) for x in qtok]
    n, m = len(D), len(Q)
    # sayılar eşit ve her kelime makul ölçüde benziyorsa birebir eşleştir
    if n == m and all(uzaklik(x, y) <= 0.5 for x, y in zip(D, Q)):
        return list(dtok)
    INF = float('inf')
    maliyet = [[INF] * (m + 1) for _ in range(n + 1)]
    geri = [[None] * (m + 1) for _ in range(n + 1)]
    maliyet[0][0] = 0.0
    for i in range(n + 1):
        for j in range(m + 1):
            if maliyet[i][j] == INF: continue
            for di, qj, ceza in ADIMLAR:
                if i + di > n or j + qj > m: continue
                u = uzaklik(birlestir(D[i:i + di]), birlestir(Q[j:j + qj])) + ceza
                if u > 0.6: continue
                if maliyet[i][j] + u < maliyet[i + di][j + qj]:
                    maliyet[i + di][j + qj] = maliyet[i][j] + u
                    geri[i + di][j + qj] = (di, qj)
    if maliyet[n][m] == INF: return None
    yol = []
    i, j = n, m
    while i or j:
        di, qj = geri[i][j]
        yol.append((i - di, di, j - qj, qj)); i -= di; j -= qj
    yol.reverse()
    w = [None] * m
    for i0, di, j0, qj in yol:
        if di == 1 and qj == 1: w[j0] = dtok[i0]
        elif di == 1:  # Diyanet tek kelime, uygulamada birden çok
            w[j0] = dtok[i0]
            for k in range(1, qj): w[j0 + k] = ''
        else:  # Diyanet birden çok kelime, uygulamada tek
            w[j0] = ' '.join(dtok[i0:i0 + di])
    return w


