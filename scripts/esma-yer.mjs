#!/usr/bin/env node
// Esmâ-i Hüsnâ'nın Kur'an'daki kelime yerlerini, uygulamanın kendi esmaBul() kuralıyla çıkarır.
// Böylece Enfüs katmanında bir ismin bağlandığı ayetler, ekranda "Esmâ" olarak tespit edilenlerle birebir aynı olur.
// Kullanım: node scripts/esma-yer.mjs  →  stdout: {"er-Rahmân": "1:1:2 1:3:0 …", …}
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const kok = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const app = fs.readFileSync(path.join(kok, 'app.js'), 'utf8');
const bas = app.indexOf('const normE =');
const sonIfade = 'return bulunan;\n}';
const son = app.indexOf(sonIfade, bas);
if (bas < 0 || son < 0) throw new Error('app.js içinde esmaBul bloğu bulunamadı');
const eski = 'if (tamam && !bulunan.includes(isim)) bulunan.push(isim);';
let kod = app.slice(bas, son + sonIfade.length);
if (!kod.includes(eski)) throw new Error('esmaBul kalıbı değişmiş; scripts/esma-yer.mjs güncellenmeli');
kod = kod.replace(eski, `if (tamam) __yer(isim, i); ${eski}`);

const yerler = {};
let ref = '';
// eslint-disable-next-line no-new-func
const esmaBul = new Function('__yer', `${kod}\nreturn esmaBul;`)((isim, i) => { (yerler[isim.ad] ||= []).push(`${ref}:${i}`); });
const esma = JSON.parse(fs.readFileSync(path.join(kok, 'data', 'esma.json'), 'utf8'));
for (let s = 1; s <= 114; s++) {
  const sv = JSON.parse(fs.readFileSync(path.join(kok, 'data', 'sure', `${s}.json`), 'utf8'));
  for (const a of sv.ayetler) { ref = `${s}:${a.n}`; esmaBul(a, esma); }
}
const cikti = Object.fromEntries(esma.isimler.map((x) => [x.ad, [...new Set(yerler[x.ad] || [])].join(' ')]));
process.stdout.write(JSON.stringify(cikti));
