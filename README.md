# Kur'an — Kelime, Mana, İşaret

Kelimeye dokunduğunuzda o kelimenin anlamını, kökünü, kökün birden çok lügat manasını ve Kur'an'da geçtiği yerleri; ayete dokunduğunuzda farklı mealleri ve klasik sûfî müfessirlerin işârî yorumlarını gösteren Kur'an uygulaması. Web'de ve Android'de çalışır.

## Özellikler
- **114 sure**, varsayılan olarak **Diyanet (Türkiye) mushafı yazımıyla Arapça** metin; her kelimenin altında Latin harfli okunuşu ve Türkçe anlamı. Ayarlardan yalnız okunuşa, Türkiye imlâsına (Amiri) ya da Medine mushafına geçilebilir.
- **Kitap gibi okuma:** Kur'an sayfa sayfa açılır; sayfalar basılı mushaftaki gibi sağdan sola çevrilir (sayfayı sağa çekince sonraki, sola çekince önceki sayfa; sayfa cilt tarafından kalkarak döner). Sayfa düzeni **Diyanet (Türkiye) mushafınınkidir**: 604 sayfa, her cüz 20 sayfa, her sayfa ayet sonuyla biter; ilk iki tezhipli sayfa Fâtiha ve Bakara'nın başıdır (Medine yazısı seçilirse Medine Mushafı sayfa düzeni). *Mushaf* görünümünde yazı sayfaya sığdırılır, kaydırma yoktur; *Kelime* görünümünde aynı sayfanın ayetleri kelime manalarıyla gelir. Alttaki çubuktan sayfaya ya da cüze gidilir, ▶ ile sure dinlenir; klavyede ← → okları çevirir. Ayarlar → Sayfa düzeni'nden aşağı kaydırmalı okumaya dönülebilir. Sayfa dizini: `scripts/sayfa-dizini.py` → `data/sayfalar.json`.
- **İşaretli ayet:** dokunulan ya da aramadan, kök listesinden, kitaptan, günün ayetinden gidilen ayet renkli zeminle işaretli kalır ve hatırlanır (*Kaldığın yerden devam et* oraya götürür); kıssa ve mesellerde ilgili ayet aralığı işaretlenir. Boş bir yere dokununca işaret kalkar.
- **Kelime paneli:** Türkçe/İngilizce karşılık, kök (Arapça + okunuş), kökün lügat manaları (madde madde), bu kökten türeyen kelimeler ve sayıları, kökün geçtiği tüm ayetler (dokununca o ayete gider)
- **Mealler:** Elmalılı, Diyanet ve Açık Kuran'daki diğer Türkçe mealler yan yana, dipnotlarıyla
- **Tasavvufî yorumlar (kaynaklı), dört katmanda:**
  - *İlk sûfîler:* Tüsterî, Sülemî (*Hakâiku't-Tefsîr*)
  - *İşaret ehlinin büyük tefsirleri:* Kuşeyrî (*Letâifü'l-İşârât*), Rûzbihân-ı Baklî (*Arâisü'l-Beyân*), Meybüdî (*Keşfü'l-Esrâr*)
  - *Te'vîl ekolleri:* *et-Te'vîlâtü'n-Necmiyye*, Kâşânî (*Te'vîlât*), *Tefsîrü'l-Cîlânî* (nispeti tartışmalı)
  - *Osmanlı ve son dönem:* İsmâil Hakkı Bursevî (*Rûhu'l-Beyân*), İbn Acîbe (*el-Bahrü'l-Medîd*), Âlûsî, Nîsâbûrî (te'vîl bölümleri)
  - Arapça asıl metinler; işaret bölümleri vurgulanır, istenirse etiketli makine çevirisiyle Türkçeye çevrilir.
- **Tefekkür:** her ayet için tefekkür soruları (kök manalarından ve ayetteki İlâhî isimlerden üretilen), kelimelerin derinliği, ehl-i işaretten bir bölüm, *Tedebbür ve Amel*, kişisel **tefekkür defteri**; ana sayfada **günün ayeti**
- **Türkiye mushafı yazımı:** Diyanet metni 6.236 ayetin hepsinde kelime kelime eşlenir (Türkiye mushafında birleşik ya da ayrı yazılan kelimeler — ذُوالْفَضْلِ, یَٓا اَیُّهَا — dahil; `scripts/diyanet-hizala.py`, `scripts/hizalama.py`). SIL Scheherazade New'in tam sürümü kullanılır; `cv62=1` ile şeddeli esre harfin altına konur; imâle, işmâm, teshîl, sekte, nûn-u ıvaz ve Secâvendî vakıf işaretleri kendi glifleriyle gösterilir.
- **📖 Kitap:** Ahmed Hulûsi, *Hz. Muhammed Neyi “Oku”du?* — kitabın ele aldığı 62 ayet/ayet grubu (Alak 1-5, Besmele, Fâtiha, Bakara 1-5 ve kitapta geçen diğer ayetler) için kitaptaki meal cümleleri (olduğu gibi) ve açıklamaların özeti, 21 kavram (Oku, Rab, Esmâ, Hamd, Din, Kulluk, Hidâyet, Gayb...), kitabın özeti sayfası (`data/kitaplar/`). Eser, telif hakkı olmadığını ve aslına sadık kalmak kaydıyla çoğaltılabileceğini belirtir.
- **Zıtlık** (⚖): “Allah'ın zâtı hariç her şey zıttıyla, çift olarak yaratılmıştır; isimler kulda zıtlarıyla açığa çıkar” düşünce yapısına göre katman:
  - 54 ayet/ayet grubu için yazılmış yorumlar ve kök manalarından yeni okumalar (`data/yorumlar.json`)
  - 80 zıt kök çifti (nûr–zulmet, hayat–ölüm, kabz–bast, sabır–feryat...) ve ayette, yakın ayetlerde ya da tek tarafıyla geçtiği yerler (`scripts/zitlik-kur.py` → `data/zitlik.json`)
  - Ayetteki İlâhî isimlerin zıtları ve “kulda açığa çıktığı hâl” (`data/esma.json`)
  - Kök manalarıyla meal: mealdeki kelimelerin yanına kökünün öbür lügat manaları (otomatik)
  - Kelime panelinde “Zıttıyla bilinir” kutusu
- **Tefsir:** el-Muhtasar, İbn Kesîr, Sa'dî (Türkçe)
- **🗺 Kelime tekrarı yorum haritası:** her surede birden çok geçen kelimeler (köke göre; Allah lafzı ayrıca) — geçtiği ayetler, surede aldığı farklı Türkçe karşılıklar, tekrarla derinleşen mana, kökün **gündelik Türkçedeki tabirleri**, Türkçeye geçmiş kelimeler ve kökün Kur'an genelindeki sıklığıyla karşılaştırma. Ana sayfadan, sure kapağından ya da kitap okumadaki alt çubuktan açılır. Nakarat ve öne çıkan tekrarlar için sure notları (`data/tekrar-yorum.json`).
- **🔎 Derin okuma:** kelimeyi kökünün iki ucuna (İbn Fâris, *Mekâyîs*), çöl hayatındaki somut kökenine (Lisânü'l-Arab, Sıhâh, Lane), Türkçede yaşayan akrabalarına, cümlenin yapısına (“hüve” zamiri, takdîm, iltifât, tıbâk), tarihî bağlamına ve klasik tefsirlerdeki ikinci okumalara kadar izleyen katman. Fâtiha'nın tamamı ve Necm 42–62 için kaynaklı kayıtlar; her bilgi güven düzeyiyle (*sözlükte sabit*, *sözlük aktarımı*, *tefsirde nakledilen*, *tartışmalı*, *yorum*) etiketlenir; sentez ve tefekkür sorusu **yorum (Claude)** diye işaretlidir (`data/derin.json`). 128 kökün Türkçe akrabaları ve akraba sanılan ama olmayan 145 kelime (`data/kok-akraba.json`). Denetim: `scripts/derin-dogrula.py`.
- **B sırrı:** bi- ile başlayan kelimelerde (bismi, billâhi, bi-kaderin, bi'l-gaybi, bi'l-hakkı, bi-iznihî…) kelime panelinde B harfi ayrı renkte gösterilir; harfin anlamı (Elmalılı: ilsâk, musâhabet, istiâne), Ahmed Hulûsi'nin “B” sırrı okuması (kitaptan birebir alıntılarla) ve anlamın kişinin kendisinden açığa çıkışı olarak okuma (yorum etiketli). “Ben B'nin altındaki noktayım” sözünün senedi ve nispeti kaynaklarıyla verilir (`data/b-sirri.json`).
- **Kelimenin geçtiği diğer ayetler:** dokunulan kelimenin (aynı yazılış) Kur'an'daki öbür yerleri listelenir; her ayette yalnız o kelime vurgulanır, dokununca o ayete gidilir ve ayet değil kelime vurgulu kalır. Kök kutusunun başlığında ayetteki kelime durur; kökün geçtiği ayetlere gidince de o kökten kelime vurgulanır. Dizin: `scripts/kelime-dizini.py` → `data/kelime-yer.json` (veri iş akışında yeniden üretilir).
- **Seçili kelime:** dokunulan kelime ayette vurgulu kalır, aynı surede geçtiği öbür yerler kesik çizgiyle işaretlenir; alttaki çubukla ‹ › tekrarlar arasında gezilir. Panel kapansa da seçim kalır; ✕ ya da boş yere dokunmak kaldırır.
- Mealde arama, `2:255` ile ayete gitme, yer imleri, kaldığın yerden devam, sure dinleme, açık/sepya/koyu tema, yazı boyutu, çevrimdışı kullanım

**Zıtlık** sekmesindeki yorumlar, zıt çift notları, kök okumaları, **yorum haritasındaki** “derinleştirilen mana” notları ile gündelik tabirler, **Derin okuma**daki sentezler ve **B sırrı** kutusundaki çerçeve okumaları bu düşünce yapısına göre **yapay zekâ (Claude) ile yazılmıştır; klasik tefsir değildir** ve uygulamada her yerde böyle etiketlenir. Diğer bütün sekmelerdeki yorumlar klasik eserlerdendir; her yorumun eseri ve müellifi gösterilir.

## Nasıl çalışır
- `scripts/isari-indir.py` — **İşârî tefsirler** iş akışı.
- `scripts/veri-indir.mjs` — **Veri indir** iş akışı bunu GitHub Actions'ta çalıştırır ve veriyi `data/` klasörüne kaydeder:
  1. **quran.com** (anahtarsız): Arapça metin, İngilizce kelime meali, okunuş, Elmalılı ve Diyanet mealleri.
  2. **Açık Kuran** (`ACIKKURAN_KEY` sırrı gerekir): ayetlerin Türkçe okunuşu, Türkçe kelime meali, kökler, kök manaları, diğer Türkçe mealler. Günlük istek sınırı olduğu için her gece kaldığı yerden devam eder (tamamı 1–2 gece sürer).
- **Açık Kuran anahtarı:** acikkuran.com'da hesap açıp API anahtarı oluşturun → GitHub'da *Settings → Secrets and variables → Actions → New repository secret* → ad: `ACIKKURAN_KEY`, değer: anahtar.
- **Siteyi yayınla** — GitHub Pages'e yayınlar.
- **Android APK** — Cordova ile APK derler; *Releases → Son sürüm* altına `kuran-kelime.apk` olarak koyar.
- **GitHub Pages** için bir kez: *Settings → Pages → Source: GitHub Actions*.

## Kaynaklar ve lisanslar
- Diyanet mushaf yazımındaki Arapça metin, Secâvendî vakıf işaretleri, sayfa ve cüz düzeni: [alperenugus/Kuran](https://github.com/alperenugus/Kuran) (CC BY 4.0); metnin kaynağı T.C. Diyanet İşleri Başkanlığı (kuran.diyanet.gov.tr)
- Arapça yazı tipi: Scheherazade New (SIL Open Font License)
- Arapça metin, İngilizce kelime meali, Elmalılı ve Diyanet mealleri: [quran.com](https://quran.com)
- Türkçe kelime mealleri, kökler, diğer Türkçe mealler: [Açık Kuran](https://acikkuran.com) — CC BY-NC-SA 4.0 (ticari olmayan kullanım, kaynak göstererek)
- Tefsirler: [spa5k/tafsir_api](https://github.com/spa5k/tafsir_api) (altafsir.com — Royal Aal al-Bayt Institute ve quran.com metinleri)
- Klasik işârî tefsirlerin Arapça asılları: [MohamedRashad/Quran-Tafseer](https://huggingface.co/datasets/MohamedRashad/Quran-Tafseer) (Apache-2.0; altafsir.com kaynaklı) — `scripts/isari-indir.py` ayet ayet eşler. Fâtiha ve Bakara 1 bu veri setinde yoktur. Bu dosyalar APK'ya konmaz, uygulama internetten okur.

Bu uygulama ücretsizdir ve ticari amaç taşımaz.
