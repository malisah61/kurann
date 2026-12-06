/* Kur'an — Kelime, Mana, İşaret
 * Veriler: Açık Kuran (api.acikkuran.com, CC BY-NC-SA 4.0) — Arapça metin, kelime mealleri, kökler, Türkçe mealler.
 * Tefsirler: spa5k/tafsir_api (altafsir.com ve quran.com kaynaklı) — her yorumun kaynağı ekranda yazılır.
 */
'use strict';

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
const LUGAT = [
  { slug: 'asseraj-fi-bayan-gharib-alquran', ad: "es-Sirâc fî Beyâni Garîbi'l-Kur'ân", dil: 'ar', not: "Kur'an'daki garîb (az bilinen) kelimelerin açıklaması. Arapça." },
  { slug: 'tahlil-kalimat-al-qur-an', ad: "Tahlîlü Kelimâti'l-Kur'ân", dil: 'ar', not: 'Ayetteki kelimelerin tek tek tahlili. Arapça.' },
  { slug: 'al-muyassar-fi-al-gharib', ad: "el-Müyesser fi'l-Garîb", dil: 'ar', not: 'Garîb kelimelerin kısa açıklaması. Arapça.' },
  { slug: 'al-i-rab-al-muyassar', ad: "İ'râbü'l-Kur'âni'l-Müyesser", dil: 'ar', not: "Ayetin cümle yapısı (i'râb) — kelimenin cümledeki görevi. Arapça." },
];
const TEFSIRLER = [
  { slug: 'turkish-mokhtasar', ad: "el-Muhtasar fî Tefsîri'l-Kur'ân", dil: 'tr', not: 'Tefsir Araştırmaları Merkezi — kısa, Türkçe.' },
  { slug: 'tr-tafsir-ibne-kathir', ad: 'İbn Kesîr Tefsiri', dil: 'tr', not: 'İbn Kesîr (ö. 1373) — rivayet tefsiri, Türkçe.' },
  { slug: 'turkish-tafsir-as-saadi-turkish', ad: "Sa'dî Tefsiri", dil: 'tr', not: "Abdurrahman es-Sa'dî (ö. 1956), Türkçe." },
  { slug: 'en-asbab-al-nuzul-by-al-wahidi', ad: "Vâhidî — Esbâbü'n-Nüzûl", dil: 'en', not: 'Vâhidî (ö. 1076). Ayetin iniş sebebi ve olayın arka planı; her ayette bulunmaz. İngilizce tercüme.' },
  { slug: 'tafsir-al-nasafi', ad: "Nesefî — Medârikü't-Tenzîl", dil: 'ar', not: 'Ebü\'l-Berekât en-Nesefî (ö. 1310), Hanefî-Mâtürîdî. Arapça.' },
  { slug: 'tafsir-al-baydawi', ad: "Beyzâvî — Envârü't-Tenzîl", dil: 'ar', not: 'Kâdî Beyzâvî (ö. 1286). Medreselerde okutulan klasik tefsir. Arapça.' },
  { slug: 'tafsir-al-razi', ad: "Fahreddîn er-Râzî — Mefâtîhu'l-Gayb", dil: 'ar', not: 'Râzî (ö. 1210). Ayetlerin derin, çok yönlü incelemesi. Arapça.' },
  { slug: 'en-tafsir-ibn-abbas', ad: "Tenvîrü'l-Mikbâs", dil: 'en', not: "İbn Abbâs'a nispet edilen tefsir (nispeti tartışmalıdır). İngilizce tercüme." },
];

/* ---------- yardımcılar ---------- */
const $ = (s, el = document) => el.querySelector(s);
const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const depo = {
  al(k, v) { try { const x = localStorage.getItem('kurann.' + k); return x == null ? v : JSON.parse(x); } catch { return v; } },
  koy(k, v) { try { localStorage.setItem('kurann.' + k, JSON.stringify(v)); } catch {} },
};
const ayar = Object.assign({ meal: null, boyut: 30, kt: true, ko: false, okunus: false, tema: 'acik', yazi: 'diyanet' }, depo.al('ayar', {}));
if (!ayar.yaziV) { if (ayar.yazi === 'tr') ayar.yazi = 'diyanet'; ayar.yaziV = 2; }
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

/* ---------- veri katmanı: data/ klasörü (GitHub Actions ile indirilir) + tefsir CDN ---------- */
const onbellek = new Map();
const hafiza = (k, fn) => { if (!onbellek.has(k)) onbellek.set(k, fn().catch((e) => { onbellek.delete(k); throw e; })); return onbellek.get(k); };
const BESMELE_MEDINE = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ';
const BESMELE_TR = 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحٖيمِ';
// Yazım: 'tr' = Türkiye mushafındaki imlâî yazım, 'medine' = Medine Mushafı (Osmânî hat)
const yz = () => (['diyanet', 'tr', 'medine'].includes(ayar.yazi) ? ayar.yazi : 'diyanet');
const tr = () => yz() !== 'medine';
const dyMi = () => yz() === 'diyanet';
// Türkiye mushafı imlâ kuralları (Diyanet mushafındaki gibi):
// hemzeli elif harekeli düz elif olur; Allah lafzında şedde + üstün-ü memdûde (ٰ);
// üstün + ٰ yalnız ٰ; uzun î'de esre-i memdûde (ٖ); ayet başındaki vasl elifi harekelenir.
const HAREKE = '\u064B-\u0652\u0670\u0656';
function trYazim(m, ilk) {
  if (!m) return m;
  m = m.replace(/[أإ](?=[\u064B-\u0652])/g, 'ا');
  m = m.replace(/(ل[\u064E-\u0650]?)ل(?:\u0651\u064E|\u064E\u0651)ه(?=[\u064E\u064F\u0650])/g, '$1لّٰه');
  m = m.replace(/\u064E\u0670/g, '\u0670');
  m = m.replace(new RegExp('\u0650(\u0651?)(?=ي(?![' + HAREKE + ']))', 'g'), '\u0656$1');
  if (ilk) {
    const bas = m.match(/^(\S*?)(ا)(?![\u064B-\u0652])(.)/);
    if (bas && !bas[1].replace(/[\u06D6-\u06ED\s]/g, '')) {
      const i = bas[1].length + 1;
      if (m.startsWith('ال', bas[1].length)) m = m.slice(0, i) + '\u064E' + m.slice(i);
      else {
        // ifil/ufzul kalıbı: üçüncü harf ötreli ise ötre, değilse esre
        const ucuncu = m.slice(i).match(/^.[\u0652]?(.)([\u064E-\u0650])/);
        m = m.slice(0, i) + (ucuncu && ucuncu[2] === '\u064F' ? '\u064F' : '\u0650') + m.slice(i);
      }
    }
  }
  return m;
}
// Harekesiz kelimeler (الٓمٓ gibi hurûf-ı mukattaa) Osmânî hattaki med işaretli hâliyle kalır.
const ka = (w, ilk) => (tr() && w.ai ? (/[\u064B-\u0652]/.test(w.ai) ? trYazim(w.ai, ilk) : w.a) : w.a);
// Diyanet yazımı: ayetin Diyanet metni ve (eşlenmişse) kelime kelime karşılığı
// Allah lafzı Türkiye mushaflarındaki gibi kırmızı
const lafz = (m) => h(m).replace(/(\S*لّٰه\S*)/g, '<span class="lafz">$1</span>');
const besmele = () => (dyMi() && gecerli && gecerli.dyBesmele ? gecerli.dyBesmele : tr() ? BESMELE_TR : BESMELE_MEDINE);
const dyAyet = (a) => (dyMi() && gecerli && gecerli.dy ? gecerli.dy[gecerli.sv.ayetler.indexOf(a)] : null);
const kel = (a, i) => { const d = dyAyet(a); return (d && d.w && d.w[i]) || ka(a.kelimeler[i], i === 0); };
const aa = (a) => (dyAyet(a) ? dyAyet(a).t : !tr() ? a.ar : (a.kelimeler || []).length && a.kelimeler.every((w) => w.ai) ? a.kelimeler.map((w, i) => ka(w, i === 0)).join(' ') : trYazim(a.ai || a.ar, true));

const veri = {
  // quran.com listesinde Türkçe sure adı translated_name (anlam) alanında gelir
  sureler: () => hafiza('sureler', async () => (await json('data/sureler.json')).map((s) => (s.inis
    ? { ...s, ad: s.anlam || s.ad, latin: s.ad, anlam: s.inis === 'makkah' ? 'Mekkî' : 'Medenî' }
    : s))),
  // Açık Kuran'da aynı meal varsa quran.com kopyasını gizle
  yazarlar: () => hafiza('yazarlar', async () => {
    const y = await json('data/yazarlar.json');
    return y.filter((x) => !(String(x.id).startsWith('qc') && y.some((z) => String(z.id).startsWith('ak') && z.ad === x.ad)));
  }),
  async varsayilanMeal() {
    const y = await veri.yazarlar();
    if (ayar.meal && y.some((x) => x.id === ayar.meal)) return ayar.meal;
    const bekleyen = y.find((x) => x.ad === 'Elmalılı Hamdi Yazır');
    if (bekleyen) return bekleyen.id;
    return (y.find((x) => /elmal/i.test(x.ad)) || y[0] || {}).id;
  },
  sure: (n) => hafiza('sure' + n, () => json(`data/sure/${n}.json`)),
  mealler: (n) => hafiza('meal' + n, () => json(`data/meal/${n}.json`).catch(() => ({}))),
  async meal(n, yazarId) { return (await veri.mealler(n))[yazarId] || []; },
  diyanet: (n) => hafiza('dy' + n, () => json(`data/diyanet/${n}.json`)),
  temalar: () => hafiza('temalar', () => json('data/temalar.json')),
  async temaDizini() {
    const t = await veri.temalar();
    const d = {};
    for (const [tur, liste] of [['Kıssa', t.kissalar], ['Mesel', t.meseller]]) liste.forEach((x, i) => x.y.forEach((r) => {
      const [s, ar] = r.split(':'); const [b, e] = ar.split('-').map(Number);
      for (let a = b; a <= (e || b); a++) (d[`${s}:${a}`] ||= []).push({ tur, b: x.b, i, liste: tur === 'Kıssa' ? 'k' : 'm' });
    }));
    return d;
  },
  kokler: () => hafiza('kokler', () => json('data/kokler.json').catch(() => ({}))),
  async kok(anahtar) { return (await veri.kokler())[anahtar] || null; },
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
  document.body.classList.toggle('yazi-medine', !tr());
  document.body.classList.toggle('yazi-diyanet', dyMi());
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
  if (p[0] === 's' && +p[1] >= 1 && +p[1] <= 114) return sureGoster(+p[1], +p[2] || null, +p[3] || null);
  if (p[0] === 'temalar') return temaGoster(p[1] || 'k');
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
    <div class="devam ikincil" id="temaGit"><div style="font-size:24px">✧</div><div><small>Olay örgüleri ve benzetmeler</small><b>Kıssalar ve Meseller</b></div></div>
    <div class="bolum-baslik">Sureler</div>
    <div class="sure-liste" id="sureListe"></div>
    <p class="dipbilgi">Arapça metin, Elmalılı ve Diyanet mealleri: <a href="https://quran.com" target="_blank" rel="noopener">quran.com</a>. Türkçe kelime mealleri, kökler ve diğer mealler: <a href="https://acikkuran.com" target="_blank" rel="noopener">Açık Kuran</a> (CC BY-NC-SA 4.0).<br>
    Tasavvufî ve klasik tefsirler: altafsir.com / quran.com metinleri (<a href="https://github.com/spa5k/tafsir_api" target="_blank" rel="noopener">tafsir_api</a>). Her yorumun eseri ve müellifi yanında yazılır.</p>`;
  const liste = $('#sureListe');
  const ciz = (f) => {
    const q = trKucuk(f).trim();
    const uygun = sureler.filter((s) => !q || String(s.id) === q || trKucuk(s.ad).includes(q) || trKucuk(s.anlam).includes(q) || trKucuk(s.latin).includes(q) || (s.arapca || '').includes(f.trim()));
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
  $('#temaGit').onclick = () => git('#/temalar');
  if ($('#devam')) $('#devam').onclick = () => git(`#/s/${son.s}/${son.a}`);
  ana.onclick = (e) => { const b = e.target.closest('[data-git]'); if (b) { const [s, a] = b.dataset.git.split(':'); git(`#/s/${s}/${a}`); } };
}
const sureAdi = (sureler, ref) => { const [s, a] = ref.split(':'); const x = sureler.find((y) => y.id === +s); return `${x ? x.ad : s} ${a}`; };

function hataGoster(e) {
  $('#ana').innerHTML = `<div class="hata"><b>Veri yüklenemedi.</b><br>İnternet bağlantınızı kontrol edin. Kur'an verisi GitHub Actions ile hazırlanır; bu işlem henüz bitmediyse birkaç dakika sonra tekrar deneyin.<br><small>${h(e.message || e)}</small></div>`;
}

/* ---------- okuma ---------- */
let gecerli = null; // {sure, veri, meal, mealId}
let gozlemci = null;

async function sureGoster(n, hedefAyet, bitisAyet) {
  const ana = $('#ana');
  ana.onclick = null;
  ana.innerHTML = '<div class="yukleniyor">Sure yükleniyor…</div>';
  let sureler, sv, mealId, meal;
  try {
    [sureler, sv, mealId] = await Promise.all([veri.sureler(), veri.sure(n), veri.varsayilanMeal()]);
    meal = await veri.meal(n, mealId).catch(() => []);
  } catch (e) { return hataGoster(e); }
  const temaD = await veri.temaDizini().catch(() => ({}));

  const mushaf = !!ayar.mushaf;
  const s = sureler.find((x) => x.id === n) || { id: n, ad: 'Sure ' + n };
  gecerli = { s, sv, mealId, meal };
  if (dyMi()) {
    gecerli.dy = await veri.diyanet(n).catch(() => null);
    gecerli.dyBesmele = await veri.diyanet(1).then((f) => f[0].t).catch(() => null);
    if (gecerli.dy && gecerli.dy.length !== sv.ayetler.length) gecerli.dy = null;
  }
  $('#baslik').textContent = `${n}. ${s.ad}`;

  const ayetHtml = (a, k) => {
    const m = meal[k] || {};
    const ref = `${n}:${a.n}`;
    const kelHtml = a.kelimeler && a.kelimeler.length
      ? a.kelimeler.map((w, i) => `<span class="k" data-i="${i}" role="button" tabindex="0"><span class="ka">${lafz(kel(a, i))}</span><span class="kt">${h(w.t || w.e || '')}</span><span class="ko">${h(w.o || '')}</span></span>`).join('')
      : `<span class="k"><span class="ka">${h(aa(a))}</span></span>`;
    return `<article class="ayet" id="a${a.n}" data-k="${k}">
      <div class="ayet-kelimeler">${kelHtml}<span class="ayet-no">${a.n}</span></div>
      ${ayar.okunus ? `<div class="ayet-okunus">${h(a.okunus || '')}</div>` : ''}
      <div class="ayet-meal">${h(m.t || '')}</div>
      ${(temaD[ref] || []).length ? `<div class="tema-cipler">${temaD[ref].map((t) => `<button class="tema-cip" data-tm="${t.liste}:${t.i}">✧ ${t.tur}: ${h(t.b)}</button>`).join('')}</div>` : ''}
      <div class="ayet-alt">
        <button data-is="mealler">☰ Mealler</button>
        <button data-is="katman">◈ Katmanlar</button>
        <button data-is="tasavvuf">✦ Tasavvufî</button>
        <button data-is="tefsir">❖ Tefsir</button>
        <button data-is="yerimi" class="yer-imi ${yerImleri.includes(ref) ? 'var' : ''}">${yerImleri.includes(ref) ? '★' : '☆'}</button>
        <button data-is="kopyala">⧉</button>
      </div>
    </article>`;
  };

  const rakam = (x) => String(x).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
  const mushafHtml = () => {
    let html = '', sayfa = null;
    const ust = (a) => { const d = dyAyet(a); return `<div class="m-ust"><span>الجزء ${rakam((d ? d.j : a.cuz) || '')}</span><span>${rakam((d ? d.p : a.sayfa) || '')}</span><span>${h(s.arapca || '')}</span></div>`; };
    const kapak = `<div class="m-sure-baslik"><span>سُورَةُ ${h(s.arapca || '')} ${s.anlam === 'Medenî' ? 'مَدَنِيَّةٌ' : 'مَكِّيَّةٌ'}</span></div>${n !== 1 && n !== 9 ? `<div class="m-besmele">${besmele()}</div>` : ''}`;
    sv.ayetler.forEach((a, k) => {
      const d = dyAyet(a);
      const sy = d ? d.p : a.sayfa, cz = d ? d.j : a.cuz;
      if (k === 0 || (sy && sy !== sayfa)) {
        if (k > 0) html += '</div></div>';
        sayfa = sy;
        html += `<div class="m-sayfa">${ust(a)}<div class="m-cerceve">${k === 0 ? kapak : ''}<div class="m-metin" dir="rtl" lang="ar">`;
      }
      const kelHtml = (a.kelimeler || []).length
        ? (dyAyet(a) && !dyAyet(a).w ? `<span class="k">${lafz(dyAyet(a).t)}</span>` : a.kelimeler.map((w, i) => `<span class="k" data-i="${i}">${lafz(kel(a, i))}</span>`).join(' '))
        : `<span class="k">${h(aa(a))}</span>`;
      html += `<span class="ayet m" id="a${a.n}" data-k="${k}">${kelHtml}${d && d.s ? ' ۩' : ''} <button class="ayet-son" data-is="mealler" aria-label="${a.n}. ayet">\u06DD${rakam(a.n)}</button> </span>`;
    });
    return html + '</div></div></div><p class="kaynak" style="text-align:center">Kelimeye dokununca manası, ayet numarasına dokununca meal, katmanlar ve yorumlar açılır.</p>';
  };

  ana.innerHTML = `
    <div class="sure-kapak${mushaf ? ' kucuk' : ''}">
      ${mushaf ? '' : `<div class="ar">${h(s.arapca || '')}</div>`}
      <h1>${h(s.ad)}</h1>
      <p>${h(s.anlam || '')}${s.ayet ? ` · ${s.ayet} ayet` : ''}</p>
      <div class="kapak-butonlar">
        <button class="hap ${mushaf ? 'aktif' : ''}" id="tMushaf">📖 Mushaf (mealsiz)</button>
        ${mushaf ? '' : `<button class="hap ${ayar.kt ? 'aktif' : ''}" id="tKt">Kelime meali</button>
        <button class="hap ${ayar.ko ? 'aktif' : ''}" id="tKo">Kelime okunuşu</button>
        <button class="hap ${ayar.okunus ? 'aktif' : ''}" id="tOk">Ayet okunuşu</button>`}
        ${s.ses ? '<button class="hap" id="tSes">▶ Dinle</button>' : ''}
      </div>
      <div id="sesYeri"></div>
    </div>
    ${!mushaf && n !== 1 && n !== 9 ? `<div class="besmele">${besmele()}</div>` : ''}
    ${mushaf ? mushafHtml() : sv.ayetler.map(ayetHtml).join('')}
    <div class="sure-gecis">
      ${n > 1 ? `<button class="hap" id="onceki">‹ ${h((sureler[n - 2] || {}).ad || 'Önceki')}</button>` : '<span></span>'}
      ${n < 114 ? `<button class="hap" id="sonraki">${h((sureler[n] || {}).ad || 'Sonraki')} ›</button>` : ''}
    </div>`;

  $('#tMushaf').onclick = () => { ayar.mushaf = !ayar.mushaf; ayarKaydet(); sureGoster(n, sonGorunen()); };
  if ($('#tKt')) {
    $('#tKt').onclick = () => { ayar.kt = !ayar.kt; ayarKaydet(); $('#tKt').classList.toggle('aktif', ayar.kt); };
    $('#tKo').onclick = () => { ayar.ko = !ayar.ko; ayarKaydet(); $('#tKo').classList.toggle('aktif', ayar.ko); };
    $('#tOk').onclick = () => { ayar.okunus = !ayar.okunus; ayarKaydet(); sureGoster(n, sonGorunen()); };
  }
  if ($('#tSes')) $('#tSes').onclick = () => { $('#sesYeri').innerHTML = `<audio controls autoplay src="${h(s.ses)}" style="width:100%;margin-top:10px"></audio>`; };
  if ($('#onceki')) $('#onceki').onclick = () => git(`#/s/${n - 1}/1`);
  if ($('#sonraki')) $('#sonraki').onclick = () => git(`#/s/${n + 1}/1`);

  ana.onclick = (e) => {
    const tc = e.target.closest('[data-tm]');
    if (tc) { const [l, i] = tc.dataset.tm.split(':'); return temaAc(l, +i); }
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

  if (bitisAyet && hedefAyet) for (let a = hedefAyet; a <= bitisAyet; a++) document.getElementById('a' + a)?.classList.add('aralik');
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
  const metin = `${aa(a)}\n\n${m?.t || ''}\n— ${gecerli.s.ad} ${a.n}`;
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
      <div class="ar">${lafz(kel(ayet, i))}</div>
      <div class="ok">${h(w.o || '')}</div>
      <div class="anlam">${h(w.t || w.e || '—')}</div>
      ${w.e ? `<div class="en">EN: ${h(w.e)}</div>` : ''}
      ${w.tk ? '<div class="en">Bu edat/harfin Türkçe karşılığı quran.com İngilizce kelime mealinden aktarılmıştır.</div>' : ''}
    </div>
    <div class="kutu"><h3>Ayet içindeki yeri</h3>
      <div style="font-family:var(--govde);line-height:1.6">${gecerli.sv.ayetler.length ? h(gecerli.s.ad) : ''} ${n}:${ayet.n} — ${i + 1}. kelime</div>
      <div style="direction:rtl;font-family:var(--ar-font);font-size:22px;line-height:2;margin-top:6px">${ayet.kelimeler.map((k, j) => j === i ? `<mark>${h(kel(ayet, j))}</mark>` : h(kel(ayet, j))).join(' ')}</div>
    </div>
    <div id="kokAlani">${w.r ? '<div class="yukleniyor">Kök bilgisi yükleniyor…</div>' : `<div class="kutu"><h3>Kök</h3><div class="kaynak">${w.t ? 'Bu kelime için kök kaydı yok (harf-i cer, zamir, edat ya da özel isim olabilir).' : 'Türkçe kelime meali ve kök bilgisi henüz yüklenmedi; şimdilik İngilizce kelime meali gösteriliyor.'}</div></div>`}</div>
    <p class="kaynak"><span class="etiket">Kaynak</span> Türkçe kelime meali ve kök: Açık Kuran (acikkuran.com, CC BY-NC-SA 4.0). İngilizce kelime meali ve okunuş: quran.com.</p>`);
  if (!w.r) return;
  let kok;
  try { kok = await veri.kok(w.r); } catch { kok = null; }
  const alan = $('#kokAlani'); if (!alan) return;
  if (!kok) { alan.innerHTML = `<div class="kutu"><h3>Kök <span class="kok-ar">${h(w.ra || '')}</span></h3><div class="kaynak">Bu kökün mana kaydı henüz yüklenmedi.</div></div>`; return; }
  const [anlamHam, turkceTurev] = String(kok.anlam || '').split(/<strong>\s*Türkçe.{0,3}ye girmiş türevler\s*:?\s*<\/strong>/i);
  const duz = (x) => paragraflar(x || '').join(' ');
  const manalar = manalaraBol(duz(anlamHam));
  const turkceTurevler = duz(turkceTurev);
  const yerler = kok.yer || [];
  alan.innerHTML = `
    <div class="kutu">
      <h3>Kök <span class="kok-ar">${h(kok.ar || w.ra || '')}</span> <span style="font-weight:400;color:var(--soluk)">${h(kok.okunus || kok.latin || '')}</span></h3>
      ${manalar.length ? `<div style="font-size:13px;color:var(--soluk)">Kökün lügat manaları:</div><ol class="manalar">${manalar.map((m) => `<li>${h(m)}</li>`).join('')}</ol>` : '<div class="kaynak">Bu kök için mana kaydı yok.</div>'}
      ${turkceTurevler ? `<div style="margin-top:8px;font-size:14px"><b style="color:var(--ana2)">Türkçeye geçmiş kelimeler:</b> ${h(turkceTurevler)}</div>` : ''}
      ${kok.anlam_en ? `<details style="margin-top:8px"><summary class="kaynak" style="cursor:pointer">İngilizce karşılıklar</summary><div style="font-size:14px;margin-top:4px">${h(kok.anlam_en)}</div></details>` : ''}
    </div>
    ${kok.kullanimlar && kok.kullanimlar.length > 1 ? `<div class="kutu"><h3>Bu kökün Kur'an'daki farklı karşılıkları</h3>
      <div class="kaynak" style="margin:0 0 6px">Aynı kökten gelen kelimeler Kur'an'ın farklı yerlerinde bu manalarla Türkçeleştirilmiştir. Bir karşılığa dokunun; geçtiği ayet açılır.</div>
      <div class="kullanimlar">${kok.kullanimlar.slice(0, 24).map((u) => `<button data-r="${u.yer[0]}"><b>${h(u.t)}</b> <small>×${u.n}</small></button>`).join('')}</div></div>` : ''}
    ${kok.turevler && kok.turevler.length ? `<div class="kutu"><h3>Bu kökten Kur'an'daki kelimeler (${kok.turevler.reduce((t, x) => t + (x.n || 0), 0)} kez)</h3>
      <div class="cipler">${kok.turevler.map((x) => `<span class="cip">${h(x.k)}<small>×${x.n}</small></span>`).join('')}</div></div>` : ''}
    ${yerler.length ? `<div class="kutu"><h3>Geçtiği ayetler (${yerler.length})</h3>
      <div class="yerler" id="kokYerler">${yerler.slice(0, 60).map((r) => `<button data-r="${r}">${r}</button>`).join('')}${yerler.length > 60 ? `<button id="dahaYer">+${yerler.length - 60} daha</button>` : ''}</div>
      <div class="kaynak">Bir ayete dokunun; o ayete gidilir.</div></div>` : ''}`;
  const ku = $('.kullanimlar', alan);
  if (ku) ku.onclick = (e) => { const b = e.target.closest('[data-r]'); if (!b) return; const [s, a] = b.dataset.r.split(':'); panelKapat(); git(`#/s/${s}/${a}`); };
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
    <div class="ayet-panel-ar">${h(aa(ayet))}</div>
    <div class="sekmeler">
      <button class="hap" data-s="mealler">☰ Mealler</button>
      <button class="hap" data-s="katman">◈ Katmanlar</button>
      <button class="hap" data-s="tasavvuf">✦ Tasavvufî</button>
      <button class="hap" data-s="tefsir">❖ Tefsir</button>
    </div>
    <div id="sekmeIcerik"></div>`);
  const sekmeler = $('.sekmeler');
  const sec = (s) => {
    sekmeler.querySelectorAll('button').forEach((b) => b.classList.toggle('aktif', b.dataset.s === s));
    if (s === 'mealler') mealSekmesi(ayet); else if (s === 'katman') katmanSekmesi(ayet); else tefsirSekmesi(ayet, s === 'tasavvuf' ? TASAVVUFI : TEFSIRLER, s);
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
    const tumu = await veri.mealler(n);
    const sira = [...yazarlar].sort((a, b) => (b.id === gecerli.mealId) - (a.id === gecerli.mealId));
    if (!$('#sekmeIcerik') || $('#sekmeIcerik') !== yer) return;
    yer.innerHTML = `<p class="kaynak">Aynı ayetin farklı meallerini karşılaştırmak, kelimelerin taşıdığı farklı mana katmanlarını görmeyi sağlar.</p>` +
      sira.filter((y) => tumu[y.id] && tumu[y.id][k]).map((y) => {
        const m = tumu[y.id][k];
        return `<div class="meal-kalem"><b>${h(y.ad)}</b><p>${h(m.t)}</p>${(m.d || []).map((d) => `<div class="dipnot">※ ${h(d)}</div>`).join('')}</div>`;
      }).join('') + `<p class="kaynak"><span class="etiket">Kaynak</span> Mealler: quran.com ve Açık Kuran (acikkuran.com).</p>`;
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
  const yer = $('#sekmeIcerik');
  const aciklama = tur === 'tasavvuf'
    ? `<p class="kaynak"><span class="etiket uyari">Önemli</span> Aşağıdakiler klasik sûfî müfessirlerin <b>işârî</b> yorumlarıdır; ayetin zâhirî manasının yerine değil, yanında okunur. Her yorumun eseri ve müellifi belirtilmiştir. Yapay zekâ yorumu eklenmemiştir.</p>`
    : `<p class="kaynak">Klasik ve çağdaş tefsirler. Olayın arka planı için Esbâbü'n-Nüzûl'e, derin inceleme için Râzî'ye bakın.</p>`;
  yer.innerHTML = aciklama + '<div class="tefsirListe"></div>';
  tefsirListesi($('.tefsirListe', yer), ayet, liste, true);
}

function tefsirListesi(yer, ayet, liste, ilkAcik) {
  const n = gecerli.s.id;
  yer.innerHTML = liste.map((t, i) => `
    <details class="tefsir" data-i="${i}" ${ilkAcik && i === 0 ? 'open' : ''}>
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

/* ---------- kelime katmanları: her kelimenin kök manaları ---------- */
async function katmanSekmesi(ayet) {
  const yer = $('#sekmeIcerik');
  yer.innerHTML = '<div class="yukleniyor">Kökler yükleniyor…</div>';
  const kokler = await veri.kokler();
  if ($('#sekmeIcerik') !== yer) return;
  const satirlar = ayet.kelimeler.map((w, i) => {
    const k = w.r ? kokler[w.r] : null;
    const anlam = k ? String(k.anlam || '').split(/<strong>\s*Türkçe/i)[0] : '';
    const manalar = k ? manalaraBol(paragraflar(anlam).join(' ')) : [];
    const diger = k && k.kullanimlar ? k.kullanimlar.filter((u) => u.t !== w.t).slice(0, 5) : [];
    return `<div class="katman">
      <div class="katman-ust"><span class="katman-ar">${h(kel(ayet, i))}</span><span><b>${h(w.t || w.e || '')}</b>${k ? ` · kök <span class="kok-ar" style="font-size:20px">${h(k.ar || w.ra || '')}</span>` : ''}</span></div>
      ${manalar.length ? `<div class="katman-mana"><span>Kök manaları:</span> ${manalar.map(h).join(' · ')}</div>` : ''}
      ${diger.length ? `<div class="katman-mana"><span>Başka yerlerde:</span> ${diger.map((u) => h(u.t)).join(' · ')}</div>` : ''}
      ${!k && i >= 0 && !manalar.length ? '<div class="katman-mana"><span>Kök kaydı yok (edat, zamir ya da özel isim)</span></div>' : ''}
    </div>`;
  }).join('');
  yer.innerHTML = `<p class="kaynak">Ayetin her kelimesi, kökünün lügat manaları ve aynı kökün Kur'an'ın başka yerlerindeki karşılıklarıyla birlikte. Bir kelimenin hangi manalara açık olduğunu görmek için.</p>${satirlar}
    <div class="bolum-baslik">Lugat ve i'râb kaynakları</div>
    <div id="lugatYeri"></div>
    <p class="kaynak"><span class="etiket">Kaynak</span> Kök manaları: Açık Kuran. Lugat ve i'râb: klasik Arapça eserler (tafsir_api).</p>`;
  tefsirListesi($('#lugatYeri'), ayet, LUGAT, false);
}

/* ---------- kıssalar ve meseller ---------- */
async function temaGoster(liste) {
  $('#baslik').textContent = 'Kıssalar ve Meseller';
  const ana = $('#ana'); ana.onclick = null;
  ana.innerHTML = '<div class="yukleniyor">Yükleniyor…</div>';
  let t; try { t = await veri.temalar(); } catch (e) { return hataGoster(e); }
  const sureler = await veri.sureler();
  const sad = (id) => (sureler.find((s) => s.id === +id) || {}).ad || id;
  const l = liste === 'm' ? t.meseller : t.kissalar;
  ana.innerHTML = `
    <div class="sekmeler" style="margin-top:4px">
      <button class="hap ${liste !== 'm' ? 'aktif' : ''}" data-l="k">Kıssalar (olay örgüleri)</button>
      <button class="hap ${liste === 'm' ? 'aktif' : ''}" data-l="m">Meseller (benzetmeler)</button>
    </div>
    <p class="kaynak">${h(t.aciklama)}</p>
    ${l.map((x, i) => `<div class="tema-kart">
      <b>${h(x.b)}</b><small>${h(x.a)}</small>
      <div class="yerler">${x.y.map((r) => { const [s, a] = r.split(':'); return `<button data-r="${r}">${h(sad(s))} ${a}</button>`; }).join('')}</div>
    </div>`).join('')}`;
  ana.onclick = (e) => {
    const b = e.target.closest('[data-l]'); if (b) return git('#/temalar/' + b.dataset.l);
    const r = e.target.closest('[data-r]'); if (!r) return;
    const [s, ar] = r.dataset.r.split(':'); const [bas, son] = ar.split('-');
    git(`#/s/${s}/${bas}${son ? '/' + son : ''}`);
  };
  window.scrollTo(0, 0);
}
async function temaAc(liste, i) {
  const t = await veri.temalar();
  const x = (liste === 'm' ? t.meseller : t.kissalar)[i];
  const sureler = await veri.sureler();
  panelAc(`<div class="bolum-baslik">${liste === 'm' ? 'Mesel (benzetme)' : 'Kıssa (olay örgüsü)'}</div>
    <h2 style="margin:4px 0">${h(x.b)}</h2><p style="font-family:var(--govde);font-size:16px;line-height:1.5">${h(x.a)}</p>
    <div class="kaynak">Geçtiği yerler:</div>
    <div class="yerler" id="temaYer">${x.y.map((r) => { const [s, a] = r.split(':'); return `<button data-r="${r}">${h((sureler.find((q) => q.id === +s) || {}).ad || s)} ${a}</button>`; }).join('')}</div>
    <p class="kaynak">Bu bölümün tasavvufî ve klasik yorumları için ilgili ayetlerde ✦ Tasavvufî ve ❖ Tefsir sekmelerine bakın.</p>
    <button class="hap" id="tumTema">Tüm ${liste === 'm' ? 'meseller' : 'kıssalar'}</button>`);
  $('#temaYer').onclick = (e) => { const r = e.target.closest('[data-r]'); if (!r) return; const [s, ar] = r.dataset.r.split(':'); const [b, son] = ar.split('-'); panelKapat(); git(`#/s/${s}/${b}${son ? '/' + son : ''}`); };
  $('#tumTema').onclick = () => { panelKapat(); git('#/temalar/' + liste); };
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
    <div class="ayar-satir"><span>Arapça yazım</span><select id="aYazi">
      <option value="diyanet" ${yz() === 'diyanet' ? 'selected' : ''}>Diyanet mushafı (Türkiye)</option>
      <option value="tr" ${yz() === 'tr' ? 'selected' : ''}>Türkiye imlâsı — Amiri yazısı</option>
      <option value="medine" ${yz() === 'medine' ? 'selected' : ''}>Medine Mushafı (Osmânî)</option></select></div>
    <div class="ayar-satir"><span>Arapça yazı boyutu</span><input type="range" id="aBoyut" min="22" max="48" value="${ayar.boyut}"></div>
    <div class="ayar-satir"><span>Tema</span><select id="aTema">
      <option value="acik" ${ayar.tema === 'acik' ? 'selected' : ''}>Açık</option>
      <option value="sepya" ${ayar.tema === 'sepya' ? 'selected' : ''}>Sepya</option>
      <option value="koyu" ${ayar.tema === 'koyu' ? 'selected' : ''}>Koyu</option></select></div>
    <div class="ayar-satir"><span>Çevrimdışı kullanım</span><button class="hap" id="aIndir">Tümünü indir</button></div>
    <div class="kaynak" id="aDurum"></div>
    <div class="kutu"><h3>Kaynaklar</h3><div class="kaynak" style="margin:0">
      • Arapça metin (Medine Mushafı, Osmânî hat), İngilizce kelime meali, Elmalılı ve Diyanet mealleri: <b>quran.com</b>.<br>
      • Türkçe kelime meali, kökler ve kök manaları, diğer Türkçe mealler: <b>Açık Kuran</b> — CC BY-NC-SA 4.0.<br>
      • Tasavvufî tefsirler: Kuşeyrî, Tüsterî, Kâşânî, Meybüdî (İngilizce tercümeler, altafsir.com — Royal Aal al-Bayt Institute), Âlûsî (Arapça).<br>
      • Tefsirler: el-Muhtasar, İbn Kesîr, Sa'dî (Türkçe).<br>
      • Uygulamada yapay zekâ ile üretilmiş dinî yorum yoktur; makine çevirisi yalnızca istenirse ve etiketli gösterilir.</div></div>`);
  $('#aMeal').onchange = (e) => { ayar.meal = e.target.value; ayarKaydet(); onbellek.delete('sure' + (gecerli?.s.id)); bildir('Meal değişti'); if (gecerli) sureGoster(gecerli.s.id, sonGorunen()); };
  $('#aYazi').onchange = (e) => { ayar.yazi = e.target.value; ayarKaydet(); if (gecerli) sureGoster(gecerli.s.id, sonGorunen()); };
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
