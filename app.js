/* Kur'an — Kelime, Mana, İşaret
 * Veriler: Açık Kuran (api.acikkuran.com, CC BY-NC-SA 4.0) — Arapça metin, kelime mealleri, kökler, Türkçe mealler.
 * Tefsirler: spa5k/tafsir_api (altafsir.com ve quran.com kaynaklı) — her yorumun kaynağı ekranda yazılır.
 */
'use strict';

const API = 'https://api.acikkuran.com';
const TEFSIR_CDN = 'https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir';

const TASAVVUFI = [
  { slug: 'en-al-qushairi-tafsir', ad: "Kuşeyrî — Letâifü'l-İşârât", dil: 'en',
    not: "Abdülkerîm el-Kuşeyrî (ö. 1072). İşârî (tasavvufî) tefsirin temel eserlerinden. İngilizce tercümesi altafsir.com'dan." },
  { slug: 'en-tafsir-al-tustari', ad: "Sehl et-Tüsterî — Tefsîrü'l-Kur'âni'l-Azîm", dil: 'en',
    not: "Sehl b. Abdullah et-Tüsterî (ö. 896). Günümüze ulaşan en eski sûfî tefsir; her ayeti şerh etmez." },
  { slug: 'en-kashani-tafsir', ad: "Abdürrezzâk el-Kâşânî — Te'vîlâtü'l-Kur'ân", dil: 'en',
    not: "Kâşânî (ö. 1330), İbn Arabî ekolü. Bazı baskılarda yanlışlıkla İbn Arabî'ye nispet edilir." },
  { slug: 'en-kashf-al-asrar-tafsir', ad: "Meybüdî — Keşfü'l-Esrâr", dil: 'en',
    not: "Reşîdüddîn Meybüdî (XII. yy). Abdullah-ı Ensârî'nin işârî yorumlarını aktarır; tercüme kısmîdir." },
  { slug: 'tafsir-al-alusi', ad: "Âlûsî — Rûhu'l-Meânî", dil: 'ar',
    not: "Şihâbüddîn el-Âlûsî (ö. 1854). Zâhirî tefsirin yanında işârî yorumlara da yer verir. Arapça asıl metin." },
];
const TEFSIRLER = [
  { slug: 'turkish-mokhtasar', ad: "el-Muhtasar fî Tefsîri'l-Kur'ân", dil: 'tr', not: 'Tefsir Araştırmaları Merkezi — kısa, Türkçe.' },
  { slug: 'tr-tafsir-ibne-kathir', ad: 'İbn Kesîr Tefsiri', dil: 'tr', not: 'İbn Kesîr (ö. 1373) — rivayet tefsiri, Türkçe.' },
  { slug: 'turkish-tafsir-as-saadi-turkish', ad: "Sa'dî Tefsiri", dil: 'tr', not: "Abdurrahman es-Sa'dî (ö. 1956), Türkçe." },
];

/* ---------- yardımcılar ---------- */
const $ = (s, el = document) => el.querySelector(s);
const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const depo = {
  al(k, v) { try { const x = localStorage.getItem('kurann.' + k); return x == null ? v : JSON.parse(x); } catch { return v; } },
  koy(k, v) { try { localStorage.setItem('kurann.' + k, JSON.stringify(v)); } catch {} },
};
const ayar = Object.assign({ meal: null, boyut: 30, kt: true, ko: false, okunus: false, tema: 'acik' }, depo.al('ayar', {}));
const ayarKaydet = () => { depo.koy('ayar', ayar); uygulaAyar(); };
let yerImleri = depo.al('yerimleri', []);

function bildir(m) {
  const b = $('#bildirim'); b.textContent = m; b.hidden = false;
  clearTimeout(bildir.t); bildir.t = setTimeout(() => (b.hidden = true), 2200);
}
const trKucuk = (s) => String(s || '').toLocaleLowerCase('tr');

async function json(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(r.status + ' ' + url);
  return r.json();
}
async function api(yol) { return (await json(API + yol)).data; }
async function havuz(isler, n, fn) {
  const out = new Array(isler.length); let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < isler.length) { const k = i++; out[k] = await fn(isler[k], k); } }));
  return out;
}

/* ---------- veri katmanı: önce yerel data/, yoksa canlı API ---------- */
const onbellek = new Map();
const hafiza = (k, fn) => { if (!onbellek.has(k)) onbellek.set(k, fn().catch((e) => { onbellek.delete(k); throw e; })); return onbellek.get(k); };

const veri = {
  sureler: () => hafiza('sureler', async () => {
    try { return await json('data/sureler.json'); } catch {}
    const d = await api('/surahs');
    return d.map((s) => ({ id: s.id, ad: s.name, arapca: s.name_original, anlam: s.name_translation_tr, ayet: s.verse_count, sayfa: s.page_number, ses: s.audio?.mp3 || null }));
  }),
  yazarlar: () => hafiza('yazarlar', async () => {
    try { return await json('data/yazarlar.json'); } catch {}
    const d = await api('/authors');
    return d.filter((y) => (y.language || '').toLowerCase().startsWith('tr')).map((y) => ({ id: y.id, ad: y.name, aciklama: y.description || '' }));
  }),
  async varsayilanMeal() {
    const y = await veri.yazarlar();
    if (ayar.meal && y.some((x) => x.id === ayar.meal)) return ayar.meal;
    return (y.find((x) => /elmal/i.test(x.ad)) || y[0] || {}).id;
  },
  sure: (n) => hafiza('sure' + n, async () => {
    try { return await json(`data/sure/${n}.json`); } catch {}
    const mealId = await veri.varsayilanMeal();
    const t = await api(`/surah/${n}?author=${mealId}`);
    const parcalar = await havuz(t.verses, 6, (a) => api(`/surah/${n}/verse/${a.verse_number}/verseparts`).catch(() => []));
    return {
      id: n, canli: true,
      besmele: t.zero ? { ar: t.zero.verse, okunus: t.zero.transcription } : null,
      ayetler: t.verses.map((a, k) => ({
        n: a.verse_number, ar: a.verse, okunus: a.transcription, sayfa: a.page, cuz: a.juz_number,
        kelimeler: (parcalar[k] || []).sort((x, y) => x.sort_number - y.sort_number).map((p) => ({
          a: p.arabic, o: p.transcription_tr, t: p.translation_tr, e: p.translation_en,
          r: p.root ? p.root.id : null, rl: p.root?.latin || null, ra: p.root?.arabic || null,
        })),
      })),
    };
  }),
  mealler: (n) => hafiza('meal' + n, async () => {
    try { return await json(`data/meal/${n}.json`); } catch {}
    return {};
  }),
  async meal(n, yazarId) {
    const m = await veri.mealler(n);
    if (m[yazarId]) return m[yazarId];
    const d = await api(`/surah/${n}?author=${yazarId}`);
    m[yazarId] = d.verses.map((v) => ({ t: v.translation?.text || '', d: (v.translation?.footnotes || []).map((f) => f.text).filter(Boolean) }));
    return m[yazarId];
  },
  kokler: () => hafiza('kokler', async () => { try { return await json('data/kokler.json'); } catch { return {}; } }),
  async kok(id, latin) {
    const t = await veri.kokler();
    if (t[id]) return t[id];
    const d = await api(`/root/${id}`).catch(() => (latin ? api(`/root/latin/${encodeURIComponent(latin)}`) : null));
    if (!d) return null;
    return (t[id] = { latin: d.latin, ar: d.arabic, okunus: d.transcription, anlam: d.mean || '', anlam_en: d.mean_en || '', turevler: (d.diffs || []).map((x) => ({ k: x.diff, n: x.count })), yer: null });
  },
  tefsir: (slug, s, a) => hafiza(`t:${slug}:${s}:${a}`, async () => {
    const d = await json(`${TEFSIR_CDN}/${slug}/${s}/${a}.json`);
    return d.text || '';
  }),
};

/* ---------- ayarlar ---------- */
function uygulaAyar() {
  document.documentElement.dataset.tema = ayar.tema;
  document.documentElement.style.setProperty('--ar-boyut', ayar.boyut + 'px');
  document.body.classList.toggle('gizle-kt', !ayar.kt);
  document.body.classList.toggle('gizle-ko', !ayar.ko);
}

/* ---------- panel ---------- */
function panelAc(html) {
  $('#panelIcerik').innerHTML = html;
  $('#panel').hidden = false; $('#perde').hidden = false;
  $('#panelIcerik').scrollTop = 0;
}
function panelKapat() {
  $('#panel').hidden = true; $('#perde').hidden = true;
  document.querySelectorAll('.k.secili').forEach((e) => e.classList.remove('secili'));
}
$('#panelKapat').onclick = panelKapat;
$('#perde').onclick = panelKapat;
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') panelKapat(); });
document.addEventListener('backbutton', (e) => {
  if (!$('#panel').hidden) { panelKapat(); return; }
  if (location.hash && location.hash !== '#/') history.back(); else if (navigator.app) navigator.app.exitApp();
}, false);

/* ---------- yönlendirme ---------- */
function git(hash) { if (location.hash === hash) yonlendir(); else location.hash = hash; }
window.addEventListener('hashchange', yonlendir);
$('#btnGeri').onclick = () => git('#/');
$('#btnAra').onclick = aramaAc;
$('#btnAyar').onclick = ayarAc;

async function yonlendir() {
  panelKapat();
  const p = location.hash.replace(/^#\/?/, '').split('/');
  if (p[0] === 's' && +p[1] >= 1 && +p[1] <= 114) return sureGoster(+p[1], +p[2] || null);
  return listeGoster();
}

/* ---------- sure listesi ---------- */
async function listeGoster() {
  $('#baslik').textContent = "Kur'an-ı Kerîm";
  const ana = $('#ana');
  ana.innerHTML = '<div class="yukleniyor">Yükleniyor…</div>';
  let sureler;
  try { sureler = await veri.sureler(); } catch (e) { return hataGoster(e); }
  const son = depo.al('son', null);
  const sonSure = son && sureler.find((s) => s.id === son.s);
  ana.innerHTML = `
    <input class="arama-kutu" id="sureFiltre" placeholder="Sure ara… (ör. Yâsîn, 36 veya 2:255)" autocomplete="off">
    ${sonSure ? `<div class="devam" id="devam"><div style="font-size:26px">▸</div><div><small>Kaldığın yerden devam et</small><b>${h(sonSure.ad)} — ${son.a}. ayet</b></div></div>` : ''}
    ${yerImleri.length ? `<div class="bolum-baslik">Yer imleri</div><div class="yerler">${yerImleri.map((y) => `<button class="hap" data-git="${y}">${h(sureAdi(sureler, y))}</button>`).join('')}</div>` : ''}
    <div class="bolum-baslik">Sureler</div>
    <div class="sure-liste" id="sureListe"></div>
    <p class="dipbilgi">Kelime mealleri, kökler ve Türkçe mealler: <a href="https://acikkuran.com" target="_blank" rel="noopener">Açık Kuran</a> (CC BY-NC-SA 4.0).<br>
    Tasavvufî ve klasik tefsirler: altafsir.com / quran.com metinleri (<a href="https://github.com/spa5k/tafsir_api" target="_blank" rel="noopener">tafsir_api</a>). Her yorumun eseri ve müellifi yanında yazılır.</p>`;
  const liste = $('#sureListe');
  const ciz = (f) => {
    const q = trKucuk(f).trim();
    const uygun = sureler.filter((s) => !q || String(s.id) === q || trKucuk(s.ad).includes(q) || trKucuk(s.anlam).includes(q) || (s.arapca || '').includes(f.trim()));
    liste.innerHTML = uygun.map((s) => `
      <button class="sure-satir" data-git="${s.id}:1">
        <div class="sure-no"><span>${s.id}</span></div>
        <div class="sure-bilgi"><b>${h(s.ad)}</b><small>${h(s.anlam || '')} · ${s.ayet} ayet</small></div>
        <div class="sure-ar">${h(s.arapca || '')}</div>
      </button>`).join('');
  };
  ciz('');
  $('#sureFiltre').addEventListener('input', (e) => ciz(e.target.value));
  $('#sureFiltre').addEventListener('keydown', (e) => {
    const m = e.target.value.trim().match(/^(\d{1,3})\s*[:.\/ ]\s*(\d{1,3})$/);
    if (e.key === 'Enter' && m) git(`#/s/${m[1]}/${m[2]}`);
  });
  if ($('#devam')) $('#devam').onclick = () => git(`#/s/${son.s}/${son.a}`);
  ana.onclick = (e) => { const b = e.target.closest('[data-git]'); if (b) { const [s, a] = b.dataset.git.split(':'); git(`#/s/${s}/${a}`); } };
}
const sureAdi = (sureler, ref) => { const [s, a] = ref.split(':'); const x = sureler.find((y) => y.id === +s); return `${x ? x.ad : s} ${a}`; };

function hataGoster(e) {
  $('#ana').innerHTML = `<div class="hata"><b>Veri yüklenemedi.</b><br>İnternet bağlantınızı kontrol edin. Uygulama ilk kurulumda verileri GitHub Actions ile indirir; bu işlem bitmediyse birkaç dakika sonra tekrar deneyin.<br><small>${h(e.message || e)}</small></div>`;
}

/* ---------- okuma ---------- */
let gecerli = null; // {sure, veri, meal, mealId}
let gozlemci = null;

async function sureGoster(n, hedefAyet) {
  const ana = $('#ana');
  ana.onclick = null;
  ana.innerHTML = '<div class="yukleniyor">Sure yükleniyor…</div>';
  let sureler, sv, mealId, meal;
  try {
    [sureler, sv, mealId] = await Promise.all([veri.sureler(), veri.sure(n), veri.varsayilanMeal()]);
    meal = await veri.meal(n, mealId).catch(() => []);
  } catch (e) { return hataGoster(e); }
  const s = sureler.find((x) => x.id === n) || { id: n, ad: 'Sure ' + n };
  gecerli = { s, sv, mealId, meal };
  $('#baslik').textContent = `${n}. ${s.ad}`;

  const ayetHtml = (a, k) => {
    const m = meal[k] || {};
    const ref = `${n}:${a.n}`;
    const kel = a.kelimeler && a.kelimeler.length
      ? a.kelimeler.map((w, i) => `<span class="k" data-i="${i}" role="button" tabindex="0"><span class="ka">${h(w.a)}</span><span class="kt">${h(w.t || '')}</span><span class="ko">${h(w.o || '')}</span></span>`).join('')
      : `<span class="k"><span class="ka">${h(a.ar)}</span></span>`;
    return `<article class="ayet" id="a${a.n}" data-k="${k}">
      <div class="ayet-kelimeler">${kel}<span class="ayet-no">${a.n}</span></div>
      ${ayar.okunus ? `<div class="ayet-okunus">${h(a.okunus || '')}</div>` : ''}
      <div class="ayet-meal">${h(m.t || '')}</div>
      <div class="ayet-alt">
        <button data-is="mealler">☰ Mealler</button>
        <button data-is="tasavvuf">✦ Tasavvufî</button>
        <button data-is="tefsir">❖ Tefsir</button>
        <button data-is="yerimi" class="yer-imi ${yerImleri.includes(ref) ? 'var' : ''}">${yerImleri.includes(ref) ? '★' : '☆'}</button>
        <button data-is="kopyala">⧉</button>
      </div>
    </article>`;
  };

  ana.innerHTML = `
    <div class="sure-kapak">
      <div class="ar">${h(s.arapca || '')}</div>
      <h1>${h(s.ad)}</h1>
      <p>${h(s.anlam || '')}${s.ayet ? ` · ${s.ayet} ayet` : ''}</p>
      <div class="kapak-butonlar">
        <button class="hap ${ayar.kt ? 'aktif' : ''}" id="tKt">Kelime meali</button>
        <button class="hap ${ayar.ko ? 'aktif' : ''}" id="tKo">Kelime okunuşu</button>
        <button class="hap ${ayar.okunus ? 'aktif' : ''}" id="tOk">Ayet okunuşu</button>
        ${s.ses ? '<button class="hap" id="tSes">▶ Dinle</button>' : ''}
      </div>
      <div id="sesYeri"></div>
      ${sv.canli ? '<p class="kaynak">Bu sure canlı olarak Açık Kuran\'dan yüklendi (çevrimdışı veri henüz hazır değil).</p>' : ''}
    </div>
    ${sv.besmele && n !== 1 && n !== 9 ? `<div class="besmele">${h(sv.besmele.ar)}</div>` : ''}
    ${sv.ayetler.map(ayetHtml).join('')}
    <div class="sure-gecis">
      ${n > 1 ? `<button class="hap" id="onceki">‹ ${h((sureler[n - 2] || {}).ad || 'Önceki')}</button>` : '<span></span>'}
      ${n < 114 ? `<button class="hap" id="sonraki">${h((sureler[n] || {}).ad || 'Sonraki')} ›</button>` : ''}
    </div>`;

  $('#tKt').onclick = () => { ayar.kt = !ayar.kt; ayarKaydet(); $('#tKt').classList.toggle('aktif', ayar.kt); };
  $('#tKo').onclick = () => { ayar.ko = !ayar.ko; ayarKaydet(); $('#tKo').classList.toggle('aktif', ayar.ko); };
  $('#tOk').onclick = () => { ayar.okunus = !ayar.okunus; ayarKaydet(); sureGoster(n, sonGorunen()); };
  if ($('#tSes')) $('#tSes').onclick = () => { $('#sesYeri').innerHTML = `<audio controls autoplay src="${h(s.ses)}" style="width:100%;margin-top:10px"></audio>`; };
  if ($('#onceki')) $('#onceki').onclick = () => git(`#/s/${n - 1}/1`);
  if ($('#sonraki')) $('#sonraki').onclick = () => git(`#/s/${n + 1}/1`);

  ana.onclick = (e) => {
    const k = e.target.closest('.k[data-i]');
    const ayetEl = e.target.closest('.ayet');
    if (k && ayetEl) {
      document.querySelectorAll('.k.secili').forEach((x) => x.classList.remove('secili'));
      k.classList.add('secili');
      return kelimeAc(sv.ayetler[+ayetEl.dataset.k], +k.dataset.i);
    }
    const b = e.target.closest('[data-is]');
    if (b && ayetEl) {
      const a = sv.ayetler[+ayetEl.dataset.k];
      const is = b.dataset.is;
      if (is === 'yerimi') return yerImiDegistir(`${n}:${a.n}`, b);
      if (is === 'kopyala') return kopyala(a, meal[+ayetEl.dataset.k]);
      return ayetAc(a, is);
    }
  };
  ana.onkeydown = (e) => { if (e.key === 'Enter' && e.target.classList.contains('k')) e.target.click(); };

  if (gozlemci) gozlemci.disconnect();
  gozlemci = new IntersectionObserver((girdiler) => {
    for (const g of girdiler) if (g.isIntersecting) depo.koy('son', { s: n, a: +g.target.id.slice(1) });
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('.ayet').forEach((el) => gozlemci.observe(el));

  if (hedefAyet && hedefAyet > 1) {
    const el = document.getElementById('a' + hedefAyet);
    if (el) { el.scrollIntoView({ block: 'start' }); el.classList.add('vurgulu'); setTimeout(() => el.classList.remove('vurgulu'), 2500); }
  } else window.scrollTo(0, 0);
}
function sonGorunen() { const s = depo.al('son', null); return s && gecerli && s.s === gecerli.s.id ? s.a : null; }

function yerImiDegistir(ref, btn) {
  if (yerImleri.includes(ref)) yerImleri = yerImleri.filter((x) => x !== ref);
  else yerImleri = [ref, ...yerImleri].slice(0, 100);
  depo.koy('yerimleri', yerImleri);
  const v = yerImleri.includes(ref);
  btn.textContent = v ? '★' : '☆'; btn.classList.toggle('var', v);
  bildir(v ? 'Yer imi eklendi' : 'Yer imi kaldırıldı');
}
async function kopyala(a, m) {
  const metin = `${a.ar}\n\n${m?.t || ''}\n— ${gecerli.s.ad} ${a.n}`;
  try { await navigator.clipboard.writeText(metin); bildir('Kopyalandı'); } catch { bildir('Kopyalanamadı'); }
}

/* ---------- kelime paneli ---------- */
function manalaraBol(s) {
  if (!s) return [];
  let p = String(s).split(/\s*(?:;|\n|•|\s\d+[.)-]\s)\s*/).map((x) => x.trim()).filter(Boolean);
  if (p.length === 1 && p[0].length > 50 && p[0].includes(',')) p = p[0].split(/\s*,\s*/).filter(Boolean);
  return p;
}

async function kelimeAc(ayet, i) {
  const w = ayet.kelimeler[i];
  const n = gecerli.s.id;
  panelAc(`
    <div class="kelime-ust">
      <div class="ar">${h(w.a)}</div>
      <div class="ok">${h(w.o || '')}</div>
      <div class="anlam">${h(w.t || '—')}</div>
      ${w.e ? `<div class="en">EN: ${h(w.e)}</div>` : ''}
    </div>
    <div class="kutu"><h3>Ayet içindeki yeri</h3>
      <div style="font-family:var(--govde);line-height:1.6">${gecerli.sv.ayetler.length ? h(gecerli.s.ad) : ''} ${n}:${ayet.n} — ${i + 1}. kelime</div>
      <div style="direction:rtl;font-family:var(--ar-font);font-size:22px;line-height:2;margin-top:6px">${ayet.kelimeler.map((k, j) => j === i ? `<mark>${h(k.a)}</mark>` : h(k.a)).join(' ')}</div>
    </div>
    <div id="kokAlani">${w.r ? '<div class="yukleniyor">Kök bilgisi yükleniyor…</div>' : '<div class="kutu"><h3>Kök</h3><div class="kaynak">Bu kelime için kök kaydı yok (harf-i cer, zamir, edat ya da özel isim olabilir).</div></div>'}</div>
    <p class="kaynak"><span class="etiket">Kaynak</span> Kelime meali, okunuş ve kök: Açık Kuran (acikkuran.com), CC BY-NC-SA 4.0.</p>`);
  if (!w.r) return;
  let kok;
  try { kok = await veri.kok(w.r, w.rl); } catch { kok = null; }
  const alan = $('#kokAlani'); if (!alan) return;
  if (!kok) { alan.innerHTML = '<div class="hata">Kök bilgisi alınamadı.</div>'; return; }
  const manalar = manalaraBol(kok.anlam);
  const yerler = kok.yer || [];
  alan.innerHTML = `
    <div class="kutu">
      <h3>Kök <span class="kok-ar">${h(kok.ar || w.ra || '')}</span> <span style="font-weight:400;color:var(--soluk)">${h(kok.okunus || kok.latin || '')}</span></h3>
      ${manalar.length ? `<div style="font-size:13px;color:var(--soluk)">Kökün lügat manaları:</div><ol class="manalar">${manalar.map((m) => `<li>${h(m)}</li>`).join('')}</ol>` : '<div class="kaynak">Bu kök için mana kaydı yok.</div>'}
      ${kok.anlam_en ? `<details style="margin-top:8px"><summary class="kaynak" style="cursor:pointer">İngilizce karşılıklar</summary><div style="font-size:14px;margin-top:4px">${h(kok.anlam_en)}</div></details>` : ''}
    </div>
    ${kok.turevler && kok.turevler.length ? `<div class="kutu"><h3>Bu kökten Kur'an'daki kelimeler (${kok.turevler.reduce((t, x) => t + (x.n || 0), 0)} kez)</h3>
      <div class="cipler">${kok.turevler.map((x) => `<span class="cip">${h(x.k)}<small>×${x.n}</small></span>`).join('')}</div></div>` : ''}
    ${yerler.length ? `<div class="kutu"><h3>Geçtiği ayetler (${yerler.length})</h3>
      <div class="yerler" id="kokYerler">${yerler.slice(0, 60).map((r) => `<button data-r="${r}">${r}</button>`).join('')}${yerler.length > 60 ? `<button id="dahaYer">+${yerler.length - 60} daha</button>` : ''}</div>
      <div class="kaynak">Bir ayete dokunun; o ayete gidilir.</div></div>` : ''}`;
  const ky = $('#kokYerler');
  if (ky) ky.onclick = (e) => {
    if (e.target.id === 'dahaYer') { ky.innerHTML = yerler.map((r) => `<button data-r="${r}">${r}</button>`).join(''); return; }
    const b = e.target.closest('[data-r]'); if (!b) return;
    const [s, a] = b.dataset.r.split(':'); panelKapat(); git(`#/s/${s}/${a}`);
  };
}

/* ---------- ayet paneli: mealler / tasavvufî / tefsir ---------- */
async function ayetAc(ayet, sekme) {
  const n = gecerli.s.id;
  panelAc(`
    <div class="bolum-baslik" style="margin-top:4px">${h(gecerli.s.ad)} ${n}:${ayet.n}</div>
    <div class="ayet-panel-ar">${h(ayet.ar)}</div>
    <div class="sekmeler">
      <button class="hap" data-s="mealler">☰ Mealler</button>
      <button class="hap" data-s="tasavvuf">✦ Tasavvufî</button>
      <button class="hap" data-s="tefsir">❖ Tefsir</button>
    </div>
    <div id="sekmeIcerik"></div>`);
  const sekmeler = $('.sekmeler');
  const sec = (s) => {
    sekmeler.querySelectorAll('button').forEach((b) => b.classList.toggle('aktif', b.dataset.s === s));
    if (s === 'mealler') mealSekmesi(ayet); else tefsirSekmesi(ayet, s === 'tasavvuf' ? TASAVVUFI : TEFSIRLER, s);
  };
  sekmeler.onclick = (e) => { const b = e.target.closest('[data-s]'); if (b) sec(b.dataset.s); };
  sec(sekme);
}

async function mealSekmesi(ayet) {
  const yer = $('#sekmeIcerik');
  yer.innerHTML = '<div class="yukleniyor">Mealler yükleniyor…</div>';
  const n = gecerli.s.id;
  const k = gecerli.sv.ayetler.indexOf(ayet);
  try {
    const yazarlar = await veri.yazarlar();
    let tumu = await veri.mealler(n);
    if (!Object.keys(tumu).length) {
      const t = await api(`/surah/${n}/verse/${ayet.n}/translations`);
      tumu = {}; for (const x of t) { const ar = []; ar[k] = { t: x.text, d: (x.footnotes || []).map((f) => f.text) }; tumu[x.author.id] = ar; }
    }
    const sira = [...yazarlar].sort((a, b) => (b.id === gecerli.mealId) - (a.id === gecerli.mealId));
    if (!$('#sekmeIcerik') || $('#sekmeIcerik') !== yer) return;
    yer.innerHTML = `<p class="kaynak">Aynı ayetin farklı meallerini karşılaştırmak, kelimelerin taşıdığı farklı mana katmanlarını görmeyi sağlar.</p>` +
      sira.filter((y) => tumu[y.id] && tumu[y.id][k]).map((y) => {
        const m = tumu[y.id][k];
        return `<div class="meal-kalem"><b>${h(y.ad)}</b><p>${h(m.t)}</p>${(m.d || []).map((d) => `<div class="dipnot">※ ${h(d)}</div>`).join('')}</div>`;
      }).join('') + `<p class="kaynak"><span class="etiket">Kaynak</span> Mealler: Açık Kuran (acikkuran.com).</p>`;
  } catch (e) {
    yer.innerHTML = `<div class="hata">Mealler alınamadı. ${h(e.message)}</div>`;
  }
}

function paragraflar(html) {
  const temiz = String(html || '').replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|h\d|li|blockquote)>/gi, '\n');
  const d = new DOMParser().parseFromString(temiz, 'text/html');
  return (d.body.textContent || '').split(/\n+/).map((x) => x.replace(/\s+/g, ' ').trim()).filter(Boolean);
}

function tefsirSekmesi(ayet, liste, tur) {
  const n = gecerli.s.id;
  const yer = $('#sekmeIcerik');
  const aciklama = tur === 'tasavvuf'
    ? `<p class="kaynak"><span class="etiket uyari">Önemli</span> Aşağıdakiler klasik sûfî müfessirlerin <b>işârî</b> yorumlarıdır; ayetin zâhirî manasının yerine değil, yanında okunur. Her yorumun eseri ve müellifi belirtilmiştir. Yapay zekâ yorumu eklenmemiştir.</p>`
    : `<p class="kaynak">Klasik ve çağdaş tefsirlerden Türkçe açıklamalar.</p>`;
  yer.innerHTML = aciklama + liste.map((t, i) => `
    <details class="tefsir" data-i="${i}" ${i === 0 ? 'open' : ''}>
      <summary><b>${h(t.ad)}</b><small>${h(t.not)}</small><small>Dil: ${t.dil === 'tr' ? 'Türkçe' : t.dil === 'ar' ? 'Arapça' : 'İngilizce tercüme'}</small></summary>
      <div class="tefsir-govde"><div class="yukleniyor">Yükleniyor…</div></div>
    </details>`).join('');
  const yukle = async (det) => {
    if (det.dataset.yuklendi) return; det.dataset.yuklendi = '1';
    const t = liste[+det.dataset.i];
    const govde = $('.tefsir-govde', det);
    try {
      const metin = await veri.tefsir(t.slug, n, ayet.n);
      const p = paragraflar(metin);
      if (!p.length) { govde.innerHTML = '<div class="tefsir-metin"><p style="color:var(--soluk)">Bu eserde bu ayete ait ayrı bir yorum bulunmuyor (müfessir ayeti önceki/sonraki ayetle birlikte ele almış ya da şerh etmemiş olabilir).</p></div>'; return; }
      govde.innerHTML = `<div class="tefsir-metin" ${t.dil === 'ar' ? 'dir="rtl" lang="ar"' : ''}>${p.map((x) => `<p>${h(x)}</p>`).join('')}</div>
        ${t.dil !== 'tr' ? `<div class="tefsir-araclar"><button class="hap cevirBtn">Türkçeye çevir (makine çevirisi)</button></div><div class="ceviriYeri"></div>` : ''}
        <div class="tefsir-araclar kaynak">Kaynak: ${h(t.ad)} — ${n}:${ayet.n}</div>`;
      const cb = $('.cevirBtn', govde);
      if (cb) cb.onclick = () => cevir(p, t.dil, $('.ceviriYeri', govde), cb);
    } catch (e) {
      govde.innerHTML = `<div class="tefsir-metin"><p style="color:var(--soluk)">Bu ayet için metin alınamadı (eserde bu ayete yorum olmayabilir ya da bağlantı yok).</p></div>`;
    }
  };
  yer.querySelectorAll('details').forEach((d) => {
    if (d.open) yukle(d);
    d.addEventListener('toggle', () => d.open && yukle(d));
  });
}

async function cevir(paragraf, dil, hedef, btn) {
  btn.disabled = true; btn.textContent = 'Çevriliyor…';
  const parcalar = []; let cur = '';
  for (const p of paragraf) { if ((cur + '\n\n' + p).length > 1400 && cur) { parcalar.push(cur); cur = p; } else cur = cur ? cur + '\n\n' + p : p; }
  if (cur) parcalar.push(cur);
  try {
    const sonuc = [];
    for (const q of parcalar) {
      const r = await json(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${dil}&tl=tr&dt=t&q=${encodeURIComponent(q)}`);
      sonuc.push(r[0].map((x) => x[0]).join(''));
    }
    hedef.innerHTML = `<div class="ceviri"><span class="etiket uyari">Makine çevirisi</span> <span class="kaynak">Anlam kayabilir; esas olan yukarıdaki asıl metindir.</span>${sonuc.join('\n\n').split(/\n+/).filter(Boolean).map((x) => `<p>${h(x)}</p>`).join('')}</div>`;
    btn.remove();
  } catch {
    const link = `https://translate.google.com/?sl=${dil}&tl=tr&op=translate&text=${encodeURIComponent(paragraf.join('\n\n').slice(0, 4500))}`;
    hedef.innerHTML = `<div class="ceviri">Çeviri servisine ulaşılamadı. <a href="${h(link)}" target="_blank" rel="noopener">Google Çeviri'de aç</a></div>`;
    btn.disabled = false; btn.textContent = 'Tekrar dene';
  }
}

/* ---------- arama ---------- */
async function aramaAc() {
  panelAc(`<div class="bolum-baslik">Ara</div>
    <input class="arama-kutu" id="aramaQ" placeholder="Mealde kelime ara (ör. sabır) ya da 2:255" autocomplete="off">
    <div class="kaynak" id="aramaDurum">Seçili mealde arar. En az 3 harf yazın.</div>
    <div id="aramaSonuc"></div>`);
  const q = $('#aramaQ'); q.focus();
  let zaman, sayac = 0;
  q.oninput = () => { clearTimeout(zaman); zaman = setTimeout(() => ara(q.value, ++sayac), 350); };
  q.onkeydown = (e) => { const m = q.value.trim().match(/^(\d{1,3})\s*[:.\/ ]\s*(\d{1,3})$/); if (e.key === 'Enter' && m) { panelKapat(); git(`#/s/${m[1]}/${m[2]}`); } };
  const ara = async (deger, no) => {
    const t = trKucuk(deger).trim();
    const sonuc = $('#aramaSonuc'), durum = $('#aramaDurum');
    if (t.length < 3) { sonuc.innerHTML = ''; return; }
    const sureler = await veri.sureler();
    const mealId = await veri.varsayilanMeal();
    sonuc.innerHTML = ''; let bulunan = 0;
    for (const s of sureler) {
      if (no !== sayac) return;
      durum.textContent = `Aranıyor… ${s.id}/114`;
      let m; try { m = await veri.meal(s.id, mealId); } catch { continue; }
      m.forEach((x, k) => {
        if (bulunan >= 200 || !x || !trKucuk(x.t).includes(t)) return;
        bulunan++;
        const i = trKucuk(x.t).indexOf(t);
        const bas = Math.max(0, i - 70);
        const parca = x.t.slice(bas, i + t.length + 90);
        const j = trKucuk(parca).indexOf(t);
        const el = document.createElement('div'); el.className = 'sonuc'; el.dataset.r = `${s.id}:${k + 1}`;
        el.innerHTML = `<b>${h(s.ad)} ${k + 1}</b><p>${bas ? '…' : ''}${h(parca.slice(0, j))}<mark>${h(parca.slice(j, j + t.length))}</mark>${h(parca.slice(j + t.length))}…</p>`;
        sonuc.appendChild(el);
      });
    }
    durum.textContent = bulunan ? `${bulunan}${bulunan >= 200 ? '+' : ''} sonuç` : 'Sonuç yok';
  };
  $('#aramaSonuc').onclick = (e) => { const r = e.target.closest('[data-r]'); if (r) { const [s, a] = r.dataset.r.split(':'); panelKapat(); git(`#/s/${s}/${a}`); } };
}

/* ---------- ayarlar ---------- */
async function ayarAc() {
  let yazarlar = []; try { yazarlar = await veri.yazarlar(); } catch {}
  const mealId = yazarlar.length ? await veri.varsayilanMeal() : null;
  panelAc(`<div class="bolum-baslik">Ayarlar</div>
    <div class="ayar-satir"><span>Meal</span><select id="aMeal">${yazarlar.map((y) => `<option value="${y.id}" ${y.id === mealId ? 'selected' : ''}>${h(y.ad)}</option>`).join('')}</select></div>
    <div class="ayar-satir"><span>Arapça yazı boyutu</span><input type="range" id="aBoyut" min="22" max="48" value="${ayar.boyut}"></div>
    <div class="ayar-satir"><span>Tema</span><select id="aTema">
      <option value="acik" ${ayar.tema === 'acik' ? 'selected' : ''}>Açık</option>
      <option value="sepya" ${ayar.tema === 'sepya' ? 'selected' : ''}>Sepya</option>
      <option value="koyu" ${ayar.tema === 'koyu' ? 'selected' : ''}>Koyu</option></select></div>
    <div class="ayar-satir"><span>Çevrimdışı kullanım</span><button class="hap" id="aIndir">Tümünü indir</button></div>
    <div class="kaynak" id="aDurum"></div>
    <div class="kutu"><h3>Kaynaklar</h3><div class="kaynak" style="margin:0">
      • Arapça metin, kelime kelime meal, kökler ve kök manaları, Türkçe mealler: <b>Açık Kuran</b> — CC BY-NC-SA 4.0.<br>
      • Tasavvufî tefsirler: Kuşeyrî, Tüsterî, Kâşânî, Meybüdî (İngilizce tercümeler, altafsir.com — Royal Aal al-Bayt Institute), Âlûsî (Arapça).<br>
      • Tefsirler: el-Muhtasar, İbn Kesîr, Sa'dî (Türkçe).<br>
      • Uygulamada yapay zekâ ile üretilmiş dinî yorum yoktur; makine çevirisi yalnızca istenirse ve etiketli gösterilir.</div></div>`);
  $('#aMeal').onchange = (e) => { ayar.meal = +e.target.value; ayarKaydet(); onbellek.delete('sure' + (gecerli?.s.id)); bildir('Meal değişti'); if (gecerli) sureGoster(gecerli.s.id, sonGorunen()); };
  $('#aBoyut').oninput = (e) => { ayar.boyut = +e.target.value; ayarKaydet(); };
  $('#aTema').onchange = (e) => { ayar.tema = e.target.value; ayarKaydet(); };
  $('#aIndir').onclick = async () => {
    const d = $('#aDurum'); let ok = 0;
    for (let i = 1; i <= 114; i++) {
      d.textContent = `İndiriliyor… ${i}/114`;
      try { await Promise.all([fetch(`data/sure/${i}.json`), fetch(`data/meal/${i}.json`)]); ok++; } catch {}
    }
    try { await fetch('data/kokler.json'); } catch {}
    d.textContent = ok === 114 ? 'Tamam — Kur\'an metni, kelime mealleri ve mealler artık internetsiz açılır. (Tefsirler okundukça saklanır.)' : `${ok}/114 sure indirildi.`;
  };
}

/* ---------- başlat ---------- */
uygulaAyar();
yonlendir();
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
