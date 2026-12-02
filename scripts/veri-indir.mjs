// Kur'an verisini Açık Kuran API'den (CC BY-NC-SA 4.0) indirip data/ klasörüne yazar.
// GitHub Actions'ta çalışır: node scripts/veri-indir.mjs
// Önceden indirilmiş dosyaları atlar; yarıda kalırsa tekrar çalıştırmak kaldığı yerden devam eder.
import { mkdir, writeFile, readFile, access } from 'node:fs/promises';
import path from 'node:path';

const API = 'https://api.acikkuran.com';
const KOK = path.resolve('data');
const ESZAMANLI = Number(process.env.ESZAMANLI || 6);

const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
const varMi = async (f) => { try { await access(f); return true; } catch { return false; } };

const BASLIK = {
  'User-Agent': 'kurann-veri-indirici (github.com/malisah61/kurann)',
  Accept: 'application/json',
};
let ilkHata = true;
async function getir(yol, deneme = 0) {
  try {
    const r = await fetch(API + yol, { headers: BASLIK });
    if (!r.ok && ilkHata) {
      ilkHata = false;
      const govde = (await r.clone().text()).slice(0, 600);
      console.error(`TANI: ${yol} -> HTTP ${r.status}\nBaşlıklar: ${JSON.stringify(Object.fromEntries(r.headers))}\nGövde: ${govde}`);
    }
    if (r.status === 429 || r.status >= 500) throw new Error('HTTP ' + r.status);
    if (!r.ok) { console.warn('Atlandı', yol, r.status); return null; }
    return (await r.json()).data;
  } catch (e) {
    if (deneme === 0) console.error('AĞ/HTTP HATASI', yol, e.message, e.cause?.code || '');
    if (deneme >= 6) { console.error('BAŞARISIZ', yol, e.message); return null; }
    await bekle(1000 * 2 ** deneme);
    return getir(yol, deneme + 1);
  }
}

async function havuz(isler, n, fn) {
  const sonuc = new Array(isler.length);
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < isler.length) { const k = i++; sonuc[k] = await fn(isler[k], k); }
  }));
  return sonuc;
}

const yaz = async (dosya, veri) => {
  await mkdir(path.dirname(dosya), { recursive: true });
  await writeFile(dosya, JSON.stringify(veri));
};

async function main() {
  console.log('Sure listesi...');
  const sureler = await getir('/surahs');
  if (!sureler) throw new Error('Sure listesi alınamadı');
  await yaz(path.join(KOK, 'sureler.json'), sureler.map((s) => ({
    id: s.id, ad: s.name, arapca: s.name_original, anlam: s.name_translation_tr,
    ayet: s.verse_count, sayfa: s.page_number, ses: s.audio?.mp3 || null,
  })));

  console.log('Yazarlar...');
  const yazarlar = (await getir('/authors')) || [];
  const tr = yazarlar.filter((y) => (y.language || '').toLowerCase().startsWith('tr'));
  await yaz(path.join(KOK, 'yazarlar.json'), tr.map((y) => ({ id: y.id, ad: y.name, aciklama: y.description || '' })));
  const elmalili = tr.find((y) => /elmal/i.test(y.name)) || tr[0];
  console.log('Türkçe meal sayısı:', tr.length, '— varsayılan:', elmalili?.name);

  const kokYerleri = new Map(); // kökId -> Set("s:a")
  const kokBilgi = new Map();   // kökId -> {latin, arabic}

  for (const s of sureler) {
    const sureDosya = path.join(KOK, 'sure', s.id + '.json');
    let sureVeri;
    if (await varMi(sureDosya)) {
      sureVeri = JSON.parse(await readFile(sureDosya, 'utf8'));
    } else {
      const temel = await getir(`/surah/${s.id}?author=${elmalili?.id ?? ''}`);
      if (!temel) continue;
      const ayetler = temel.verses || [];
      const parcalar = await havuz(ayetler, ESZAMANLI, (a) => getir(`/surah/${s.id}/verse/${a.verse_number}/verseparts`));
      sureVeri = {
        id: s.id,
        besmele: temel.zero ? { ar: temel.zero.verse, okunus: temel.zero.transcription } : null,
        ayetler: ayetler.map((a, k) => ({
          n: a.verse_number, ar: a.verse, okunus: a.transcription, sayfa: a.page, cuz: a.juz_number,
          kelimeler: (parcalar[k] || []).sort((x, y) => x.sort_number - y.sort_number).map((p) => ({
            a: p.arabic, o: p.transcription_tr, t: p.translation_tr, e: p.translation_en,
            r: p.root ? p.root.id : null, rl: p.root?.latin || null, ra: p.root?.arabic || null,
          })),
        })),
      };
      if (parcalar.some((p) => p === null)) {
        console.warn(`Sure ${s.id}: bazı ayetlerin kelimeleri alınamadı, dosya yazılmadı (sonraki çalıştırmada tekrar denenecek)`);
      } else {
        await yaz(sureDosya, sureVeri);
        console.log(`Sure ${s.id} (${s.name}) kelimeler tamam`);
      }
    }
    for (const a of sureVeri.ayetler) for (const w of a.kelimeler) if (w.r) {
      if (!kokYerleri.has(w.r)) kokYerleri.set(w.r, new Set());
      kokYerleri.get(w.r).add(`${s.id}:${a.n}`);
      kokBilgi.set(w.r, { latin: w.rl, arabic: w.ra });
    }

    const mealDosya = path.join(KOK, 'meal', s.id + '.json');
    if (!(await varMi(mealDosya))) {
      const mealler = {};
      await havuz(tr, ESZAMANLI, async (y) => {
        const d = await getir(`/surah/${s.id}?author=${y.id}`);
        if (d?.verses) mealler[y.id] = d.verses.map((v) => ({
          t: v.translation?.text || '',
          d: (v.translation?.footnotes || []).map((f) => f.text).filter(Boolean),
        }));
      });
      await yaz(mealDosya, mealler);
      console.log(`Sure ${s.id} mealler tamam (${Object.keys(mealler).length})`);
    }
  }

  console.log('Kökler...', kokYerleri.size);
  const kokDosya = path.join(KOK, 'kokler.json');
  const eski = (await varMi(kokDosya)) ? JSON.parse(await readFile(kokDosya, 'utf8')) : {};
  const ids = [...kokYerleri.keys()];
  await havuz(ids, ESZAMANLI, async (id) => {
    if (eski[id]?.anlam !== undefined) { eski[id].yer = [...kokYerleri.get(id)]; return; }
    const d = await getir(`/root/${id}`);
    const b = kokBilgi.get(id);
    eski[id] = {
      latin: d?.latin || b.latin, ar: d?.arabic || b.arabic, okunus: d?.transcription || '',
      anlam: d?.mean || '', anlam_en: d?.mean_en || '',
      turevler: (d?.diffs || []).map((x) => ({ k: x.diff, n: x.count })),
      yer: [...kokYerleri.get(id)],
    };
  });
  await yaz(kokDosya, eski);
  await yaz(path.join(KOK, 'surum.json'), { tarih: new Date().toISOString(), kaynak: 'api.acikkuran.com (CC BY-NC-SA 4.0)' });
  console.log('Bitti.');
}

main().catch((e) => { console.error(e); process.exit(1); });
