"""Enfüs kayıtları için yardımcılar.

o(t, k, r, ar=None): bir işârî okuma — t: Türkçe aktarım (özet), k: eser kodu, r: 'sure:ayet' (eserdeki kaydın
anahtarı), ar: eserdeki Arapça cümleden kısa, birebir bir parça (enfus-kur.py denetler ve özgün yazımla değiştirir).
"""


def o(t, k, r, ar=None):
    x = {'t': t, 'k': k, 'r': r}
    if ar: x['ar'] = ar
    return x


def kayit(id, tur, ad, ar, insanda, okumalar=(), b=None, hikmet=None, soru=None, bul=None, iliski=(), roller=(), not_=None, alinti=()):
    x = {'id': id, 'tur': tur, 'ad': ad, 'ar': ar, 'insanda': insanda, 'okumalar': list(okumalar)}
    if b: x['b'] = b
    if hikmet: x['hikmet'] = hikmet
    if soru: x['soru'] = soru
    if bul: x['bul'] = bul
    if iliski: x['iliski'] = list(iliski)
    if roller: x['roller'] = [{'id': r[0], 'insanda': r[1]} if isinstance(r, tuple) else r for r in roller]
    if not_: x['not'] = not_
    if alinti: x['alinti'] = list(alinti)
    return x
