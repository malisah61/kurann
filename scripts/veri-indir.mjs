// Kur'an verisini indirip data/ klasörüne yazar. GitHub Actions'ta çalışır: node scripts/veri-indir.mjs
//
// 1. aşama (anahtarsız): quran.com API v4 — Arapça metin, İngilizce kelime meali, okunuş,
//    Elmalılı Hamdi Yazır ve Diyanet mealleri.
// 2. aşama (ACIKKURAN_KEY varsa): Açık Kuran API v1 — Türkçe kelime meali, kökler ve kök manaları,
//    diğer Türkçe mealler. Günlük 10.000 / dakikada 60 istek sınırı olduğu için yavaş ilerler;
//    yarıda kalırsa sonraki çalıştırmada kaldığı yerden devam eder.
import { mkdir, writeFile, readFile, access } from 'node:fs/promises';
import path from 'node:path';

const KOK = path.resolve('data');
const QC = 'https://api.quran.com/api/v4';
const AK = 'https://api.acikkuran.com/v1';
const AK_ANAHTAR = process.env.ACIKKURAN_KEY || '';
const BASLANGIC = Date.now();
const SURE_SINIRI_DK = Number(process.env.SURE_SINIRI_DK || 320); // iş zaman aşımından önce durup kaydetmek için

const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
const varMi = async (f) => { try { await access(f); return true; } catch { return false; } };
const oku = async (f, v) => { try { return JSON.parse(await readFile(f, 'utf8')); } catch { return v; } };
const yaz = async (f, v) => { await mkdir(path.dirname(f), { recursive: true }); await writeFile(f, JSON.stringify(v)); };
const etiketsiz = (s) => String(s || '').replace(/<sup[^>]*>.*?<\/sup>/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const sureDoldu = () => (Date.now() - BASLANGIC) / 60000 > SURE_SINIRI_DK;

class GunlukSinir extends Error {}

async function getir(url, { headers = {}, aralik = 0 } = {}, deneme = 0) {
  if (aralik) await bekle(aralik);
  let r;
  try {
    r = await fetch(url, { headers: { Accept: 'application/json', 'User-Agent': 'kurann-veri-indirici (github.com/malisah61/kurann)', ...headers } });
  } catch (e) {
    if (deneme >= 5) { console.error('AĞ HATASI', url, e.message); return null; }
    await bekle(2000 * 2 ** deneme); return getir(url, { headers, aralik }, deneme + 1);
  }
  if (r.status === 429) {
    const sonra = Number(r.headers.get('retry-after') || 60);
    if (sonra > 900) throw new GunlukSinir(`Günlük sınır doldu (${sonra} sn sonra açılacak)`);
    console.warn(`429 — ${sonra} sn bekleniyor`);
    await bekle(sonra * 1000 + 500); return getir(url, { headers, aralik }, deneme);
  }
  if (r.status >= 500) {
    if (deneme >= 5) { console.error('SUNUCU HATASI', r.status, url); return null; }
    await bekle(2000 * 2 ** deneme); return getir(url, { headers, aralik }, deneme + 1);
  }
  if (!r.ok) { console.warn('HTTP', r.status, url, (await r.text()).slice(0, 200)); return null; }
  return r.json();
}

/* ---------------- 1. aşama: quran.com ---------------- */
const MEAL_QC = [{ id: 'qc52', qc: 52, ad: 'Elmalılı Hamdi Yazır' }, { id: 'qc77', qc: 77, ad: 'Diyanet İşleri' }];

async function asama1() {
  const sureListeF = path.join(KOK, 'sureler.json');
  if (!(await varMi(sureListeF))) {
    const tr = await getir(`${QC}/chapters?language=tr`);
    if (!tr) throw new Error('quran.com sure listesi alınamadı');
    await yaz(sureListeF, tr.chapters.map((c) => ({
      id: c.id, ad: c.name_simple, arapca: c.name_arabic, anlam: c.translated_name?.name || '',
      ayet: c.verses_count, sayfa: c.pages?.[0] || null, inis: c.revelation_place,
      ses: `https://download.quranicaudio.com/qdc/mishari_al_afasy/murattal/${c.id}.mp3`,
    })));
    console.log('Sure listesi yazıldı');
  }
  const sureler = await oku(sureListeF, []);
  const yazarF = path.join(KOK, 'yazarlar.json');
  const yazarlar = await oku(yazarF, []);
  for (const m of MEAL_QC) if (!yazarlar.some((y) => y.id === m.id)) yazarlar.push({ id: m.id, ad: m.ad, kaynak: 'quran.com' });
  await yaz(yazarF, yazarlar);

  for (const s of sureler) {
    const f = path.join(KOK, 'sure', s.id + '.json');
    const mf = path.join(KOK, 'meal', s.id + '.json');
    const mevcutMeal = await oku(mf, {});
    if ((await varMi(f)) && MEAL_QC.every((m) => mevcutMeal[m.id])) continue;
    const ayetler = [];
    for (let sayfa = 1; ; sayfa++) {
      const d = await getir(`${QC}/verses/by_chapter/${s.id}?language=en&words=true&word_fields=text_uthmani&fields=text_uthmani&translations=${MEAL_QC.map((m) => m.qc).join(',')}&per_page=50&page=${sayfa}`, { aralik: 150 });
      if (!d) throw new Error('quran.com ayetleri alınamadı: sure ' + s.id);
      ayetler.push(...d.verses);
      if (!d.pagination?.next_page) break;
    }
    const sureVeri = {
      id: s.id,
      ayetler: ayetler.map((v) => {
        const kel = (v.words || []).filter((w) => w.char_type_name === 'word');
        return {
          n: v.verse_number, ar: v.text_uthmani, sayfa: v.page_number, cuz: v.juz_number,
          okunus: kel.map((w) => w.transliteration?.text || '').join(' '),
          kelimeler: kel.map((w) => ({ a: w.text_uthmani, o: w.transliteration?.text || '', t: '', e: w.translation?.text || '', r: null })),
        };
      }),
    };
    const eski = await oku(f, null);
    if (eski?.ayetler?.length === sureVeri.ayetler.length) {
      // Açık Kuran ile zenginleştirilmiş ayetleri koru
      sureVeri.ayetler = sureVeri.ayetler.map((a, i) => (eski.ayetler[i].ak ? eski.ayetler[i] : a));
    }
    await yaz(f, sureVeri);
    for (const m of MEAL_QC) {
      mevcutMeal[m.id] = ayetler.map((v) => ({ t: etiketsiz((v.translations || []).find((t) => t.resource_id === m.qc)?.text), d: [] }));
    }
    await yaz(mf, mevcutMeal);
    console.log(`[quran.com] Sure ${s.id} ${s.ad}: ${ayetler.length} ayet`);
  }
}

/* ---------------- 2. aşama: Açık Kuran (anahtarlı) ---------------- */
const akGetir = async (yol) => {
  const d = await getir(AK + yol, { headers: { Authorization: `Bearer ${AK_ANAHTAR}` }, aralik: 1100 });
  return d ? d.data : null;
};
const ilk = (o, ...anahtarlar) => { for (const k of anahtarlar) if (o && o[k] != null && o[k] !== '') return o[k]; return null; };

async function asama2() {
  if (!AK_ANAHTAR) { console.log('ACIKKURAN_KEY yok — Türkçe kelime meali ve kökler atlandı.'); return; }
  const durumF = path.join(KOK, 'ak-durum.json');
  const durum = await oku(durumF, { kelimeler: false, kokler: false, mealler: {} });
  const sureler = await oku(path.join(KOK, 'sureler.json'), []);

  // 0) Ayetlerin Türkçe okunuşu (Latin harfleriyle) — sure başına tek istek
  let okOrnek = false;
  for (const s of sureler) {
    const f = path.join(KOK, 'sure', s.id + '.json');
    const sv = await oku(f, null); if (!sv || !sv.ayetler.length || sv.ayetler.every((a) => a.okt)) continue;
    if (sureDoldu()) throw new GunlukSinir('Süre doldu');
    const d = await akGetir(`/surahs/${s.id}?author=14`);
    const ayetler = d?.verses || [];
    if (!okOrnek && ayetler[0]) { console.log('Açık Kuran ayet örneği:', JSON.stringify(ayetler[0]).slice(0, 600)); okOrnek = true; }
    if (!ayetler.length) continue;
    const harita = new Map(ayetler.map((v) => [v.verse_number, v]));
    for (const a of sv.ayetler) {
      const v = harita.get(a.n);
      const ok = v && (v.transcription || v.transcription_tr);
      if (ok) a.okt = ok;
    }
    await yaz(f, sv);
    console.log(`[Açık Kuran] Sure ${s.id} okunuşu tamam`);
  }

  // a) Türkçe kelime meali + kök
  if (!durum.kelimeler) {
    let ornekYazildi = false;
    for (const s of sureler) {
      const f = path.join(KOK, 'sure', s.id + '.json');
      const sv = await oku(f, null); if (!sv) continue;
      let degisti = false;
      for (const a of sv.ayetler) {
        if (a.ak) continue;
        if (sureDoldu()) { if (degisti) await yaz(f, sv); throw new GunlukSinir('Süre doldu'); }
        let d;
        try { d = await akGetir(`/surahs/${s.id}/verses/${a.n}/words`); }
        catch (e) { if (degisti) await yaz(f, sv); throw e; }
        if (!ornekYazildi) { console.log('Açık Kuran kelime örneği:', JSON.stringify(d).slice(0, 700)); ornekYazildi = true; }
        if (!Array.isArray(d)) { console.warn('Kelime verisi yok', s.id, a.n); continue; }
        const parca = [...d].sort((x, y) => (ilk(x, 'sort_number', 'order', 'position') || 0) - (ilk(y, 'sort_number', 'order', 'position') || 0)).map((p) => ({
          a: ilk(p, 'arabic', 'text') || '',
          o: ilk(p, 'transcription_tr', 'transcription') || '',
          t: ilk(p, 'translation_tr', 'turkish', 'translation') || '',
          e: ilk(p, 'translation_en', 'english') || '',
          r: p.root ? ilk(p.root, 'latin', 'id') : null,
          ra: p.root ? ilk(p.root, 'arabic') : null,
        }));
        if (parca.length === a.kelimeler.length) {
          a.kelimeler = a.kelimeler.map((w, i) => ({ ...w, o: parca[i].o || w.o, t: parca[i].t, e: w.e || parca[i].e, r: parca[i].r, ra: parca[i].ra }));
        } else if (parca.length) {
          a.kelimeler = parca;
        }
        a.ak = true; degisti = true;
      }
      if (degisti) { await yaz(f, sv); console.log(`[Açık Kuran] Sure ${s.id} kelimeleri tamam`); }
    }
    durum.kelimeler = true; await yaz(durumF, durum);
  }

  // b) Kökler (latin anahtarıyla)
  const kokF = path.join(KOK, 'kokler.json');
  const kokler = await oku(kokF, {});
  const yerler = new Map();
  for (const s of sureler) {
    const sv = await oku(path.join(KOK, 'sure', s.id + '.json'), null); if (!sv) continue;
    for (const a of sv.ayetler) for (const w of a.kelimeler) if (w.r) {
      if (!yerler.has(w.r)) yerler.set(w.r, { set: new Set(), ar: w.ra });
      yerler.get(w.r).set.add(`${s.id}:${a.n}`);
    }
  }
  try {
    let ornek = false;
    for (const [latin, y] of yerler) {
      if (!kokler[latin] || kokler[latin].anlam === undefined) {
        if (sureDoldu()) throw new GunlukSinir('Süre doldu');
        const d = await akGetir(`/roots/${encodeURIComponent(latin)}`);
        if (!ornek) { console.log('Açık Kuran kök örneği:', JSON.stringify(d).slice(0, 700)); ornek = true; }
        kokler[latin] = {
          latin, ar: ilk(d, 'arabic') || y.ar || '', okunus: ilk(d, 'transcription') || '',
          anlam: ilk(d, 'mean', 'meaning', 'mean_tr') || '', anlam_en: ilk(d, 'mean_en', 'meaning_en') || '',
          turevler: (ilk(d, 'diffs', 'derivatives') || []).map((x) => ({ k: ilk(x, 'diff', 'arabic', 'text'), n: ilk(x, 'count') || 0 })),
        };
      }
      kokler[latin].yer = [...y.set];
    }
    durum.kokler = true;
  } finally {
    await yaz(kokF, kokler); await yaz(durumF, durum);
  }

  // c) Diğer Türkçe mealler
  const yazarF = path.join(KOK, 'yazarlar.json');
  const yazarlar = await oku(yazarF, []);
  const ak = (await akGetir('/authors')) || [];
  const tr = ak.filter((y) => String(y.language || '').toLowerCase().startsWith('tr'));
  for (const y of tr) {
    const id = 'ak' + y.id;
    if (!yazarlar.some((x) => x.id === id)) yazarlar.push({ id, ad: y.name, aciklama: y.description || '', kaynak: 'Açık Kuran' });
  }
  await yaz(yazarF, yazarlar);
  for (const y of tr) {
    const id = 'ak' + y.id;
    if (durum.mealler[id]) continue;
    for (const s of sureler) {
      const mf = path.join(KOK, 'meal', s.id + '.json');
      const m = await oku(mf, {});
      if (m[id]) continue;
      if (sureDoldu()) { await yaz(durumF, durum); throw new GunlukSinir('Süre doldu'); }
      const d = await akGetir(`/surahs/${s.id}?author=${y.id}`);
      const ayetler = d?.verses || [];
      if (!ayetler.length) continue;
      m[id] = ayetler.map((v) => ({ t: v.translation?.text || '', d: (v.translation?.footnotes || []).map((f) => f.text).filter(Boolean) }));
      await yaz(mf, m);
    }
    durum.mealler[id] = true; await yaz(durumF, durum);
    console.log(`[Açık Kuran] Meal tamam: ${y.name}`);
  }
}

/* ---------------- İmlâî (Türkiye mushafı) yazım ---------------- */
async function imla() {
  const sureler = await oku(path.join(KOK, 'sureler.json'), []);
  for (const s of sureler) {
    const f = path.join(KOK, 'sure', s.id + '.json');
    const sv = await oku(f, null);
    if (!sv || sv.imla) continue;
    const ayetler = [];
    for (let sayfa = 1; ; sayfa++) {
      const d = await getir(`${QC}/verses/by_chapter/${s.id}?words=true&word_fields=text_imlaei&fields=text_imlaei&per_page=50&page=${sayfa}`, { aralik: 150 });
      if (!d) throw new Error('quran.com imlâî metin alınamadı: sure ' + s.id);
      ayetler.push(...d.verses);
      if (!d.pagination?.next_page) break;
    }
    let uyumsuz = 0;
    sv.ayetler.forEach((a, i) => {
      const v = ayetler[i]; if (!v) return;
      a.ai = v.text_imlaei;
      const kel = (v.words || []).filter((w) => w.char_type_name === 'word');
      if (kel.length === a.kelimeler.length) a.kelimeler.forEach((w, j) => { w.ai = kel[j].text_imlaei; });
      else uyumsuz++;
    });
    sv.imla = true;
    await yaz(f, sv);
    console.log(`[imlâî] Sure ${s.id}${uyumsuz ? ` (${uyumsuz} ayette kelime sayısı farklı)` : ''}`);
  }
}

async function main() {
  await asama1();
  await imla();
  try { await asama2(); }
  catch (e) { if (e instanceof GunlukSinir) console.log('Durdu:', e.message, '— sonraki çalıştırmada devam edecek.'); else throw e; }
  await yaz(path.join(KOK, 'surum.json'), { tarih: new Date().toISOString(), acikkuran: !!AK_ANAHTAR });
  console.log('Bitti.');
}
main().catch((e) => { console.error(e); process.exit(1); });
