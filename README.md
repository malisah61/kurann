# Kur'an — Kelime, Mana, İşaret

Kelimeye dokunduğunuzda o kelimenin anlamını, kökünü, kökün birden çok lügat manasını ve Kur'an'da geçtiği yerleri; ayete dokunduğunuzda farklı mealleri ve klasik sûfî müfessirlerin işârî yorumlarını gösteren Kur'an uygulaması. Web'de ve Android'de çalışır.

## Özellikler
- **114 sure**, Arapça metin, kelime altı Türkçe meal, kelime ve ayet okunuşu
- **Kelime paneli:** Türkçe/İngilizce karşılık, kök (Arapça + okunuş), kökün lügat manaları (madde madde), bu kökten türeyen kelimeler ve sayıları, kökün geçtiği tüm ayetler (dokununca o ayete gider)
- **Mealler:** Açık Kuran'daki bütün Türkçe mealler yan yana, dipnotlarıyla
- **Tasavvufî yorumlar (kaynaklı):** Kuşeyrî *Letâifü'l-İşârât*, Tüsterî, Kâşânî *Te'vîlât*, Meybüdî *Keşfü'l-Esrâr* (İngilizce tercüme) ve Âlûsî *Rûhu'l-Meânî* (Arapça). İstenirse etiketli makine çevirisiyle Türkçeye çevrilir.
- **Tefsir:** el-Muhtasar, İbn Kesîr, Sa'dî (Türkçe)
- Mealde arama, `2:255` ile ayete gitme, yer imleri, kaldığın yerden devam, sure dinleme, açık/sepya/koyu tema, yazı boyutu, çevrimdışı kullanım

Uygulamada yapay zekâ ile üretilmiş dinî yorum **yoktur**; her yorumun eseri ve müellifi gösterilir.

## Nasıl çalışır
- `scripts/veri-indir.mjs` — **Veri indir** iş akışı bunu GitHub Actions'ta çalıştırır ve bütün veriyi `data/` klasörüne kaydeder (Actions sekmesinden elle de başlatılabilir; yarıda kalırsa tekrar çalıştırınca devam eder).
- **Siteyi yayınla** — GitHub Pages'e yayınlar.
- **Android APK** — Cordova ile APK derler; *Releases → Son sürüm* altına `kuran-kelime.apk` olarak koyar.
- `data/` henüz yoksa uygulama veriyi doğrudan Açık Kuran API'sinden çeker.

## Kaynaklar ve lisanslar
- Arapça metin, kelime mealleri, kökler, Türkçe mealler: [Açık Kuran](https://acikkuran.com) — CC BY-NC-SA 4.0 (ticari olmayan kullanım, kaynak göstererek)
- Tefsirler: [spa5k/tafsir_api](https://github.com/spa5k/tafsir_api) (altafsir.com — Royal Aal al-Bayt Institute ve quran.com metinleri)

Bu uygulama ücretsizdir ve ticari amaç taşımaz.
