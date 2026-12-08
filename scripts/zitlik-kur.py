#!/usr/bin/env python3
"""Zıt kök çiftleri listesini kurar: data/zitlik.json

Çiftlerin adları ve notları, kullanıcının paylaştığı düşünce yapısına göre
("Allah'ın zâtı hariç her şey zıttıyla bilinir") yapay zekâ (Claude) ile yazılmıştır;
klasik tefsir değildir. Uygulamada her yerde bu şekilde etiketlenir.

Her çift: a, b (Açık Kuran kök anahtarları), fa/fb (isteğe bağlı: kelimenin Türkçe
karşılığında aranacak düzenli ifade — aynı kökün başka manadaki kullanımlarını
ayıklamak için), ad, tur ('zıt' ya da 'çift'), not, ayet (örnek ayet).
Betik, ayrıca her çiftin Kur'an'da kaç ayette birlikte geçtiğini hesaplar.
"""
import glob, json, os, re, sys

KOK = os.path.join(os.path.dirname(__file__), '..', 'data')

CIFTLER = [
  # çekirdek kavram
  dict(a='zwj', b=None, ad='Zevc (çift, eş)', tur='çekirdek', ayet='51:49',
       not_="Bu düşünce yapısının temel ayeti Zâriyât 49'dur: “Her şeyden iki eş yarattık ki düşünüp öğüt alasınız.” Allah'ın zâtı hariç yaratılan her şey çifttir ve çiftiyle bilinir."),
  dict(a='$fE', b='wtr', fa='çift', ad='Şef' + "'" + ' ↔ Vetr (çift ↔ tek)', ayet='89:3',
       not_="Fecr 3: “Çifte ve teke andolsun.” Mücâhid'e nispet edilen klasik bir yoruma göre çift, yaratılmış her şeydir; tek ise yalnız Allah'tır. Bu düşünce yapısının özü budur."),

  # ışık, hayat, yol
  dict(a='nwr', b='Zlm', fa='nur|aydın|ışı|parla|ziya', fb='karanl', ad='Nûr ↔ Zulmet', ayet='2:257',
       not_="Işık karanlıkla fark edilir. Bu bakışa göre kulun karanlık hâlleri (gaflet, şüphe, sıkıntı), içindeki nurun açığa çıktığı zemindir. Kur'an karanlığı daima çoğul (zulumât), nuru tekil anar: karanlık çok yüzlü, nur birdir."),
  dict(a='Hyy', b='mwt', fa='hayat|diri|yaşa|can', fb='öl|leş', ad='Hayat ↔ Ölüm', ayet='67:2',
       not_="Mülk 2'de ölüm hayattan önce anılır ve ikisi de “yaratılmış” olarak geçer: hayat, ölümle bilinir. Her bitiş, yeni bir diriliş manasının açığa çıktığı yerdir (Muhyî–Mümît)."),
  dict(a='hdy', b='Dll', ad='Hidayet ↔ Dalâlet', ayet='1:6',
       not_="Doğru yol, sapma imkânıyla birlikte anlam kazanır. Dalâleti tanıyan hidayetin kıymetini bilir; Hâdî ismi şaşkınlık hâlinde yön bulmakla açığa çıkar."),
  dict(a='lyl', b='nhr', fb='gündüz', ad='Gece ↔ Gündüz', ayet='3:190',
       not_="Biri diğerine girer, biri diğerinin ardından gelir (Âl-i İmrân 27). Bu bakışa göre hâllerin de gecesi ve gündüzü vardır: daralma ile açılma birbirini doğurur."),
  dict(a='smw', b='ArD', fa='gök|sema|göğ', ad='Gök ↔ Yer', ayet='2:164',
       not_="Yüce ile alçak, mana ile madde. İnsan ikisinin buluştuğu yerdir: bedeni topraktan, ruhu yücelikten."),
  dict(a='$ms', b='qmr', ad='Güneş ↔ Ay', tur='çift', ayet='10:5',
       not_="Güneşi ışık kaynağı (ziyâ), ayı ise yansıyan aydınlık (nûr) kıldı (Yûnus 5). Biri ışığı kendinden, diğeri yansımadan alır: etken ile edilgen çiftinin gökteki örneği."),
  dict(a='$rq', b='grb', ad='Doğu ↔ Batı', ayet='24:35',
       not_="Nûr 35'teki zeytin ağacı “ne doğuya ne batıya aittir”: iki ucun hiçbirine çekilmeyen denge. Rahmân 17: iki doğunun ve iki batının Rabbi."),
  dict(a='brr', b='bHr', fa='kara', ad='Kara ↔ Deniz', ayet='30:41',
       not_="Rûm 41: Karada ve denizde bozulma, insanların kendi elleriyle yaptıkları yüzünden ortaya çıktı. Âlemin dengesi, insanın elindeki ikilikle bozulur ya da korunur."),
  dict(a='Zll', b='Hrr', fa='gölge', fb='sıca', ad='Gölge ↔ Sıcak', ayet='35:21',
       not_="Fâtır 21: Gölge ile sıcak bir olmaz. Serinlik, sıcağın içinde aranır ve onunla bilinir."),
  dict(a='swd', b='byD', fa='kara|siyah', fb='beyaz|ağar', ad='Kara ↔ Ak', ayet='3:106',
       not_="Âl-i İmrân 106: Bazı yüzlerin ağaracağı, bazılarının kararacağı gün. Dünyada iç içe yaşanan hâller, o gün yüzlerde ayrışır."),

  # insan ve nefs
  dict(a='pkr', b='Anv', fa='erkek', ad='Erkek ↔ Dişi', ayet='53:45',
       not_="Zâriyât 49'daki çiftliğin en açık örneği. Bu bakışa göre biri etken, diğeri edilgen kutuptur; hayat ikisinin buluşmasından doğar."),
  dict(a='wqy', b='fjr', fb='kötü|bozuk|günah|fücur|facir|isyan|azg', ad='Takvâ ↔ Fücur', ayet='91:8',
       not_="Şems 8: Nefse fücurunu ve takvasını ilham etti. İki kutup da nefsin terkibindedir; insan hangisini besleyeceğini seçer."),
  dict(a='zkw', b='dsw', ad='Tezkiye ↔ Tedsiye', ayet='91:9',
       not_="Zekâ kökü hem arınmak hem artmak demektir: arınan büyür. Dessâ ise gömüp örtmektir: nefsin cevheri yok olmaz, toprağa gömülür."),
  dict(a='flH', b='xyb', ad='Felah ↔ Hüsran', ayet='91:9',
       not_="Şems 9-10: Nefsini arındıran kurtuldu, onu örtüp gömen ziyana uğradı. İki son, nefsin hangi yöne işlendiğinin açığa çıkışıdır."),
  dict(a='Elw', b='sfl', ad='Ulvî ↔ Süflî', ayet='9:40',
       not_="Tevbe 40: Allah'ın kelimesi en yücedir; inkâr edenlerin sözü en alçak kılınmıştır. Tîn 5'e göre insan esfel-i sâfilîne de inebilir: yükseklik, düşüş imkânı içinde anlam kazanır."),
  dict(a='qwy', b='DEf', fb='zayıf|güçsüz|aciz|zaaf', ad='Kuvvet ↔ Zaaf', ayet='30:54',
       not_="Rûm 54: Sizi zayıflıktan yarattı, sonra güç verdi, sonra yine zayıflık ve yaşlılık verdi. Güç, iki zayıflık arasında verilmiş bir emanettir."),
  dict(a='kbr', b='Sgr', fa='büyük', fb='küçük', ad='Büyük ↔ Küçük', ayet='10:61',
       not_="Kebîr isminin yansıması, kulun kendi küçüklüğünü görmesiyle başlar. Zerre kadar küçük de büyük de O'nun bilgisinden kaçmaz (Yûnus 61)."),
  dict(a='Emy', b='bSr', ad='Körlük ↔ Basiret', ayet='35:19',
       not_="Fâtır 19: Kör ile gören bir olmaz. Hac 46'ya göre asıl kör olan gözler değil, göğüslerdeki kalplerdir: görmek, körlüğün farkına varmakla başlar."),
  dict(a='Elm', b='jhl', fa='bil|ilim|ilm', ad='İlim ↔ Cehl', ayet='39:9',
       not_="Bilgi, bilmezliğin farkına varmakla başlar. Bu bakışa göre Alîm ismi kulda, “bilmiyorum” dediği yerden açığa çıkar."),

  # hâller
  dict(a='xyr', b='$rr', ad='Hayır ↔ Şer', ayet='21:35',
       not_="Enbiyâ 35: “Sizi bir imtihan olarak şerle ve hayırla deneriz.” İkisi de denemedir; insanın hoşlanmadığı şey hakkında hayırlı olabilir (Bakara 216)."),
  dict(a='Hsn', b='swA', fb='kötü|fena|çirkin', ad='Hasene ↔ Seyyie', ayet='41:34',
       not_="Fussilet 34: İyilik ile kötülük bir olmaz; kötülüğü en güzel olanla sav. Bu bakışa göre kötülük, iyiliğin en güzel hâliyle açığa çıkmasına vesile olabilir."),
  dict(a='Tyb', b='xbv', ad='Tayyib ↔ Habîs', ayet='5:100',
       not_="Mâide 100: Pis ile temiz bir olmaz, pisin çokluğu hoşuna gitse bile. Temizlik, kirle karşılaşıp ondan ayrılmakla bilinir."),
  dict(a='ysr', b='Esr', ad='Kolaylık ↔ Zorluk', ayet='94:5',
       not_="İnşirâh 5-6: Zorlukla “beraber” (ma'a) bir kolaylık vardır; “sonra” değil. Bu bakışa göre kolaylık zorluğun içinde doğar."),
  dict(a='qbD', b='bsT', ad='Kabz ↔ Bast', ayet='2:245',
       not_="Bakara 245: Allah daraltır ve genişletir (Kâbız–Bâsıt). Sûfîler kalbin daralma ve açılma hâllerine bu adları verir; biri diğerini hazırlar, hiçbiri kalıcı değildir."),
  dict(a='DHk', b='bky', ad='Gülmek ↔ Ağlamak', ayet='53:43',
       not_="Necm 43: Güldüren de ağlatan da O'dur. Sevinç ile hüzün aynı kalbin iki hâlidir; biri olmadan diğeri tanınmaz."),
  dict(a='Hzn', b='frH', ad='Hüzün ↔ Sevinç', ayet='57:23',
       not_="Hadîd 23: Elinizden çıkana üzülmeyesiniz, size verilene şımarmayasınız diye... İki hâlde de dengede kalmak, ikisini de O'ndan bilmektir."),
  dict(a='xwf', b='rjw', ad='Havf ↔ Recâ', ayet='17:57',
       not_="Korku ile ümit kulun iki kanadıdır: O'nun rahmetini umarlar, azabından korkarlar (İsrâ 57). Biri ağır basınca diğeri dengeyi kurar."),
  dict(a='Amn', b='xwf', fa='güven|emin|emniyet|esen', ad='Emniyet ↔ Korku', ayet='106:4',
       not_="Kureyş 4: Onları açlıktan doyurdu, korkudan emin kıldı. Güven, korkunun karşısında bilinir; Mü'min ismi kulda korku hâlleriyle açığa çıkar."),
  dict(a='jwE', b='TEm', ad='Açlık ↔ Doymak', ayet='106:4',
       not_="Açlığı tadan, doyuranı tanır. Bu bakışa göre Rezzâk ismi en çok ihtiyaç hâlinde fark edilir."),
  dict(a='Sbr', b='jzE', ad='Sabır ↔ Feryat (cez' + "'" + ')', ayet='14:21',
       not_="Meâric 19-21: İnsan sabırsız yaratılmıştır; kendisine kötülük dokununca feryat eder. Bu bakışa göre sabır, sabırsızlığın sınandığı yerde açığa çıkar."),
  dict(a='sEd', b='$qw', ad='Saadet ↔ Şekâvet', ayet='11:105',
       not_="Hûd 105: Onlardan kimi bedbahttır, kimi mutludur. İki son, iki yolun açığa çıkışıdır."),
  dict(a='rbH', b='xsr', ad='Kâr ↔ Hüsran', ayet='103:2',
       not_="Asr: İnsan ziyandadır; iman edip salih amel edenler hariç. Ziyan, kârın neyle ölçüldüğünü öğretir."),
  dict(a='krm', b='hwn', ad='İkram ↔ Alçaltılma', ayet='89:15',
       not_="Fecr 15-16: İkram görünce “Rabbim beni ağırladı”, rızkı daralınca “Rabbim beni alçalttı” der. Hayır! İkisi de denemedir; hiçbiri nihai hüküm değildir."),
  dict(a='gny', b='fqr', fa='zengin|gani|ganî', ad='Gınâ ↔ Fakr', ayet='35:15',
       not_="Fâtır 15: Siz Allah'a muhtaçsınız; Allah ise Ganî'dir. Bu bakışa göre kulun fakrı edilgen kutup, Ganî isminin aynasıdır: ihtiyacını bilen, zenginliğin kaynağını tanır."),
  dict(a='Ezz', b='pll', ad='İzzet ↔ Zillet', ayet='3:26',
       not_="Âl-i İmrân 26: Dilediğini aziz, dilediğini zelil kılarsın. Zilleti tadan, izzetin kendinden değil O'ndan olduğunu öğrenir (Muizz–Müzill)."),
  dict(a='Aty', b='nzE', ad='Vermek ↔ Çekip almak', ayet='3:26',
       not_="Mülkü dilediğine verirsin, dilediğinden çekip alırsın. Bu bakışa göre verilen de alınan da emanettir; alınış, verilenin kimden geldiğini hatırlatır."),
  dict(a='rfE', b='xfD', ad='Ref' + "'" + ' ↔ Hafd (yükseltmek ↔ alçaltmak)', ayet='56:3',
       not_="Vâkıa 3: Kıyamet alçaltan ve yükselten olaydır (Hâfıd–Râfi'). Dünyadaki yüksekliğin ve alçaklığın ölçüsü o gün tersine dönebilir."),
  dict(a='xff', b='vql', ad='Hafif ↔ Ağır', ayet='101:6',
       not_="Kâria 6-9: Tartıları ağır gelen ile hafif gelen. Mîzân, iki zıddın ölçüsüdür; ağırlık, amelin manasındadır."),
  dict(a='qll', b='kvr', ad='Az ↔ Çok', ayet='2:249',
       not_="Bakara 249: Nice az topluluk, Allah'ın izniyle çok topluluğu yenmiştir. Bu bakışa göre değer sayıdan değil, mananın ağırlığından gelir."),
  dict(a='nfE', b='Drr', ad='Fayda ↔ Zarar', ayet='10:49',
       not_="Nâfi' ile Dârr karşılıklı iki isimdir. Kul, kendine bile ne zarar ne fayda verebileceğini gördüğünde (Yûnus 49) faydanın gerçek kaynağını tanır."),
  dict(a='ftH', b='msk', ad='Açmak ↔ Tutmak', ayet='35:2',
       not_="Fâtır 2: Allah'ın insanlara açtığı rahmeti tutan olmaz, tuttuğunu da salıveren olmaz. Kapanan kapı, açılacak olanın habercisidir (Fettâh)."),

  # isimler ve hükümler
  dict(a='rHm', b='Epb', ad='Rahmet ↔ Azap', ayet='7:156',
       not_="A'râf 156: Azabımı dilediğime eriştiririm, rahmetim ise her şeyi kuşatmıştır. Bu bakışa göre merhamet ismini taşıyan, merhameti gerektiren hâllerle karşılaşır."),
  dict(a='nEm', b='gDb', fa='ni.met|nimet', ad='Nimet ↔ Gazap', ayet='1:7',
       not_="Fâtiha 7: Nimet verilenlerin yolu, gazaba uğrayanların değil. İki yön aynı yolun iki kenarıdır; yol, ikisinin arasından geçer."),
  dict(a='rDw', b='sxT', ad='Rıza ↔ Hışım', ayet='47:28',
       not_="Muhammed 28: Allah'ı kızdıran şeye uydular, O'nun rızasından hoşlanmadılar. Rıza, öfkenin karşısında bilinir."),
  dict(a='rDw', b='gDb', ad='Rıza ↔ Gazap', ayet='3:162',
       not_="Âl-i İmrân 162: Allah'ın rızasına uyan, Allah'ın gazabına uğrayan gibi olur mu? İki yön, kulun yönelişinin aynasıdır."),
  dict(a='Efw', b='nqm', ad='Af ↔ İntikam', ayet='5:95',
       not_="Afüvv ile Müntakim karşılıklı iki isimdir. Haksızlığa uğrayan kul, ikisinden birini açığa çıkarma imkânıyla yüz yüze gelir (Şûrâ 40)."),
  dict(a='gfr', b='Eqb', fb='ceza|azab|ikab', ad='Mağfiret ↔ İkâb', ayet='40:3',
       not_="Mü'min 3: Günahı bağışlayan, tevbeyi kabul eden, cezası çetin, lütfu bol olan. İki isim yan yana: biri diğerinin anlamını derinleştirir."),
  dict(a='twb', b='pnb', ad='Tevbe ↔ Günah', ayet='40:3',
       not_="Günah, tevbe kapısının açıldığı yerdir; Tevvâb ismi dönüşle açığa çıkar. Bu bakışa göre hata, bir ismin tanınmasına vesile olur."),
  dict(a='Hqq', b='bTl', ad='Hak ↔ Bâtıl', ayet='17:81',
       not_="İsrâ 81: Hak geldi, bâtıl yok oldu. Bâtıl, hakkın ortaya çıkmasına vesile olan geçici zıttır."),
  dict(a='Sdq', b='kpb', ad='Sıdk ↔ Kizb', ayet='29:3',
       not_="Ankebût 3: Allah doğru olanları da yalancıları da mutlaka ortaya çıkaracaktır. Doğruluk, yalanın imkânı içinde seçilir ve sınandığı yerde açığa çıkar."),
  dict(a='Amn', b='kfr', fa='inan|iman|mü.min|mümin', ad='İman ↔ Küfür', ayet='2:256',
       not_="Küfrün kök manası örtmektir; imanın kökü emniyet ve güvendir. Örtünün kalkması, örtülü olanın bilinmesidir."),
  dict(a='$kr', b='kfr', ad='Şükür ↔ Küfran', ayet='14:7',
       not_="İbrâhîm 7: Şükrederseniz artırırım; nankörlük ederseniz azabım çetindir. Nankörlük nimeti örtmek, şükür ise örtüyü kaldırıp nimetin kimden geldiğini görmektir."),
  dict(a='Edl', b='Zlm', fb='zalim|zulm|zulüm|haksız', ad='Adl ↔ Zulüm', ayet='16:90',
       not_="Adalet, zulmün karşısında anlam kazanır. Bu bakışa göre zulümle karşılaşan kul, adalet ve merhamet manalarının kendisinden açığa çıkma imkânıyla da karşılaşmış olur."),
  dict(a='Hll', b='Hrm', fa='helal', fb='haram', ad='Helâl ↔ Haram', ayet='2:275',
       not_="Sınır, iki taraf arasındaki çizgidir: helâl, haramın sınırıyla belirginleşir. Bakara 275: Allah alışverişi helâl, ribayı haram kıldı."),
  dict(a='SlH', b='fsd', ad='Islah ↔ İfsad', ayet='7:56',
       not_="A'râf 56: Yeryüzünü düzene konulduktan sonra bozmayın. Bozulma, düzeltme isteğini doğurur; ıslah, fesadın karşısında anlam kazanır."),
  dict(a='b$r', b='npr', fa='müjde|sevin', ad='Müjde ↔ Uyarı', ayet='2:119',
       not_="Peygamber hem müjdeleyici hem uyarıcıdır (beşîr ve nezîr). Ümit ile korkunun dengesi: yalnız müjde gevşetir, yalnız uyarı ümitsizleştirir."),
  dict(a='slm', b='Hrb', ad='Silm ↔ Harb', ayet='8:61',
       not_="Enfâl 61: Barışa yanaşırlarsa sen de yanaş. Selâm ismi, kargaşanın ortasında aranır ve orada tanınır."),

  # yön, zaman, oluş
  dict(a='Awl', b='Axr', fa='ilk|evvel|önce|eski', fb='ahir|son', ad='Evvel ↔ Âhir', ayet='57:3',
       not_="Hadîd 3: O Evvel'dir, Âhir'dir. Başlangıç sonla bilinir; isimlerde ikisi birlikte, yaratılmışlarda ayrı ayrı açığa çıkar."),
  dict(a='Zhr', b='bTn', ad='Zâhir ↔ Bâtın', ayet='57:3',
       not_="Görünen, görünmeyenle anlam kazanır; ayetlerin de bir zâhiri, bir bâtını vardır. Hadîd 3'te ikisi tek ayette, Allah'ın isimleri olarak geçer."),
  dict(a='gyb', b='$hd', ad='Gayb ↔ Şehâdet', ayet='59:22',
       not_="Görünmeyen âlem ile görünen âlem: Âlimü'l-gaybi ve'ş-şehâde. İnsan görüneni yaşar, görünmeyenle anlamlandırır."),
  dict(a='srr', b='Eln', fa='gizl|sır', ad='Sır ↔ Alen (gizli ↔ açık)', ayet='16:19',
       not_="Nahl 19: Allah gizlediğinizi de açığa vurduğunuzu da bilir. Bu bakışa göre gizli olan mana, açığa çıkmak için zıddıyla karşılaşır."),
  dict(a='srr', b='jhr', fa='gizl|sır', ad='Gizli ↔ Aşikâr', ayet='6:3',
       not_="En'âm 3: Gizlinizi de açığınızı da bilir. İçte taşınan, dışta yaşananla görünür olur."),
  dict(a='bdw', b='xfy', ad='İzhâr ↔ İhfâ (açığa vurmak ↔ gizlemek)', ayet='2:284',
       not_="Bakara 284: İçinizdekini açığa vursanız da gizleseniz de Allah onunla sizi hesaba çeker. Gizli ile açık, aynı manadır; değişen, görünüş hâlidir."),
  dict(a='qrb', b='bEd', fb='uzak', ad='Kurb ↔ Bu' + "'" + 'd (yakınlık ↔ uzaklık)', ayet='2:186',
       not_="Bakara 186: “Ben yakınım.” Uzaklık duygusu, yakınlığın arandığı yerdir; Karîb ismi gurbet hâlinde açığa çıkar."),
  dict(a='fny', b='bqy', ad='Fenâ ↔ Bekâ', ayet='55:26',
       not_="Rahmân 26-27: Yeryüzündeki her şey fânidir; Rabbinin vechi bâkîdir. Fânî olan, bâkî olanın aynasıdır."),
  dict(a='dnw', b='Axr', fa='dünya', fb='ahiret', ad='Dünya ↔ Âhiret', ayet='87:16',
       not_="Dünya kelimesi “en yakın”, âhiret “sonraki” demektir. Yakın olan, sonrakini tanımak için bir aynadır (A'lâ 16-17)."),
  dict(a='jnn', b='nwr', fa='cennet|bahçe', fb='ateş', ad='Cennet ↔ Ateş', ayet='59:20',
       not_="Haşr 20: Ateş ehli ile cennet ehli bir olmaz. İki son, dünyadaki iki yönelişin açığa çıkışıdır."),
  dict(a='ymn', b='$ml', fa='sağ', fb='sol', ad='Sağ ↔ Sol', ayet='56:27',
       not_="Vâkıa'da insanlar sağdakiler ve soldakiler olarak ayrılır. İki yön, iki amelin yüzüdür."),
  dict(a='xrj', b='dxl', ad='Çıkmak ↔ Girmek', ayet='17:80',
       not_="İsrâ 80: Rabbim, beni doğruluk girişiyle sok, doğruluk çıkışıyla çıkar. Her giriş bir çıkışı, her çıkış yeni bir girişi hazırlar."),
  dict(a='nzl', b='Erj', ad='İniş ↔ Yükseliş', ayet='34:2',
       not_="Sebe' 2: Gökten ineni ve oraya yükseleni bilir. Bu bakışa göre mana iner, amel yükselir: ikisi aynı merdivenin iki yönüdür."),
  dict(a='qdm', b='Axr', fa='öne|önce|ileri|takdim', fb='geri|ertele|gecik|tehir|bırak', ad='Takdîm ↔ Te' + "'" + 'hîr', ayet='75:13',
       not_="Mukaddim ile Muahhir: öne alan ve geri bırakan. Kıyâme 13: İnsana o gün, önden gönderdiği ve geride bıraktığı haber verilir. Bir şeyin erken ya da geç gelmesi, mananın vaktiyle açığa çıkmasıdır."),
  dict(a='bdA', b='Ewd', fb='dön|tekrar|iade|geri', ad='İbdâ ↔ İâde (başlatmak ↔ geri döndürmek)', ayet='30:27',
       not_="Rûm 27: Yaratmayı başlatan, sonra onu iade eden O'dur (Mübdi'–Muîd). Her başlangıç bir dönüşün, her dönüş yeni bir başlangıcın tohumudur."),
  dict(a='jmE', b='frq', fa='topla|bir araya|birleş|birlikte', fb='ayır|ayrıl|ayrı|parça|fark', ad='Cem' + "'" + ' ↔ Fark', ayet='3:103',
       not_="Sûfîlerin “cem' ve fark” dediği hâl: çoklukta birliği, birlikte çokluğu görmek. Biri olmadan diğeri eksik kalır."),
  dict(a='TwE', b='krh', ad='Tav' + "'" + ' ↔ Kerh (isteyerek ↔ zorla)', ayet='41:11',
       not_="Fussilet 11: Göklere ve yere “İsteyerek ya da istemeyerek gelin” dedi; “İsteyerek geldik” dediler. Varlık ya isteyerek ya zorla, ama mutlaka O'na yönelir."),
  dict(a='Hbb', b='krh', ad='Sevmek ↔ Hoşlanmamak', ayet='2:216',
       not_="Bakara 216: Hoşlanmadığınız şey hakkınızda hayırlı, sevdiğiniz şey şerli olabilir. Bu bakışa göre hoşa gitmeyen hâl, bir mananın açığa çıktığı zemindir."),
  dict(a='pkr', b='nsy', fa='(^| )an|anın|anma|anıl|hatırla|zikr|öğüt|düşün|ibret', ad='Zikir ↔ Nisyân', ayet='59:19',
       not_="Haşr 19: Allah'ı unutanlar gibi olmayın; Allah da onlara kendilerini unutturdu. Unutmak anmanın değerini öğretir; anan, anılır (Bakara 152)."),
  dict(a='pkr', b='gfl', fa='(^| )an|anın|anma|anıl|hatırla|zikr|öğüt|düşün|ibret', ad='Zikir ↔ Gaflet', ayet='7:205',
       not_="A'râf 205: Rabbini içinden, yalvararak ve korkarak an; gafillerden olma. Bu bakışa göre zikir, bilinçle yapıldığında gafletin zıddıdır."),
  dict(a='rbb', b='Ebd', ad='Rab ↔ Kul', tur='çift', ayet='1:5',
       not_="Rubûbiyet ile ubûdiyet karşılıklıdır: Rab terbiye eden, kul terbiye edilendir (etken–edilgen). Bu bakışa göre kulluk, isimlerin kul üzerinden açığa çıkmasına razı olmaktır."),
]


def main():
    kokler = json.load(open(os.path.join(KOK, 'kokler.json'), encoding='utf-8'))
    eksik = []
    for c in CIFTLER:
        for r in (c['a'], c.get('b')):
            if r and r not in kokler: eksik.append(r)
    if eksik:
        print('Bilinmeyen kökler:', eksik); sys.exit(1)

    # her ayetin kelimeleri (kök + Türkçe karşılık)
    ayetler = {}
    for f in glob.glob(os.path.join(KOK, 'sure', '*.json')):
        sv = json.load(open(f, encoding='utf-8'))
        for a in sv['ayetler']:
            ayetler[f"{sv['id']}:{a['n']}"] = [(w.get('r'), w.get('t') or '') for w in a['kelimeler']]

    def var(kel, r, desen):
        rx = re.compile(desen) if desen else None
        return any(k == r and (rx is None or rx.search(t)) for k, t in kel)

    cikti = []
    for c in CIFTLER:
        o = {'a': c['a'], 'b': c.get('b'), 'ad': c['ad'], 'tur': c.get('tur', 'zıt'), 'not': c['not_'], 'ayet': c.get('ayet')}
        if c.get('fa'): o['fa'] = c['fa']
        if c.get('fb'): o['fb'] = c['fb']
        if c.get('b'):
            birlikte = [ref for ref, kel in ayetler.items() if var(kel, c['a'], c.get('fa')) and var(kel, c['b'], c.get('fb'))]
            o['birlikte'] = len(birlikte)
        cikti.append(o)
        print(f"{c['ad']:<45} {o.get('birlikte', '-')}")

    json.dump({'surum': 1, 'ciftler': cikti}, open(os.path.join(KOK, 'zitlik.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(len(cikti), 'çift yazıldı')


if __name__ == '__main__':
    main()
