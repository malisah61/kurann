# Kur'an — Kelime, Mana, İşaret

Kelimeye dokunduğunuzda o kelimenin anlamını, kökünü, kökün birden çok lügat manasını ve Kur'an'da geçtiği yerleri; ayete dokunduğunuzda farklı mealleri ve klasik sûfî müfessirlerin işârî yorumlarını gösteren Kur'an uygulaması. Web'de ve Android'de çalışır.

## Özellikler
- **114 sure**, Arapça metin, kelime altı Türkçe meal, kelime ve ayet okunuşu
- **Kelime paneli:** Türkçe/İngilizce karşılık, kök (Arapça + okunuş), kökün lügat manaları (madde madde), bu kökten türeyen kelimeler ve sayıları, kökün geçtiği tüm ayetler (dokununca o ayete gider)
- **Mealler:** Elmalılı, Diyanet ve Açık Kuran'daki diğer Türkçe mealler yan yana, dipnotlarıyla
- **Tasavvufî yorumlar (kaynaklı):** Kuşeyrî *Letâifü'l-İşârât*, Tüsterî, Kâşânî *Te'vîlât*, Meybüdî *Keşfü'l-Esrâr* (İngilizce tercüme) ve Âlûsî *Rûhu'l-Meânî* (Arapça). İstenirse etiketli makine çevirisiyle Türkçeye çevrilir.
- **Tefsir:** el-Muhtasar, İbn Kesîr, Sa'dî (Türkçe)
- Mealde arama, `2:255` ile ayete gitme, yer imleri, kaldığın yerden devam, sure dinleme, açık/sepya/koyu tema, yazı boyutu, çevrimdışı kullanım

Uygulamada yapay zekâ ile üretilmiş dinî yorum **yoktur**; her yorumun eseri ve müellifi gösterilir.

## Nasıl çalışır
- `scripts/veri-indir.mjs` — **Veri indir** iş akışı bunu GitHub Actions'ta çalıştırır ve veriyi `data/` klasörüne kaydeder:
  1. **quran.com** (anahtarsız): Arapça metin, İngilizce kelime meali, okunuş, Elmalılı ve Diyanet mealleri.
  2. **Açık Kuran** (`ACIKKURAN_KEY` sırrı gerekir): Türkçe kelime meali, kökler, kök manaları, diğer Türkçe mealler. Günlük istek sınırı olduğu için her gece kaldığı yerden devam eder (tamamı 1–2 gece sürer).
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

Bu uygulama ücretsizdir ve ticari amaç taşımaz.
