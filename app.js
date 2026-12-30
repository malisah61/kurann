/* Kur'an — Kelime, Mana, İşaret
 * Veriler: Açık Kuran (api.acikkuran.com, CC BY-NC-SA 4.0) — Arapça metin, kelime mealleri, kökler, Türkçe mealler.
 * Tefsirler: spa5k/tafsir_api (altafsir.com ve quran.com kaynaklı) — her yorumun kaynağı ekranda yazılır.
 */
'use strict';

const TEFSIR_CDN = 'https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir';

// Kaynak türleri: { api: tafsir_api kısa adı } ya da { isari: data/isari altındaki eser kodu }
const ISARI_UZAK = 'https://malisah61.github.io/kurann/data/isari';
const TASAVVUF_KATMANLARI = [
  { baslik: 'İlk sûfîler', aciklama: "Hicrî III–V. asır. İşârî tefsirin ilk örnekleri: sûfîlerin ayetlere dair sözleri ve işaretleri.", eserler: [
    { ad: "Sehl et-Tüsterî — Tefsîrü'l-Kur'âni'l-Azîm", not: "Sehl b. Abdullah et-Tüsterî (ö. 283/896). Günümüze ulaşan en eski sûfî tefsir; seçilmiş ayetleri şerh eder.",
      v: [{ e: 'Arapça asıl', isari: 'tusteri' }, { e: 'İngilizce tercüme', api: 'en-tafsir-al-tustari', dil: 'en' }] },
    { ad: "Ebû Abdurrahman es-Sülemî — Hakâiku't-Tefsîr", not: "Sülemî (ö. 412/1021). Cüneyd-i Bağdâdî, İbn Atâ ve Ca'fer es-Sâdık'a nispet edilen sözler gibi ilk sûfîlerin ayetlere dair işaretlerini derler.",
      v: [{ e: 'Arapça asıl', isari: 'sulemi' }] },
  ] },
  { baslik: 'İşaret ehlinin büyük tefsirleri', aciklama: 'Kalbin hâllerini, nefis terbiyesini ve ilâhî muhabbeti ayetler üzerinden anlatan eserler.', eserler: [
    { ad: "Kuşeyrî — Letâifü'l-İşârât", not: "Abdülkerîm el-Kuşeyrî (ö. 465/1072), er-Risâle'nin müellifi. Kur'an'ın tamamını kapsayan ilk büyük işârî tefsir; işaretleri lafzî manaya bağlı tutar.",
      v: [{ e: 'Arapça asıl', isari: 'kuseyri' }, { e: 'İngilizce tercüme', api: 'en-al-qushairi-tafsir', dil: 'en' }] },
    { ad: "Rûzbihân-ı Baklî — Arâisü'l-Beyân", not: "Rûzbihân-ı Baklî (ö. 606/1209), Şîraz. Aşk ve vecd diliyle yazılmış, önceki sûfîlerin sözlerini de aktaran işârî tefsir.",
      v: [{ e: 'Arapça asıl', isari: 'bakli' }] },
    { ad: "Meybüdî — Keşfü'l-Esrâr", not: "Reşîdüddîn Meybüdî (VI./XII. yy). Abdullah-ı Ensârî'nin işaretlerini aktarır; İngilizce tercümesi kısmîdir.",
      v: [{ e: 'İngilizce tercüme', api: 'en-kashf-al-asrar-tafsir', dil: 'en' }] },
  ] },
  { baslik: "Te'vîl ekolleri", aciklama: "Ayetleri seyr ü sülûk (manevî yolculuk) ve nefsin mertebeleri üzerinden okuyan te'viller.", eserler: [
    { ad: "et-Te'vîlâtü'n-Necmiyye", not: "Kübreviyye ekolünün tefsiri; Necmeddîn-i Kübrâ (ö. 618/1221) ve talebesi Necmeddîn-i Dâye'ye nispet edilir. Rûhu'l-Beyân bu eserden sık sık nakleder.",
      v: [{ e: 'Arapça asıl', isari: 'necmiyye' }] },
    { ad: "Abdürrezzâk el-Kâşânî — Te'vîlâtü'l-Kur'ân", not: "Kâşânî (VIII./XIV. yy), İbn Arabî ekolü. Basılı nüshalarda yanlışlıkla İbn Arabî'ye nispet edilir; veri setinde de bu adla geçer.",
      v: [{ e: 'Arapça asıl', isari: 'kasani' }, { e: 'İngilizce tercüme', api: 'en-kashani-tafsir', dil: 'en' }] },
    { ad: "Tefsîrü'l-Cîlânî", not: "Abdülkādir-i Geylânî'ye nispet edilerek yayımlanmıştır; bu nispet ilim çevrelerinde tartışmalıdır, temkinle okunmalıdır.",
      v: [{ e: 'Arapça asıl', isari: 'geylani' }] },
  ] },
  { baslik: 'Osmanlı ve son dönem', aciklama: "Önceki birikimi derleyen, Türkiye'de de çok okunmuş eserler.", eserler: [
    { ad: "İsmâil Hakkı Bursevî — Rûhu'l-Beyân", not: "Celvetî şeyhi İsmâil Hakkı Bursevî (ö. 1137/1725). Osmanlı'da en çok okunan işârî tefsir; vaaz üslubu, şiirler ve tasavvufî incelikler içerir.",
      v: [{ e: 'Arapça asıl', isari: 'bursevi' }] },
    { ad: "İbn Acîbe — el-Bahrü'l-Medîd", not: "Şâzelî-Derkāvî şeyhi Ahmed b. Acîbe (ö. 1224/1809). Her bölümde önce zâhirî manayı, sonra 'el-İşâre' başlığıyla iç manayı verir.",
      v: [{ e: 'Arapça asıl', isari: 'ibnacibe' }] },
    { ad: "Âlûsî — Rûhu'l-Meânî", not: "Şihâbüddîn el-Âlûsî (ö. 1270/1854), Bağdat. Zâhirî tefsirin ardından işârî açıklamalar da verir.",
      v: [{ e: 'Arapça asıl', api: 'tafsir-al-alusi', dil: 'ar' }] },
    { ad: "Nîsâbûrî — Garâibü'l-Kur'ân (te'vîl bölümleri)", not: "Nizâmüddîn en-Nîsâbûrî (VIII./XIV. yy). Her bölümün sonunda 'et-Te'vîl' başlıklı işârî yorum verir; burada yalnız o bölümler gösterilir.",
      v: [{ e: 'Arapça asıl', isari: 'nisaburi' }] },
  ] },
];
const tekEser = (ad, not, api, dil) => ({ ad, not, v: [{ api, dil }] });
const LUGAT = [
  tekEser("es-Sirâc fî Beyâni Garîbi'l-Kur'ân", "Kur'an'daki garîb (az bilinen) kelimelerin açıklaması. Arapça.", 'asseraj-fi-bayan-gharib-alquran', 'ar'),
  tekEser("Tahlîlü Kelimâti'l-Kur'ân", 'Ayetteki kelimelerin tek tek tahlili. Arapça.', 'tahlil-kalimat-al-qur-an', 'ar'),
  tekEser("el-Müyesser fi'l-Garîb", 'Garîb kelimelerin kısa açıklaması. Arapça.', 'al-muyassar-fi-al-gharib', 'ar'),
  tekEser("İ'râbü'l-Kur'âni'l-Müyesser", "Ayetin cümle yapısı (i'râb) — kelimenin cümledeki görevi. Arapça.", 'al-i-rab-al-muyassar', 'ar'),
];
const TEFSIRLER = [
  tekEser("el-Muhtasar fî Tefsîri'l-Kur'ân", 'Tefsir Araştırmaları Merkezi — kısa, Türkçe.', 'turkish-mokhtasar', 'tr'),
  tekEser('İbn Kesîr Tefsiri', 'İbn Kesîr (ö. 774/1373) — rivayet tefsiri, Türkçe.', 'tr-tafsir-ibne-kathir', 'tr'),
  tekEser("Sa'dî Tefsiri", "Abdurrahman es-Sa'dî (ö. 1376/1956), Türkçe.", 'turkish-tafsir-as-saadi-turkish', 'tr'),
  { ad: "İmam Mâtürîdî — Te'vîlâtü Ehli's-Sünne", not: 'Ebû Mansûr el-Mâtürîdî (ö. 333/944), Hanefî-Mâtürîdî akîdesinin imamı. Arapça.', v: [{ isari: 'maturidi' }] },
  tekEser("Vâhidî — Esbâbü'n-Nüzûl", "Vâhidî (ö. 468/1076). Ayetin iniş sebebi ve olayın arka planı; her ayette bulunmaz. İngilizce tercüme.", 'en-asbab-al-nuzul-by-al-wahidi', 'en'),
  tekEser("Nesefî — Medârikü't-Tenzîl", "Ebü'l-Berekât en-Nesefî (ö. 710/1310), Hanefî-Mâtürîdî. Arapça.", 'tafsir-al-nasafi', 'ar'),
  tekEser("Beyzâvî — Envârü't-Tenzîl", 'Kâdî Beyzâvî (ö. 685/1286). Medreselerde okutulan klasik tefsir. Arapça.', 'tafsir-al-baydawi', 'ar'),
  tekEser("Fahreddîn er-Râzî — Mefâtîhu'l-Gayb", 'Râzî (ö. 606/1210). Ayetlerin derin, çok yönlü incelemesi. Arapça.', 'tafsir-al-razi', 'ar'),
  tekEser("Tenvîrü'l-Mikbâs", "İbn Abbâs'a nispet edilen tefsir (nispeti tartışmalıdır). İngilizce tercüme.", 'en-tafsir-ibn-abbas', 'en'),
];
const TEDEBBUR = tekEser("Tedebbür ve Amel", "Merkezü Tedebbür (çağdaş). Her ayet için tefekkür edilecek noktalar ve hayata geçirilecek amelleri sıralar. Arapça.", 'tadabbur-wa-amal', 'ar');
// Günün ayeti için tefekküre elverişli ayetler
const GUNUN_AYETLERI = ['2:152', '2:186', '2:255', '2:286', '3:8', '3:191', '13:28', '14:7', '17:44', '20:114', '24:35', '29:69', '39:53', '40:60', '50:16', '51:56',
  '55:26', '57:3', '57:4', '59:22', '65:3', '67:2', '94:5', '2:115', '2:156', '3:139', '6:162', '7:205', '8:2', '9:51', '10:62', '12:86', '12:87', '15:99', '16:97',
  '17:82', '18:10', '18:65', '20:25', '21:87', '23:115', '25:63', '26:89', '28:88', '29:45', '33:41', '35:15', '39:9', '41:53', '42:11', '47:24', '49:13', '50:37',
  '53:39', '55:60', '56:85', '57:16', '64:11', '73:8', '87:14', '89:27', '93:5', '96:1', '103:1', '112:1', '2:45', '2:269', '11:88', '13:11', '20:46', '31:27', '6:59'];

/* ---------- yardımcılar ---------- */
const $ = (s, el = document) => el.querySelector(s);
const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const depo = {
  al(k, v) { try { const x = localStorage.getItem('kurann.' + k); return x == null ? v : JSON.parse(x); } catch { return v; } },
  koy(k, v) { try { localStorage.setItem('kurann.' + k, JSON.stringify(v)); } catch {} },
};
const ayar = Object.assign({ meal: null, boyut: 30, kt: true, ko: true, okunus: false, tema: 'acik', yazi: 'diyanet' }, depo.al('ayar', {}));
if ((ayar.yaziV || 0) < 4) { ayar.yazi = 'diyanet'; ayar.ko = true; ayar.yaziV = 4; }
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
const yz = () => (['okunus', 'diyanet', 'tr', 'medine'].includes(ayar.yazi) ? ayar.yazi : 'okunus');
const okMu = () => yz() === 'okunus';
const okTemiz = (x) => String(x || '').replace(/\s+([.,;:!?])/g, '$1').trim();
const BESMELE_OKUNUS = 'Bismillâhirrahmânirrahîm';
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
const ka = (w, ilk) => (tr() && w.ai ? (/[\u064B-\u0652]/.test(w.ai) ? trYazim(w.ai, ilk) : w.a) : uthmani(w.a));
// Medine Mushafı yazı tipi (KFGQPC Hafs v18) yuvarlak sıfırı (okunmayan harf işareti) U+06E0 konumunda çizer;
// quran.com metnindeki U+06DF bu yazı tipinde işaret olarak tanımlı olmadığından satıra çember olarak düşer.
const uthmani = (t) => String(t || '').replace(/\u06DF/g, '\u06E0');
// Diyanet yazımı: ayetin Diyanet metni ve (eşlenmişse) kelime kelime karşılığı
// Allah lafzı Türkiye mushaflarındaki gibi kırmızı
const lafz = (m) => h(m).replace(/(\S*لّٰه\S*)/g, '<span class="lafz">$1</span>');
const besmele = () => (okMu() ? BESMELE_OKUNUS : dyMi() && gecerli && gecerli.dyBesmele ? gecerli.dyBesmele : tr() ? BESMELE_TR : BESMELE_MEDINE);
const dyAyet = (a) => (dyMi() && gecerli && gecerli.dy ? gecerli.dy[gecerli.sv.ayetler.indexOf(a)] : null);
const kel = (a, i) => {
  if (okMu() && a.kelimeler[i] && a.kelimeler[i].o) return a.kelimeler[i].o;
  const d = dyAyet(a);
  if (d && d.w && typeof d.w[i] === 'string') return d.w[i];
  return ka(a.kelimeler[i], i === 0);
};
// Türkiye mushafı bazı kelimeleri birleşik yazar (ذُوالْفَضْلِ, كُلَّمَا): w[i] === '' ise kelime öncekiyle birlikte yazılmıştır.
const dyW = (a) => { const d = okMu() ? null : dyAyet(a); return d && d.w ? d.w : null; };
const kelGrubu = (a) => {
  const n = (a.kelimeler || []).length, w = dyW(a), g = [];
  for (let i = 0; i < n;) { let j = i + 1; if (w) while (j < n && w[j] === '') j++; g.push([i, j]); i = j; }
  return g;
};
const grupBasi = (a, i) => { const w = dyW(a); if (w) while (i > 0 && w[i] === '') i--; return i; };
const kelG = (a, i) => kel(a, grupBasi(a, i));
const aa = (a) => (okMu() ? okTemiz(a.okt || (a.kelimeler || []).map((w) => w.o).join(' ')) : dyAyet(a) ? dyAyet(a).t : !tr() ? uthmani(a.ar) : (a.kelimeler || []).length && a.kelimeler.every((w) => w.ai) ? a.kelimeler.map((w, i) => ka(w, i === 0)).join(' ') : trYazim(a.ai || a.ar, true));

// İşârî tefsir dosyaları büyük olduğu için APK'ya konmaz; yerelde yoksa web sitesinden alınır.
async function yerelYaDaUzak(yol) {
  try { return await json('data/isari/' + yol); } catch { return json(ISARI_UZAK + '/' + yol); }
}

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
  sayfalar: () => hafiza('sayfalar', () => json('data/sayfalar.json')),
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
  isariDizin: (kod) => hafiza('id:' + kod, () => yerelYaDaUzak(`${kod}/dizin.json`)),
  isariParca: (kod, s, c) => hafiza(`ip:${kod}:${s}:${c}`, () => yerelYaDaUzak(`${kod}/${s}_${c}.json`)),
  async isari(kod, s, a) {
    const liste = (await veri.isariDizin(kod))[s] || [];
    if (!liste.includes(a)) return { metin: '', onceki: [...liste].reverse().find((x) => x < a) || null };
    const p = await veri.isariParca(kod, s, Math.floor((a - 1) / 20));
    let m = p[a] || '';
    if (m.startsWith('=')) m = p[m.slice(1)] || '';
    return { metin: m };
  },
  esma: () => hafiza('esma', () => json('data/esma.json')),
  zitlik: () => hafiza('zitlik', () => json('data/zitlik.json')),
  kitap: (id) => hafiza('kitap:' + id, () => json(`data/kitaplar/${id}.json`)),
  derin: () => hafiza('derin', () => json('data/derin.json')),
  bSirri: () => hafiza('bSirri', () => json('data/b-sirri.json')),
  kelimeYer: () => hafiza('kelimeYer', () => json('data/kelime-yer.json')),
  enfus: () => hafiza('enfus', () => json('data/enfus.json')),
  enfusYer: () => hafiza('enfusYer', () => json('data/enfus-yer.json')),
  kokAkraba: () => hafiza('kokAkraba', () => json('data/kok-akraba.json')),
  yorumlar: () => hafiza('yorumlar', () => json('data/yorumlar.json').catch(() => ({}))),
  tekrarYorum: () => hafiza('tekrarYorum', () => json('data/tekrar-yorum.json').catch(() => ({ kokler: {}, sureler: {} }))),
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
  document.body.classList.toggle('yazi-diyanet', dyMi() || okMu());
  document.body.classList.toggle('yazi-okunus', okMu());
}

/* ---------- panel ---------- */
function panelAc(html) {
  $('#panelIcerik').innerHTML = html;
  $('#panel').hidden = false; $('#perde').hidden = false;
  $('#panelIcerik').scrollTop = 0;
}
function panelKapat() {
  $('#panel').hidden = true; $('#perde').hidden = true;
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
  const okuma = ['s', 'sayfa', 'sekme', 'tefekkur', 'k'].includes(p[0]);
  if (!(okuma && kitapModu()) && document.body.classList.contains('okuyucu-modu')) { document.body.classList.remove('okuyucu-modu'); $('#ana').innerHTML = ''; }
  if (!okuma) seciliAralik = null;
  secimCubugu(okuma);
  if (p[0] === 's' && +p[1] >= 1 && +p[1] <= 114) return sureGoster(+p[1], +p[2] || null, +p[3] || null);
  if (p[0] === 'sayfa' && +p[1] >= 1 && +p[1] <= 114) return sureGoster(+p[1], +p[2] || null, null, true);
  if (p[0] === 'temalar') return temaGoster(p[1] || 'k');
  if (p[0] === 'defter') return defterGoster();
  if (p[0] === 'kitap') return kitapGoster(p[1] || KITAP_ID);
  if (p[0] === 'harita') return haritaGoster(+p[1] || 0, p[2] ? decodeURIComponent(p[2]) : null);
  if (p[0] === 'derin') return derinGoster();
  if (p[0] === 'enfus') return enfusGoster(p[1]);
  if (p[0] === 'k' && +p[1] >= 1 && +p[1] <= 114) return kelimeRotasi(+p[1], +p[2] || 1, p[3] === '-' || p[3] === undefined ? -1 : +p[3], p[4] ? decodeURIComponent(p[4]) : null);
  if (p[0] === 'sekme' && +p[2] >= 1 && +p[2] <= 114) {
    await sureGoster(+p[2], +p[3] || null);
    const a = gecerli && gecerli.sv.ayetler.find((x) => x.n === (+p[3] || 1));
    if (a) { isaretle(`${+p[2]}:${a.n}`); ayetAc(a, p[1]); }
    return;
  }
  if (p[0] === 'tefekkur' && +p[1] >= 1 && +p[1] <= 114) {
    await sureGoster(+p[1], +p[2] || null);
    const a = gecerli && gecerli.sv.ayetler.find((x) => x.n === (+p[2] || 1));
    if (a) { isaretle(`${+p[1]}:${a.n}`); ayetAc(a, 'tefekkur'); }
    return;
  }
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
    <div class="gunun-ayeti" id="gununAyeti"><div class="yukleniyor" style="padding:10px">Günün ayeti…</div></div>
    <div class="ana-kartlar">
      <div class="devam ikincil" id="defterGit"><div style="font-size:22px">☾</div><div><small>Ayetler üzerine notların</small><b>Tefekkür defterim${Object.keys(defterAl()).length ? ` (${Object.keys(defterAl()).length})` : ''}</b></div></div>
    </div>
    <div class="devam ikincil" id="temaGit"><div style="font-size:24px">✧</div><div><small>Olay örgüleri ve benzetmeler</small><b>Kıssalar ve Meseller</b></div></div>
    <div class="devam ikincil" id="haritaGit"><div style="font-size:22px">🗺</div><div><small>Surelerde tekrar eden kelimeler, derin manaları ve gündelik tabirler</small><b>Kelime tekrarı yorum haritası</b></div></div>
    <div class="devam ikincil" id="enfusGit"><div style="font-size:22px">🪞</div><div><small>Kıssalar, kişiler, mekânlar, meseller ve tasvirler insanın içinde: ehl-i işaretten, B sırrıyla</small><b>İnsandaki karşılıklar</b></div></div>
    <div class="devam ikincil" id="derinGit"><div style="font-size:22px">🔎</div><div><small>Kök kök, katman katman: kelimenin iki ucu, çöldeki kökeni, Türkçedeki akrabaları</small><b>Derin okuma</b></div></div>
    <div class="devam ikincil" id="kitapGit"><div style="font-size:22px">📖</div><div><small>Ahmed Hulûsi'nin kitabından yorumlar</small><b>Hz. Muhammed Neyi “Oku”du?</b></div></div>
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
  $('#kitapGit').onclick = () => git('#/kitap/' + KITAP_ID);
  $('#haritaGit').onclick = () => git(son && son.s ? `#/harita/${son.s}` : '#/harita');
  $('#derinGit').onclick = () => git('#/derin');
  $('#enfusGit').onclick = () => git('#/enfus');
  $('#defterGit').onclick = () => git('#/defter');
  onbellekSureler = sureler;
  gununAyeti($('#gununAyeti'));
  if ($('#devam')) $('#devam').onclick = () => git(son.i ? `#/s/${son.s}/${son.a}` : `#/sayfa/${son.s}/${son.a}`);
  ana.onclick = (e) => { const b = e.target.closest('[data-git]'); if (b) { const [s, a] = b.dataset.git.split(':'); git(`#/s/${s}/${a}`); } };
}
const sureAdi = (sureler, ref) => { const [s, a] = ref.split(':'); const x = sureler.find((y) => y.id === +s); return `${x ? x.ad : s} ${a}`; };

function hataGoster(e) {
  $('#ana').innerHTML = `<div class="hata"><b>Veri yüklenemedi.</b><br>İnternet bağlantınızı kontrol edin. Kur'an verisi GitHub Actions ile hazırlanır; bu işlem henüz bitmediyse birkaç dakika sonra tekrar deneyin.<br><small>${h(e.message || e)}</small></div>`;
}

/* ---------- okuma ---------- */
let gecerli = null; // dokunulan / okunan ayetin suresi: {s, sv, mealId, meal, dy, dyBesmele}
let gozlemci = null;
const rakam = (x) => String(x).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);

// Bir surenin okuma bağlamı (metin, meal, Diyanet yazımı). Yazı ya da meal ayarı değişince anahtar da değişir.
const baglamlar = new Map(), hazirBaglam = new Map();
const bAnahtar = (n) => `${n}|${yz()}|${ayar.meal || ''}`;
function baglam(n) {
  const k = bAnahtar(n);
  if (!baglamlar.has(k)) baglamlar.set(k, (async () => {
    const [sureler, sv, mealId] = await Promise.all([veri.sureler(), veri.sure(n), veri.varsayilanMeal()]);
    const meal = await veri.meal(n, mealId).catch(() => []);
    const c = { s: sureler.find((x) => x.id === n) || { id: n, ad: 'Sure ' + n }, sv, mealId, meal };
    if (dyMi()) {
      c.dy = await veri.diyanet(n).catch(() => null);
      c.dyBesmele = await veri.diyanet(1).then((f) => f[0].t).catch(() => null);
      if (c.dy && c.dy.length !== sv.ayetler.length) c.dy = null;
    }
    hazirBaglam.set(k, c);
    return c;
  })().catch((e) => { baglamlar.delete(k); throw e; }));
  return baglamlar.get(k);
}
const baglamHemen = (n) => hazirBaglam.get(bAnahtar(n)) || null;
// Birden çok sureye yayılan sayfalarda her ayet kendi suresinin bağlamıyla çizilir
const ile = (c, fn) => { const g = gecerli; gecerli = c; try { return fn(); } finally { gecerli = g; } };
let okumaEk = null;
const ekVeri = () => (okumaEk ||= (async () => ({
  temaD: await veri.temaDizini().catch(() => ({})),
  yorumlar: await veri.yorumlar().catch(() => ({})),
  kitap: await veri.kitap(KITAP_ID).catch(() => null),
  derin: await veri.derin().catch(() => null),
  enfus: await enfusHazir().catch(() => null),
}))());

/* ---------- işaretli ayet: dokunulan ya da gidilen ayet renkli zeminle gösterilir ve hatırlanır ---------- */
let isaret = depo.al('isaret', null); // "sure:ayet"
let seciliAralik = null; // kıssa/mesel aralığı {s, a1, a2}
const araliktaMi = (n, an) => !!(seciliAralik && seciliAralik.s === n && an >= seciliAralik.a1 && an <= seciliAralik.a2);
const ayetSinif = (n, an) => (isaret === `${n}:${an}` ? ' isaretli' : '') + (araliktaMi(n, an) ? ' aralik' : '');
function isaretUygula() {
  document.querySelectorAll('.ayet[data-r]').forEach((el) => {
    const [n, an] = el.dataset.r.split(':').map(Number);
    el.classList.toggle('isaretli', isaret === el.dataset.r);
    el.classList.toggle('aralik', araliktaMi(n, an));
  });
  secimUygula();
}
function isaretle(ref) {
  isaret = ref || null;
  depo.koy('isaret', isaret);
  isaretUygula();
  if (ref) { const [s, a] = ref.split(':').map(Number); depo.koy('son', { s, a, i: 1 }); }
  else { const son = depo.al('son', null); if (son && son.i) depo.koy('son', { s: son.s, a: son.a }); kelSec(null); }
}

/* ---------- ortak ayet görünümleri ---------- */
function kartHtml(c, a, k, ek, idli) {
  return ile(c, () => {
    const n = c.s.id, m = c.meal[k] || {}, ref = `${n}:${a.n}`;
    const { temaD = {}, yorumlar = {}, kitap = null, derin = null, enfus = null } = ek || {};
    const kelHtml = a.kelimeler && a.kelimeler.length
      ? kelGrubu(a).map(([i, j]) => {
        const ws = a.kelimeler.slice(i, j);
        return `<span class="k${kelSinifi(n, a, i, j)}" data-i="${i}" role="button" tabindex="0"><span class="ka">${lafz(kel(a, i))}</span><span class="ko">${h(ws.map((w) => w.o || '').join(' '))}</span><span class="kt">${h(ws.map((w) => w.t || w.e || '').join(' '))}</span></span>`;
      }).join('')
      : `<span class="k"><span class="ka">${h(aa(a))}</span></span>`;
    const tema = temaD[ref] || [], yb = yorumBul(yorumlar, n, a.n), kb = kitap && yorumBul(kitap.ayetler, n, a.n), db = derin && yorumBul(derin.ayetler, n, a.n);
    const en = enfus && enfusAyette(enfus, n, a.n), eb = en && [...en.aralik, ...en.kel].map((id) => enfus.byId.get(id)).filter(Boolean).sort((x, y) => (x.tur === 'esma') - (y.tur === 'esma'));
    const yi = yerImleri.includes(ref);
    return `<article class="ayet${ayetSinif(n, a.n)}"${idli ? ` id="a${a.n}"` : ''} data-s="${n}" data-k="${k}" data-r="${ref}">
      <div class="ayet-kelimeler">${kelHtml}<span class="ayet-no">${a.n}</span></div>
      ${ayar.okunus ? `<div class="ayet-okunus">${h(a.okt ? okTemiz(a.okt) : a.okunus || '')}</div>` : ''}
      <div class="ayet-meal">${h(m.t || '')}</div>
      ${tema.length || yb || kb || db || (eb && eb.length) ? `<div class="tema-cipler">${eb && eb.length ? `<button class="tema-cip enfus-cip" data-is="enfus">🪞 ${h(eb.slice(0, 2).map((x) => x.ad).join(', '))}${eb.length > 2 ? '…' : ''}</button>` : ''}${db ? `<button class="tema-cip derin-cip" data-is="derin">🔎 Derin okuma</button>` : ''}${tema.map((t) => `<button class="tema-cip" data-tm="${t.liste}:${t.i}">✧ ${t.tur}: ${h(t.b)}</button>`).join('')}${yb ? '<button class="tema-cip zitlik-cip" data-is="zitlik">⚖ Zıtlık yorumu</button>' : ''}${kb ? '<button class="tema-cip kitap-cip" data-is="kitap">📖 Neyi “Oku”du?</button>' : ''}</div>` : ''}
      <div class="ayet-alt">
        <button data-is="mealler">☰ Mealler</button>
        <button data-is="katman">◈ Katmanlar</button>
        <button data-is="tasavvuf">✦ Tasavvufî</button>
        <button data-is="tefekkur">☾ Tefekkür</button>
        <button data-is="zitlik">⚖ Zıtlık</button>
        <button data-is="tefsir">❖ Tefsir</button>
        <button data-is="yerimi" class="yer-imi ${yi ? 'var' : ''}">${yi ? '★' : '☆'}</button>
        <button data-is="kopyala">⧉</button>
      </div>
    </article>`;
  });
}
function mushafAyetHtml(c, a, k, idli) {
  return ile(c, () => {
    const ok = okMu(), d = dyAyet(a), n = c.s.id;
    const kelHtml = ok ? `<span class="ok-ayet">${h(aa(a))}</span>` : (a.kelimeler || []).length
      ? (d && !d.w ? `<span class="k">${lafz(d.t)}</span>` : kelGrubu(a).map(([i, j]) => `<span class="k${kelSinifi(n, a, i, j)}" data-i="${i}">${lafz(kel(a, i))}</span>`).join(' '))
      : `<span class="k">${h(aa(a))}</span>`;
    return `<span class="ayet m${ayetSinif(n, a.n)}${ok && ayetteTekrarMi(n, a) ? ' tekrar-var' : ''}"${idli ? ` id="a${a.n}"` : ''} data-s="${n}" data-k="${k}" data-r="${n}:${a.n}">${kelHtml}${d && d.s ? ' ۩' : ''} <button class="ayet-son" data-is="mealler" aria-label="${a.n}. ayet">${ok ? a.n : (tr() ? '۝' : '') + rakam(a.n)}</button> </span>`;
  });
}
function mushafBaslikHtml(c) {
  const s = c.s, n = s.id, ok = okMu();
  return `<div class="m-sure-baslik"><span>${ok ? `${h(s.ad)} Sûresi · ${h(s.anlam || '')}` : `سُورَةُ ${h(s.arapca || '')} ${s.anlam === 'Medenî' ? 'مَدَنِيَّةٌ' : 'مَكِّيَّةٌ'}`}</span></div>${n !== 1 && n !== 9 ? `<div class="m-besmele">${lafz(ile(c, besmele))}</div>` : ''}`;
}
function mushafUstHtml(c, y) {
  return okMu() ? `<div class="m-ust"><span>${h(c.s.ad)}</span><span>${y.p}</span><span>${y.j}. Cüz</span></div>`
    : `<div class="m-ust"><span>الجزء ${rakam(y.j)}</span><span>${rakam(y.p)}</span><span>${h(c.s.arapca || '')}</span></div>`;
}
function kartSureBaslikHtml(c) {
  const s = c.s, n = s.id;
  return `<div class="k-sure">${okMu() ? '' : `<div class="ar">${h(s.arapca || '')}</div>`}<b>${n}. ${h(s.ad)}</b><small>${h(s.anlam || '')}${s.ayet ? ` · ${s.ayet} ayet` : ''}</small></div>${n !== 1 && n !== 9 ? `<div class="besmele">${lafz(ile(c, besmele))}</div>` : ''}`;
}

// Kelimeye dokununca kelime paneli, ayet numarasına / düğmelere dokununca ayet paneli; her durumda ayet işaretlenir.
function okumaTikla(e) {
  const tc = e.target.closest('[data-tm]');
  if (tc) { const [l, i] = tc.dataset.tm.split(':'); return temaAc(l, +i); }
  const ayetEl = e.target.closest('.ayet[data-r]');
  if (!ayetEl) {
    if (isaret && !e.target.closest('button, a, input, select, audio, .sure-kapak, .o-arac, .o-alt, .o-ses')) isaretle(null);
    return;
  }
  const c = baglamHemen(+ayetEl.dataset.s);
  if (!c) return;
  gecerli = c;
  const k0 = +ayetEl.dataset.k, a = c.sv.ayetler[k0], ref = ayetEl.dataset.r;
  const k = e.target.closest('.k[data-i]');
  if (k) {
    isaretle(ref);
    kelSec({ s: c.s.id, a: a.n, i: +k.dataset.i, k: kelAnahtar(a.kelimeler[+k.dataset.i]) });
    return kelimeAc(a, +k.dataset.i);
  }
  const b = e.target.closest('[data-is]');
  if (b) {
    isaretle(ref);
    const is = b.dataset.is;
    if (is === 'yerimi') return yerImiDegistir(ref, b);
    if (is === 'kopyala') return kopyala(a, c.meal[k0]);
    return ayetAc(a, is);
  }
  if (ayar.mushaf && okMu()) { isaretle(ref); return ayetAc(a, 'mealler'); }
  isaretle(isaret === ref ? null : ref); // kartın boş yerine dokunmak işareti açar / kaldırır
}

async function sureGoster(n, hedefAyet, bitisAyet, isaretsiz) {
  seciliAralik = bitisAyet && hedefAyet ? { s: n, a1: hedefAyet, a2: bitisAyet } : null;
  if (hedefAyet > 1 && !bitisAyet && !isaretsiz) isaretle(`${n}:${hedefAyet}`);
  if (kitapModu()) {
    try { return await sayfaOku(n, hedefAyet || 1, hedefAyet > 1); } catch (e) { console.warn('sayfa görünümü açılamadı', e); }
  }
  return sureKaydir(n, hedefAyet);
}

/* ---------- aşağı kaydırarak okuma (Ayarlar → Sayfa düzeni) ---------- */
async function sureKaydir(n, hedefAyet) {
  document.body.classList.remove('okuyucu-modu');
  const ana = $('#ana');
  ana.onclick = null;
  ana.innerHTML = '<div class="yukleniyor">Sure yükleniyor…</div>';
  let sureler, c, ek;
  try { [sureler, c, ek] = await Promise.all([veri.sureler(), baglam(n), ekVeri()]); } catch (e) { return hataGoster(e); }
  const { s, sv } = c;
  const mushaf = !!ayar.mushaf;
  onbellekSureler = sureler;
  gecerli = c;
  $('#baslik').textContent = `${n}. ${s.ad}`;

  const mushafHtml = () => {
    let html = '', sayfa = null;
    const ok = okMu();
    sv.ayetler.forEach((a, k) => {
      const d = ile(c, () => dyAyet(a));
      const sy = d ? d.p : a.sayfa, cz = d ? d.j : a.cuz;
      if (k === 0 || (sy && sy !== sayfa)) {
        if (k > 0) html += '</div></div></div>';
        sayfa = sy;
        html += `<div class="m-sayfa">${mushafUstHtml(c, { p: sy || '', j: cz || '' })}<div class="m-cerceve">${k === 0 ? mushafBaslikHtml(c) : ''}<div class="m-metin" ${ok ? 'dir="ltr" lang="tr"' : 'dir="rtl" lang="ar"'}>`;
      }
      html += mushafAyetHtml(c, a, k, true);
    });
    return html + `</div></div></div><p class="kaynak" style="text-align:center">${ok ? 'Ayete dokununca meali, kelime manaları ve yorumlar açılır.' : 'Kelimeye dokununca manası, ayet numarasına dokununca meal, katmanlar ve yorumlar açılır.'}</p>`;
  };

  ana.innerHTML = `
    <div class="sure-kapak${mushaf ? ' kucuk' : ''}">
      ${mushaf || okMu() ? '' : `<div class="ar">${h(s.arapca || '')}</div>`}
      <h1>${h(s.ad)}</h1>
      <p>${h(s.anlam || '')}${s.ayet ? ` · ${s.ayet} ayet` : ''}</p>
      <div class="kapak-butonlar">
        <button class="hap ${mushaf ? 'aktif' : ''}" id="tMushaf">📖 Mushaf (mealsiz)</button>
        ${mushaf ? '' : `<button class="hap ${ayar.kt ? 'aktif' : ''}" id="tKt">Kelime meali</button>
        ${okMu() ? '' : `<button class="hap ${ayar.ko ? 'aktif' : ''}" id="tKo">Kelime okunuşu</button>`}
        <button class="hap ${ayar.okunus ? 'aktif' : ''}" id="tOk">Ayet okunuşu</button>`}
        ${s.ses ? '<button class="hap" id="tSes">▶ Dinle</button>' : ''}
        <button class="hap" id="tHarita">🗺 Yorum haritası</button>
      </div>
      <div id="sesYeri"></div>
      ${okMu() ? '<p class="kaynak" style="margin-top:8px">Latin harfli okunuş Arapça seslerin hepsini karşılamaz; doğru telaffuz için dinleyerek okuyun (▶ Dinle).</p>' : ''}
    </div>
    ${!mushaf && n !== 1 && n !== 9 ? `<div class="besmele">${lafz(ile(c, besmele))}</div>` : ''}
    ${mushaf ? mushafHtml() : sv.ayetler.map((a, k) => kartHtml(c, a, k, ek, true)).join('')}
    <div class="sure-gecis">
      ${n > 1 ? `<button class="hap" id="onceki">‹ ${h((sureler[n - 2] || {}).ad || 'Önceki')}</button>` : '<span></span>'}
      ${n < 114 ? `<button class="hap" id="sonraki">${h((sureler[n] || {}).ad || 'Sonraki')} ›</button>` : ''}
    </div>`;

  $('#tMushaf').onclick = () => { ayar.mushaf = !ayar.mushaf; ayarKaydet(); sureGoster(n, sonGorunen(), null, true); };
  if ($('#tKt')) {
    $('#tKt').onclick = () => { ayar.kt = !ayar.kt; ayarKaydet(); $('#tKt').classList.toggle('aktif', ayar.kt); };
    if ($('#tKo')) $('#tKo').onclick = () => { ayar.ko = !ayar.ko; ayarKaydet(); $('#tKo').classList.toggle('aktif', ayar.ko); };
    $('#tOk').onclick = () => { ayar.okunus = !ayar.okunus; ayarKaydet(); sureGoster(n, sonGorunen(), null, true); };
  }
  $('#tHarita').onclick = () => git(`#/harita/${n}`);
  if ($('#tSes')) $('#tSes').onclick = () => { $('#sesYeri').innerHTML = `<audio controls autoplay src="${h(s.ses)}" style="width:100%;margin-top:10px"></audio>`; };
  if ($('#onceki')) $('#onceki').onclick = () => git(`#/s/${n - 1}/1`);
  if ($('#sonraki')) $('#sonraki').onclick = () => git(`#/s/${n + 1}/1`);
  ana.onclick = okumaTikla;
  ana.onkeydown = (e) => { if (e.key === 'Enter' && e.target.classList.contains('k')) e.target.click(); };

  if (gozlemci) gozlemci.disconnect();
  gozlemci = new IntersectionObserver((girdiler) => {
    for (const g of girdiler) if (g.isIntersecting) { const a = +g.target.id.slice(1); depo.koy('son', isaret === `${n}:${a}` ? { s: n, a, i: 1 } : { s: n, a }); }
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('.ayet[id]').forEach((el) => gozlemci.observe(el));

  const el = hedefAyet && hedefAyet > 1 ? document.getElementById('a' + hedefAyet) : null;
  if (el) el.scrollIntoView({ block: 'start' }); else window.scrollTo(0, 0);
}
function sonGorunen() {
  if (okuyucuAcik()) { const y = okuyucu.liste[okuyucu.i]; return gecerli && y.bas[0] === gecerli.s.id ? y.bas[1] : null; }
  const s = depo.al('son', null); return s && gecerli && s.s === gecerli.s.id ? s.a : null;
}

/* ---------- kitap gibi okuma: Türkiye mushafının sayfa düzeni, sayfalar sağdan sola çevrilir ---------- */
const okuyucu = { liste: null, i: 0, slot: [], surum: 0, mesgul: false, surukle: false, ek: null };
const kitapModu = () => ayar.duzen !== 'kaydir';
const okuyucuAcik = () => document.body.classList.contains('okuyucu-modu') && !!$('#kitap') && !!okuyucu.liste;

// data/sayfalar.json: her sayfanın ilk ayeti ve cüzü (tr: Diyanet mushafı, md: Medine Mushafı)
async function yapraklarAl() {
  const [dz, sureler] = await Promise.all([veri.sayfalar(), veri.sureler()]);
  const tur = yz() === 'medine' || !dz.tr ? 'md' : 'tr';
  if (yapraklarAl[tur]) return yapraklarAl[tur];
  const sayilar = {};
  sureler.forEach((s) => (sayilar[s.id] = s.ayet));
  const sayi = (s) => sayilar[s] || 0;
  const bas = dz[tur];
  const L = bas.map(([s, a, j], i) => {
    const nx = bas[i + 1];
    const son = !nx ? [114, sayi(114)] : nx[1] > 1 ? [nx[0], nx[1] - 1] : [nx[0] - 1, sayi(nx[0] - 1)];
    return { p: i + 1, j, bas: [s, a], son };
  });
  // Türkiye mushafında 1. sayfa karşılıklı iki tezhipli sayfadır: Fâtiha ve Bakara 1-5
  if (L[0].son[0] === 2) L.splice(0, 1, { p: 1, j: 1, bas: [1, 1], son: [1, sayi(1)], acilis: 1 }, { p: 1, j: 1, bas: [2, 1], son: L[0].son, acilis: 2 });
  else { L[0].acilis = 1; L[1].acilis = 2; }
  L.sayi = sayi;
  L.tur = tur;
  return (yapraklarAl[tur] = L);
}
function yaprakBul(L, s, a) {
  let lo = 0, hi = L.length - 1;
  while (lo < hi) {
    const m = (lo + hi + 1) >> 1, [bs, ba] = L[m].bas;
    if (bs < s || (bs === s && ba <= a)) lo = m; else hi = m - 1;
  }
  return lo;
}
function yaprakParcalari(L, y) {
  const out = [];
  let [s, a] = y.bas;
  while (s < y.son[0]) { out.push({ n: s, a1: a, a2: L.sayi(s) }); s++; a = 1; }
  out.push({ n: s, a1: a, a2: y.son[1] });
  return out;
}
const yapraktaMi = (y, s, a) => (s > y.bas[0] || (s === y.bas[0] && a >= y.bas[1])) && (s < y.son[0] || (s === y.son[0] && a <= y.son[1]));

async function yaprakHtml(i) {
  const L = okuyucu.liste, y = L[i];
  const parcalar = yaprakParcalari(L, y);
  const cs = await Promise.all(parcalar.map((p) => baglam(p.n)));
  const mushaf = !!ayar.mushaf, ok = okMu();
  let govde = '';
  parcalar.forEach((p, x) => {
    const c = cs[x], secili = [];
    c.sv.ayetler.forEach((a, k) => { if (a.n >= p.a1 && a.n <= p.a2) secili.push([a, k]); });
    if (mushaf) {
      if (p.a1 === 1) govde += mushafBaslikHtml(c);
      govde += `<div class="m-metin" ${ok ? 'dir="ltr" lang="tr"' : 'dir="rtl" lang="ar"'}>${secili.map(([a, k]) => mushafAyetHtml(c, a, k)).join('')}</div>`;
    } else {
      if (p.a1 === 1) govde += kartSureBaslikHtml(c);
      govde += secili.map(([a, k]) => kartHtml(c, a, k, okuyucu.ek)).join('');
    }
  });
  if (mushaf) return `<div class="m-sayfa y-mushaf${y.acilis ? ' acilis' : ''}">${mushafUstHtml(cs[0], y)}<div class="m-cerceve"><div class="m-ic">${govde}</div></div></div>`;
  const adlar = [...new Set(cs.map((c) => c.s.ad))];
  return `<div class="k-sayfa"><div class="k-ust"><span>${h(adlar.join(' · '))}</span><span>Sayfa ${y.p} · ${y.j}. Cüz</span></div>${govde}<div class="k-son">— ${y.p} —</div></div>`;
}

// Bir yaprağı (sayfa yuvasını) i. sayfayla doldurur; aynı sayfa zaten çiziliyse dokunmaz.
function slotDoldur(el, i) {
  const ic = el.firstElementChild;
  const tur = `${i}|${okuyucu.surum}|${ayar.mushaf ? 'm' : 'k'}|${L_tur()}`;
  if (el.dataset.tur === tur && el._soz) return el._soz;
  el.dataset.tur = tur;
  if (i < 0 || i >= okuyucu.liste.length) { ic.innerHTML = ''; return (el._soz = Promise.resolve()); }
  if (el !== okuyucu.slot[1]) ic.innerHTML = '<div class="yukleniyor">Sayfa hazırlanıyor…</div>';
  return (el._soz = (async () => {
    let html;
    try { html = await yaprakHtml(i); } catch (e) { html = `<div class="hata">Sayfa yüklenemedi.<br><small>${h(e.message || e)}</small></div>`; }
    if (el.dataset.tur !== tur) return;
    ic.innerHTML = html;
    ic.scrollTop = 0;
    if (ayar.mushaf) await sigdir(el);
  })());
}
const L_tur = () => (okuyucu.liste && okuyucu.liste.tur) || '';

function rolUygula() {
  const [o, s, n] = okuyucu.slot;
  for (const [el, r] of [[o, 'y-o'], [s, 'y-s'], [n, 'y-n']]) { el.className = 'yaprak ' + r; el.style.transition = ''; el.style.transform = ''; }
}
function gecisBitti(el, ms) {
  return new Promise((r) => {
    let t = null;
    const f = (e) => { if (e && e.target !== el) return; el.removeEventListener('transitionend', f); clearTimeout(t); r(); };
    el.addEventListener('transitionend', f);
    t = setTimeout(f, ms + 90);
  });
}
// Sayfa çevirme: sonraki sayfa (yon 1) için üstteki sayfa sağ kenarı (cilt) etrafında döner;
// önceki sayfa (yon -1) sağdan gelip üstü kapatır. aci: sürüklemede kalınan açı.
async function tamamla(yon, onay, aci, hedefI) {
  if (hedefI == null) hedefI = okuyucu.i + yon;
  const [o, s, n] = okuyucu.slot;
  const el = yon > 0 ? s : o;
  okuyucu.mesgul = true;
  el.classList.add('hareket');
  const varis = yon > 0 ? (onay ? 100 : 0) : (onay ? 0 : 100);
  if (aci == null) { aci = yon > 0 ? 0 : 92; el.style.transition = 'none'; el.style.transform = `rotateY(${aci}deg)`; void el.offsetWidth; }
  const ms = Math.round(140 + 430 * Math.abs(varis - aci) / 100);
  el.style.transition = `transform ${ms}ms cubic-bezier(.32,.1,.25,1)`;
  el.style.transform = `rotateY(${varis}deg)`;
  await gecisBitti(el, ms);
  if (onay) { okuyucu.slot = yon > 0 ? [s, n, o] : [n, o, s]; okuyucu.i = hedefI; }
  rolUygula();
  okuyucu.mesgul = false;
  if (onay) {
    slotDoldur(okuyucu.slot[2], hedefI + 1);
    slotDoldur(okuyucu.slot[0], hedefI - 1);
    sayfaDegisti();
  }
}
async function sayfaCevir(yon) {
  if (okuyucu.mesgul || !okuyucuAcik()) return;
  const hedef = okuyucu.i + yon;
  if (hedef < 0 || hedef >= okuyucu.liste.length) return bildir(yon > 0 ? 'Son sayfa' : 'İlk sayfa');
  const el = yon > 0 ? okuyucu.slot[2] : okuyucu.slot[0];
  await Promise.race([slotDoldur(el, hedef), new Promise((r) => setTimeout(r, 1200))]);
  if (!okuyucu.mesgul) await tamamla(yon, true, null);
}
async function atla(i) {
  while (okuyucu.mesgul) await new Promise((r) => setTimeout(r, 60));
  if (i === okuyucu.i) return;
  const yon = i > okuyucu.i ? 1 : -1;
  await slotDoldur(yon > 0 ? okuyucu.slot[2] : okuyucu.slot[0], i);
  await tamamla(yon, true, null, i);
}
async function yaprakGoster(i) {
  okuyucu.i = i;
  rolUygula();
  const [o, s, n] = okuyucu.slot;
  await slotDoldur(s, i);
  slotDoldur(n, i + 1);
  slotDoldur(o, i - 1);
  sayfaDegisti();
}
function sayfaDegisti() {
  if (!okuyucuAcik()) return;
  const L = okuyucu.liste, y = L[okuyucu.i];
  const [s, a] = y.bas;
  const c = baglamHemen(s);
  if (c) gecerli = c;
  const adlar = yaprakParcalari(L, y).map((p) => (onbellekSureler || []).find((x) => x.id === p.n)).filter(Boolean);
  $('#baslik').textContent = adlar.length > 1 ? adlar.map((x) => x.ad).join(' · ') : `${s}. ${adlar[0] ? adlar[0].ad : ''}`;
  $('#oBilgi').innerHTML = `Sayfa <b>${y.p}</b> / ${L[L.length - 1].p} · ${y.j}. Cüz <span class="o-ac">▾</span>`;
  $('#oSonraki').disabled = okuyucu.i >= L.length - 1;
  $('#oOnceki').disabled = okuyucu.i <= 0;
  let son = { s, a };
  if (isaret) { const [is, ia] = isaret.split(':').map(Number); if (yapraktaMi(y, is, ia)) son = { s: is, a: ia, i: 1 }; }
  depo.koy('son', son);
  try { history.replaceState(null, '', `#/sayfa/${s}/${a}`); } catch {}
  secimCubugu(true);
}
// Kelime kelime görünümünde sayfa içinde hedef ayete kaydır
function hedefeKaydir(ref) {
  const ic = okuyucu.slot[1].firstElementChild;
  const el = ic.querySelector(`.ayet[data-r="${ref}"]`);
  if (el && !ayar.mushaf) ic.scrollTop = Math.max(0, el.offsetTop - 8);
}

// Mushaf sayfası ekrana sığdırılır (basılı mushaftaki gibi kaydırmadan tek sayfa)
const fontAile = () => (okMu() ? '"Source Serif 4"' : dyMi() ? 'ScheherazadeYerel' : tr() ? 'AmiriQuranYerel' : 'UthmanicHafs');
function fontHazir() {
  if (!document.fonts || !document.fonts.load) return Promise.resolve();
  return Promise.race([document.fonts.load(`20px ${fontAile()}`, okMu() ? 'Rahmân' : 'بِسْمِ').catch(() => {}), new Promise((r) => setTimeout(r, 2000))]);
}
async function sigdir(el) {
  const cer = el.querySelector('.m-cerceve'), ic = el.querySelector('.m-ic');
  if (!cer || !ic) return;
  await fontHazir();
  if (!cer.isConnected || !cer.clientHeight) return;
  const st = getComputedStyle(cer);
  const H = cer.clientHeight - parseFloat(st.paddingTop) - parseFloat(st.paddingBottom) - 2;
  const acilis = !!el.querySelector('.acilis');
  const LH = okMu() ? 1.75 : 2.05;
  const sigar = () => ic.scrollHeight <= H && ic.scrollWidth <= ic.clientWidth + 2;
  ic.style.setProperty('--lhk', '1');
  let lo = 9, hi = Math.max(14, Math.min(64, H / ((acilis ? 8.5 : 15) * LH))), iyi = lo;
  ic.style.fontSize = hi + 'px';
  if (sigar()) iyi = hi;
  else for (let t = 0; t < 10; t++) { const m = (lo + hi) / 2; ic.style.fontSize = m + 'px'; if (sigar()) { iyi = m; lo = m; } else hi = m; }
  // çeyrek piksele yuvarla ve doğrula (kesirli puntolarda satır kırılması bir anda değişebilir)
  let f = Math.floor(iyi * 4) / 4;
  ic.style.fontSize = f + 'px';
  for (let t = 0; t < 16 && f > 9 && !sigar(); t++) { f -= 0.25; ic.style.fontSize = f + 'px'; }
  // boşluk kaldıysa satır aralığını açarak sayfayı doldur (basılı mushaftaki gibi)
  if (!acilis && ic.scrollHeight < H * 0.965) {
    let a = 1, b = 1.32, k = 1;
    for (let t = 0; t < 7; t++) { const m = (a + b) / 2; ic.style.setProperty('--lhk', m.toFixed(3)); if (ic.scrollHeight <= H) { k = m; a = m; } else b = m; }
    ic.style.setProperty('--lhk', k.toFixed(3));
    if (ic.scrollHeight > H) ic.style.setProperty('--lhk', '1');
  }
}

// Parmakla çevirme: sağa çekince sonraki, sola çekince önceki sayfa (Kur'an sağdan sola okunur)
function surukleKur(kitap) {
  let g = null;
  kitap.addEventListener('pointerdown', (e) => {
    okuyucu.surukle = false;
    if (okuyucu.mesgul || (e.pointerType === 'mouse' && e.button !== 0)) { g = null; return; }
    g = { x: e.clientX, y: e.clientY, id: e.pointerId, yon: 0, w: kitap.clientWidth || 1, iz: [[e.timeStamp, e.clientX]], aci: 0 };
  });
  kitap.addEventListener('pointermove', (e) => {
    if (!g || e.pointerId !== g.id || okuyucu.mesgul) return;
    const dx = e.clientX - g.x, dy = e.clientY - g.y;
    if (!g.yon) {
      if (Math.abs(dx) < 12 && Math.abs(dy) < 12) return;
      if (Math.abs(dx) < Math.abs(dy) * 1.3) { g = null; return; } // dikey kaydırma
      const yon = dx > 0 ? 1 : -1, hedef = okuyucu.i + yon;
      if (hedef < 0 || hedef >= okuyucu.liste.length) { g = null; bildir(yon > 0 ? 'Son sayfa' : 'İlk sayfa'); return; }
      g.yon = yon;
      g.el = yon > 0 ? okuyucu.slot[1] : okuyucu.slot[0];
      try { kitap.setPointerCapture(e.pointerId); } catch {}
      kitap.classList.add('suruklu');
      okuyucu.surukle = true;
      g.el.classList.add('hareket');
      g.el.style.transition = 'none';
    }
    g.iz.push([e.timeStamp, e.clientX]);
    if (g.iz.length > 12) g.iz.shift();
    const u = Math.min(g.w, Math.max(0, g.yon * dx)) / g.w;
    g.aci = (g.yon > 0 ? Math.acos(1 - u) : Math.acos(u)) * 57.29578;
    g.el.style.transform = `rotateY(${g.aci.toFixed(2)}deg)`;
    if (e.cancelable) e.preventDefault();
  });
  const birak = (e) => {
    if (!g || e.pointerId !== g.id) return;
    const s = g; g = null;
    kitap.classList.remove('suruklu');
    if (!s.yon) return;
    const u = Math.max(0, s.yon * (e.clientX - s.x));
    // fırlatma hızı: bırakmadan önceki son 100 ms (parmak durup bekletildiyse hız sıfırdır)
    const iz = s.iz.filter(([t]) => e.timeStamp - t <= 100);
    const v = iz.length > 1 ? (iz[iz.length - 1][1] - iz[0][1]) / Math.max(16, iz[iz.length - 1][0] - iz[0][0]) : 0;
    const onay = e.type !== 'pointercancel' && (u > s.w * 0.18 || s.yon * v > 0.35);
    tamamla(s.yon, onay, s.aci);
  };
  kitap.addEventListener('pointerup', birak);
  kitap.addEventListener('pointercancel', birak);
  kitap.addEventListener('click', (e) => { if (okuyucu.surukle) { e.stopPropagation(); e.preventDefault(); okuyucu.surukle = false; } }, true);
}

function aracCiz() {
  const arac = $('#oArac');
  if (!arac) return;
  const m = !!ayar.mushaf;
  arac.innerHTML = `<button class="hap ${m ? 'aktif' : ''}" data-ar="mushaf">📖 Mushaf</button><button class="hap ${!m ? 'aktif' : ''}" data-ar="kelime">☰ Kelime</button>${m ? '' : `${okMu() ? '' : `<button class="hap ${ayar.ko ? 'aktif' : ''}" data-ar="ko">Okunuş</button>`}<button class="hap ${ayar.kt ? 'aktif' : ''}" data-ar="kt">Anlam</button><button class="hap ${ayar.okunus ? 'aktif' : ''}" data-ar="ok">Ayet okunuşu</button>`}<button class="hap" data-ar="harita">🗺 Yorum haritası</button>`;
  arac.onclick = (e) => {
    const b = e.target.closest('[data-ar]');
    if (!b) return;
    const x = b.dataset.ar;
    if (x === 'harita') { const y = okuyucu.liste[okuyucu.i]; return git(`#/harita/${y.bas[0]}`); }
    if (x === 'mushaf' || x === 'kelime') { if ((x === 'mushaf') !== !!ayar.mushaf) { ayar.mushaf = x === 'mushaf'; ayarKaydet(); okuyucuYenile(); } }
    else if (x === 'ko') { ayar.ko = !ayar.ko; ayarKaydet(); b.classList.toggle('aktif', ayar.ko); }
    else if (x === 'kt') { ayar.kt = !ayar.kt; ayarKaydet(); b.classList.toggle('aktif', ayar.kt); }
    else if (x === 'ok') { ayar.okunus = !ayar.okunus; ayarKaydet(); okuyucuYenile(); }
  };
}
async function sesCal() {
  const y = okuyucu.liste[okuyucu.i];
  let c; try { c = await baglam(y.bas[0]); } catch { return; }
  const yer = $('#sesYeri');
  if (!yer) return;
  if (!c.s.ses) return bildir('Bu sure için ses kaydı bulunamadı');
  yer.hidden = false;
  yer.innerHTML = `<span class="o-ses-ad">${h(c.s.ad)}</span><audio controls autoplay src="${h(c.s.ses)}"></audio><button class="ikon" data-kapat aria-label="Kapat">✕</button>`;
  yer.querySelector('[data-kapat]').onclick = () => { yer.innerHTML = ''; yer.hidden = true; };
}
function boyutla() {
  const o = $('#okuyucu');
  if (!o) return;
  o.style.height = Math.max(320, window.innerHeight - $('.ust').offsetHeight) + 'px';
  const k = $('#kitap');
  k.classList.toggle('mushaf', !!ayar.mushaf);
  // mushaf sayfası kitap oranında kalsın (geniş ekranda çok yayılmasın)
  k.style.maxWidth = ayar.mushaf ? Math.max(300, Math.round(k.parentElement.clientHeight * 0.7)) + 'px' : '780px';
}
function okuyucuKur(ana, L) {
  document.body.classList.add('okuyucu-modu');
  window.scrollTo(0, 0);
  okuyucu.liste = L;
  okuyucu.mesgul = false;
  ana.innerHTML = `<div class="okuyucu" id="okuyucu">
    <div class="o-arac" id="oArac"></div>
    <div class="kitap-alan"><div class="kitap" id="kitap">
      <div class="yaprak"><div class="y-ic"></div></div><div class="yaprak"><div class="y-ic"></div></div><div class="yaprak"><div class="y-ic"></div></div>
    </div></div>
    <div class="o-ses" id="sesYeri" hidden></div>
    <div class="o-alt">
      <button class="o-ok" id="oSonraki" aria-label="Sonraki sayfa">‹</button>
      <button class="o-bilgi" id="oBilgi" aria-label="Sayfaya ya da cüze git"></button>
      <button class="o-dinle" id="oDinle" aria-label="Sureyi dinle">▶</button>
      <button class="o-ok" id="oOnceki" aria-label="Önceki sayfa">›</button>
    </div>
  </div>`;
  okuyucu.slot = [...ana.querySelectorAll('.yaprak')];
  rolUygula();
  aracCiz();
  boyutla();
  ana.onclick = okumaTikla;
  ana.onkeydown = (e) => { if (e.key === 'Enter' && e.target.classList.contains('k')) e.target.click(); };
  surukleKur($('#kitap'));
  $('#oSonraki').onclick = () => sayfaCevir(1);
  $('#oOnceki').onclick = () => sayfaCevir(-1);
  $('#oBilgi').onclick = sayfaGitPaneli;
  $('#oDinle').onclick = sesCal;
  if (!depo.al('ipucuCevir', false)) { depo.koy('ipucuCevir', true); setTimeout(() => bildir('Sayfayı sağa çekince sonraki, sola çekince önceki sayfa açılır'), 600); }
}
async function okuyucuYenile() {
  if (!okuyucuAcik()) return;
  const y = okuyucu.liste[okuyucu.i];
  let L; try { L = await yapraklarAl(); } catch { return; }
  okuyucu.liste = L;
  okuyucu.surum++;
  aracCiz();
  boyutla();
  await yaprakGoster(yaprakBul(L, y.bas[0], y.bas[1]));
}
function sayfaGitPaneli() {
  const L = okuyucu.liste, y = L[okuyucu.i];
  panelAc(`<div class="bolum-baslik">Sayfaya git</div>
    <div class="ayar-satir"><span>Sayfa (1–${L[L.length - 1].p})</span><span><input type="number" inputmode="numeric" id="gSayfa" min="1" max="${L[L.length - 1].p}" value="${y.p}" class="sayi-kutu"> <button class="hap aktif" id="gGit">Git</button></span></div>
    <div class="bolum-baslik">Cüze git</div>
    <div class="cuz-izgara">${Array.from({ length: 30 }, (_, k) => `<button class="hap ${y.j === k + 1 ? 'aktif' : ''}" data-cz="${k + 1}">${k + 1}</button>`).join('')}</div>
    <p class="kaynak">Sayfa numaraları ${L.tur === 'md' ? 'Medine Mushafı' : 'Diyanet (Türkiye) mushafı'} düzenine göredir: her cüz 20 sayfa, her sayfa ayet sonuyla biter. Sayfayı sağa çekince sonraki, sola çekince önceki sayfa açılır; ‹ › düğmeleri ve klavyede ← → okları da çevirir.</p>`);
  const git_ = (i) => { panelKapat(); if (i >= 0) atla(i); };
  $('#gGit').onclick = () => { const p = Math.min(L[L.length - 1].p, Math.max(1, Math.round(+$('#gSayfa').value) || 1)); git_(L.findIndex((x) => x.p >= p)); };
  $('#gSayfa').onkeydown = (e) => { if (e.key === 'Enter') $('#gGit').click(); };
  $('#panelIcerik .cuz-izgara').onclick = (e) => { const b = e.target.closest('[data-cz]'); if (b) git_(L.findIndex((x) => x.j === +b.dataset.cz)); };
}
async function sayfaOku(n, a, hedefli) {
  if (gozlemci) { gozlemci.disconnect(); gozlemci = null; }
  const ana = $('#ana');
  const L = await yapraklarAl(); // dizin yoksa sureGoster kaydırmalı görünüme düşer
  let c, ek, sureler;
  try { [c, ek, sureler] = await Promise.all([baglam(n), ekVeri(), veri.sureler()]); } catch (e) { return hataGoster(e); }
  onbellekSureler = sureler;
  okuyucu.ek = ek;
  const i = yaprakBul(L, n, a);
  if (!okuyucuAcik() || okuyucu.liste !== L) {
    okuyucuKur(ana, L);
    okuyucu.surum++;
    await yaprakGoster(i);
  } else {
    isaretUygula();
    if (i !== okuyucu.i) await atla(i); else sayfaDegisti();
  }
  gecerli = c;
  if (hedefli) hedefeKaydir(`${n}:${a}`);
}
let boyutZamani = null;
window.addEventListener('resize', () => {
  clearTimeout(boyutZamani);
  boyutZamani = setTimeout(() => { if (!okuyucuAcik()) return; boyutla(); if (ayar.mushaf) okuyucu.slot.forEach((el) => sigdir(el)); }, 160);
});
if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', () => { if (okuyucuAcik() && ayar.mushaf) okuyucu.slot.forEach((el) => sigdir(el)); });
document.addEventListener('keydown', (e) => {
  if (!okuyucuAcik() || !$('#panel').hidden || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
  if (e.key === 'ArrowLeft') { e.preventDefault(); sayfaCevir(1); } else if (e.key === 'ArrowRight') { e.preventDefault(); sayfaCevir(-1); }
});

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
      <div class="ar">${lafz(kelG(ayet, i))}</div>
      <div class="ok">${h(okMu() ? (w.ai || w.a || '') : (w.o || ''))}</div>
      <div class="anlam">${h(w.t || w.e || '—')}</div>
      ${(() => {
        const g0 = grupBasi(ayet, i), gr = kelGrubu(ayet).find(([a0]) => a0 === g0);
        if (!gr || gr[1] - gr[0] < 2) return '';
        return `<div class="birlesik">Türkiye mushafında birlikte yazılır: ${ayet.kelimeler.slice(gr[0], gr[1]).map((x, k) => `<button class="hap kucuk-hap ${gr[0] + k === i ? 'aktif' : ''}" data-kb="${gr[0] + k}">${h(x.o || '')} · ${h(x.t || x.e || '')}</button>`).join(' ')}</div>`;
      })()}
      ${w.e ? `<div class="en">EN: ${h(w.e)}</div>` : ''}
      ${w.tk ? '<div class="en">Bu edat/harfin Türkçe karşılığı quran.com İngilizce kelime mealinden aktarılmıştır.</div>' : ''}
    </div>
    <div class="kutu"><h3>Ayet içindeki yeri</h3>
      <div style="font-family:var(--govde);line-height:1.6">${gecerli.sv.ayetler.length ? h(gecerli.s.ad) : ''} ${n}:${ayet.n} — ${i + 1}. kelime</div>
      <div class="yer-metin">${kelGrubu(ayet).map(([g0, g1]) => (i >= g0 && i < g1 ? `<mark>${h(kel(ayet, g0))}</mark>` : h(kel(ayet, g0)))).join(' ')}</div>
    </div>
    <div id="bAlani"></div>
    <div id="enfusAlani"></div>
    <div id="tekrarAlani">${tekrarKutusuHtml(gecerli, ayet, i)}</div>
    <div id="digerAlani"></div>
    <div id="kokAlani">${w.r ? '<div class="yukleniyor">Kök bilgisi yükleniyor…</div>' : `<div class="kutu"><h3>Kök</h3><div class="kaynak">${w.t ? 'Bu kelime için kök kaydı yok (harf-i cer, zamir, edat ya da özel isim olabilir).' : 'Türkçe kelime meali ve kök bilgisi henüz yüklenmedi; şimdilik İngilizce kelime meali gösteriliyor.'}</div></div>`}</div>
    <p class="kaynak"><span class="etiket">Kaynak</span> Türkçe kelime meali ve kök: Açık Kuran (acikkuran.com, CC BY-NC-SA 4.0). İngilizce kelime meali ve okunuş: quran.com.</p>`);
  document.querySelectorAll('#panelIcerik [data-kb]').forEach((b) => (b.onclick = () => { kelSec({ s: n, a: ayet.n, i: +b.dataset.kb, k: kelAnahtar(ayet.kelimeler[+b.dataset.kb]) }); kelimeAc(ayet, +b.dataset.kb); }));
  tekrarKutusuBagla(n);
  bSirriKutusu(w, ayet, i).then((x) => { const y = $('#bAlani'); if (x && y) y.innerHTML = x; }).catch(() => {});
  enfusKelimeKutusu(ayet, i).then((x) => { const y = $('#enfusAlani'); if (x && y) { y.innerHTML = x; y.onclick = (e) => { enfusTikla(e); }; } }).catch(() => {});
  digerAyetlerKutusu(w, ayet, i).then((x) => { const y = $('#digerAlani'); if (x && y) { y.innerHTML = x; digerBagla(y); } }).catch(() => {});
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
  const zt = await zitlikKokKutusu(w.r, w).catch(() => '');
  const kk = await kitapKavramKutusu(w).catch(() => '');
  const dk = await derinKokKutusu(w, ayet).catch(() => '');
  alan.innerHTML = `
    <div class="kutu">
      <h3>${kelimeYazi(ayet, i)} <span class="kok-ok">kelimesinin kökü</span> <span class="kok-ar">${h(kok.ar || w.ra || '')}</span> <span style="font-weight:400;color:var(--soluk)">${h(kok.okunus || kok.latin || '')}</span></h3>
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
  if (dk) {
    alan.insertAdjacentHTML('afterbegin', dk);
    alan.querySelectorAll('.derin-kutu [data-derin]').forEach((b) => (b.onclick = () => ayetAc(ayet, 'derin')));
  }
  if (kk) {
    alan.insertAdjacentHTML('beforeend', kk);
    alan.querySelectorAll('.kitap-kutu [data-kitap]').forEach((b) => (b.onclick = () => { panelKapat(); git('#/kitap/' + KITAP_ID); }));
  }
  if (zt) {
    alan.insertAdjacentHTML('beforeend', zt);
    alan.querySelectorAll('.zitlik-kutu [data-r]').forEach((b) => (b.onclick = () => { const [s2, a2] = b.dataset.r.split(':'); panelKapat(); git(`#/s/${s2}/${a2}`); }));
  }
  const ku = $('.kullanimlar', alan);
  const kokGit = (r) => { const [s, a] = r.split(':'); panelKapat(); if (isaret) isaretle(null); git(`#/k/${s}/${a}/-/${encodeURIComponent(w.r)}`); };
  if (ku) ku.onclick = (e) => { const b = e.target.closest('[data-r]'); if (b) kokGit(b.dataset.r); };
  const ky = $('#kokYerler');
  if (ky) ky.onclick = (e) => {
    if (e.target.id === 'dahaYer') { ky.innerHTML = yerler.map((r) => `<button data-r="${r}">${r}</button>`).join(''); return; }
    const b = e.target.closest('[data-r]'); if (b) kokGit(b.dataset.r);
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
      <button class="hap" data-s="derin">🔎 Derin</button>
      <button class="hap" data-s="enfus">🪞 Enfüs</button>
      <button class="hap" data-s="katman">◈ Katmanlar</button>
      <button class="hap" data-s="tasavvuf">✦ Tasavvufî</button>
      <button class="hap" data-s="tefekkur">☾ Tefekkür</button>
      <button class="hap" data-s="zitlik">⚖ Zıtlık</button>
      <button class="hap" data-s="kitap">📖 Kitap</button>
      <button class="hap" data-s="tefsir">❖ Tefsir</button>
    </div>
    <div id="sekmeIcerik"></div>`);
  const sekmeler = $('.sekmeler');
  const sec = (s) => {
    sekmeler.querySelectorAll('button').forEach((b) => b.classList.toggle('aktif', b.dataset.s === s));
    if (s === 'mealler') mealSekmesi(ayet);
    else if (s === 'katman') katmanSekmesi(ayet);
    else if (s === 'tasavvuf') tasavvufSekmesi(ayet);
    else if (s === 'tefekkur') tefekkurSekmesi(ayet);
    else if (s === 'zitlik') zitlikSekmesi(ayet);
    else if (s === 'kitap') kitapSekmesi(ayet);
    else if (s === 'derin') derinSekmesi(ayet);
    else if (s === 'enfus') enfusSekmesi(ayet);
    else tefsirSekmesi(ayet);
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
  return (d.body.textContent || '').split(/\n+/).map((x) => x.replace(/\s+/g, ' ').trim())
    .filter((x) => x && !/^[\s|:\-–—*_=.]+$/.test(x));
}

function tefsirSekmesi(ayet) {
  const yer = $('#sekmeIcerik');
  yer.innerHTML = `<p class="kaynak">Klasik ve çağdaş tefsirler. Olayın arka planı için Esbâbü'n-Nüzûl'e, derin inceleme için Râzî'ye, Türkiye'nin itikadî geleneği için Mâtürîdî'ye bakın.</p><div class="tefsirListe"></div>`;
  eserListesi($('.tefsirListe', yer), ayet, TEFSIRLER, true);
}

/* ---------- tasavvufî sekme: mana katmanları ---------- */
function tasavvufSekmesi(ayet) {
  const yer = $('#sekmeIcerik');
  yer.innerHTML = `
    <details class="kutu mana-katman">
      <summary><b>Mana katmanları: zâhir ve bâtın</b> <small>(okumak için dokunun)</small></summary>
      <p>Sûfî müfessirler ayetin lafzî (<b>zâhirî</b>) manasını esas alır, ardından kalbe ve nefse dönük <b>işaretlere</b> geçer. Tüsterî tefsirinin girişinde her ayetin bir zâhiri, bir bâtını, bir haddi ve bir matla'ı olduğu nakledilir: <b>zâhir</b> okunuşu ve lafzın manası, <b>bâtın</b> ondan çıkarılan anlayış, <b>had</b> helâl ve haramı, <b>matla'</b> ise kalbin, Allah'ın lütfettiği bir kavrayışla ayetten murad edilene muttali olmasıdır.</p>
      <p><b>Ölçü:</b> İşârî yorum; ayetin açık manasıyla ve dinin esaslarıyla çelişmemek, "ayetten kastedilen yalnız budur" denmemek şartıyla kabul görmüştür. Zâhiri inkâr eden bâtınî te'viller ise âlimlerce reddedilmiştir. Bu yüzden aşağıdaki yorumları, ayetin mealinin yerine değil, üzerine okuyun.</p>
      <p class="kaynak" style="margin:0">Eserler Arapça asıllarıyla verilir; "Türkçeye çevir" düğmesi makine çevirisidir. İşaret bölümleri <span class="isaret-ornek">altın çizgiyle</span> belirtilir. Yapay zekâ yorumu eklenmemiştir.</p>
    </details>
    ${TASAVVUF_KATMANLARI.map((k, ki) => `<div class="katman-grup"><div class="kg-baslik">${h(k.baslik)}</div><div class="kg-aciklama">${h(k.aciklama)}</div><div class="kg-liste" data-k="${ki}"></div></div>`).join('')}`;
  const tumu = [];
  TASAVVUF_KATMANLARI.forEach((k, ki) => tumu.push(eserListesi($(`.kg-liste[data-k="${ki}"]`, yer), ayet, k.eserler, false)));
  // bu ayete doğrudan yorumu olan ilk eseri aç
  Promise.all(tumu).then((kartlar) => {
    const ilk = kartlar.flat().find((x) => x.durum === 'var');
    if (ilk) ilk.det.open = true;
  });
}

const dilAdi = (v) => (v.isari || v.dil === 'ar' ? 'Arapça' : v.dil === 'tr' ? 'Türkçe' : 'İngilizce');
const ISARET_RE = /^(الإشارة|الاشارة|إشارة|اشارة|التأويل|وفي التأويلات|قال أهل الإشارة|وقال أهل الحقيقة|وقال أهل الإشارة)|التأويلات النجمية|بلسان الإشارة|بلسان الحقيقة|أهل الإشارة|في الإشارة/;

async function varyantMetni(v, s, a) {
  if (v.api) return { metin: await veri.tefsir(v.api, s, a).catch(() => ''), dil: v.dil };
  try { return { ...(await veri.isari(v.isari, s, a)), dil: 'ar' }; } catch { return { metin: '', dil: 'ar', hata: true }; }
}

// Eser kartları. Her kart açıldığında metni yükler; Promise, kartların bu ayete yorum durumunu döndürür.
function eserListesi(yer, ayet, eserler, ilkAcik) {
  const n = gecerli.s.id;
  yer.innerHTML = eserler.map((t, i) => `
    <details class="tefsir" data-i="${i}" ${ilkAcik && i === 0 ? 'open' : ''}>
      <summary><b>${h(t.ad)}</b><small>${h(t.not)}</small><small class="eser-alt">${t.v.map(dilAdi).join(' · ')} <span class="durum"></span></small></summary>
      <div class="tefsir-govde"><div class="yukleniyor">Yükleniyor…</div></div>
    </details>`).join('');
  const kartlar = [...yer.querySelectorAll('details')];
  const yukle = (det) => {
    if (det.dataset.yuklendi) return; det.dataset.yuklendi = '1';
    const t = eserler[+det.dataset.i];
    const govde = $('.tefsir-govde', det);
    const goster = async (vi, hedefAyet) => {
      const v = t.v[vi];
      const a = hedefAyet || ayet.n;
      const sec = t.v.length > 1 ? `<div class="varyantlar">${t.v.map((x, j) => `<button class="hap ${j === vi ? 'aktif' : ''}" data-v="${j}">${h(x.e || dilAdi(x))}</button>`).join('')}</div>` : '';
      govde.innerHTML = sec + '<div class="yukleniyor">Yükleniyor…</div>';
      const r = await varyantMetni(v, n, a);
      // ilk biçimde metin yoksa (ör. Arapça asıl bu surede yoksa) sıradaki biçime geç
      if (!hedefAyet && !r.metin && !r.onceki && vi + 1 < t.v.length && !govde.dataset.elle) return goster(vi + 1);
      const icerik = document.createElement('div');
      govde.lastElementChild.replaceWith(icerik);
      metinGoster(icerik, r, t, v, n, a, hedefAyet ? `${n}:${a} ayetine ait yorum (müellif ${n}:${ayet.n} ayetini bu bölümle birlikte ele almış olabilir).` : '',
        () => goster(vi, r.onceki));
      govde.querySelectorAll('[data-v]').forEach((b) => (b.onclick = () => { govde.dataset.elle = '1'; goster(+b.dataset.v); }));
    };
    goster(0);
  };
  kartlar.forEach((d) => {
    if (d.open) yukle(d);
    d.addEventListener('toggle', () => d.open && yukle(d));
  });
  // bu ayete doğrudan yorum olup olmadığını (yalnız yerel dizinli eserler için) önceden göster
  return Promise.all(kartlar.map(async (det) => {
    const t = eserler[+det.dataset.i];
    const iv = t.v.find((x) => x.isari);
    let durum = 'bilinmiyor';
    if (iv) {
      try {
        const liste = (await veri.isariDizin(iv.isari))[n] || [];
        durum = liste.includes(ayet.n) ? 'var' : liste.some((x) => x < ayet.n) ? 'onceki' : 'yok';
        if (durum === 'yok' && t.v.some((x) => x.api)) durum = 'bilinmiyor';
      } catch { durum = 'bilinmiyor'; }
      const el = $('.durum', det);
      if (el) el.innerHTML = durum === 'var' ? '<span class="rozet var">bu ayete yorum var</span>' : durum === 'onceki' ? '<span class="rozet">önceki ayetlerle birlikte</span>' : durum === 'yok' ? '<span class="rozet yok">bu ayete yorum yok</span>' : '';
    }
    return { det, durum };
  }));
}

function metinGoster(kap, r, t, v, n, a, ustNot, oncekiAc) {
  const p = paragraflar(r.metin);
  if (!p.length) {
    kap.innerHTML = `<div class="tefsir-metin"><p style="color:var(--soluk)">${r.hata ? 'Metin alınamadı (internet bağlantısı gerekebilir).' : 'Bu eserde bu ayete ait ayrı bir yorum bulunmuyor.'}</p>
      ${r.onceki ? `<p style="color:var(--soluk)">Müellif bu ayeti önceki ayetlerle birlikte ele almış olabilir. En yakın yorum ${n}:${r.onceki} ayetinde.</p><button class="hap oncekiBtn">${n}:${r.onceki} ayetindeki yorumu göster</button>` : ''}</div>`;
    const ob = $('.oncekiBtn', kap); if (ob) ob.onclick = oncekiAc;
    return;
  }
  const isaretli = p.map((x) => ISARET_RE.test(x));
  const isaretSayisi = isaretli.filter(Boolean).length;
  const SINIR = 3500;
  let tamami = false, yalnizIsaret = false;
  const ciz = () => {
    let gosterilen = p.map((x, i) => ({ x, i })).filter((o) => !yalnizIsaret || isaretli[o.i]);
    let kesik = false;
    if (!tamami) {
      let top = 0; const k = [];
      for (const o of gosterilen) { if (top > SINIR && k.length) { kesik = true; break; } k.push(o); top += o.x.length; }
      gosterilen = k;
    }
    const dil = r.dil || v.dil || 'ar';
    kap.innerHTML = `${ustNot ? `<p class="kaynak" style="padding:0 14px">${h(ustNot)}</p>` : ''}
      ${isaretSayisi && isaretSayisi < p.length ? `<div class="tefsir-araclar"><button class="hap isaretBtn ${yalnizIsaret ? 'aktif' : ''}">${yalnizIsaret ? 'Tüm metni göster' : `Yalnız işaret bölümleri (${isaretSayisi})`}</button></div>` : ''}
      <div class="tefsir-metin" ${dil === 'ar' ? 'dir="rtl" lang="ar"' : ''}>${gosterilen.map((o) => `<p${isaretli[o.i] ? ' class="isaret-p"' : ''}>${h(o.x)}</p>`).join('')}</div>
      ${kesik ? `<div class="tefsir-araclar"><button class="hap devamBtn">Devamını oku</button></div>` : ''}
      ${dil !== 'tr' ? `<div class="tefsir-araclar"><button class="hap cevirBtn">Türkçeye çevir (makine çevirisi)</button></div><div class="ceviriYeri"></div>` : ''}
      <div class="tefsir-araclar kaynak">Kaynak: ${h(t.ad)} — ${n}:${a}${v.isari ? ' · Arapça metin: altafsir.com (Hugging Face veri seti)' : ''}</div>`;
    const db = $('.devamBtn', kap); if (db) db.onclick = () => { tamami = true; ciz(); };
    const ib = $('.isaretBtn', kap); if (ib) ib.onclick = () => { yalnizIsaret = !yalnizIsaret; ciz(); };
    const cb = $('.cevirBtn', kap);
    if (cb) cb.onclick = () => cevir(gosterilen.map((o) => o.x), dil, $('.ceviriYeri', kap), cb);
  };
  ciz();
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
      <div class="katman-ust"><span class="katman-ar">${h(kelG(ayet, i))}</span><span><b>${h(w.t || w.e || '')}</b>${k ? ` · kök <span class="kok-ar" style="font-size:20px">${h(k.ar || w.ra || '')}</span>` : ''}</span></div>
      ${manalar.length ? `<div class="katman-mana"><span>Kök manaları:</span> ${manalar.map(h).join(' · ')}</div>` : ''}
      ${diger.length ? `<div class="katman-mana"><span>Başka yerlerde:</span> ${diger.map((u) => h(u.t)).join(' · ')}</div>` : ''}
      ${!k && i >= 0 && !manalar.length ? '<div class="katman-mana"><span>Kök kaydı yok (edat, zamir ya da özel isim)</span></div>' : ''}
    </div>`;
  }).join('');
  yer.innerHTML = `<p class="kaynak">Ayetin her kelimesi, kökünün lügat manaları ve aynı kökün Kur'an'ın başka yerlerindeki karşılıklarıyla birlikte. Bir kelimenin hangi manalara açık olduğunu görmek için.</p>${satirlar}
    <div class="bolum-baslik">Lugat ve i'râb kaynakları</div>
    <div id="lugatYeri"></div>
    <p class="kaynak"><span class="etiket">Kaynak</span> Kök manaları: Açık Kuran. Lugat ve i'râb: klasik Arapça eserler (tafsir_api).</p>`;
  eserListesi($('#lugatYeri'), ayet, LUGAT, false);
}

/* ---------- tefekkür ---------- */
const normE = (t) => String(t || '').replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g, '')
  .replace(/[ٱأإآ]/g, 'ا').replace(/ی/g, 'ي').replace(/ة/g, 'ه').replace(/[^ء-ي]/g, '');
const onekSiz = (t) => (t.length >= 3 && /^[وف]/.test(t) ? t.slice(1) : t);
const ALLAH_SADECE = new Set(['الله', 'لله', 'بالله', 'تالله', 'اللهم']);
const ZAMIR = new Set(['هو', 'انه', 'انك', 'انت']);
const RAB_SOZ = new Set([...ALLAH_SADECE, ...ZAMIR, 'ربك', 'ربكم', 'ربنا', 'ربي', 'ربه', 'ربهم', 'رب', 'ربكما', 'لربك', 'بربك', 'لربكم', 'بربكم', 'لربه']);

// Ayette Allah'a nispetle geçen isimleri bulur. Yalnız açık bağlamda sayılır: "Allah/Rab/O" kelimesinden
// ya da başka bir isimden hemen sonra; harf-i cerli yapılarda ("min dûnillâhi veliyyen" gibi) sayılmaz,
// belirli isimlerde Allah lafzıyla i'rab uyumu aranır.
const EDATLAR = new Set(['عند', 'من', 'عن', 'الى', 'في', 'على', 'دون', 'الي']);
const ONEKLI = new Set(['لله', 'بالله', 'لربك', 'بربك', 'لربكم', 'بربكم', 'لربه']);
const sonHareke = (ham) => {
  const m = String(ham || '').replace(/[\u06D6-\u06ED\s]/g, '').match(/([\u064B-\u0650])[^\u064B-\u0650]*$/);
  if (!m) return '';
  return { '\u064E': 'a', '\u064B': 'a', '\u064F': 'u', '\u064C': 'u', '\u0650': 'i', '\u064D': 'i' }[m[1]] || '';
};
function esmaBul(ayet, esma) {
  const harita = new Map();
  esma.isimler.forEach((x) => x.f.forEach((f) => harita.set(f, x)));
  const ham = ayet.kelimeler.map((w) => w.ai || w.a);
  const kel = ham.map(normE);
  const bulunan = []; let oncekiIsim = false;
  kel.forEach((t, i) => {
    const adaylar = new Set([t, onekSiz(t)]);
    for (const c of [...adaylar]) {
      if (c.startsWith('ال')) adaylar.add(c.slice(2));
      if (c.startsWith('بال')) adaylar.add(c.slice(3));
      if (c.startsWith('ب') && c.length > 3) adaylar.add(c.slice(1));
    }
    for (const c of [...adaylar]) if (c.endsWith('ا') && c.length > 3) adaylar.add(c.slice(0, -1));
    let isim = null;
    for (const c of adaylar) if (harita.has(c)) { isim = harita.get(c); break; }
    if (isim && isim.hareke && !ham[i].includes(isim.hareke)) isim = null;
    if (!isim) { oncekiIsim = false; return; }
    const o1 = onekSiz(kel[i - 1] || ''), o2 = onekSiz(kel[i - 2] || ''), o3 = onekSiz(kel[i - 3] || '');
    const tanimli = /^[وف]?(ال|بال)/.test(t);
    // Allah/Rab kelimesinden sonra: belirliyse i'rab uyumu, belirsizse harf-i cerli yapı olmaması
    const isimSonrasi = (ctx, ctxHam) => {
      if (tanimli) {
        if (!ALLAH_SADECE.has(ctx)) return true;
        const a = sonHareke(ctxHam), b = sonHareke(ham[i]);
        return !a || !b || a === b;
      }
      if (o2 === 'كفى') return true;
      // "nasrallâhi karîb" gibi: Allah lafzı tamlamada (esreli) ise sıfat ondan önceki isme aittir
      if (ALLAH_SADECE.has(ctx) && sonHareke(ctxHam) === 'i') return false;
      return !EDATLAR.has(o2) && !ONEKLI.has(ctx);
    };
    let tamam = false;
    if (isim.her) tamam = true;
    else if (isim.ozel === 'zulcelal') tamam = o1 === 'ذو' || o1 === 'ذي';
    else if (isim.ozel === 'ehad') tamam = o1 === 'الله' && o2 === 'هو';
    else if (oncekiIsim) tamam = true;
    else if (isim.siki) {
      if (isim.cokSiki && !tanimli) tamam = false;
      else tamam = (ALLAH_SADECE.has(o1) && isimSonrasi(o1, ham[i - 1])) || (o1 === 'هو' && ALLAH_SADECE.has(o2)) || (!isim.cokSiki && ZAMIR.has(o1) && tanimli);
    } else if (ZAMIR.has(o1)) tamam = tanimli || o1 === 'انه' || o1 === 'انك';
    else if (RAB_SOZ.has(o1)) tamam = isimSonrasi(o1, ham[i - 1]);
    else tamam = (o1 === 'كان' && RAB_SOZ.has(o2)) || (o1 === 'شيء' && (o2 === 'كل' || o2 === 'بكل')) || (o2 === 'بما' && RAB_SOZ.has(o3));
    if (tamam && !bulunan.includes(isim)) bulunan.push(isim);
    oncekiIsim = tamam;
  });
  return bulunan;
}

const GENEL_SORULAR = [
  'Ayeti yavaşça, üç kez oku. Kalbin hangi kelimede durdu? Orada biraz kal.',
  'Bu ayet sana bir emir mi, bir müjde mi, bir uyarı mı, yoksa bir hatırlatma mı getiriyor?',
  'Bu ayette Rabbin kendini sana nasıl tanıtıyor; hangi sıfatı, hangi hâli öne çıkıyor?',
  'Bu ayeti doğrudan sana söylenmiş gibi oku. Ne duydun?',
  'Ayetten bir cümleyi alıp duaya çevir: Rabbine bunu nasıl söylerdin?',
  'Bu ayet kalbinde hangi duyguyu uyandırıyor: ümit mi, haşyet mi, şükür mü, hayret mi?',
  'Ayetin zâhirî manası açık. Senin iç dünyanda karşılığı ne olabilir? Nefsin, kalbin ve ruhun açısından ayrı ayrı düşün.',
  'Bu ayeti bugün yaşadığın bir olayla birlikte düşün. Ayet o olaya nasıl bir ışık tutuyor?',
];

const defterAl = () => depo.al('defter', {});

async function tefekkurSekmesi(ayet) {
  const yer = $('#sekmeIcerik');
  yer.innerHTML = '<div class="yukleniyor">Hazırlanıyor…</div>';
  const n = gecerli.s.id, ref = `${n}:${ayet.n}`;
  const k = gecerli.sv.ayetler.indexOf(ayet);
  const [kokler, esma, temaD] = await Promise.all([veri.kokler(), veri.esma().catch(() => ({ isimler: [] })), veri.temaDizini().catch(() => ({}))]);
  if ($('#sekmeIcerik') !== yer) return;
  const meal = (gecerli.meal[k] || {}).t || '';
  const isimler = esmaBul(ayet, esma);

  // kelimelerin derinliği: kökü olan ve çok manalı kelimeler
  const kelimeler = ayet.kelimeler.map((w, i) => {
    const kk = w.r ? kokler[w.r] : null;
    if (!kk) return null;
    const manalar = manalaraBol(paragraflar(String(kk.anlam || '').split(/<strong>\s*Türkçe/i)[0]).join(' '));
    return { w, i, kk, manalar, sik: (kk.yer || []).length };
  }).filter((x) => x && x.manalar.length);
  const secilen = [...kelimeler].sort((a, b) => (b.manalar.length - a.manalar.length) || (a.sik - b.sik)).slice(0, 4);

  const sorular = [];
  isimler.slice(0, 2).forEach((x) => sorular.push({ s: `Bu ayette Allah'ın <b>${h(x.ad)}</b> ismi geçiyor: ${h(x.anlam)}. Bu ismin yansımasını bugün hayatında nerede görüyorsun, nerede ona muhtaçsın?` }));
  const derin = secilen.find((x) => x.manalar.length >= 2 && x.sik < 400);
  if (derin) {
    const m = derin.manalar.slice(0, 3).map((x) => `«${h(x)}»`).join(', ');
    sorular.push({ s: `«<span class="ar-ic">${h(kelG(ayet, derin.i))}</span>» kelimesi <span class="ar-ic">${h(derin.kk.ar || '')}</span> kökündendir; bu kök ${m} manalarını taşır. Ayeti bu manaların her biriyle ayrı ayrı oku: söylediği nasıl değişiyor?` });
    const u = (derin.kk.kullanimlar || []).find((x) => x.t !== derin.w.t && x.yer && x.yer[0] && x.yer[0] !== ref);
    if (u) sorular.push({ s: `Aynı kök Kur'an'da «${h(u.t)}» anlamıyla da geçer. İki ayeti yan yana düşün: aralarında nasıl bir bağ var?`, git: u.yer[0] });
  }
  (temaD[ref] || []).slice(0, 1).forEach((t) => sorular.push({ s: `Bu ayet «${h(t.b)}» ${t.tur === 'Kıssa' ? 'kıssasının' : 'meselinin'} içinde. Oradaki hâllerden hangisi bugün senin hâline benziyor?` }));
  sorular.push({ s: GENEL_SORULAR[(n * 7 + ayet.n) % GENEL_SORULAR.length] });
  sorular.push({ s: GENEL_SORULAR[(n * 7 + ayet.n + 3) % GENEL_SORULAR.length] });

  const not = defterAl()[ref];
  yer.innerHTML = `
    <p class="kaynak">Tefekkür; ayet üzerinde acele etmeden, kelimelerine, manalarına ve kendi hâline bakarak düşünmektir. Kur'an ayetlerinin tedebbür edilmesini ister (Sâd 38:29; Muhammed 47:24).</p>
    ${meal ? `<div class="tefekkur-meal">${h(meal)}</div>` : ''}
    <div class="kutu"><h3>Tefekkür soruları</h3>
      <div class="kaynak" style="margin:0 0 6px">Düşünmeye yardım eden sorulardır; ayetin yorumu değildir.</div>
      ${sorular.map((x) => `<div class="soru">${x.s}${x.git ? ` <button class="hap kucuk-hap" data-r="${x.git}">${h(sureAdiKisa(x.git))} →</button>` : ''}</div>`).join('')}
    </div>
    ${isimler.length ? `<div class="kutu"><h3>Ayette geçen İlâhî isimler</h3>
      ${isimler.map((x) => `<div class="esma"><span class="esma-ar">${h(x.ar)}</span><div><b>${h(x.ad)}</b><div>${h(x.anlam)}</div></div></div>`).join('')}
      <div class="kaynak" style="margin-top:6px">Otomatik tespit edilmiştir; Allah'a nispetle açıkça geçen isimler gösterilir.</div></div>` : ''}
    ${secilen.length ? `<div class="kutu"><h3>Kelimelerin derinliğinde</h3>
      ${secilen.map((x) => `<div class="katman"><div class="katman-ust"><span class="katman-ar">${h(kelG(ayet, x.i))}</span><span><b>${h(x.w.t || '')}</b> · kök <span class="kok-ar" style="font-size:20px">${h(x.kk.ar || '')}</span> · Kur'an'da ${x.sik} ayette</span></div>
        <div class="katman-mana"><span>Manaları:</span> ${x.manalar.slice(0, 6).map(h).join(' · ')}</div></div>`).join('')}</div>` : ''}
    <div class="kutu"><h3>Ehl-i işaretten</h3><div id="isaretOzet"><div class="yukleniyor">Yükleniyor…</div></div></div>
    <div id="tedebburYeri"></div>
    <div class="kutu"><h3>Tefekkür defterim</h3>
      <textarea id="defterNot" class="defter-alan" placeholder="Bu ayet üzerine düşündüklerini yaz… (yalnız bu cihazda saklanır)">${h(not ? not.t : '')}</textarea>
      <div class="tefsir-araclar" style="padding:6px 0 0"><button class="hap aktif" id="defterKaydet">Kaydet</button><button class="hap" id="defterTum">Defterimi aç</button>
      ${not ? `<span class="kaynak">Son kayıt: ${new Date(not.d).toLocaleDateString('tr-TR')}</span>` : ''}</div></div>`;

  yer.querySelectorAll('[data-r]').forEach((b) => (b.onclick = () => { const [s, a] = b.dataset.r.split(':'); panelKapat(); git(`#/s/${s}/${a}`); }));
  $('#defterKaydet').onclick = () => {
    const d = defterAl(); const t = $('#defterNot').value.trim();
    if (t) d[ref] = { t, d: new Date().toISOString() }; else delete d[ref];
    depo.koy('defter', d); bildir(t ? 'Deftere kaydedildi' : 'Not silindi');
  };
  $('#defterTum').onclick = () => { panelKapat(); git('#/defter'); };
  eserListesi($('#tedebburYeri'), ayet, [TEDEBBUR], true);

  // ilk işârî yorumdan kısa bir bölüm
  const oz = $('#isaretOzet');
  const sira = [['kuseyri', "Kuşeyrî — Letâifü'l-İşârât"], ['bursevi', "Bursevî — Rûhu'l-Beyân"], ['ibnacibe', "İbn Acîbe — el-Bahrü'l-Medîd"], ['sulemi', "Sülemî — Hakâiku't-Tefsîr"], ['tusteri', 'Tüsterî'], ['bakli', 'Rûzbihân-ı Baklî']];
  for (const [kod, ad] of sira) {
    let r; try { r = await veri.isari(kod, n, ayet.n); } catch { continue; }
    if (!r.metin) continue;
    const p = paragraflar(r.metin);
    const isaret = p.filter((x) => ISARET_RE.test(x));
    const kaynakP = (isaret.length ? isaret : p);
    const parca = []; let top = 0;
    for (const x of kaynakP) { if (top > 600 && parca.length) break; parca.push(x); top += x.length; }
    if (!oz.isConnected) return;
    oz.innerHTML = `<div class="kaynak" style="margin:0 0 4px"><b>${h(ad)}</b>${isaret.length ? ' — işaret bölümünden' : ''}</div>
      <div class="tefsir-metin" dir="rtl" lang="ar" style="padding:0">${parca.map((x) => `<p>${h(x)}</p>`).join('')}</div>
      <div class="tefsir-araclar" style="padding:4px 0 0"><button class="hap cevirBtn">Türkçeye çevir</button><button class="hap" id="tumIsari">Tüm tasavvufî yorumlar</button></div><div class="ceviriYeri"></div>`;
    $('.cevirBtn', oz).onclick = (e) => cevir(parca, 'ar', $('.ceviriYeri', oz), e.currentTarget);
    $('#tumIsari').onclick = () => { $('.sekmeler [data-s="tasavvuf"]').click(); };
    return;
  }
  if (oz.isConnected) oz.innerHTML = `<div class="kaynak" style="margin:0">Bu ayete doğrudan bir işârî yorum bulunamadı. <button class="hap" id="tumIsari">Tasavvufî sekmesine bak</button></div>`;
  const tb = $('#tumIsari'); if (tb) tb.onclick = () => { $('.sekmeler [data-s="tasavvuf"]').click(); };
}

const sureAdiKisa = (ref) => { const [s, a] = String(ref).split(':'); const x = (onbellekSureler || []).find((y) => y.id === +s); return `${x ? x.ad : s} ${a}`; };
let onbellekSureler = null;

/* ---------- tefekkür defteri ---------- */
async function defterGoster() {
  $('#baslik').textContent = 'Tefekkür defterim';
  const ana = $('#ana'); ana.onclick = null;
  const sureler = await veri.sureler().catch(() => []);
  const d = defterAl();
  const kayitlar = Object.entries(d).sort((a, b) => String(b[1].d).localeCompare(String(a[1].d)));
  ana.innerHTML = `<p class="kaynak">Ayetler üzerine yazdığın tefekkür notları. Notlar yalnız bu cihazda saklanır.</p>
    ${kayitlar.length ? `<div class="tefsir-araclar" style="padding:0 0 8px"><button class="hap" id="defterKopyala">Tümünü kopyala</button></div>` : ''}
    ${kayitlar.length ? kayitlar.map(([ref, x]) => { const [s, a] = ref.split(':'); const sr = sureler.find((y) => y.id === +s); return `
      <div class="tema-kart"><b>${h(sr ? sr.ad : s)} ${a}</b><small>${new Date(x.d).toLocaleString('tr-TR')}</small>
        <div class="defter-metin">${h(x.t)}</div>
        <div class="tefsir-araclar" style="padding:6px 0 0"><button class="hap" data-tf="${ref}">Ayete git ve düşün</button><button class="hap" data-sil="${ref}">Sil</button></div></div>`; }).join('')
      : '<div class="tema-kart"><b>Defterin henüz boş.</b><small>Bir ayette ☾ Tefekkür sekmesini açıp düşüncelerini yazabilirsin.</small></div>'}`;
  ana.onclick = (e) => {
    const t = e.target.closest('[data-tf]'); if (t) { const [s, a] = t.dataset.tf.split(':'); return git(`#/tefekkur/${s}/${a}`); }
    const sl = e.target.closest('[data-sil]');
    if (sl) { const dd = defterAl(); delete dd[sl.dataset.sil]; depo.koy('defter', dd); bildir('Not silindi'); defterGoster(); }
  };
  const kb = $('#defterKopyala');
  if (kb) kb.onclick = async () => {
    const metin = kayitlar.map(([ref, x]) => { const [s, a] = ref.split(':'); const sr = sureler.find((y) => y.id === +s); return `${sr ? sr.ad : s} ${a} (${new Date(x.d).toLocaleDateString('tr-TR')})\n${x.t}`; }).join('\n\n');
    try { await navigator.clipboard.writeText(metin); bildir('Kopyalandı'); } catch { bildir('Kopyalanamadı'); }
  };
  window.scrollTo(0, 0);
}

/* ---------- zıtlık: kullanıcının düşünce yapısına göre, yapay zekâ ile yazılmış katman ---------- */
const ZITLIK_ETIKET = 'Bu bölümdeki yorumlar, “her şey zıttıyla bilinir” düşünce yapısına göre <b>yapay zekâ (Claude)</b> ile yazılmıştır. Klasik tefsir değildir; tefekkür için bir bakış açısı olarak okuyun.';
const CERCEVE = [
  'Allah\'ın zâtı hariç yaratılan her şey, açığa çıkıp bilinebilmesi için zıddıyla birlikte, çift olarak yaratılmıştır. Bu zıtlıkta bir taraf etken, diğer taraf edilgendir. Bu ikilik olmasaydı bilinirlik, dolayısıyla yeryüzünde hayat olmazdı.',
  'Sıfat âlemi olan kâinatta bir mananın bilinmesi için karşıt sıfat gerekir: sıfat, zıddıyla fark edilerek (etki–tepki) açığa çıkar. Zâriyât 49: “Her şeyden iki eş yarattık ki düşünüp öğüt alasınız.”',
  'Allah yeryüzünde isimleri (esmâ) vasıtasıyla, kuldan açığa çıkıp bilinir olur. Bu yüzden birbirine zıt isimleri vardır: Afüvv (affeden) ve Müntakim (karşılık veren) gibi.',
  'İnsan terkibinde (fıtratında) hangi ismi ne ağırlıkta taşıyorsa, o mananın açığa çıkması için hayatında o ölçüde zıt hâllerle karşılaşır: sabır ismi ağır basan sabır gerektiren olaylarla, merhamet ismi ağır basan merhametini ortaya çıkaracak haksızlıklarla karşılaşır. Yaşananlar insanın tekâmülü içindir.',
  'Bu yüzden zikir ve dua bilinçle yapılmalıdır: “Allah\'ım bana sabır ver” diyen, sabrı oluşturacak hâlleri de hayatına davet etmiş olur.',
  '<span class="zc-t">Not: Kur\'an\'da sabır için yapılmış dualar da vardır (Bakara 250, A\'râf 126). İkisi de zorluğun tam içindeyken, onu bilerek ve kabul ederek yapılmıştır; bu bakış açısıyla “bilinçli dua” örneği olarak okunabilir.</span>',
];

function yorumBul(y, s, a) {
  if (!y) return null;
  const tam = y[`${s}:${a}`];
  if (tam) return { ...tam, ref: `${s}:${a}` };
  for (const [k, v] of Object.entries(y)) {
    const m = k.match(/^(\d+):(\d+)-(\d+)$/);
    if (m && +m[1] === s && a >= +m[2] && a <= +m[3]) return { ...v, ref: k };
  }
  return null;
}
const rxOnbellek = new Map();
const rx = (d) => { if (!rxOnbellek.has(d)) rxOnbellek.set(d, new RegExp(d)); return rxOnbellek.get(d); };
const kokUyar = (w, kok, desen) => !!w && w.r === kok && (!desen || rx(desen).test(w.t || ''));
const kelEtiket = (w) => `<i>${h(w.o || '')}</i>${w.t ? ` <span class="zc-t">“${h(w.t)}”</span>` : ''}`;
const zNorm = (x) => String(x || '').toLocaleLowerCase('tr').replace(/[âàá]/g, 'a').replace(/[îì]/g, 'i').replace(/[ûù]/g, 'u').replace(/[^a-zçğıöşü\s]/g, ' ');

async function zitlikKokKutusu(r, w) {
  const z = await veri.zitlik();
  const ilgili = z.ciftler.filter((c) => kokUyar(w, c.a, c.fa) || (c.b && kokUyar(w, c.b, c.fb)));
  if (!ilgili.length) return '';
  return `<div class="kutu zitlik-kutu"><h3>⚖ Zıttıyla bilinir</h3>
    ${ilgili.map((c) => `<div class="zit-cift"><b>${h(c.ad)}</b><div class="katman-mana">${h(c.not)}</div>${c.ayet ? `<div class="zc-alt"><button class="hap kucuk-hap" data-r="${c.ayet}">${h(sureAdiKisa(c.ayet))} →</button></div>` : ''}</div>`).join('')}
    <p class="kaynak" style="margin-bottom:0"><span class="etiket uyari">Yorum · yapay zekâ</span> “Her şey zıttıyla bilinir” düşünce yapısına göre yazıldı; klasik tefsir değildir.</p></div>`;
}

function kokManalari(kk) {
  if (!kk) return [];
  return manalaraBol(paragraflar(String(kk.anlam || '').split(/<strong>\s*Türkçe/i)[0]).join(' '))
    .map((m) => m.replace(/\s+/g, ' ').replace(/[.;:]+$/, '').trim()).filter((m) => m.length > 1);
}
// Bir mana öbeğini kısaltır; 'haric' verilirse o gövdeyi içeren alternatifleri atar.
function kisaMana(m, haric, sinir = 34) {
  let p = String(m).split(/\s*\/\s*/).map((x) => x.trim()).filter(Boolean);
  if (haric) p = p.filter((x) => !zNorm(x).includes(haric));
  const out = []; let uz = 0;
  for (const x of p) { if (out.length && uz + x.length > sinir) break; out.push(x); uz += x.length + 3; }
  return out.join(' / ');
}

// Mealdeki kelimelerin yanına, o kelimenin kökünün öbür lügat manalarını ekler (otomatik).
function kokluMeal(meal, ayet, kokler) {
  if (!meal) return '';
  const parcalar = meal.split(/(\s+)/);
  const normP = parcalar.map((p) => zNorm(p).trim());
  const ekler = new Map();
  const kullanilan = new Set();
  for (const w of ayet.kelimeler || []) {
    if (!w.r || w.tk || kullanilan.has(w.r)) continue;
    const kk = kokler[w.r]; if (!kk) continue;
    const tokenlar = zNorm(w.t).split(/\s+/).filter((t) => t.length >= 4).sort((a, b) => b.length - a.length);
    if (!tokenlar.length) continue;
    const govdeK = tokenlar[0].slice(0, Math.min(5, tokenlar[0].length));
    const i = normP.findIndex((p, j) => !ekler.has(j) && p.startsWith(govdeK));
    if (i < 0) continue;
    const adaylar = kokManalari(kk).map((m) => kisaMana(m, govdeK)).filter(Boolean);
    if (!adaylar.length) continue;
    const manalar = adaylar[0].includes(' / ') ? adaylar.slice(0, 1) : adaylar.slice(0, 2);
    ekler.set(i, manalar); kullanilan.add(w.r);
  }
  return parcalar.map((p, j) => h(p) + (ekler.has(j) ? ` <span class="km">[${ekler.get(j).map(h).join(' · ')}]</span>` : '')).join('');
}

async function zitlikSekmesi(ayet) {
  const yer = $('#sekmeIcerik');
  yer.innerHTML = '<div class="yukleniyor">Hazırlanıyor…</div>';
  const n = gecerli.s.id, ref = `${n}:${ayet.n}`;
  const k = gecerli.sv.ayetler.indexOf(ayet);
  let z, yorumlar, kokler, esma;
  try {
    [z, yorumlar, kokler, esma] = await Promise.all([veri.zitlik(), veri.yorumlar(), veri.kokler(), veri.esma().catch(() => ({ isimler: [] }))]);
  } catch { if ($('#sekmeIcerik') === yer) yer.innerHTML = '<div class="kaynak">Zıtlık verisi yüklenemedi; bağlantıyı kontrol edin.</div>'; return; }
  if ($('#sekmeIcerik') !== yer) return;
  const meal = (gecerli.meal[k] || {}).t || '';
  const kl = ayet.kelimeler || [];
  const komsu = [];
  for (let d = -2; d <= 2; d++) { const x = d && gecerli.sv.ayetler[k + d]; if (x) komsu.push(...x.kelimeler.map((w) => ({ ...w, _a: x.n }))); }
  const tam = [], yakin = [], tek = [];
  for (const c of z.ciftler) {
    const A = kl.filter((w) => kokUyar(w, c.a, c.fa));
    const B = c.b ? kl.filter((w) => kokUyar(w, c.b, c.fb)) : [];
    if (!A.length && !B.length) continue;
    if (!c.b) { tek.push({ c, A, B }); continue; }
    if (A.length && B.length) { tam.push({ c, A, B }); continue; }
    const KA = A.length ? [] : komsu.filter((w) => kokUyar(w, c.a, c.fa));
    const KB = B.length ? [] : komsu.filter((w) => kokUyar(w, c.b, c.fb));
    if (KA.length || KB.length) yakin.push({ c, A: A.length ? A : KA, B: B.length ? B : KB });
    else tek.push({ c, A, B });
  }
  const sik = (c) => Math.min(...[c.a, c.b].filter(Boolean).map((r) => (kokler[r]?.yer || []).length || 9999));
  tek.sort((x, y) => (y.c.tur === 'çekirdek') - (x.c.tur === 'çekirdek') || sik(x.c) - sik(y.c));
  const yorum = yorumBul(yorumlar, n, ayet.n);
  const isimler = esmaBul(ayet, esma).filter((x) => x.zit || x.kulda);

  const kelListe = (L) => L.map((w) => kelEtiket(w) + (w._a ? ` <span class="zc-t">(${w._a}. ayet)</span>` : '')).join(', ');
  const ciftHtml = ({ c, A, B }) => `<div class="zit-cift">
      <div><b>${h(c.ad)}</b>${c.tur === 'çift' ? ' <span class="rozet">tamamlayıcı çift</span>' : ''}</div>
      <div class="zc-kel">${kelListe(A) || '<span class="zc-t">bu ayette geçmiyor</span>'}${c.b ? ` <span class="zc-ok">⟷</span> ${kelListe(B) || '<span class="zc-t">bu ayette geçmiyor</span>'}` : ''}</div>
      <div class="katman-mana">${h(c.not)}</div>
      ${c.birlikte || (c.ayet && c.ayet !== ref) ? `<div class="zc-alt">${c.birlikte ? `<span class="zc-t">Kur'an'da ${c.birlikte} ayette birlikte geçer.</span>` : ''}${c.ayet && c.ayet !== ref ? ` <button class="hap kucuk-hap" data-r="${c.ayet}">${h(sureAdiKisa(c.ayet))} →</button>` : ''}</div>` : ''}
    </div>`;

  const kokOkumalari = (yorum?.k || []).map((x) => {
    const w = kl.find((y) => y.r === x.r) || komsu.find((y) => y.r === x.r);
    const kk = kokler[x.r];
    return `<div class="kok-okuma">${w ? `${kelEtiket(w)} · ` : ''}<span class="zc-t">kök ${h(kk?.ar || '')}</span><div>${h(x.o)}</div></div>`;
  }).join('');

  const kokKel = [];
  for (const w of kl) {
    if (!w.r || w.tk || kokKel.some((x) => x.w.r === w.r)) continue;
    const m = kokManalari(kokler[w.r]); if (m.length < 2) continue;
    kokKel.push({ w, m, sik: (kokler[w.r]?.yer || []).length });
  }
  kokKel.sort((a, b) => a.sik - b.sik);

  yer.innerHTML = `
    <div class="zitlik-etiket">⚖ ${ZITLIK_ETIKET}</div>
    ${meal ? `<div class="tefekkur-meal">${h(meal)}</div>` : ''}
    ${yorum ? `<div class="kutu"><h3>Bu ayet için yorum${yorum.ref !== ref ? ` <span class="zc-t" style="font-weight:400;letter-spacing:0">(${h(sureAdiKisa(yorum.ref))} için)</span>` : ''}</h3>
      ${String(yorum.y).split(/\n\n+/).map((p) => `<p class="yorum-metin">${h(p)}</p>`).join('')}
      ${kokOkumalari ? `<div class="kg-baslik" style="margin-top:12px">Kök manalarından yeni okumalar</div>${kokOkumalari}` : ''}
      <p class="kaynak" style="margin-bottom:0"><span class="etiket uyari">Yapay zekâ · Claude</span> Bu düşünce yapısına göre yazıldı; klasik tefsir değildir.</p></div>` : ''}
    ${tam.length ? `<div class="kutu"><h3>Ayetteki zıt çiftler</h3>${tam.map(ciftHtml).join('')}</div>` : ''}
    ${yakin.length ? `<div class="kutu"><h3>Yakın ayetlerle kurulan çiftler</h3>${yakin.map(ciftHtml).join('')}</div>` : ''}
    ${isimler.length ? `<div class="kutu"><h3>İlâhî isimler ve kulda açığa çıkışları</h3>
      ${isimler.map((x) => `<div class="esma"><span class="esma-ar">${h(x.ar)}</span><div><b>${h(x.ad)}</b> — ${h(x.anlam)}
        ${x.zit ? `<div class="zc-alt2">Zıttıyla bilinişi: <b>${h(x.zit)}</b>${x.klasik ? ' <span class="rozet">Esmâ-i Hüsnâ\'da birlikte</span>' : ''}</div>` : ''}
        ${x.kulda ? `<div class="zc-alt2">Bu bakışa göre kulda açığa çıktığı hâl: ${h(x.kulda)}</div>` : ''}</div></div>`).join('')}
      <div class="kaynak" style="margin-top:6px">İsimler otomatik tespit edilmiştir; zıt ve “kulda açığa çıkış” notları bu düşünce yapısına göre yapay zekâ ile yazılmıştır.</div></div>` : ''}
    ${tek.length ? `<div class="kutu"><h3>Ayetteki manaların zıtları</h3>${tek.slice(0, 5).map(ciftHtml).join('')}
      ${tek.length > 5 ? `<div class="zc-t">+${tek.length - 5} çift daha; kelimeye dokununca kök kutusunda görünür.</div>` : ''}</div>` : ''}
    ${!yorum && !tam.length && !yakin.length && !tek.length && !isimler.length ? '<div class="kaynak">Bu ayette, zıt çift listesindeki köklerden biri geçmiyor. Aşağıdaki kök manalarıyla okumayı deneyin.</div>' : ''}
    <div class="kutu"><h3>Kök manalarıyla meal</h3>
      <div class="koklu-meal">${kokluMeal(meal, ayet, kokler) || '—'}</div>
      ${kokKel.length ? `<div class="kg-baslik" style="margin-top:12px">Kelimelerin kök manaları</div>
        ${kokKel.slice(0, 6).map((x) => `<div class="kok-okuma">${kelEtiket(x.w)} · <span class="zc-t">kök ${h(kokler[x.w.r]?.ar || '')}</span><div>${x.m.slice(0, 5).map((m) => h(kisaMana(m, null, 60))).join(' · ')}</div></div>`).join('')}` : ''}
      <p class="kaynak" style="margin-bottom:0"><span class="etiket">Otomatik</span> Köşeli parantezler, mealdeki kelimenin kökünün öbür lügat manalarıdır (Açık Kuran). Ayeti bu manalarla okumak yeni mana denemesidir; meal değildir.</p></div>
    <details class="kutu cerceve"><summary>Bu düşünce yapısı</summary>
      ${CERCEVE.map((p) => `<p class="yorum-metin">${p}</p>`).join('')}
    </details>`;
  yer.querySelectorAll('[data-r]').forEach((b) => (b.onclick = () => { const [s2, a2] = b.dataset.r.split(':'); panelKapat(); git(`#/s/${s2}/${a2}`); }));
}

/* ---------- kitaplar: Ahmed Hulûsi, Hz. Muhammed Neyi “Oku”du? ---------- */
const KITAP_ID = 'hulusi-oku';
const kavramUyar = (w, kv) => !!w && !!w.r && (kv.r || []).includes(w.r) && (!kv.f || rx(kv.f).test(w.t || ''));
const sayfaYaz = (s) => (s && s.length ? `Kitap s. ${s.join(', ')}` : '');
const kitapEtiket = (k) => `<div class="kitap-etiket">📖 <b>${h(k.yazar)}, ${h(k.ad)}</b><br><span>Kitaptaki meal cümleleri olduğu gibi aktarılır; “Kitaba göre” bölümleri kitabın açıklamalarının Claude tarafından yazılmış özetleridir. Bu yorumlar yazarın kendi görüşleridir; klasik tefsirlerle her noktada örtüşmez.</span></div>`;

async function kitapKavramKutusu(w) {
  const k = await veri.kitap(KITAP_ID);
  const kv = (k.kavramlar || []).filter((x) => kavramUyar(w, x));
  if (!kv.length) return '';
  return `<div class="kutu kitap-kutu"><h3>📖 Kitapta bu kavram</h3>
    ${kv.map((x) => `<div class="zit-cift"><b>${h(x.ad)}</b><div class="katman-mana">${h(x.o)}</div><div class="zc-t">${sayfaYaz(x.s)}</div></div>`).join('')}
    <p class="kaynak" style="margin-bottom:0">${h(k.yazar)}, <i>${h(k.ad)}</i> kitabındaki açıklamanın özeti. <button class="hap kucuk-hap" data-kitap="1">Kitabın özeti →</button></p></div>`;
}

async function kitapSekmesi(ayet) {
  const yer = $('#sekmeIcerik');
  yer.innerHTML = '<div class="yukleniyor">Yükleniyor…</div>';
  const n = gecerli.s.id, ref = `${n}:${ayet.n}`;
  let k;
  try { k = await veri.kitap(KITAP_ID); } catch { if ($('#sekmeIcerik') === yer) yer.innerHTML = '<div class="kaynak">Kitap verisi yüklenemedi; bağlantıyı kontrol edin.</div>'; return; }
  if ($('#sekmeIcerik') !== yer) return;
  const g = yorumBul(k.ayetler, n, ayet.n);
  const kv = (k.kavramlar || []).filter((x) => (ayet.kelimeler || []).some((w) => kavramUyar(w, x)));
  yer.innerHTML = `
    ${kitapEtiket(k)}
    ${g ? `<div class="kutu"><h3>Bu ayet kitapta${g.ref !== ref ? ` <span class="zc-t" style="font-weight:400;letter-spacing:0">(${h(sureAdiKisa(g.ref))})</span>` : ''}</h3>
      ${g.m ? `<div class="kg-baslik">${g.k ? h(g.k) : 'Kitaptaki meal'}</div><blockquote class="kitap-meal">${h(g.m)}</blockquote>${g.ms ? `<div class="zc-t">Kitap s. ${g.ms}</div>` : ''}` : ''}
      <div class="kg-baslik" style="margin-top:10px">Kitaba göre</div>
      <p class="yorum-metin">${h(g.y)}</p>
      <div class="zc-t">${sayfaYaz(g.s)}</div></div>`
    : `<div class="kaynak">Bu ayet kitapta ayrıca ele alınmıyor.${kv.length ? ' Ayette geçen ve kitapta açıklanan kavramlar aşağıda.' : ''}</div>`}
    ${kv.length ? `<div class="kutu"><h3>Ayette geçen kavramlar</h3>
      ${kv.map((x) => {
        const ws = (ayet.kelimeler || []).filter((w) => kavramUyar(w, x));
        return `<div class="zit-cift"><b>${h(x.ad)}</b> <span class="zc-t">${ws.map((w) => `<i>${h(w.o || '')}</i> “${h(w.t || '')}”`).join(', ')}</span><div class="katman-mana">${h(x.o)}</div><div class="zc-t">${sayfaYaz(x.s)}</div></div>`;
      }).join('')}</div>` : ''}
    <button class="hap" id="kitapSayfa" style="margin-top:4px">Kitabın özeti ve ele aldığı bütün ayetler →</button>`;
  $('#kitapSayfa').onclick = () => { panelKapat(); git('#/kitap/' + KITAP_ID); };
}

async function kitapGoster(id) {
  $('#baslik').textContent = 'Kitaplar';
  const ana = $('#ana'); ana.onclick = null;
  ana.innerHTML = '<div class="yukleniyor">Yükleniyor…</div>';
  let k; try { k = await veri.kitap(id); } catch (e) { return hataGoster(e); }
  const sureler = await veri.sureler();
  const sad = (s) => (sureler.find((x) => x.id === +s) || {}).ad || s;
  const sirali = Object.entries(k.ayetler).sort(([a], [b]) => { const [s1, a1] = a.split(/[:-]/).map(Number), [s2, a2] = b.split(/[:-]/).map(Number); return s1 - s2 || a1 - a2; });
  ana.innerHTML = `
    <div class="kitap-ust"><div class="kitap-ad">${h(k.ad)}</div><div class="kitap-yazar">${h(k.yazar)} · <a href="${h(k.site)}" target="_blank" rel="noopener">${h(k.site.replace(/^https?:\/\//, ''))}</a></div></div>
    <p class="kaynak">${h(k.telif)}</p>
    <p class="kaynak">${h(k.aciklama)}</p>
    <div class="bolum-baslik">Kitabın özeti <span class="zc-t" style="text-transform:none;letter-spacing:0">(Claude'un özeti)</span></div>
    <div class="tema-kart">${k.ozet.map((p) => `<p class="yorum-metin" style="margin:0 0 10px">${h(p)}</p>`).join('')}</div>
    <div class="bolum-baslik">Kavramlar</div>
    ${k.kavramlar.map((x) => `<details class="tema-kart kavram"><summary><b>${h(x.ad)}</b></summary><p class="yorum-metin" style="margin:6px 0 4px">${h(x.o)}</p><small>${sayfaYaz(x.s)}</small></details>`).join('')}
    <div class="bolum-baslik">Kitabın ele aldığı ayetler (${sirali.length})</div>
    ${sirali.map(([r, g]) => { const [s, a] = r.split(':'); return `<button class="tema-kart kitap-ayet" data-r="${r}"><b>${h(sad(s))} ${a}</b><small>${h(g.y.length > 150 ? g.y.slice(0, 150) + '…' : g.y)}</small></button>`; }).join('')}`;
  ana.onclick = (e) => {
    const b = e.target.closest('[data-r]'); if (!b) return;
    const [s, ar] = b.dataset.r.split(':');
    git(`#/sekme/kitap/${s}/${ar.split('-')[0]}`);
  };
  window.scrollTo(0, 0);
}

/* ---------- derin okuma: kök kök, katman katman (kaynaklı; sentez bölümü yorumdur) ---------- */
// data/derin.json: { aciklama, mercekler[], etiketler[], uyarilar[], kokler{ "شعر": {asl, aslAr, kaynak} }, ayetler{ "53:49": {...} } }
// data/kok-akraba.json: { kokler{ "شعر": [{k, a, not}] }, yanlis[{kelime, sanilan, dogru, kaynak}] }
const GUVEN = { 'sözlükte sabit': 'sabit', 'sözlük aktarımı': 'aktarim', 'tefsirde nakledilen': 'nakil', 'klasik eserde': 'nakil', 'tartışmalı': 'tartisma', 'yorum': 'yorum' };
const guvenRozet = (g) => (g ? `<span class="guven guven-${GUVEN[g] || 'yorum'}">${h(g)}</span>` : '');
// d: 'N' = kökü Nişanyan Sözlük'te doğrulandı; 'M' = Arapça kalıp çözümlemesi (sözlükte ayrıca doğrulanmadı)
const akrabaCipleri = (lst) => (lst || []).map((x) => `<span class="akraba${x.d === 'M' ? ' akraba-m' : ''}" title="${h(x.a || '')}${x.not ? ' — ' + h(x.not) : ''}${x.d === 'M' ? ' (kalıp çözümlemesi)' : x.d === 'N' ? ' (Nişanyan Sözlük)' : ''}">${h(x.k)}${x.not ? '<sup>*</sup>' : ''}</span>`).join('');
const akrabaAciklama = (lst) => ((lst || []).some((x) => x.d === 'M') ? `<div class="zc-t">Düz çerçeveli kelimelerin kökü Nişanyan Sözlük'te doğrulandı; kesik çerçeveliler Arapça kalıp çözümlemesine dayanır (sözlükte ayrıca doğrulanmadı).</div>` : '');
const akrabaNotlari = (lst) => (lst || []).filter((x) => x.not).map((x) => `<div class="zc-t">* <b>${h(x.k)}</b>: ${h(x.not)}</div>`).join('');
const derinEtiket = () => `<div class="derin-etiket">🔎 <b>Derin okuma</b> — kelimeyi kökünün iki ucuna, çöl hayatındaki somut kökenine, Türkçede yaşayan akrabalarına, cümlenin yapısına, tarihî bağlamına ve klasik tefsirlerdeki ikinci okumalara kadar izler.<br><span>Kök ve tefsir bilgileri kaynaklıdır ve her maddenin yanında güven düzeyi yazar. <b>Sentez</b> bölümü bu kaynaklara dayanan bir yorumdur (Claude); klasik tefsir değildir.</span></div>`;

async function derinKokKutusu(w, ayet) {
  if (!w || !w.ra) return '';
  const [d, ak] = await Promise.all([veri.derin().catch(() => null), veri.kokAkraba().catch(() => null)]);
  const asl = d && d.kokler && d.kokler[w.ra];
  const akr = ak && ak.kokler && ak.kokler[w.ra];
  const yanlis = ak && (ak.yanlis || []).filter((x) => (x.sanilan || '').replace(/[\s-]/g, '') === w.ra);
  const ayetDerin = d && ayet && gecerli && yorumBul(d.ayetler, gecerli.s.id, ayet.n);
  if (!asl && !(akr && akr.length) && !(yanlis && yanlis.length) && !ayetDerin) return '';
  return `<div class="kutu derin-kutu"><h3>🔎 Kökün derinliği <span class="kok-ar">${h(w.ra)}</span></h3>
    ${asl ? `<div class="kg-baslik">Kökün ucu ${guvenRozet(asl.g)}</div>${asl.aslAr ? `<div class="derin-ar" dir="rtl" lang="ar">${h(asl.aslAr)}</div>` : ''}<div class="katman-mana">${h(asl.asl)}</div>${asl.kaynak ? `<div class="zc-t">${h(asl.kaynak)}</div>` : ''}` : ''}
    ${akr && akr.length ? `<div class="kg-baslik" style="margin-top:10px">Türkçede yaşayan akrabaları</div><div class="akrabalar">${akrabaCipleri(akr)}</div>${akrabaNotlari(akr)}${akrabaAciklama(akr)}` : ''}
    ${yanlis && yanlis.length ? `<div class="kg-baslik" style="margin-top:10px">Akraba sanılan ama olmayan</div>${yanlis.map((x) => `<div class="zc-t"><b>${h(x.kelime)}</b> bu kökten değil; ${h(x.dogru)}</div>`).join('')}` : ''}
    ${ayetDerin ? `<p class="kaynak" style="margin-bottom:0"><button class="hap kucuk-hap" data-derin="1">Bu ayetin derin okuması →</button></p>` : ''}</div>`;
}

function derinKelimeHtml(x, kokler, akraba) {
  const akr = (x.tr && x.tr.length ? x.tr.map((k) => (typeof k === 'string' ? { k } : k)) : null) || (akraba && akraba[x.kok]) || [];
  const kk = kokler && kokler[x.kok];
  return `<div class="derin-kel">
    <div class="dk-ust"><span class="dk-ar" dir="rtl" lang="ar">${h(x.ar || '')}</span><span class="dk-ok">${h(x.o || '')}</span>${x.kok ? `<span class="dk-kok">kök <b dir="rtl">${h(x.kok)}</b>${x.kh ? ` · ${h(x.kh)}` : ''}</span>` : ''}${guvenRozet(x.g)}</div>
    ${x.asl || (kk && kk.asl) ? `<div class="dk-satir"><span>Kökün ucu</span>${h(x.asl || kk.asl)}</div>` : ''}
    ${x.somut ? `<div class="dk-satir"><span>Somut kökeni</span>${h(x.somut)}</div>` : ''}
    ${x.not ? `<div class="dk-satir"><span>Not</span>${h(x.not)}</div>` : ''}
    ${akr.length ? `<div class="dk-satir"><span>Türkçede</span><span class="akrabalar">${akrabaCipleri(akr)}</span></div>${akrabaNotlari(akr)}${akrabaAciklama(akr)}` : ''}
    ${x.degil && x.degil.length ? `<div class="dk-satir dk-degil"><span>Akraba değil</span>${x.degil.map((k) => h(k)).join(' · ')}</div>` : ''}
  </div>`;
}

function mealSatiri(ayet, yazarlar) {
  const k = gecerli.sv.ayetler.indexOf(ayet), m = (gecerli.meal || [])[k];
  if (!m || !m.t) return '';
  const ad = ((yazarlar || []).find((x) => x.id === gecerli.mealId) || {}).ad || '';
  return `<blockquote class="kitap-meal">${h(m.t)}</blockquote>${ad ? `<div class="zc-t">${h(ad)} meali</div>` : ''}`;
}
async function derinSekmesi(ayet) {
  const yer = $('#sekmeIcerik');
  yer.innerHTML = '<div class="yukleniyor">Yükleniyor…</div>';
  const n = gecerli.s.id, ref = `${n}:${ayet.n}`;
  let d, ak, kokler, yazarlar;
  try { [d, ak, kokler, yazarlar] = await Promise.all([veri.derin(), veri.kokAkraba().catch(() => null), veri.kokler().catch(() => ({})), veri.yazarlar().catch(() => [])]); }
  catch { if ($('#sekmeIcerik') === yer) yer.innerHTML = '<div class="kaynak">Derin okuma verisi yüklenemedi; bağlantıyı kontrol edin.</div>'; return; }
  if ($('#sekmeIcerik') !== yer) return;
  const g = yorumBul(d.ayetler, n, ayet.n);
  const akraba = (ak && ak.kokler) || {};
  const liste = (b, xs, f) => (xs && xs.length ? `<div class="kutu"><h3>${b}</h3>${xs.map(f).join('')}</div>` : '');
  if (g) {
    yer.innerHTML = `${derinEtiket()}
      <div class="kutu"><h3>${h(g.b || 'Derin okuma')}${g.ref !== ref ? ` <span class="zc-t" style="font-weight:400;letter-spacing:0">(${h(sureAdiKisa(g.ref))})</span>` : ''}</h3>
        ${g.m ? `<blockquote class="kitap-meal">${h(g.m)}</blockquote>${g.mk ? `<div class="zc-t">${h(g.mk)}</div>` : ''}` : mealSatiri(ayet, yazarlar)}</div>
      ${liste('Kelimeler ve kökleri', g.kel, (x) => derinKelimeHtml(x, d.kokler, akraba))}
      ${liste('Yapı ve belâgat', g.yapi, (x) => `<p class="yorum-metin">${h(x)}</p>`)}
      ${liste('Tarihî bağlam', g.baglam, (x) => `<p class="yorum-metin">${h(x)}</p>`)}
      ${liste('Klasik tefsirlerdeki okumalar', g.klasik, (x) => `<div class="zit-cift"><div class="katman-mana">${h(x.t)}</div>${x.k ? `<div class="zc-t">— ${h(x.k)}</div>` : ''}</div>`)}
      ${g.sentez ? `<div class="kutu derin-sentez"><h3>Sentez <span class="etiket uyari" style="vertical-align:middle">Yorum · Claude</span></h3>${String(g.sentez).split(/\n\n+/).map((p) => `<p class="yorum-metin">${h(p)}</p>`).join('')}</div>` : ''}
      ${g.soru ? `<div class="kutu"><h3>☾ Tefekkür sorusu</h3><p class="yorum-metin">${h(g.soru)}</p><button class="hap kucuk-hap" id="derinDefter">Tefekkür defterine yaz →</button></div>` : ''}
      ${g.kaynak && g.kaynak.length ? `<details class="kutu"><summary class="kaynak" style="cursor:pointer;margin:0">Kaynaklar (${g.kaynak.length})</summary><ul class="derin-kaynak">${g.kaynak.map((k) => `<li>${k.url ? `<a href="${h(k.url)}" target="_blank" rel="noopener">${h(k.ad || k.url)}</a>` : h(k.ad)}</li>`).join('')}</ul></details>` : ''}
      <button class="hap" id="derinSayfa" style="margin-top:4px">Yöntem ve bütün derin okumalar →</button>`;
  } else {
    // Henüz yazılmamış ayetlerde: kaynaklı kök kayıtlarından otomatik kök görünümü
    const kel = (ayet.kelimeler || []).map((w, i) => ({ w, i })).filter(({ w }) => w.r && w.ra);
    const tek = [...new Map(kel.map((x) => [x.w.ra, x])).values()];
    yer.innerHTML = `${derinEtiket()}
      <div class="kaynak">Bu ayet için kaynaklı derin okuma henüz hazırlanmadı. Aşağıda ayetteki kelimelerin kökleri, lügat manaları ve Türkçede yaşayan akrabaları var.</div>
      ${tek.length ? `<div class="kutu"><h3>Ayetteki kökler</h3>${tek.map(({ w }) => {
        const kk = kokler[w.r], asl = d.kokler && d.kokler[w.ra];
        const manalar = kk ? manalaraBol(paragraflar(String(kk.anlam || '').split(/<strong>/)[0]).join(' ')).slice(0, 4) : [];
        const akr = akraba[w.ra] || [];
        return `<div class="derin-kel"><div class="dk-ust"><span class="dk-ar" dir="rtl" lang="ar">${h(w.a || '')}</span><span class="dk-ok">${h(w.o || '')} · ${h(w.t || '')}</span><span class="dk-kok">kök <b dir="rtl">${h(w.ra)}</b></span></div>
          ${asl ? `<div class="dk-satir"><span>Kökün ucu</span>${h(asl.asl)}</div>` : ''}
          ${manalar.length ? `<div class="dk-satir"><span>Lügatte</span>${manalar.map((m) => h(m)).join(' · ')}</div>` : ''}
          ${akr.length ? `<div class="dk-satir"><span>Türkçede</span><span class="akrabalar">${akrabaCipleri(akr)}</span></div>` : ''}</div>`;
      }).join('')}<p class="kaynak" style="margin-bottom:0"><span class="etiket">Otomatik</span> Lügat manaları Açık Kuran kök kaydından; Türkçe akrabalar etimoloji sözlüklerinden doğrulanmış listeden.</p></div>` : ''}
      <button class="hap" id="derinSayfa" style="margin-top:4px">Derin okuması hazır ayetler →</button>`;
  }
  $('#derinSayfa').onclick = () => { panelKapat(); git('#/derin'); };
  const df = $('#derinDefter');
  if (df) df.onclick = () => { const s = yer.closest('#panelIcerik') && $('.sekmeler [data-s="tefekkur"]'); if (s) s.click(); };
}

async function derinGoster() {
  $('#baslik').textContent = 'Derin okuma';
  const ana = $('#ana'); ana.onclick = null;
  ana.innerHTML = '<div class="yukleniyor">Yükleniyor…</div>';
  let d, ak, bs; try { [d, ak, bs] = await Promise.all([veri.derin(), veri.kokAkraba().catch(() => null), veri.bSirri().catch(() => null)]); } catch (e) { return hataGoster(e); }
  const sureler = await veri.sureler();
  const sad = (s) => (sureler.find((x) => x.id === +s) || {}).ad || s;
  const sirali = Object.entries(d.ayetler).sort(([a], [b]) => { const [s1, a1] = a.split(/[:-]/).map(Number), [s2, a2] = b.split(/[:-]/).map(Number); return s1 - s2 || a1 - a2; });
  const gruplar = {};
  sirali.forEach(([r, g]) => { const s = r.split(':')[0]; (gruplar[s] ||= []).push([r, g]); });
  const akSay = ak && ak.kokler ? Object.keys(ak.kokler).length : 0;
  ana.innerHTML = `
    <div class="kitap-ust"><div class="kitap-ad">🔎 Derin okuma</div><div class="kitap-yazar">Kök kök, katman katman</div></div>
    ${(d.aciklama || []).map((p) => `<p class="yorum-metin">${h(p)}</p>`).join('')}
    ${d.mercekler && d.mercekler.length ? `<div class="bolum-baslik">${d.mercekler.length} mercek</div>${d.mercekler.map((m, i) => `<details class="tema-kart kavram"><summary><b>${i + 1}. ${h(m.ad)}</b></summary><p class="yorum-metin" style="margin:6px 0 4px">${h(m.aciklama)}</p>${m.kaynak ? `<small>${h(m.kaynak)}</small>` : ''}</details>`).join('')}` : ''}
    ${d.etiketler && d.etiketler.length ? `<div class="bolum-baslik">Güven düzeyleri</div><div class="tema-kart">${d.etiketler.map((e) => `<div style="margin:4px 0">${guvenRozet(e.ad)} ${h(e.aciklama)}</div>`).join('')}</div>` : ''}
    ${d.uyarilar && d.uyarilar.length ? `<div class="bolum-baslik">Dikkat edilenler</div><div class="tema-kart">${d.uyarilar.map((u) => `<p class="yorum-metin" style="margin:0 0 8px">• ${h(u)}</p>`).join('')}</div>` : ''}
    ${bs ? `<div class="bolum-baslik">B sırrı</div><details class="tema-kart"><summary><b>B harfi, besmelenin sırrı ve “Ben B'nin altındaki noktayım” sözü</b></summary>
      <p class="yorum-metin">${h(bs.aciklama)}</p>
      <blockquote class="kitap-meal">${h(bs.zincir.t)}</blockquote><div class="zc-t">— ${h(bs.zincir.k)}</div>
      <div class="kg-baslik" style="margin-top:10px">Harfin anlamı (Elmalılı)</div><blockquote class="kitap-meal">${h(bs.dil.t)}</blockquote><div class="zc-t">— ${h(bs.dil.k)}</div>
      <div class="kg-baslik" style="margin-top:10px">“Ben B'nin altındaki noktayım”</div>${noktaHtml(bs.nokta)}
      <p class="kaynak" style="margin-bottom:0">Bi- ile başlayan bir kelimeye (bismi, billâhi, bi-kaderin, bi'l-gaybi…) dokunduğunuzda kelime panelinde o kelimenin B sırrı okuması açılır.</p></details>` : ''}
    <div class="bolum-baslik">Derin okuması hazır ayetler (${sirali.length})</div>
    ${Object.entries(gruplar).map(([s, xs]) => `<div class="kg-baslik" style="margin:12px 2px 6px">${h(sad(s))}</div>${xs.map(([r, g]) => { const a = r.split(':')[1]; return `<button class="tema-kart kitap-ayet" data-r="${r}"><b>${h(sad(s))} ${a}</b><small>${h(g.b || '')}</small></button>`; }).join('')}`).join('')}
    ${akSay ? `<p class="kaynak">Kelime panelinde ${akSay} kökün Türkçede yaşayan akrabaları gösterilir${ak.yanlis && ak.yanlis.length ? `; akraba sanılan ama olmayan ${ak.yanlis.length} kelime de ayrıca belirtilir` : ''}.</p>` : ''}
    ${ak && ak.yanlis && ak.yanlis.length ? `<details class="tema-kart"><summary><b>Akraba sanılan ama olmayan kelimeler</b></summary>${ak.yanlis.map((x) => `<div class="zit-cift"><b>${h(x.kelime)}</b> <span class="zc-t">sanılan kök ${h(x.sanilan)}</span><div class="katman-mana">${h(x.dogru)}</div></div>`).join('')}</details>` : ''}
    ${d.kaynaklar && d.kaynaklar.length ? `<div class="bolum-baslik">Başvurulan kaynaklar</div><ul class="derin-kaynak">${d.kaynaklar.map((k) => `<li>${k.url ? `<a href="${h(k.url)}" target="_blank" rel="noopener">${h(k.ad)}</a>` : h(k.ad)}</li>`).join('')}</ul>` : ''}`;
  ana.onclick = (e) => {
    const b = e.target.closest('[data-r]'); if (!b) return;
    const [s, ar] = b.dataset.r.split(':');
    git(`#/sekme/derin/${s}/${ar.split('-')[0]}`);
  };
  window.scrollTo(0, 0);
}

/* ---------- B sırrı ve kelimenin geçtiği diğer ayetler ---------- */
const HAREKE_RE = /[\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF\u0640]/g;
// scripts/kelime-dizini.py ile aynı iskelet: harekesiz, elif birleşik, baştaki ve/fe bağlacı atılmış
function kelIskelet(a) {
  let s = String(a || '').replace(HAREKE_RE, '').replace(/[\u0671\u0623\u0625\u0622]/g, '\u0627').replace(/[^\u0621-\u064A]/g, '');
  if (s.length > 2 && /^[وف]\u064E/.test(String(a || '')) && (s[0] === 'و' || s[0] === 'ف')) s = s.slice(1);
  if (s.startsWith('باسم')) s = 'بسم' + s.slice(4);
  return s;
}
// "Geçtiği diğer ayetler" dizininin anahtarı (scripts/kelime-dizini.py ile aynı kural): ünsüz iskeleti + şedde
// + uzun a (ـٰ elif sayılır); kısa harekeler (i'rab) atılır. بِقَدَرٍ ile بِقَـٰدِرٍ, عَلِمَ ile عَلَّمَ ayrı kalır.
function yerAnahtari(w) {
  let s = String((w && w.a) || '').replace(/\u0640/g, '').replace(/\u0670/g, '\u0627')
    .replace(/[\u064B-\u0650\u0652-\u065F\u06D6-\u06ED\u08D3-\u08FF]/g, '')
    .replace(/[\u0671\u0623\u0625\u0622]/g, '\u0627').replace(/[^\u0621-\u064A\u0651]/g, '');
  const ra = String((w && w.ra) || '');
  if (s.replace(/\u0651/g, '').length > 2 && /^[وف]\u064E/.test((w && w.a) || '') && (s[0] === 'و' || s[0] === 'ف') && ra[0] !== s[0]) s = s.slice(1);
  if (s.startsWith('باسم')) s = 'بسم' + s.slice(4);
  return s;
}
// Harf-i cer B (bi) ile başlayan kelime: بِسْمِ, بِقَدَرٍ, وَبِٱلْحَقِّ, أَفَبِ…, أَبِٱللَّهِ, بِهِۦ
// (kökün kendi ب'si olan بِئْسَ, بِضْعَ ve “baba” kökünden أَبِيهِ hariç)
const B_BAS = /^((?:[أا]\u064E)?(?:[وف]\u064E)?)(ب\u0650)/;
function bHarfiMi(w) {
  const t = String((w && w.a) || ''), m = t.match(B_BAS);
  if (!m) return false;
  const ra = String(w.ra || '');
  if (m[1] && !/[وف]/.test(m[1]) && /^[اأإء]/.test(ra)) return false;
  if (ra[0] === 'ب') return kelIskelet(t.slice(m[1].length)).slice(1).includes('ب');
  return true;
}
// بِ + kelimenin geri kalanı (B harfi ayrı renkte)
// Ayrı renkli B harfi kelimeden kopmasın diye sınırlara ZWJ (U+200D) konur; ف de ب'ye bağlanır
function bParcala(t) {
  const ZWJ = '\u200D';
  const m = String(t).match(/^((?:[أا]\u064E)?(?:[وف]\u064E)?)(ب[\u064B-\u065F\u0670]*)([\s\S]*)$/);
  if (!m) return lafz(t);
  const onFa = /ف[\u064B-\u065F]*$/.test(m[1]);
  return (m[1] ? h(m[1]) + (onFa ? ZWJ : '') : '') + `<span class="b-harf">${onFa ? ZWJ : ''}${h(m[2])}${m[3] ? ZWJ : ''}</span>` + (m[3] ? ZWJ + lafz(m[3]) : '');
}
// Ayetteki kelime, okuma yazısına göre (okunuşta Latin, öbürlerinde Arapça)
const kelimeYazi = (ayet, i, sinif = 'kok-kelime') => (okMu()
  ? `<span class="${sinif}">${h(kelG(ayet, i))}</span>`
  : `<span class="${sinif}" dir="rtl" lang="ar">${lafz(kelG(ayet, i))}</span>`);
function noktaHtml(n) {
  if (!n) return '';
  return `<div class="nokta-soz" dir="rtl" lang="ar">${h(n.soz)}</div><div class="nokta-tr">“${h(n.tr)}”</div>
    ${(n.maddeler || []).map((x) => `<div class="zit-cift"><div class="kg-baslik">${h(x.b)} ${guvenRozet(x.g)}</div><div class="katman-mana">${h(x.t)}</div><div class="zc-t">— ${h(x.k)}</div></div>`).join('')}
    ${n.sentez ? `<div class="kg-baslik" style="margin-top:8px">Sentez ${guvenRozet('yorum')}</div><p class="yorum-metin">${h(n.sentez)}</p>` : ''}
    ${n.kaynak && n.kaynak.length ? `<ul class="derin-kaynak">${n.kaynak.map((k) => `<li><a href="${h(k.url)}" target="_blank" rel="noopener">${h(k.ad)}</a></li>`).join('')}</ul>` : ''}`;
}
// B sırrı okuması: önce kelimenin kendisi, sonra zamir eki atılmış hâli (بربهم → برب, برحمتك → برحمة)
const B_EKLER = ['هما', 'كما', 'هم', 'هن', 'كم', 'كن', 'نا', 'ها', 'ه', 'ك', 'ى', 'ي'];
function bOzBul(b, isk) {
  const kel = b.kelimeler || {};
  if (kel[isk]) return kel[isk];
  for (const e of B_EKLER) {
    if (!isk.endsWith(e) || isk.length <= e.length + 2) continue;
    const kok = isk.slice(0, -e.length);
    if (kel[kok]) return kel[kok];
    if (kok.endsWith('ت') && kel[kok.slice(0, -1) + 'ة']) return kel[kok.slice(0, -1) + 'ة'];
  }
  return null;
}
const alintiHtml = (x) => `<blockquote class="kitap-meal">${h(x.t)}</blockquote><div class="zc-t">— ${h(x.k)}</div>`;
async function bSirriKutusu(w, ayet, i) {
  if (!bHarfiMi(w)) return '';
  const b = await veri.bSirri().catch(() => null);
  if (!b) return '';
  const oz = bOzBul(b, kelIskelet(w.a));
  const anlam = w.t || w.e || '';
  const kitapRozet = '<span class="guven guven-nakil">kitaptan</span>';
  return `<div class="kutu b-kutu">
    <h3>B sırrı <span class="b-harf-baslik" lang="ar">بِ</span></h3>
    <div class="b-kelime" dir="rtl" lang="ar">${bParcala(okMu() ? ka(w, false) : kelG(ayet, i))}</div>
    ${w.o ? `<div class="b-okunus">${h(w.o)}</div>` : ''}
    <div class="zc-t" style="text-align:center">bi: “ile, -la, -da, -dan”${oz && oz.b ? ` · burada: ${h(oz.b)}` : ''}${anlam ? ` · kelime meali: “${h(anlam)}”` : ''}</div>
    ${oz && oz.kitap ? `<div class="kg-baslik" style="margin-top:10px">Kitapta ${kitapRozet}</div><p class="yorum-metin">${h(oz.kitap)}</p>` : ''}
    ${oz && oz.alinti ? oz.alinti.map(alintiHtml).join('') : ''}
    <div class="kg-baslik" style="margin-top:10px">B sırrıyla okuma ${guvenRozet('yorum')}</div>
    <p class="yorum-metin">${h(oz && oz.yorum ? oz.yorum : String(b.sablon || '').replace('{t}', anlam))}</p>
    <div class="zc-t">${h(b.sablonEtiket || '')}</div>
    <details class="b-detay"><summary>Harfin anlamı: ilsâk, musâhabet, istiâne (Elmalılı)</summary>${alintiHtml(b.dil)}</details>
    <details class="b-detay"><summary>“B” sırrı (Ahmed Hulûsi)</summary>${alintiHtml(b.zincir)}${(b.isari || []).map(alintiHtml).join('')}</details>
    <details class="b-detay"><summary>“Ben B'nin altındaki noktayım” sözü</summary>${noktaHtml(b.nokta)}</details>
  </div>`;
}
// Aynı kelimenin (aynı yazılış) Kur'an'daki öbür yerleri: ayetin tamamı değil, yalnız kelime vurgulanır
async function digerAyetlerKutusu(w, ayet, i) {
  const dz = await veri.kelimeYer().catch(() => null);
  const n = gecerli.s.id, isk = yerAnahtari(w);
  const diger = (dz && dz[isk] ? dz[isk].split(' ') : []).filter((r) => r !== `${n}:${ayet.n}:${i}`);
  if (!diger.length) return '';
  return `<div class="kutu diger-kutu"><h3>${kelimeYazi(ayet, i)} kelimesinin geçtiği diğer ayetler (${diger.length})</h3>
    <div class="kaynak" style="margin:0 0 6px">Aynı kelime Kur'an'ın bu ayetlerinde de geçiyor; her ayette yalnız kelime vurgulanır. Dokununca o ayete gidilir ve kelime seçili kalır.</div>
    <div class="diger-liste" data-yerler="${diger.join(' ')}"></div>
    <button class="hap kucuk-hap" data-dahad hidden></button></div>`;
}
async function digerDoldur(kutu) {
  const liste = kutu.querySelector('.diger-liste');
  if (!liste || liste._yukleniyor) return;
  liste._yukleniyor = true;
  const yerler = liste.dataset.yerler.split(' ');
  const bas = liste.querySelectorAll('.da-satir').length, son = Math.min(yerler.length, bas + 8);
  const parca = yerler.slice(bas, son).map((r) => r.split(':').map(Number));
  const cm = new Map(await Promise.all([...new Set(parca.map(([s]) => s))].map((s) => baglam(s).then((c) => [s, c]).catch(() => [s, null]))));
  const ok = okMu();
  liste.insertAdjacentHTML('beforeend', parca.map(([s, a, i]) => {
    const c = cm.get(s), ay = c && c.sv.ayetler.find((x) => x.n === a);
    if (!ay || !ay.kelimeler[i]) return '';
    return ile(c, () => {
      const gr = kelGrubu(ay), gi = Math.max(0, gr.findIndex(([g0, g1]) => i >= g0 && i < g1));
      const lo = Math.max(0, gi - 4), hi = Math.min(gr.length, gi + 5);
      const metin = gr.slice(lo, hi).map(([g0], x) => (lo + x === gi ? `<mark>${lafz(kel(ay, g0))}</mark>` : lafz(kel(ay, g0)))).join(' ');
      return `<button class="da-satir" data-kgit="${s}:${a}:${i}"><span class="da-ref">${h(c.s.ad)} ${s}:${a}</span><span class="da-ar" ${ok ? 'dir="ltr"' : 'dir="rtl" lang="ar"'}>${lo > 0 ? '… ' : ''}${metin}${hi < gr.length ? ' …' : ''}</span><span class="da-t">“${h(ay.kelimeler[i].t || ay.kelimeler[i].e || '')}”</span></button>`;
    });
  }).join(''));
  const daha = kutu.querySelector('[data-dahad]');
  daha.hidden = son >= yerler.length;
  daha.textContent = `Daha fazla göster (${yerler.length - son})`;
  liste._yukleniyor = false;
}
function digerBagla(alan) {
  const kutu = alan.querySelector('.diger-kutu');
  if (!kutu) return;
  digerDoldur(kutu);
  kutu.onclick = (e) => {
    if (e.target.closest('[data-dahad]')) return digerDoldur(kutu);
    const b = e.target.closest('[data-kgit]'); if (!b) return;
    const [s, a, i] = b.dataset.kgit.split(':').map(Number);
    const c = baglamHemen(s), ay = c && c.sv.ayetler.find((x) => x.n === a);
    panelKapat();
    kelimeyeGit(s, a, i, kelAnahtar(ay && ay.kelimeler[i]));
  };
}
// Rota #/k/sure/ayet/kelime (ya da #/k/sure/ayet/-/kök): sayfayı aç, ayeti değil kelimeyi vurgula
async function kelimeRotasi(s, a, i, kok) {
  await sureGoster(s, a, null, true);
  let c; try { c = await baglam(s); } catch { return; }
  const ay = c.sv.ayetler.find((x) => x.n === a);
  if (!ay) return;
  if (!(i >= 0) && kok) i = ay.kelimeler.findIndex((w) => w.r === kok);
  if (!(i >= 0) || !ay.kelimeler[i]) return;
  kelSec({ s, a, i, k: kelAnahtar(ay.kelimeler[i]) });
  const g = ile(c, () => grupBasi(ay, i));
  const kap = okuyucuAcik() ? okuyucu.slot[1] : document;
  const el = kap.querySelector(`.ayet[data-r="${s}:${a}"] .k[data-i="${g}"]`);
  if (el && !(okuyucuAcik() && ayar.mushaf)) el.scrollIntoView({ block: 'center' });
}

/* ---------- 🪞 Enfüs: Kur'an'daki kıssa, kişi, mekân, mesel, tasvir ve isimlerin insandaki karşılığı ---------- */
const ENFUS_KISA = { kasani: 'Kâşânî', necmiyye: 'Necmiyye', bursevi: 'Bursevî', ibnacibe: 'İbn Acîbe', kuseyri: 'Kuşeyrî', tusteri: 'Tüsterî', sulemi: 'Sülemî', bakli: 'Baklî', geylani: 'Geylânî', nisaburi: 'Nîsâbûrî', gazali: 'Gazâlî' };
let enfusIdx = null;
async function enfusHazir() {
  if (enfusIdx) return enfusIdx;
  const [d, y] = await Promise.all([veri.enfus(), veri.enfusYer()]);
  const byId = new Map(d.kayitlar.map((k) => [k.id, k]));
  const kel = new Map(), ayet = new Map(), aralik = [];
  for (const [id, s] of Object.entries(y.kel || {})) {
    for (const r of s.split(' ')) {
      if (!kel.has(r)) kel.set(r, []);
      kel.get(r).push(id);
      const sa = r.slice(0, r.lastIndexOf(':'));
      if (!ayet.has(sa)) ayet.set(sa, new Set());
      ayet.get(sa).add(id);
    }
  }
  for (const [id, L] of Object.entries(y.aralik || {})) {
    for (const x of L) { const m = String(x).match(/^(\d+):(\d+)(?:-(\d+))?$/); if (m) aralik.push([id, +m[1], +m[2], +(m[3] || m[2])]); }
  }
  return (enfusIdx = { d, y, byId, kel, ayet, aralik });
}
function enfusAyette(E, s, a) {
  const ar = [...new Set(E.aralik.filter(([, x, b, e]) => x === s && a >= b && a <= e).map(([id]) => id))];
  const kel = [...(E.ayet.get(`${s}:${a}`) || [])].filter((id) => !ar.includes(id));
  return { kel, aralik: ar };
}
const enfusTur = (E, k) => (E.d.turler || []).find((t) => t.id === k.tur) || {};
function enfusOkumaHtml(E, o) {
  const [s, a] = String(o.r || '').split(':');
  const ad = ENFUS_KISA[o.k] || o.k, tam = (E.d.eserler || {})[o.k] || ad;
  const ref = o.k !== 'gazali' && +s && +a
    ? `<a href="#/sekme/tasavvuf/${+s}/${+a}" title="${h(tam)}">${h(ad)}, ${+s}:${+a} →</a>`
    : `<span title="${h(tam)}">${h(ad)}${o.r ? ', ' + h(o.r) : ''}</span>`;
  return `<div class="enfus-okuma"><div class="katman-mana">${h(o.t)}</div>${o.ar ? `<div class="derin-ar" dir="rtl" lang="ar">${h(o.ar)}</div>` : ''}<div class="zc-t">— ${ref}</div></div>`;
}
function enfusKartHtml(E, k, kisa) {
  const t = enfusTur(E, k);
  const ust = `<div class="enfus-ust"><span class="enfus-tur">${t.simge || ''} ${h(t.ad || '')}</span><span class="enfus-ad">${h(k.ad)}</span>${k.ar ? `<span class="enfus-ar" dir="rtl" lang="ar">${h(k.ar)}</span>` : ''}</div>
    ${k.anlam ? `<div class="enfus-anlam">${h(k.anlam)}</div>` : ''}<div class="enfus-insanda">🪞 ${h(k.insanda)}</div>`;
  if (kisa) {
    return `<div class="kutu enfus-kart">${ust}${k.okumalar && k.okumalar[0] ? enfusOkumaHtml(E, k.okumalar[0]) : ''}
      ${k.b ? `<div class="kg-baslik">B sırrıyla ${guvenRozet('yorum')}</div><p class="yorum-metin">${h(k.b)}</p>` : ''}
      <button class="hap kucuk-hap" data-enfus="${h(k.id)}">Tamamı ve geçtiği yerler →</button></div>`;
  }
  const roller = (k.roller || []).map((r) => { const x = E.byId.get(r.id); return `<button class="tema-cip" ${x ? `data-enfus="${h(r.id)}"` : 'disabled'}><b>${h(x ? x.ad : r.id)}</b> · ${h(r.insanda)}</button>`; }).join('');
  const iliski = (k.iliski || []).map((id) => E.byId.get(id)).filter(Boolean).map((x) => `<button class="tema-cip" data-enfus="${h(x.id)}">${enfusTur(E, x).simge || ''} ${h(x.ad)}</button>`).join('');
  return `<div class="kutu enfus-kart">${ust}
    ${roller ? `<div class="kg-baslik" style="margin-top:10px">Kıssadaki roller</div><div class="tema-cipler">${roller}</div>` : ''}
    ${(k.okumalar || []).length ? `<div class="kg-baslik" style="margin-top:10px">${k.tur === 'esma' ? `Kulun bu isimden payı ${guvenRozet('klasik eserde')}` : `Ehl-i işaretin okuması ${guvenRozet('tefsirde nakledilen')}`}</div>${k.okumalar.map((o) => enfusOkumaHtml(E, o)).join('')}` : ''}
    ${(k.alinti || []).map((x) => `<blockquote class="kitap-meal">${h(x.t)}</blockquote><div class="zc-t">— ${x.url ? `<a href="${h(x.url)}" target="_blank" rel="noopener">${h(x.k)}</a>` : h(x.k)}</div>`).join('')}
    ${k.b ? `<div class="kg-baslik" style="margin-top:10px">B sırrıyla ${guvenRozet('yorum')}</div><p class="yorum-metin">${h(k.b)}</p>` : ''}
    ${k.hikmet ? `<div class="kg-baslik" style="margin-top:10px">Hikmeti ${guvenRozet('yorum')}</div><p class="yorum-metin">${h(k.hikmet)}</p>` : ''}
    ${k.soru ? `<div class="kg-baslik" style="margin-top:10px">Tefekkür sorusu</div><p class="yorum-metin"><i>${h(k.soru)}</i></p>` : ''}
    ${k.not ? `<p class="kaynak">${h(k.not)}</p>` : ''}
    ${iliski ? `<div class="kg-baslik" style="margin-top:10px">İlgili</div><div class="tema-cipler">${iliski}</div>` : ''}
  </div>`;
}
const enfusTikla = (e) => { const b = e.target.closest('[data-enfus]'); if (!b) return false; e.preventDefault(); panelKapat(); git(`#/enfus/${b.dataset.enfus}`); return true; };
async function enfusSekmesi(ayet) {
  const yer = $('#sekmeIcerik');
  let E;
  try { E = await enfusHazir(); } catch (e) { yer.innerHTML = '<p class="bos">Enfüs verisi yüklenemedi.</p>'; return; }
  const n = gecerli.s.id, en = enfusAyette(E, n, ayet.n);
  const kissa = en.aralik.map((id) => E.byId.get(id)).filter(Boolean);
  const tum = en.kel.map((id) => E.byId.get(id)).filter(Boolean);
  const kel = tum.filter((k) => k.tur !== 'esma'), isim = tum.filter((k) => k.tur === 'esma');
  yer.innerHTML = `<p class="kaynak">🪞 <b>Enfüs</b> — ayetteki kıssanın, kişilerin, mekânların, tasvirlerin ve isimlerin insandaki karşılığı. Okumalar klasik eserlerin Arapça asıllarından; “B sırrıyla” ve “Hikmeti” Claude'un yorumudur.</p>
    ${kissa.map((k) => enfusKartHtml(E, k, false)).join('')}
    ${kel.map((k) => enfusKartHtml(E, k, true)).join('')}
    ${isim.length ? `<div class="bolum-baslik">✦ Ayetteki isimler: kuldaki karşılığı</div>${isim.map((k) => enfusKartHtml(E, k, true)).join('')}` : ''}
    ${!kissa.length && !tum.length ? '<p class="bos">Bu ayet için henüz bir enfüs kaydı yok. Katalog büyüdükçe eklenecek.</p>' : ''}
    <button class="hap" id="enfusTum">🪞 Bütün karşılıklar</button>`;
  yer.onclick = (e) => { enfusTikla(e); };
  $('#enfusTum').onclick = () => { panelKapat(); git('#/enfus'); };
}
async function enfusKelimeKutusu(ayet, i) {
  const E = await enfusHazir().catch(() => null);
  if (!E) return '';
  const ids = E.kel.get(`${gecerli.s.id}:${ayet.n}:${i}`) || [];
  return ids.map((id) => E.byId.get(id)).filter(Boolean).map((k) => enfusKartHtml(E, k, true)).join('');
}
async function enfusGoster(id) {
  const ana = $('#ana');
  let E, sureler;
  try { [E, sureler] = await Promise.all([enfusHazir(), veri.sureler()]); } catch (e) { return hataGoster(e); }
  const sad = (s) => ((sureler.find((x) => x.id === s) || {}).ad || s);
  window.scrollTo(0, 0);
  $('#baslik').textContent = '🪞 İnsandaki karşılıklar';
  if (id) {
    const k = E.byId.get(decodeURIComponent(id));
    if (!k) { ana.innerHTML = '<p class="bos">Kayıt bulunamadı.</p>'; return; }
    const kel = (E.y.kel[k.id] || '').split(' ').filter(Boolean), ar = E.y.aralik[k.id] || [];
    ana.innerHTML = `<button class="hap kucuk-hap" id="enfusGeri" style="margin:8px 0">← Bütün karşılıklar</button>
      ${enfusKartHtml(E, k, false)}
      ${ar.length ? `<div class="bolum-baslik">Kur'an'da anlatıldığı yerler</div><div class="tema-cipler">${ar.map((x) => { const [s, r] = x.split(':'); return `<button class="tema-cip" data-aralik="${x}">${h(sad(+s))} ${h(s)}:${h(r.replace('-', '–'))}</button>`; }).join('')}</div>` : ''}
      ${kel.length ? `<div class="kutu diger-kutu"><h3>Geçtiği ayetler (${kel.length})</h3><div class="kaynak" style="margin:0 0 6px">Her ayette yalnız kelime vurgulanır; dokununca o ayete gidilir ve kelime seçili kalır.</div><div class="diger-liste" data-yerler="${kel.join(' ')}"></div><button class="hap kucuk-hap" data-dahad hidden></button></div>` : ''}`;
    digerBagla(ana);
    $('#enfusGeri').onclick = () => git('#/enfus');
    ana.onclick = (e) => {
      if (enfusTikla(e)) return;
      const b = e.target.closest('[data-aralik]'); if (!b) return;
      const m = b.dataset.aralik.match(/^(\d+):(\d+)(?:-(\d+))?$/);
      git(m[3] && m[3] !== m[2] ? `#/s/${m[1]}/${m[2]}/${m[3]}` : `#/s/${m[1]}/${m[2]}`);
    };
    return;
  }
  const gruplar = (E.d.turler || []).map((t) => [t, E.d.kayitlar.filter((k) => k.tur === t.id)]).filter(([, L]) => L.length);
  ana.innerHTML = `<div class="kitap-ust"><div class="kitap-ad">🪞 İnsandaki karşılıklar</div><div class="kitap-yazar">Enfüs — Kur'an'daki kıssa, kişi, mekân, mesel, tasvir ve isimler insanın içinde</div></div>
    ${(E.d.aciklama || []).map((p) => `<p class="yorum-metin">${h(p)}</p>`).join('')}
    <input id="enfusAra" class="enfus-ara" type="search" placeholder="Ara: Firavun, kalp, deniz, nefis, Rahmân…" autocomplete="off">
    <div id="enfusListe">${gruplar.map(([t, L]) => `<section class="enfus-grup"><div class="bolum-baslik">${t.simge} ${h(t.ad)} (${L.length})</div><div class="enfus-liste">${L.map((k) => `<button class="enfus-satir" data-enfus="${h(k.id)}" data-ara="${h(`${k.ad} ${k.insanda} ${k.ar || ''} ${k.anlam || ''}`.toLocaleLowerCase('tr'))}"><b>${h(k.ad)}</b><span>${h(k.insanda)}</span></button>`).join('')}</div></section>`).join('')}</div>
    <div class="bolum-baslik">Kaynaklar</div><ul class="derin-kaynak">${Object.values(E.d.eserler || {}).map((x) => `<li>${h(x)}</li>`).join('')}</ul>`;
  ana.onclick = (e) => { enfusTikla(e); };
  $('#enfusAra').oninput = (e) => {
    const q = e.target.value.trim().toLocaleLowerCase('tr');
    ana.querySelectorAll('.enfus-grup').forEach((g) => {
      let gor = 0;
      g.querySelectorAll('.enfus-satir').forEach((b) => { const v = !q || b.dataset.ara.includes(q); b.hidden = !v; gor += v; });
      g.hidden = !gor;
    });
  };
}

/* ---------- günün ayeti ---------- */
async function gununAyeti(kap) {
  const gun = Math.floor((Date.now() + 3 * 36e5) / 864e5);
  const ref = GUNUN_AYETLERI[gun % GUNUN_AYETLERI.length];
  const [s, a] = ref.split(':').map(Number);
  try {
    const [sureler, sv, mealId] = await Promise.all([veri.sureler(), veri.sure(s), veri.varsayilanMeal()]);
    const meal = await veri.meal(s, mealId).catch(() => []);
    const dy = dyMi() ? await veri.diyanet(s).catch(() => null) : null;
    const k = sv.ayetler.findIndex((x) => x.n === a);
    const ok = okMu();
    const ar = ok ? okTemiz(sv.ayetler[k].okt || sv.ayetler[k].kelimeler.map((w) => w.o).join(' ')) : dy && dy[k] ? dy[k].t : (sv.ayetler[k].ai || sv.ayetler[k].ar);
    const sr = sureler.find((x) => x.id === s);
    if (!kap.isConnected) return;
    kap.innerHTML = `<div class="gunun-ust"><span>☾ Günün ayeti</span><span>${h(sr ? sr.ad : s)} ${a}</span></div>
      ${ok ? `<div class="gunun-ar gunun-ok">${h(ar)}</div>` : `<div class="gunun-ar" dir="rtl" lang="ar">${lafz(ar)}</div>`}
      <div class="gunun-meal">${h((meal[k] || {}).t || '')}</div>
      <div class="tefsir-araclar" style="padding:8px 0 0"><button class="hap aktif" data-g="t">Tefekkür et</button><button class="hap" data-g="o">Sûrede oku</button></div>`;
    kap.querySelector('[data-g="t"]').onclick = (e) => { e.stopPropagation(); git(`#/tefekkur/${s}/${a}`); };
    kap.querySelector('[data-g="o"]').onclick = (e) => { e.stopPropagation(); git(`#/s/${s}/${a}`); };
  } catch { kap.remove(); }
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
    <div class="ayar-satir"><span>Kur'an metni</span><select id="aYazi">
      <option value="diyanet" ${yz() === 'diyanet' ? 'selected' : ''}>Arapça — Diyanet (Türkiye) mushafı</option>
      <option value="okunus" ${yz() === 'okunus' ? 'selected' : ''}>Yalnız okunuş (Arapçasız)</option>
      <option value="tr" ${yz() === 'tr' ? 'selected' : ''}>Arapça — Türkiye imlâsı, Amiri yazısı</option>
      <option value="medine" ${yz() === 'medine' ? 'selected' : ''}>Arapça — Medine Mushafı (Osmânî)</option></select></div>
    <div class="ayar-satir"><span>Sayfa düzeni</span><select id="aDuzen">
      <option value="kitap" ${kitapModu() ? 'selected' : ''}>Kitap gibi — sayfa çevirerek</option>
      <option value="kaydir" ${kitapModu() ? '' : 'selected'}>Aşağı kaydırarak</option></select></div>
    <div class="ayar-satir"><span>Kur'an yazı boyutu</span><input type="range" id="aBoyut" min="22" max="48" value="${ayar.boyut}"></div>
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
      • Okunuş: Açık Kuran (ayet ve kelime okunuşları).<br>
      • Arapça metin: Diyanet (Türkiye) mushaf yazımı (alperenugus/Kuran, CC BY 4.0), SIL Scheherazade New yazı tipiyle; şeddeli esre Türkiye mushaflarındaki gibi harfin altında.<br>
      • 📖 Kitap sekmesi: Ahmed Hulûsi, <i>Hz. Muhammed Neyi “Oku”du?</i> (eser, telif hakkı olmadığını ve aslına sadık kalmak kaydıyla çoğaltılabileceğini belirtir). Meal cümleleri kitaptan olduğu gibi; açıklamalar Claude'un özetidir.<br>
      • <b>🔎 Derin</b> sekmesinde kök bilgileri (İbn Fâris, Lisânü'l-Arab, Râgıb), klasik tefsir okumaları ve Türkçe akrabalar kaynaklarıyla ve güven düzeyleriyle verilir; <b>Sentez</b> bölümü Claude'un yorumudur ve öyle etiketlenir.<br>
      • <b>🪞 Enfüs</b> katmanında işârî okumalar Kâşânî, Necmiyye, Bursevî, Kuşeyrî, İbn Acîbe gibi eserlerin, isimlerin kuldaki payı ise Gazâlî'nin el-Maksadü'l-esnâ'sının Arapça asıllarından alınır ve kaynağı gösterilir; “B sırrıyla” ve “Hikmeti” bölümleri Claude'un yorumudur.<br>
      • <b>B sırrı</b> kutusunda (bi- ile başlayan kelimeler) Elmalılı ve Ahmed Hulûsi alıntıları kaynaklarıyla verilir; “B sırrıyla okuma” satırları Claude'un çerçeve yorumudur.<br>
      • <b>Zıtlık</b> sekmesindeki yorumlar, kök okumaları ve zıt çift notları, “her şey zıttıyla bilinir” düşünce yapısına göre <b>yapay zekâ (Claude)</b> ile yazılmıştır; klasik tefsir değildir ve her yerde böyle etiketlenir. Diğer sekmelerde yapay zekâ ile üretilmiş dinî yorum yoktur; makine çevirisi yalnızca istenirse ve etiketli gösterilir.</div></div>`);
  // okurken ayar değişince aynı sayfada / ayette kalınır
  const okumaYenile = () => {
    if (okuyucuAcik()) return okuyucuYenile();
    if (gecerli && /^#\/(s|sayfa|sekme|tefekkur)\//.test(location.hash)) sureGoster(gecerli.s.id, sonGorunen(), null, true);
  };
  $('#aMeal').onchange = (e) => { ayar.meal = e.target.value; ayarKaydet(); bildir('Meal değişti'); okumaYenile(); };
  $('#aYazi').onchange = (e) => { ayar.yazi = e.target.value; ayarKaydet(); okumaYenile(); };
  $('#aDuzen').onchange = (e) => {
    const r = okuyucuAcik() ? okuyucu.liste[okuyucu.i].bas : gecerli && /^#\/(s|sayfa|sekme|tefekkur)\//.test(location.hash) ? [gecerli.s.id, sonGorunen() || 1] : null;
    ayar.duzen = e.target.value; ayarKaydet();
    if (r) { panelKapat(); sureGoster(r[0], r[1], null, true); }
  };
  $('#aBoyut').oninput = (e) => { ayar.boyut = +e.target.value; ayarKaydet(); };
  $('#aTema').onchange = (e) => { ayar.tema = e.target.value; ayarKaydet(); };
  $('#aIndir').onclick = async () => {
    const d = $('#aDurum'); let ok = 0;
    for (let i = 1; i <= 114; i++) {
      d.textContent = `İndiriliyor… ${i}/114`;
      try { await Promise.all([fetch(`data/sure/${i}.json`), fetch(`data/meal/${i}.json`), fetch(`data/diyanet/${i}.json`)]); ok++; } catch {}
    }
    try { await Promise.all([fetch('data/kokler.json'), fetch('data/sayfalar.json')]); } catch {}
    d.textContent = ok === 114 ? 'Tamam — Kur\'an metni, kelime mealleri ve mealler artık internetsiz açılır. (Tefsirler okundukça saklanır.)' : `${ok}/114 sure indirildi.`;
  };
}

/* ---------- kelime seçimi: dokunulan kelime ve suredeki tekrarları vurgulu kalır ---------- */
// Tekrarlar köke göre sayılır; kökü olmayan kelimelerde (Allah lafzı, zamir, edat) yazılışa göre.
const ALLAH_KOK = '@allah';
const TOPLAM_KELIME = 77429; // Kur'an'daki kelime sayısı (data/sure verisinden)
const ALLAH_TOPLAM = 2423; // Allah lafzının Kur'an'da geçtiği yer sayısı (data/sure verisinden)
function kelAnahtar(w) {
  if (!w) return null;
  if (w.r) return w.r;
  const f = normE(w.ai || w.a);
  if (!f) return null;
  return ALLAH_SADECE.has(f) ? ALLAH_KOK : 'f:' + f;
}
let seciliKel = depo.al('seciliKel', null); // {s, a, i, k}: sure, ayet, kelime sırası, kök anahtarı
const kelSinifi = (n, a, i0, i1) => {
  const x = seciliKel;
  if (!x || x.s !== n || !a || !a.kelimeler) return '';
  if (x.a === a.n && x.i >= i0 && x.i < (i1 || i0 + 1)) return ' secili';
  for (let i = i0; i < (i1 || i0 + 1); i++) if (kelAnahtar(a.kelimeler[i]) === x.k) return ' tekrar';
  return '';
};
const ayetteTekrarMi = (n, a) => !!(seciliKel && seciliKel.s === n && (a.kelimeler || []).some((w) => kelAnahtar(w) === seciliKel.k));
function secimUygula() {
  document.querySelectorAll('.ayet[data-r]').forEach((el) => {
    const n = +el.dataset.s, c = baglamHemen(n);
    const a = c && c.sv.ayetler[+el.dataset.k];
    if (!a) return;
    const ks = el.querySelectorAll('.k[data-i]');
    ks.forEach((kEl, x) => {
      const i0 = +kEl.dataset.i, i1 = ks[x + 1] ? +ks[x + 1].dataset.i : a.kelimeler.length;
      const sn = kelSinifi(n, a, i0, i1);
      kEl.classList.toggle('secili', sn === ' secili');
      kEl.classList.toggle('tekrar', sn === ' tekrar');
    });
    if (el.classList.contains('m')) el.classList.toggle('tekrar-var', okMu() && ayetteTekrarMi(n, a));
  });
}
const okumaRotasi = () => /^#\/(s|sayfa|sekme|tefekkur|k)\//.test(location.hash) || okuyucuAcik();
function kelSec(x) {
  seciliKel = x && x.k ? x : null;
  depo.koy('seciliKel', seciliKel);
  secimUygula();
  secimCubugu(okumaRotasi());
}
// Surede bir kökün (ya da kelimenin) geçtiği bütün yerler
function tekrarYerleri(sv, k) {
  const out = [];
  if (!k) return out;
  sv.ayetler.forEach((a, ak) => (a.kelimeler || []).forEach((w, i) => {
    if (kelAnahtar(w) === k) out.push({ a: a.n, ak, i, o: w.o || '', t: w.t || w.e || '' });
  }));
  return out;
}
// Aynı kökün surede hangi Türkçe karşılıklarla meale geçtiği (sıklığa göre)
function anlamSeyri(yerler) {
  const m = new Map();
  for (const y of yerler) {
    const t = trKucuk(y.t).replace(/[.,;:!?"“”()]/g, '').replace(/\s+/g, ' ').trim();
    if (!t) continue;
    const x = m.get(t) || { t, n: 0, a: [] };
    x.n++; x.a.push(y.a); m.set(t, x);
  }
  return [...m.values()].sort((p, q) => q.n - p.n);
}
// Surenin ayetleri boyunca kelimenin geçtiği yerleri gösteren şerit (küçük harita)
function seritHtml(yerler, A, aktif) {
  const ayetler = new Map();
  for (const y of yerler) if (!ayetler.has(y.a)) ayetler.set(y.a, { y, n: 1 }); else ayetler.get(y.a).n++;
  const sol = (a) => (A > 1 ? ((a - 1) / (A - 1)) * 100 : 50).toFixed(2);
  return `<div class="serit" aria-label="Surede geçtiği yerler">${[...ayetler.values()].map(({ y, n }) => `<button class="serit-im${n > 1 ? ' cok' : ''}${aktif && aktif.a === y.a ? ' aktif' : ''}" style="left:${sol(y.a)}%" data-tg="${y.a}:${y.i}" title="${y.a}. ayet${n > 1 ? ` (${n} kez)` : ''}" aria-label="${y.a}. ayet"></button>`).join('')}</div>
    <div class="serit-uc"><span>1. ayet</span><span>${A}. ayet</span></div>`;
}
function kelimeyeGit(s, a, i, k) {
  const ref = `${s}:${a}`;
  if (isaret && isaret !== ref) isaretle(null); // ayet değil kelime vurgulanır (isaretle(null) seçimi de sıfırlar; önce o)
  kelSec({ s, a, i, k });
  const el = !okuyucuAcik() && /^#\/(s|sayfa|k)\//.test(location.hash) && gecerli && gecerli.s.id === s && document.querySelector(`#ana .ayet[data-r="${ref}"]`);
  if (el) { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
  git(`#/k/${s}/${a}/${i}`);
}

/* kelime panelindeki “bu surede tekrarı” kutusu */
function tekrarKutusuHtml(c, ayet, i) {
  const k = kelAnahtar(ayet.kelimeler[i]);
  if (!k) return '';
  const fk = k.startsWith('f:');
  const yerler = tekrarYerleri(c.sv, k);
  if (yerler.length < 2) {
    return `<div class="kutu" data-tk="${h(k)}"><h3>Bu suredeki tekrarı</h3><div class="kaynak" style="margin:0">Bu ${fk ? 'kelime' : 'kök'} ${h(c.s.ad)} suresinde yalnız burada geçiyor.</div>
      <button class="hap kucuk-hap" data-secimkaldir style="margin-top:8px">Vurguyu kaldır</button></div>`;
  }
  const anl = anlamSeyri(yerler), SINIR = 48;
  const dugme = (y) => `<button data-tg="${y.a}:${y.i}" class="${y.a === ayet.n && y.i === i ? 'aktif' : ''}">${y.a}: <i>${h(y.o)}</i>${y.t ? ` “${h(y.t)}”` : ''}</button>`;
  return `<div class="kutu tekrar-kutu" data-tk="${h(k)}">
    <h3>Bu surede ${yerler.length} kez geçiyor</h3>
    ${seritHtml(yerler, c.sv.ayetler.length, { a: ayet.n })}
    <div class="kaynak" style="margin:4px 0 8px">${fk ? 'Aynı kelime' : 'Aynı kökten kelimeler'} okurken vurgulu kalır. Bir yere dokunun, o ayete gidilir.</div>
    <div class="yerler tekrar-yerler">${yerler.slice(0, SINIR).map(dugme).join('')}${yerler.length > SINIR ? `<button data-tdaha>+${yerler.length - SINIR} daha</button>` : ''}</div>
    ${anl.length > 1 ? `<div class="tekrar-anlam"><b>Bu suredeki karşılıkları:</b> ${anl.slice(0, 12).map((x) => `${h(x.t)} <small>×${x.n}</small>`).join(' · ')}</div>` : ''}
    <div class="tekrar-dugmeler">${fk ? '' : '<button class="hap aktif" data-harita>🗺 Yorum haritasında aç</button>'}<button class="hap" data-secimkaldir>Vurguyu kaldır</button></div>
  </div>`;
}
function tekrarKutusuBagla(n) {
  const kutu = $('#tekrarAlani .kutu');
  if (!kutu) return;
  const k = kutu.dataset.tk;
  kutu.onclick = (e) => {
    const t = e.target.closest('[data-tg]');
    if (t) { const [a, i] = t.dataset.tg.split(':').map(Number); panelKapat(); return kelimeyeGit(n, a, i, k); }
    if (e.target.closest('[data-tdaha]')) {
      const c = baglamHemen(n); if (!c) return;
      $('.tekrar-yerler', kutu).innerHTML = tekrarYerleri(c.sv, k).map((y) => `<button data-tg="${y.a}:${y.i}">${y.a}: <i>${h(y.o)}</i>${y.t ? ` “${h(y.t)}”` : ''}</button>`).join('');
      return;
    }
    if (e.target.closest('[data-harita]')) { panelKapat(); return git(`#/harita/${n}/${encodeURIComponent(k)}`); }
    if (e.target.closest('[data-secimkaldir]')) { kelSec(null); panelKapat(); }
  };
}

/* okurken altta duran seçim çubuğu: tekrarlar arasında ileri geri gidilir */
function okunanSureler() {
  if (okuyucuAcik()) { const L = okuyucu.liste, y = L[okuyucu.i]; return y ? yaprakParcalari(L, y).map((p) => p.n) : []; }
  const p = location.hash.replace(/^#\/?/, '').split('/');
  if (p[0] === 's' || p[0] === 'sayfa' || p[0] === 'tefekkur') return [+p[1]];
  if (p[0] === 'sekme') return [+p[2]];
  return [];
}
let cubukSurum = 0;
async function secimCubugu(okuma) {
  let el = $('#secimCubuk');
  if (!el) {
    el = document.createElement('div');
    el.id = 'secimCubuk'; el.className = 'secim-cubuk'; el.hidden = true;
    document.body.appendChild(el);
    el.onclick = (e) => {
      const b = e.target.closest('[data-sc]'); if (!b || !seciliKel) return;
      const x = seciliKel, is = b.dataset.sc;
      if (is === 'kapat') return kelSec(null);
      if (is === 'harita') return git(`#/harita/${x.s}/${encodeURIComponent(x.k)}`);
      const y = el._yerler || []; if (!y.length) return;
      let j = y.findIndex((z) => z.a === x.a && z.i === x.i);
      j = is === 'sonraki' ? (j + 1) % y.length : (j <= 0 ? y.length - 1 : j - 1);
      kelimeyeGit(x.s, y[j].a, y[j].i, x.k);
    };
  }
  const sur = ++cubukSurum, x = seciliKel;
  if (!okuma || !x || !okunanSureler().includes(x.s)) { el.hidden = true; document.body.classList.remove('secim-var'); return; }
  let sv; try { sv = await veri.sure(x.s); } catch { return; }
  if (sur !== cubukSurum) return;
  const yerler = tekrarYerleri(sv, x.k);
  const j = yerler.findIndex((z) => z.a === x.a && z.i === x.i);
  const w = (sv.ayetler.find((a) => a.n === x.a) || { kelimeler: [] }).kelimeler[x.i] || {};
  el._yerler = yerler;
  const cok = yerler.length > 1, fk = String(x.k).startsWith('f:');
  el.innerHTML = `<div class="sc-bilgi"><b>${h(w.o || '')}</b>${w.t ? ` <span>“${h(w.t)}”</span>` : ''}<small>${cok ? `${j + 1} / ${yerler.length} · bu surede` : 'bu surede tek'}</small></div>
    ${cok ? '<button data-sc="onceki" aria-label="Önceki tekrar">‹</button><button data-sc="sonraki" aria-label="Sonraki tekrar">›</button>' : ''}
    ${fk ? '' : '<button data-sc="harita" aria-label="Yorum haritası">🗺</button>'}
    <button data-sc="kapat" aria-label="Vurguyu kaldır">✕</button>`;
  el.hidden = false;
  document.body.classList.add('secim-var');
}

/* ---------- yorum haritası: suredeki kelime tekrarları ---------- */
const HARITA_ETIKET = '“Derinleştirilen mana” notları ve gündelik tabirler <b>yapay zekâ (Claude)</b> ile yazılmıştır; klasik tefsir değildir, tefekkür için bir bakış açısı olarak okuyun. Tekrar sayıları, kelime karşılıkları, kök manaları ve Türkçeye geçmiş kelimeler Açık Kuran verisindendir.';
function turkceTurevler(kok) {
  const t = String((kok && kok.anlam) || '').split(/<strong>\s*Türkçe.{0,3}ye girmiş türevler\s*:?\s*<\/strong>/i)[1];
  return t ? paragraflar(t).join(' ') : '';
}
function kokAdi(x, kok, kn) {
  if (kn && kn.ad) return kn.ad;
  if (x.k === ALLAH_KOK) return 'Allah lafzı';
  const m = kokManalari(kok)[0];
  return m ? kisaMana(m, null, 40) : (x.yer[0] && x.yer[0].t) || '';
}
function haritaListesi(sv, kokler) {
  const m = new Map();
  let W = 0;
  sv.ayetler.forEach((a, ak) => (a.kelimeler || []).forEach((w, i) => {
    W++;
    const k = kelAnahtar(w);
    if (!k || k.startsWith('f:')) return;
    let x = m.get(k);
    if (!x) m.set(k, (x = { k, ra: w.ra || (k === ALLAH_KOK ? 'الله' : ''), yer: [] }));
    x.yer.push({ a: a.n, ak, i, o: w.o || '', t: w.t || w.e || '' });
  }));
  const liste = [...m.values()].filter((x) => x.yer.length >= 2);
  for (const x of liste) {
    const kok = kokler[x.k];
    x.toplam = x.k === ALLAH_KOK ? ALLAH_TOPLAM : kok && kok.turevler ? kok.turevler.reduce((t, z) => t + (z.n || 0), 0) || x.yer.length : x.yer.length;
    x.beklenen = (Math.max(x.toplam, x.yer.length) * W) / TOPLAM_KELIME;
    x.ozgu = x.yer.length * Math.log(1 + x.yer.length / Math.max(x.beklenen, 0.05));
    x.ayetSay = new Set(x.yer.map((y) => y.a)).size;
  }
  return liste;
}
function haritaDetay(n, x, kok, ty, A) {
  const kn = (ty.kokler || {})[x.k] || null;
  const sn = ((ty.sureler || {})[n] || []).filter((z) => z.k === x.k);
  const anl = anlamSeyri(x.yer);
  const manalar = kokManalari(kok).slice(0, 5);
  const turkce = turkceTurevler(kok);
  const SINIR = 60;
  const dugme = (y) => `<button data-tg="${y.a}:${y.i}">${y.a}: <i>${h(y.o)}</i>${y.t ? ` “${h(y.t)}”` : ''}</button>`;
  return `
    <div class="th-blok"><h4>Bu surede geçtiği yerler <small>(${x.yer.length} kez, ${x.ayetSay} ayette)</small></h4>
      <div class="yerler tekrar-yerler">${x.yer.slice(0, SINIR).map(dugme).join('')}${x.yer.length > SINIR ? `<button data-tdaha="${h(x.k)}">+${x.yer.length - SINIR} daha</button>` : ''}</div>
      <div class="kaynak">Bir yere dokunun: o ayet açılır, kelime ve suredeki bütün tekrarları vurgulu kalır.</div></div>
    ${anl.length ? `<div class="th-blok"><h4>Bu suredeki karşılıkları</h4>
      <div class="anlam-seyri">${anl.slice(0, 16).map((z) => `<span class="as-cip" title="${h(z.a.join(', '))}. ayet">${h(z.t)} <small>×${z.n}</small></span>`).join('')}</div>
      ${anl.length > 1 ? '<div class="kaynak">Aynı kök bu surenin farklı yerlerinde farklı Türkçe karşılıklarla meale geçmiştir; tekrarın mananın hangi yönlerini açtığını gösterir.</div>' : ''}</div>` : ''}
    ${sn.length || (kn && kn.derin) ? `<div class="th-blok th-yz"><h4>Derinleştirilen mana <span class="etiket uyari">Yapay zekâ</span></h4>
      ${sn.map((z) => `<p><b>${h(z.b || 'Bu surede')}:</b> ${h(z.m)}</p>`).join('')}
      ${kn && kn.derin ? `<p>${sn.length ? '<b>Kökün genel manası:</b> ' : ''}${h(kn.derin)}</p>` : ''}</div>` : ''}
    ${(kn && kn.tabir && kn.tabir.length) || turkce ? `<div class="th-blok"><h4>Gündelik Türkçede</h4>
      ${kn && kn.tabir && kn.tabir.length ? `<ul class="tabirler">${kn.tabir.map(([a, b]) => `<li><b>${h(a)}</b>${b ? ` — ${h(b)}` : ''}</li>`).join('')}</ul><div class="kaynak">Tabirler ve açıklamaları yapay zekâ (Claude) ile derlenmiştir.</div>` : ''}
      ${turkce ? `<div class="turkce-turev"><b>Türkçeye geçmiş kelimeler:</b> ${h(turkce)} <span class="kaynak">(Açık Kuran)</span></div>` : ''}</div>` : ''}
    ${manalar.length ? `<div class="th-blok"><h4>Kökün lügat manaları</h4><ol class="manalar">${manalar.map((m) => `<li>${h(m)}</li>`).join('')}</ol><div class="kaynak">Kaynak: Açık Kuran.</div></div>` : ''}
    <div class="th-blok kaynak">Kur'an'ın tamamında ${x.k === ALLAH_KOK ? 'Allah lafzı' : 'bu kök'} ${x.toplam} kez geçer. Bu surenin uzunluğuna göre beklenen yaklaşık ${x.beklenen < 1 ? x.beklenen.toFixed(1) : Math.round(x.beklenen)} kez, burada ${x.yer.length} kez.</div>`;
}
async function haritaSureSecici() {
  $('#baslik').textContent = 'Yorum haritası';
  const ana = $('#ana');
  ana.onclick = null;
  let sureler; try { sureler = await veri.sureler(); } catch (e) { return hataGoster(e); }
  ana.innerHTML = `<div class="harita-ust"><h1>🗺 Kelime tekrarı yorum haritası</h1>
    <p>Bir sure seçin: o surede birden çok geçen kelimeler (köke göre), geçtikleri ayetler, tekrarla derinleşen mana ve gündelik Türkçedeki tabirleri görünür.</p></div>
    <input class="arama-kutu" id="hSureFiltre" placeholder="Sure ara… (ör. Rahmân, 55)" autocomplete="off">
    <div class="sure-liste" id="hSureListe"></div>`;
  const ciz = (f) => {
    const q = trKucuk(f).trim();
    $('#hSureListe').innerHTML = sureler.filter((s) => !q || String(s.id) === q || trKucuk(s.ad).includes(q) || trKucuk(s.latin).includes(q)).map((s) => `
      <button class="sure-satir" data-harita="${s.id}"><div class="sure-no"><span>${s.id}</span></div>
      <div class="sure-bilgi"><b>${h(s.ad)}</b><small>${h(s.anlam || '')} · ${s.ayet} ayet</small></div><div class="sure-ar">${h(s.arapca || '')}</div></button>`).join('');
  };
  ciz('');
  $('#hSureFiltre').oninput = (e) => ciz(e.target.value);
  ana.onclick = (e) => { const b = e.target.closest('[data-harita]'); if (b) git(`#/harita/${b.dataset.harita}`); };
}
async function haritaGoster(n, odak) {
  if (!(n >= 1 && n <= 114)) return haritaSureSecici();
  const ana = $('#ana');
  ana.onclick = null;
  ana.innerHTML = '<div class="yukleniyor">Yorum haritası hazırlanıyor…</div>';
  let sureler, sv, kokler, ty;
  try { [sureler, sv, kokler, ty] = await Promise.all([veri.sureler(), veri.sure(n), veri.kokler(), veri.tekrarYorum()]); } catch (e) { return hataGoster(e); }
  if (location.hash.replace(/^#\/?/, '').split('/')[1] !== String(n)) return; // bu arada başka sayfaya geçildi
  const s = sureler.find((x) => x.id === n) || { ad: String(n) };
  onbellekSureler = sureler;
  $('#baslik').textContent = `🗺 ${n}. ${s.ad}`;
  const A = sv.ayetler.length;
  const liste = haritaListesi(sv, kokler);
  const notlar = (ty.sureler || {})[n] || [];
  const notluK = new Set(notlar.map((z) => z.k));
  let sira = depo.al('haritaSira', 'ozgu'), filtre = '', hepsi = false;
  const acik = new Set(odak ? [odak] : []);
  const SINIR = 40;
  const sirala = () => [...liste].sort((p, q) => (notluK.has(q.k) - notluK.has(p.k)) || (sira === 'ozgu' ? q.ozgu - p.ozgu : q.yer.length - p.yer.length || q.ozgu - p.ozgu));
  const satir = (x) => {
    const kok = kokler[x.k], kn = (ty.kokler || {})[x.k];
    const bicimler = [...new Set(x.yer.map((y) => y.o).filter(Boolean))].slice(0, 3);
    const ac = acik.has(x.k);
    return `<div class="th-satir${ac ? ' acik' : ''}" data-k="${h(x.k)}" id="th-${h(x.k).replace(/[^A-Za-z0-9_-]/g, (c) => '_' + c.charCodeAt(0))}">
      <button class="th-bas" aria-expanded="${ac}">
        <span class="th-ar">${h((kok && kok.ar) || x.ra || '')}</span>
        <span class="th-ad"><b>${h(kokAdi(x, kok, kn))}</b><small>${h(bicimler.join(' · '))}</small></span>
        <span class="th-say">${notluK.has(x.k) || (kn && kn.derin) ? '<span class="th-yildiz" title="Yorum notu var">✦</span>' : ''}×${x.yer.length}</span>
      </button>
      ${seritHtml(x.yer, A)}
      <div class="th-detay">${ac ? haritaDetay(n, x, kok, ty, A) : ''}</div>
    </div>`;
  };
  const listeCiz = () => {
    const q = trKucuk(filtre).trim();
    let l = sirala();
    if (q) l = l.filter((x) => { const kok = kokler[x.k], kn = (ty.kokler || {})[x.k]; return [kokAdi(x, kok, kn), kok && kok.ar, kok && kok.okunus, ...x.yer.map((y) => `${y.o} ${y.t}`)].some((t) => trKucuk(t).includes(q) || String(t || '').includes(filtre.trim())); });
    const gor = hepsi || q ? l : l.filter((x, j) => j < SINIR || acik.has(x.k));
    $('#hListe').innerHTML = gor.length ? gor.map(satir).join('') + (gor.length < l.length ? `<button class="hap" id="hHepsi" style="margin:12px auto;display:block">Hepsini göster (${l.length})</button>` : '')
      : '<div class="kaynak">Eşleşen kelime yok.</div>';
    if ($('#hHepsi')) $('#hHepsi').onclick = () => { hepsi = true; listeCiz(); };
  };
  ana.innerHTML = `
    <div class="harita-ust">
      <h1>🗺 ${h(s.ad)} — tekrar haritası</h1>
      <p>Bu surede ${liste.length} kök (ve Allah lafzı) birden çok kez geçiyor. Bir satıra dokunun: geçtiği ayetler, bu suredeki karşılıkları, derinleşen mana ve gündelik tabirler açılır. Şeritteki her çizgi bir ayettir.</p>
      <div class="harita-dugmeler">
        <button class="hap" id="hOku">📖 Sureyi oku</button>
        ${n > 1 ? `<button class="hap" id="hOnceki">‹ ${h((sureler[n - 2] || {}).ad || '')}</button>` : ''}
        ${n < 114 ? `<button class="hap" id="hSonraki">${h((sureler[n] || {}).ad || '')} ›</button>` : ''}
        <button class="hap" id="hSec">Sure seç</button>
      </div>
    </div>
    <div class="zitlik-etiket">🤖 ${HARITA_ETIKET}</div>
    ${notlar.length ? `<div class="kutu harita-notlar"><h3>Bu surenin tekrar eden sözleri <span class="etiket uyari">Yapay zekâ</span></h3>
      ${notlar.map((z) => `<div class="hn"><b>${h(z.b || '')}</b> ${h(z.m)} <button class="hap kucuk-hap" data-hn="${h(z.k)}">Haritada göster</button></div>`).join('')}</div>` : ''}
    <div class="harita-arac">
      <button class="hap ${sira === 'ozgu' ? 'aktif' : ''}" data-sira="ozgu" title="Kur'an genelindeki sıklığına göre bu surede beklenenden çok geçenler önce">Bu sureye özgü</button>
      <button class="hap ${sira === 'cok' ? 'aktif' : ''}" data-sira="cok">En çok tekrar</button>
      <input class="arama-kutu" id="hFiltre" placeholder="Kelime, kök ya da anlam ara…" autocomplete="off">
    </div>
    <div id="hListe"></div>`;
  listeCiz();
  $('#hOku').onclick = () => git(seciliKel && seciliKel.s === n ? `#/s/${n}/${seciliKel.a}` : `#/s/${n}/1`);
  if ($('#hOnceki')) $('#hOnceki').onclick = () => git(`#/harita/${n - 1}`);
  if ($('#hSonraki')) $('#hSonraki').onclick = () => git(`#/harita/${n + 1}`);
  $('#hSec').onclick = () => git('#/harita');
  $('#hFiltre').oninput = (e) => { filtre = e.target.value; listeCiz(); };
  const ac = (k, kaydir) => {
    if (!liste.some((x) => x.k === k)) return;
    acik.add(k);
    if (!$(`.th-satir[data-k="${CSS.escape(k)}"]`)) hepsi = true;
    listeCiz();
    const el = $(`.th-satir[data-k="${CSS.escape(k)}"]`);
    if (el && kaydir) el.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  ana.onclick = (e) => {
    const sr = e.target.closest('[data-sira]');
    if (sr) { sira = sr.dataset.sira; depo.koy('haritaSira', sira); ana.querySelectorAll('[data-sira]').forEach((b) => b.classList.toggle('aktif', b === sr)); return listeCiz(); }
    const hn = e.target.closest('[data-hn]');
    if (hn) return ac(hn.dataset.hn, true);
    const row = e.target.closest('.th-satir');
    if (!row) return;
    const k = row.dataset.k, x = liste.find((z) => z.k === k);
    const tg = e.target.closest('[data-tg]');
    if (tg) { const [a, i] = tg.dataset.tg.split(':').map(Number); return kelimeyeGit(n, a, i, k); }
    const daha = e.target.closest('[data-tdaha]');
    if (daha) { $('.tekrar-yerler', row).innerHTML = x.yer.map((y) => `<button data-tg="${y.a}:${y.i}">${y.a}: <i>${h(y.o)}</i>${y.t ? ` “${h(y.t)}”` : ''}</button>`).join(''); return; }
    if (e.target.closest('.th-bas')) {
      const d = $('.th-detay', row);
      if (acik.has(k)) { acik.delete(k); row.classList.remove('acik'); d.innerHTML = ''; }
      else { acik.add(k); row.classList.add('acik'); d.innerHTML = haritaDetay(n, x, kokler[k], ty, A); }
      $('.th-bas', row).setAttribute('aria-expanded', acik.has(k));
    }
  };
  if (odak) setTimeout(() => ac(odak, true), 30);
  else window.scrollTo(0, 0);
}

/* ---------- başlat ---------- */
uygulaAyar();
yonlendir();
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
