const turkishChapters = [
  "Açılış ilkeleri",
  "Taktik motifler",
  "Hesap ve savunma",
  "Oyun sonları",
  "Strateji ve plan"
];
var lesson = (title, intro, aim, start, line, testStart, question, test, takeaway, homework) => ({ title, intro, aim, start, line, testStart, question, test, takeaway, homework });
const turkishCourse = [
  lesson(
    "Merkezi kontrol et",
    "Tahtanın kalbi d4, e4, d5 ve e5 kareleridir. Merkezde yer kazanınca taşların iki kanada da daha rahat ulaşır.",
    "Merkeze bir piyon yerleştir, iki hafif taş geliştir ve şahını güvene al.",
    "",
    [
      ["e4", "Şahının önündeki piyonu iki kare sür. e4’teki piyon d5 ve f5’i kontrol eder, f1’deki filin yolu açılır.", "d4 e4 d5 e5"],
      ["e5", "Siyah da merkezde yer alıyor. e5 piyonu d4’ü tutuyor. Şimdi bu piyona bir taş geliştirerek saldırabilirsin.", "e5 d4"],
      ["Nf3", "Atını f3’e çıkar. Hem e5 piyonuna saldırıyor hem d4’ü tutuyor. Açılışta tek hamleyle iki iş yapmayı ara.", "d4 e5"],
      ["Nc6", "Siyah atını geliştirerek e5’i savunuyor. Şimdi piyonu alırsan atın geri alınır.", "e5"],
      ["Bc4", "Fili açık çapraza yerleştir. c4’ten f7’ye bakıyor. f7’yi şimdilik sadece siyah şah savunuyor.", "f7"],
      ["Bc5", "Siyah da f2’ye göz dikti. Rakibin son hamlesinden sonra hangi taşın hedef olduğunu kontrol et.", "f2"],
      ["O-O", "Şahı e1’den g1’e götür. Kale otomatik olarak f1’e gelir. Şah merkezden çıktı, artık d3 ve c3 ile merkezi hazırlayabilirsin.", "g1 f1"]
    ],
    "d4",
    "Siyahsın. d piyonuyla merkeze karşılık ver. Sonra şah kanadındaki atı geliştir.",
    "d5 Nf3 Nf6",
    "d5 piyonu e4’ü, f6 atı da e4’ü denetler. Merkezdeki kareleri işgal etmeden de kontrol edebilirsin.",
    "Bir yavaş oyun oyna. İlk 8 hamlede kaç hafif taşını (at veya fil) geliştirdiğini ve hangi hamlede rok yaptığını yaz."
  ),
  lesson(
    "Tempo kazan",
    "Tempo, bir hamlelik zamandır. Rakibin erken çıkan vezirine gelişerek saldırırsan o kaçarken sen oyuna yeni bir taş sokarsın.",
    "Veziri kovalarken her hamlen konumuna bir şey katsın.",
    "e4 d5 exd5 Qxd5",
    [
      ["Nc3", "b1 atını çıkar. At hem d5’teki vezire saldırıyor hem de e4’ü kontrol ediyor.", "d5 e4"],
      ["Qa5", "Vezir a5’e çekilerek c3 atının çaprazına bakıyor. Sırf veziri kovalamak için kenar piyonlarını sürme.", "c3"],
      ["d4", "Merkeze d piyonunu yerleştir ve c1 filinin önünü aç. c3 atın artık şahına bağlı, bunu unutma.", "c3 e1"],
      ["Nf6", "Siyah gelişiyor ve e4’ü kontrol ediyor. Şah kanadındaki taşlarını çıkararak karşılık ver.", "e4"],
      ["Nf3", "Şah atı d4’ü savunur ve rok için g1’i boşaltır. Sonraki hedef filini çıkarmak.", "d4"]
    ],
    "e4 e5 Qh5",
    "Siyahsın. Önce vezirin saldırdığı e5 piyonunu atınla savun. Fil c4’e gelince f7 matını piyon sürerek önle.",
    "Nc6 Bc4 g6 Qf3 Nf6",
    "g6 hem veziri uzaklaştırır hem h5–f7 çaprazını kapatır. Vezir f3’ten tekrar tehdit yaratınca f6’daki at araya girer.",
    "İlk 10 hamlede aynı taşla iki kez oynadığın anları bul. İkinci hamle gerçekten gerekli miydi?"
  ),
  lesson(
    "Şahı güvene al",
    "Rok, tek hamlede şahı kenara taşır ve kaleyi etkinleştirir. Açılmak üzere olan bir merkezde rok gecikince hedef şahın olur.",
    "Şahın ile kalen arasındaki yolu boşalt. Şah tehdit altındayken, tehditten geçerek veya tehdit altına rok yapamaz.",
    "e4 e5 Nf3 Nc6",
    [
      ["Bb5", "Fil c6 atına bakıyor ve f1’i boşaltıyor. Bu konum İspanyol Açılışı’nın başlangıcıdır.", "c6 f1"],
      ["a6", "Siyah, a6 piyonu ile filine saldırıyor. Taşını takas etmek zorunda değilsin.", "b5"],
      ["Ba4", "Filini koru ve c6 üzerindeki baskını sürdür. a4–e8 çaprazını takip et.", "c6"],
      ["Nf6", "Siyah e4 piyonuna saldırıyor. Şimdi şah güvenliğini önceleyebilirsin.", "e4"],
      ["O-O", "Şahı e1’den g1’e götür. Siyah e4’ü alırsa d4 ile merkezden karşı oyun arayabilirsin.", "f1 g1"]
    ],
    "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 O-O",
    "Siyahın şah kanadındaki atı ve fili çıktı. Merkezi açmadan önce şahını güvene al.",
    "O-O",
    "Şah g8’e, kale f8’e geçer. Rok için şah ve ilgili kale daha önce hareket etmemiş olmalı.",
    "Rok yapmadan önce şahın başlangıç, geçiş ve varış karelerine saldırı olup olmadığını sırayla kontrol et."
  ),
  lesson(
    "İtalyan planı",
    "İtalyan Açılışı’nda c3 hamlesinin ne hazırladığına bak. d4 ile iki merkez piyonunu yan yana getirmek istiyorsun.",
    "Merkez kırışını bir piyonla destekle, rakip alırsa doğru taşla geri al.",
    "e4 e5 Nf3 Nc6 Bc4 Bc5",
    [
      ["c3", "c piyonu d4’ü destekler. Karşılığında b1 atının doğal c3 karesini şimdilik kapatır.", "d4"],
      ["Nf6", "Siyah e4 piyonuna saldırıyor. d4 ile aynı anda filine saldırabilirsin.", "e4"],
      ["d4", "d4 piyonu c5 filine ve e5 piyonuna saldırıyor. Rakibin alışından sonraki konumu şimdiden hayal et.", "c5 e5"],
      ["exd4", "Siyah merkez gerilimini çözüyor. d4’teki piyonu piyon, at veya vezirle alabilirsin.", "d4"],
      ["cxd4", "c piyonuyla geri al. d4 ve e4 yan yana, c3 yeniden atına açık. Siyahın şah çekme olasılığını da gör.", "c3 e4"],
      ["Bb4+", "Siyah gelişmeni bozmaya çalışıyor. Şah çekildiğinde kaçış, araya girme ve saldıran taşı alma seçeneklerini say.", "e1"],
      ["Bd2", "c1 filini geliştirerek şahı kapat. Takas olursa atla geri alabilirsin.", "b4"]
    ],
    "e4 e5 Nf3 Nc6 d4 exd4",
    "İskoç Açılışı’nda c piyonu hâlâ c2’de. Merkezdeki piyonu veziri çıkarmadan geri al.",
    "Nxd4",
    "c3 desteği yoksa d4’ü f3 atı geri alır. Aynı hedefe farklı taşlarla ulaşabilirsin.",
    "İtalyan dizilişini kur. c3–d4 ile sakin d3 planlarından hangisinin daha çabuk merkez açtığını karşılaştır."
  ),
  lesson(
    "Siyahla sağlam cevap",
    "Siyahla önce rakibin merkezini sınırla. Caro-Kann’da c6, d5 sürüşünü destekler. Beyaz ilerlerse filini piyon zincirinin dışına çıkar.",
    "1.e4’e karşı c6 ve d5 planını uygula.",
    "e4",
    [
      ["c6", "d5 karesini c piyonuyla destekle. Şimdi beyazın hangi ikinci merkez piyonunu sürebileceğine bak.", "d5"],
      ["d4", "Beyaz geniş bir merkez kurdu. Bu merkez yerleşmeden e4 piyonuna saldır.", "e4"],
      ["d5", "d piyonu e4’e baskı yapar. Beyaz alabilir, ilerleyebilir ya da piyonunu koruyabilir.", "e4"],
      ["e5", "Merkez kapandı. Beyaz piyon f6’yı kontrol ettiği için şah atını oraya hemen koyamazsın.", "f6"],
      ["Bf5", "Önce c8 filini dışarı çıkar. Hemen e6 oynasaydın bu fil kendi piyonlarının gerisinde kalırdı.", "e6"],
      ["Nf3", "Beyaz d4’ü destekliyor. Zincirin temelini daha sonra c5 ile zorlamayı düşün.", "d4"],
      ["e6", "d5’i pekiştir. Şimdi f8 filine yol açıldı, g8 atı için de e7 düşünülebilir.", "d5 e7"]
    ],
    "e4 c6 d4 d5 exd5",
    "Bu kez beyaz piyonunu aldı. Veziri erkenden çıkarmadan merkeze bir piyon yerleştir.",
    "cxd5",
    "c piyonu d5’e gelince c6 karesi atına açılır. Beyazın ileri sürüş ve değişim seçenekleri farklı plan gerektirir.",
    "Siyahla iki kez başlangıç dizilişini kur. Birinde beyaz e5 sürsün, diğerinde d5’i alsın. Her konumda en kötü taşını bul."
  ),
  lesson(
    "Vezir gambiti",
    "1.d4’e karşı tek bir sağlam düzen öğren. Merkezdeki d5 piyonunu korumak, fazladan bir kanat piyonundan daha değerli olabilir.",
    "Merkezini destekle, şah kanadını geliştir ve rok yap.",
    "d4 d5 c4",
    [
      ["e6", "Vezir Gambiti Reddedildi. e6 piyonu d5’i savunuyor. Bedeli c8 filinin yolunun kapanması.", "d5 c8"],
      ["Nc3", "Beyaz d5’e bir saldırgan ekledi. e6 piyonu alırsa hangi hatların açılacağını düşün.", "d5"],
      ["Nf6", "Atı f6’ya çıkar. d5’i bir kez daha savunur ve e4’ü kontrol eder.", "d5 e4"],
      ["Bg5", "Beyaz atı vezirine bağlıyor. At oynarsa g5–d8 hattını kontrol et.", "f6 d8"],
      ["Be7", "Fili araya koyarak vezir üzerindeki baskıyı azalt. Bir sonraki hamlede rok hazır.", "e7"],
      ["e3", "Beyaz f1 filiyle c4 piyonunu artık destekliyor. Şimdi sakin bir güvenlik hamlesi yeter.", "c4"],
      ["O-O", "Şahını güvene al. Sonraki plan c5 ile merkeze meydan okumak ve c8 filini etkinleştirmek.", "c5"]
    ],
    "d4 d5 c4 e6 Nc3 Nf6 cxd5",
    "Beyaz d5’i aldı. Merkezde piyon bırakacak ve c8 filinin yolunu açacak geri alışı bul.",
    "exd5",
    "e piyonu d5’e gelince c8 filine açık çapraz doğar. Taşların gelecekteki yollarını da hesaba kat.",
    "Bir oyun beyazla, bir oyun siyahla oyna. 10. hamlede durup gelişimi, merkezi ve şah güvenliğini iki taraf için puanla."
  ),
  lesson(
    "At çatalı",
    "Atın iki tehdidi aynı anda kurabildiği kareleri ara. Hedeflerden biri şahsa rakip çoğu zaman öbür taşı kurtaramaz.",
    "Önce şahı ve veziri bul. İkisine birden saldıran kareyi hesapla.",
    "Kg1 Ra1 Nf5 | Ke8 Qb7",
    [
      ["Nd6+", "d6’daki at hem e8 şahına hem b7 vezirine saldırır. Atla çekilen şahı araya taş koyarak önleyemezsin.", "e8 b7"],
      ["Kd8", "Şah yer değiştirmek zorunda. Şimdi vezir savunmasız kaldı.", "b7"],
      ["Nxb7+", "Veziri al ve bir kez daha şah çek. Taş kazandığında sıradaki hedef şahını güvende tutmaktır.", "d8"]
    ],
    "!Kg1 Qd2 | Kg8 Ra8 Nh4",
    "Siyah atla şah ve vezire çatal at. Şah çekilince veziri al.",
    "Nf3+ Kf1 Nxd2+",
    "Şah ve vezir aynı renk karelerdeyse at çatalı olasılığı vardır. Yine de atın konacağı karenin güvenliğini kontrol et.",
    "Atın bulunduğu kareden ulaşabildiği tüm kareleri sesli say. İki hedefe bakan ortak kareyi tahtayı çevirdikten sonra da bul."
  ),
  lesson(
    "Açmazı kullan",
    "Bir taşın arkasında şahı varsa, o taşı şahı açıkta bırakacak şekilde oynatmak yasaktır. Buna mutlak açmaz denir.",
    "Öndeki veziri, arkasındaki şaha bağla. Saldıran filin korunduğuna dikkat et.",
    "Kg1 Bf1 Pa4 | Ke8 Qc6",
    [
      ["Bb5", "Fil, c6’daki vezir üzerinden e8’e bakıyor. Vezir çaprazı terk edemez. b5’teki fili a4 piyonu koruyor.", "c6 d7 e8 a4"],
      ["Qxb5", "Vezir çizgi üzerinde hareket edebilir. Fili alıyor ama savunmayı hesaba kattın.", "a4 b5"],
      ["axb5", "Piyonla geri al. Fil karşılığında vezir kazandın. Üstelik artık terfiye yürüyen bir piyonun var.", "b8"]
    ],
    "!Kg1 Qf2 | Kg8 Bf8 Pb6",
    "Siyah filini korunan bir kareye getirip veziri şaha bağla. Fil alınırsa geri al.",
    "Bc5 Qxc5 bxc5",
    "Açmazı kurmadan önce saldırganı alan taşa nasıl karşılık vereceğini bil. Burada b6 piyonu belirleyici.",
    "Kendi oyununda şahın ile aynı hat üzerindeki taşları bul. Mutlak açmaz ile vezire karşı göreli açmazı ayır."
  ),
  lesson(
    "Şiş ile materyal kazan",
    "Şişte değerli hedef öndedir. Onu şah çekerek uzaklaştırınca arkasındaki taşı alırsın. Açmazdaki sıralamanın tersini düşün.",
    "Rakip şah ve vezirin dizildiği dikeyi kalenle ele geçir.",
    "Kg1 Ra1 | Ke6 Qe8",
    [
      ["Re1+", "Kale tek bir çizgi boyunca şahı ve arkasındaki veziri hedefliyor. Şahı yerinden kaldır.", "e6 e8"],
      ["Kd6", "Şah hattan çıkınca kale ile vezir arasında taş kalmadı.", "e8"],
      ["Rxe8", "Kale ile veziri kazan. Rakip şahın kaleyi hemen alacak kadar yakın olmadığını doğrula.", "d6"]
    ],
    "!Kc3 Qc1 | Ka7 Rh8",
    "Siyah kale ile şah çek. Açılan hattan veziri kazan.",
    "Rc8+ Kd3 Rxc1",
    "Şiş yalnızca kaleye özgü değildir. Aynı fikri fil ve vezirle açık çaprazlarda da uygula.",
    "Bir dikey, bir yatay ve bir çapraz üzerinde üç ayrı şiş konumu kurmayı dene."
  ),
  lesson(
    "Açarak şah çek",
    "Bir taşı kaldırınca arkasındaki kale veya filin yolu açılabilir. Öndeki taşı başka bir hedefe yöneltmek iki tehdidi birden yaratır.",
    "Kalenin e hattını açarken atınla ikinci bir hedefe saldır.",
    "Kg1 Re1 Ne4 | Ke8 Qc8",
    [
      ["Nd6+", "At d6’dan şah çekiyor. Aynı anda e1 kalesinin önünü açarak ikinci bir şah daha veriyor. Buna çifte şah denir.", "e1 e8 c8"],
      ["Kd7", "Çifte şahta yalnızca şah hareketi kurtarabilir. Bu örnekte şah d7’ye gitti.", "c8"],
      ["Nxc8", "At veziri alır. Şah atını geri alsa bile elinde şah ve kale kalacak.", "e1"]
    ],
    "Kg1 Re1 Be4 | Ke8 Qa4",
    "Kalenin önünü bir fil hamlesiyle aç. Fili c hattının ikinci yatayına getirerek vezire saldır ve örnek şah kaçışından sonra veziri al.",
    "Bc2+ Kd7 Bxa4+",
    "Burada şahı kale çekiyor, fil ise vezire saldırıyor. Rakibin farklı savunmalarını serbest tahtada incele.",
    "Bir taşını oynatmadan önce arkasında hangi uzun menzilli taşın bulunduğunu her hamlede kontrol et."
  ),
  lesson(
    "Savunucuyu kaldır",
    "Hedef taş savunuluyorsa hemen alma. Önce onu koruyan taşı değişmek, daha değerli bir hedefi karşılıksız bırakabilir.",
    "Vezirin tek koruyucusunu belirle. Önce o taşı ortadan kaldır.",
    "Kg1 Re1 Bg2 | Ka8 Qe7 Nc6 Pd7",
    [
      ["Bxc6+", "c6’daki at e7 vezirini savunuyor. Filinle atı şah çekerek al. Böylece vezirin kaçmasına zaman tanıma.", "c6 e7 a8"],
      ["dxc6", "Siyah piyonu ile geri alıyor. c6’daki siyah piyon e7’yi savunmaz.", "e7"],
      ["Rxe7", "Artık veziri kaleyle alabilirsin. Aynı karede başka bir taş olsa da savunduğu kareler değişti.", "e7"]
    ],
    "!Ka1 Qe2 Nc3 Pd2 | Kg8 Re8 Bg7",
    "Siyah fil ile c3’teki savunucuyu kaldır. Geri alıştan sonra e hattını kullan.",
    "Bxc3+ dxc3 Rxe2",
    "Özellikle atla korunan hedeflerde savunucu kalkınca hangi karelerin boşta kalacağını baştan hesapla.",
    "Bir konumda savunulan en değerli taşı belirle. Savunucusunu değiştirmenin maliyetini önce taş puanlarıyla karşılaştır."
  ),
  lesson(
    "Arka sıra matı",
    "Kendi piyonlarının arkasında sıkışan şahın kaçış karesi kalmayabilir. Son yataya giriş sağlayan açık bir hat ara.",
    "Önce arka sırayı savunan kaleyi değiş, sonra ikinci kalenle mat et.",
    "Kg1 Re1 Re3 Pf2 Pg2 Ph2 | Kg8 Ra8 Pf7 Pg7 Ph7",
    [
      ["Re8+", "İleri kale arka sıraya giriyor. Siyah şah öndeki piyonlarını aşamıyor. Beyazın ikinci kalesi aynı hatta hazır.", "f7 g7 h7"],
      ["Rxe8", "Siyah kale matı önlemek için almak zorunda. Şimdi ikinci kalenin yolu tamamen açıldı.", "e1 e8"],
      ["Rxe8#", "Şah çekiliyor, kaçış yok ve araya girecek taş kalmadı. Taş saymak yerine matı bitir.", "g8"]
    ],
    "!Kg1 Ra1 Pf2 Pg2 Ph2 | Kg8 Rd8 Rd6 Pf7 Pg7 Ph7",
    "Siyahın iki kalesi d hattında. Önce birini feda ederek iki hamlede mat et.",
    "Rd1+ Rxd1 Rxd1#",
    "Arka sıra matından korunmak için gerektiğinde bir kaçış karesi aç. Piyonu sürmeden önce o karenin de denetlenip denetlenmediğine bak.",
    "Bir oyunda her kale değişiminden sonra iki şahın kaçış karelerini say. Savunmasız arka sıra var mı?"
  ),
  lesson(
    "Rakibin tehdidini gör",
    "Her hamleden önce rakibin en son hangi hattı açtığını sor. Şahın çevresinde gereksiz piyon sürüşleri bir anda mat ağına dönüşebilir.",
    "Boşalan e1–h4 çaprazını siyah vezirle kullan.",
    "f3 e5 g4",
    [
      ["Qh4#", "h4’e gelen vezir g3 ve f2 üzerinden şahı görüyor. g piyonu fazla ileri gitti, araya giremiyor. Şah kendi taşlarıyla çevrili.", "g3 f2 e1"]
    ],
    "e4 e5 Bc4 Nc6 Qh5 Nf6",
    "Bu kez beyazsın. Siyah vezirine saldırdı ama filinin koruduğu karede tek hamlede matın var.",
    "Qxf7#",
    "f7’yi c4 fili savunuyor. Siyah şah veziri alamaz. Rakip sana saldırsa bile önce kendi zorlayıcı hamlelerini tara.",
    "Bir hızlı oyun yerine uzun bir oyun oyna. Her turda “Rakibim bir hamle daha oynasa ne yapardı?” sorusuna cevap ver."
  ),
  lesson(
    "Şahı savun",
    "Şah altındayken üç yol vardır. Saldırganı al, araya taş koy veya şahını güvenli kareye kaçır. Önce bu listeyi tüket.",
    "Kapalı arka sırada araya bir taş koy. Rakibin değişim teklifini değerlendir.",
    "Kg1 Ne3 Pf2 Pg2 Ph2 | Kg8 Re1",
    [
      ["Nf1", "Şahın çıkamıyor. At f1’e gelerek kale ile şah arasına giriyor. Rakip kaleyle atını alırsa ne yapacağını hesapla.", "e1 f1 g1"],
      ["Rxf1+", "Bu örnekte siyah kaleyi atla değiştiriyor. Bu alış zorunlu değildi. f1 karesinin savunulup savunulmadığını kontrol et.", "f1"],
      ["Kxf1", "Kalenin arkasında destek yok. Şahla geri al ve üç fazla piyonla oyna.", "f2 g2 h2"]
    ],
    "!Kg1 Re8 | Kg8 Ne6 Pf7 Pg7 Ph7",
    "Siyah şah tehdit altında. Atla araya gir ve kale atını alırsa geri al.",
    "Nf8 Rxf8+ Kxf8",
    "Atın önünü keserek bir at şahını önleyemezsin. Araya girme yalnızca kale, fil ve vezir gibi çizgi taşlarına karşı çalışır.",
    "Bir şah konumunda üç savunma yönteminden hangilerinin mümkün olmadığını ve nedenini söyle."
  ),
  lesson(
    "İki hamle ötesi",
    "Taş değerlerini sayarken yalnızca ilk alışa bakma. İkinci hamledeki piyon çatalı, verdiğin taşı geri kazanabilir.",
    "İtalyan dizilişinde e5 alışından sonra iki hafif taşa birden saldır.",
    "e4 e5 Nf3 Nc6 Bc4 Bc5",
    [
      ["Nxe5", "Bir aday hamle deniyoruz. Atını e5’e koymadan önce siyah alırsa hangi piyonun çatal kuracağını hesapla. Bu tek açılış seçeneği değil.", "c5 c6"],
      ["Nxe5", "Örnekte at geri alıyor. e5 atı ve c5 fili şimdi d4 piyonunun iki hedefi olabilir.", "e5 c5"],
      ["d4", "Merkez piyonu iki taşa birden saldırıyor. Rakip de d4’ü alabilir, hesabı burada kesme.", "e5 c5"],
      ["Bxd4", "Fil piyonu alarak çatalı çözüyor ama d4’te güvende mi? Vezirinin önündeki hat boşaldı.", "d1 d4"],
      ["Qxd4", "Vezirle geri al. İki taraf da bir piyon ve bir hafif taş verdi. Kalıcı kazanç ilan etmeden önce son konumu say.", "e5"]
    ],
    "e4 e5 Nf3 Nc6 Bc4 Bc5 Nxe5 Nxe5 d4 Bxd4 Qxd4",
    "Siyahsın. Beyaz vezir e5 atına saldırıyor. Merkezdeki atını koruyacak piyon hamlesini bul.",
    "d6",
    "d6 hem e5 atını korur hem de c8 filinin çaprazını açar. f6’ya at çıkmak e5 atını korumaz.",
    "Bir değişim dizisinde son alıştan sonra taşları say. Piyon 1, at ve fil yaklaşık 3, kale 5, vezir 9. Şah güvenliğini ayrıca değerlendir."
  ),
  lesson(
    "Fedayı hesapla",
    "Vezirini vermek ancak devamını gördüğünde mantıklıdır. Önce rakibin bütün yasal savunmalarını say, sonra son konuma bak.",
    "Bir arka sıra savunucusunu zorla yerinden çıkar ve matı tamamla.",
    "Kg1 Qe2 Re1 Pf2 Pg2 Ph2 | Kg8 Ra8 Pf7 Pg7 Ph7",
    [
      ["Qe8+", "Vezirle son yataya gir. Siyah şahın kendi piyonları yüzünden kaçacak yeri yok. Savunma için tek kale var.", "a8 f7 g7 h7"],
      ["Rxe8", "Siyah veziri aldı. Mat tehdidi sürdüğü için taş değerleri artık belirleyici değil.", "e1 e8"],
      ["Rxe8#", "Kale son yataya giriyor. Fedadan önce görmen gereken son kare buydu.", "g8"]
    ],
    "!Kg1 Ra1 Pf2 Pg2 Ph2 | Kg8 Qd7 Rd8 Pf7 Pg7 Ph7",
    "Siyahsın. Vezirini önce gönder ve savunma kalesini uzaklaştırarak mat et.",
    "Qd1+ Rxd1 Rxd1#",
    "Zorunlu alışlar hesap ağacını küçültür. Rakibin bir kaçış karesi olsaydı bu feda kaybedebilirdi.",
    "Mat bulduğunu düşündüğün anda rakip adına bir hamle ara. Şah kaçışı, taş alma ve araya girmeyi ayrı ayrı incele."
  ),
  lesson(
    "Pat tuzağından kaç",
    "Sırası gelen taraf şah altında değilken hiçbir yasal hamle yapamıyorsa oyun pattır. Fazladan vezirin olsa da sonuç beraberlik olur.",
    "Şahın koruduğu kareden mat et. Şah çekmeyen vezir hamlesiyle tüm kaçışları kapatma.",
    "Kf7 Qg5 | Kh8",
    [
      ["Qg7#", "g7’deki veziri f7 şahı korur. h7 ve g8 de kapalıdır. Oysa Vg6 oynasaydın siyah şah altında kalmadan hamlesiz kalırdı.", "h7 g8 g7"]
    ],
    "Kc7 Qb5 | Ka8",
    "Veziri kendi şahının koruduğu kareye koyarak mat et. b6’daki pat tuzağına dikkat.",
    "Qb7#",
    "Şahın yakın desteği veziri korur. Sadece kaçış karelerini kapatmak yetmez, son konumda şah da çekiyor olmalısın.",
    "Ders konumunu serbest tahtada aç. Önce pat hamlesini, ardından geri alıp mat hamlesini dene. Sonuç etiketlerini karşılaştır."
  ),
  lesson(
    "Boğmaca matı",
    "Şah kendi ordusuyla çevrildiyse üzerinden atlayabilen tek taş öne çıkar. Çifte şah ile vezir fedasını birleştireceğiz.",
    "Şahı köşeye sür, g8’i rakip kaleyle tıka ve atla mat et.",
    "Kg1 Qd5 Ng5 | Kh8 Rf8 Pg7 Ph7",
    [
      ["Nf7+", "At şah çekiyor. Siyahın kaleyle alması halinde d5 veziri de f7’ye ulaşır. Burada şahın kaçtığı dalı izliyoruz.", "g8 d5"],
      ["Kg8", "Şah g8’e geldi. Vezirin d5’ten g8’e giden çaprazında kendi atın var.", "e6 f7 g8"],
      ["Nh6+", "Atı şah çekerek kaldır. Vezirin de şah çektiği için artık iki saldırı var.", "d5 g8"],
      ["Kh8", "Köşede yalnızca g8 karesi açık. Siyah kaleyi o kareye zorlayabilir misin?", "g8"],
      ["Qg8+", "Veziri g8’e bırak. h6’daki at g8’i koruduğu için siyah şah alamaz.", "h6 g8"],
      ["Rxg8", "Siyah kale son kaçış karesini kendi eliyle kapattı.", "g8 g7 h7"],
      ["Nf7#", "Atla çekilen şah önlenemiyor. Şahın üç komşu karesi de kendi taşlarıyla dolu.", "h8"]
    ],
    "!Kh1 Rf1 Pg2 Ph2 | Kg8 Qd4 Nh3",
    "Siyahın h3 atı g1’i koruyor. Vezir fedasının ardından atla mat et.",
    "Qg1+ Rxg1 Nf2#",
    "At ve vezirin iş birliğinde hangi taşın kaçış karesini tuttuğuna odaklan.",
    "Aynı matı ters renkle üç kez çöz. Bir sonraki hamleyi oynamadan önce rakibin bütün şah kaçışlarını işaretle."
  ),
  lesson(
    "Şah ve vezirle mat",
    "Vezir tek başına alan daraltır. Son darbede kendi şahından destek iste. Rakip köşeye geldiğinde her hamlede pat ihtimalini kontrol et.",
    "Rakibin son yataydan çıkmasını engelle, ardından korunan veziri şahın yanına koy.",
    "Kf6 Qd1 | Kh8",
    [
      ["Qd7", "Yedinci yatayı kes. Siyah şah h7’ye ve g7’ye çıkamıyor ama g8 hâlâ açık. Bu yüzden pat yok.", "h7 g7 g8"],
      ["Kg8", "Rakip şah g8’e geldi. Kendi şahının koruduğu g7 karesine bak.", "f6 g7"],
      ["Qg7#", "Vezir f8, g8 ve h8’i kapatır. Şahın g7’yi koruduğu için vezir alınamaz.", "f8 h8"]
    ],
    "!Ka1 | Kc3 Qe8",
    "Siyah vezirle ikinci yatayı kes. Beyaz şah b1’e gelince b hattında matı tamamla.",
    "Qe2 Kb1 Qb2#",
    "Vezir rakip şahın önüne, kendi şahının korumasına geldi. Bu düzeni dört köşede de tanımaya çalış.",
    "Konumu serbest tahtada sürdür. Rakibe hamle bırakarak onu kenara sınırla ve mat et. Sonra renkleri değiştir."
  ),
  lesson(
    "Şah ve kaleyle mat",
    "Kale bir duvar kurar. Kendi şahın bu duvara yaklaşarak kaçış karelerini alır. Şahların karşı karşıya gelmesi mat için işarettir.",
    "Kaleyle yedinci yatayı kes, şahı bir kare yaklaştır ve son yataydan mat et.",
    "Kf6 Ra6 | Kg8",
    [
      ["Ra7", "Kale yedinci yatayı kontrol eder. Şahın da f7 ve g7’yi tutuyor. Rakibi son sırada tut.", "f7 g7 h7"],
      ["Kh8", "Rakip köşeye sığındı. Hemen kaleyle şah çekersen g8’e kaçar. Şahını iyileştir.", "g8"],
      ["Kg6", "Şahın g7 ve h7’yi kapatıyor. Kale şah çektiğinde artık bu karelerden kaçış olmayacak.", "g7 h7"],
      ["Kg8", "Şahlar aynı dikeyde ve aralarında bir kare var. Bu karşı karşıya duruşa opozisyon denir.", "g7"],
      ["Ra8#", "Kale yataydan şah çeker. Beyaz şah f7, g7 ve h7’yi kapatır.", "f7 g7 h7"]
    ],
    "!Kb1 | Kc3 Rh3",
    "Siyah kaleyle ikinci yatayı kes. Şahı yaklaştır ve birinci yatayda mat et.",
    "Rh2 Ka1 Kb3 Kb1 Rh1#",
    "Kale rakip şahın erişemeyeceği uzaklıktan keser. Yakın kareleri kendi şahın denetler.",
    "Bir kale matında tüm şah hamlelerinin görevini sesli söyle. Matı yaparken kaleni rakip şahın yanına korumasız bırakma."
  ),
  lesson(
    "Opozisyonu anla",
    "Piyon oyun sonlarında şah güçlü bir taştır. İki şah arasında tek kare varken hamle sırası rakipteyse onu yol vermeye zorlayabilirsin.",
    "Önce şahı kullan. Piyonu terfi ettirecek kareyi kendi şahınla denetle.",
    "Ke6 Pe5 | Ke8",
    [
      ["Kd6", "Şahın zaten piyonun önünde ve altıncı yatayda. d6’ya geçerek piyonun önünü boşalt. Bu, kazanan yollardan biri.", "e6 e7"],
      ["Kd8", "Siyah şah yolunu kesmek için karşına geçiyor. Bekleme hamlesi olarak piyon sürüşünü kullan.", "d7"],
      ["e6", "Piyonu koruyarak ilerle. Şimdi siyah yürümek zorunda.", "d7 f7"],
      ["Ke8", "Siyah terfi karesinde bekliyor. Şahın d6’dan e7’yi tuttuğu için piyonu bir kez daha sürebilirsin.", "e7"],
      ["e7", "Piyon d8 ve f8’i kapatır. d7’yi de şahın tutuyor. Siyah şah kenara çekilecek.", "d8 f8 d7"],
      ["Kf7", "Şimdi şahını terfi karesine destek verecek noktaya getir.", "e8"],
      ["Kd7", "Şahın e8’i tutuyor. Siyah şah uzaklaşınca piyon vezire dönüşür.", "e8"]
    ],
    "Kc6 Pb6 | Kb8",
    "Piyonun önünü açmaya gerek yok. Önce piyonu bir kare sür ve rakip a7’ye kaçınca terfi karesini şahınla koru.",
    "b7 Ka7 Kc7",
    "Şah c7’deyken b8 terfi karesi güvenlidir. Piyonun önünde veya yanında yürümek, arkadan itmekten daha etkilidir.",
    "Aynı konumu serbest tahtada oyna. Rakibin şahını farklı bir yöne çekip korunarak terfi edebiliyor musun?"
  ),
  lesson(
    "Piyonun karesi",
    "Geçer piyonun terfiye kalan mesafesini bir karenin kenarı gibi düşün. Rakip şah bu alana zamanında girerse yardımsız piyonu yakalayabilir.",
    "Şahın en kısa yoldan piyona yetişsin. Çapraz yürümek bazen iki hedefi birden karşılar.",
    "Ke4 | Kh8 Pa5",
    [
      ["Kd3", "Siyah piyon a1’e dört adım uzakta. Şahı d3’e getirerek hem a hattına hem son yataya yaklaş.", "a1 a5 d3"],
      ["a4", "Piyon üç adım uzakta. Şahın d3’te, a1’e üç şah hamlesi mesafedesin.", "a1"],
      ["Kc2", "Çapraz yürüyerek bir yatay ve bir dikey kazan. Şimdi piyonun önüne çıkacaksın.", "b1"],
      ["a3", "Piyon iki adım uzakta. Şahın b1’e ulaşırsa terfi karesini tutar.", "a1"],
      ["Kb1", "Şahın hem a1’i hem a2’yi kontrol ediyor. Artık piyon tek başına kazanamaz.", "a1 a2"]
    ],
    "!Ka1 Ph4 | Kd5",
    "Siyah şahı çapraz adımlarla h8’e doğru yürüt. Beyazın h piyonunun terfi karesini denetle.",
    "Ke6 h5 Kf7 h6 Kg8",
    "Şah g8’den h7 ve h8’i tutar. Başlangıç karesindeki piyonun çift adım hakkını mesafe hesaplarken ayrıca say.",
    "Bir piyon yarışında hamle sırasını değiştir. Şahın hangi başlangıç karesinden yetişip hangisinden yetişemediğini bul."
  ),
  lesson(
    "Geçer piyonu destekle",
    "Geçer piyonun önünde ve komşu hatlarında onu durdurabilecek düşman piyonu yoktur. Arkasındaki kale, piyon ilerledikçe daha fazla alan kazanır.",
    "Kalenin desteğini kesmeden piyonunu son yataya sür. Terfi ederken taşı kendin seç.",
    "Kg2 Ra1 Pa5 | Kg7 Rh8",
    [
      ["a6", "Kale a1’den piyonun arkasını tutuyor. Piyon ilerledikçe kalenin görüşü de uzuyor.", "a1 a6"],
      ["Kf7", "Siyah şah yaklaşmayı deniyor. Senin için asıl engel h8’deki kale.", "h8"],
      ["a7", "Terfi tehdidi rakip kaleyi son yataya bağlıyor. Bu konumda terfi eden taş alınırsa kalenle geri alabilirsin.", "a8"],
      ["Ke7", "Siyah şah uzak kaldı. Terfi hamlesi için piyonu a8’e sür ve vezir seç.", "a8"],
      ["a8=Q", "Rakip kalenin veziri alması bekleniyor. Arkadaki kalenin yolunda artık piyon yok.", "a1 h8"],
      ["Rxa8", "Siyah terfiyi durdurdu ama kalesini vermek zorunda.", "a8"],
      ["Rxa8", "Sonuç şah ve kaleye karşı yalnız şah. 20. gündeki planı uygula.", "e7"]
    ],
    "!Kf2 Ra1 | Kc7 Rh8 Ph2",
    "Siyah h piyonunu vezir yap. Beyaz kaleyle alırsa arkadaki kalenle karşılık ver.",
    "h1=Q Rxh1 Rxh1",
    "Kale arkadan destek verdiği için terfi bir temizleme hamlesine dönüştü. Rakip kaleyi tahtadan kaldırdın.",
    "Terfi hamlesini dört farklı taş seçerek dene. Hangileri şah çekiyor? Rakibin en güçlü savunması her seçimde aynı mı?"
  ),
  lesson(
    "Vezir mi, kale mi?",
    "Terfide en güçlü taşı seçmek her zaman kazanmaz. Saavedra konumunda vezir seçimi rakibe bir pat tuzağı sunar.",
    "Siyahın kale fedasından sonra pat oluşmasını önle. Daha az kare tutacak bir taşa terfi et.",
    "Kc2 Pc7 | Ka1 Rd4",
    [
      ["c8=R", "Piyonu kaleye terfi ettir. Vezir seçseydin siyah Kc4+ ile feda yapar, Vxc4’ten sonra şahı hamlesiz kalırdı. Burada K, kaleyi gösterir.", "c4 a2"],
      ["Rc4+", "Siyah yine aynı şahı denedi. Kaleyle alırsan a2’yi çaprazdan tutmadığın için bu kez pat olmaz.", "a2 c4"],
      ["Rxc4", "a2 siyah şaha açık. Kalen vezirin çapraz gücüne sahip olmadığı için oyunu kazanabilirsin.", "a2"]
    ],
    "Kf2 Pf7 | Kh1 Re4",
    "Aynalanmış tuzakta kaleye terfi et. Rakip şah çektiğinde kaleyi al.",
    "f8=R Rf4+ Rxf4",
    "Vezir f4’ten h2’yi de denetlerdi. Kale bu kareyi açık bırakıyor. Terfi menüsünü yalnızca alışkanlıkla kullanma.",
    "Başlangıçtan bu kez vezir seç. Rakip kaleyi feda ettiğinde neden pat oluştuğunu kare kare göster."
  ),
  lesson(
    "At için ileri karakol",
    "Rakip piyonların kovalayamadığı, kendi piyonlarınla desteklenen ileri bir kare çok değerlidir. At bu karede farklı hedeflere ulaşır.",
    "Rakibin c ve e piyonlarının geride bıraktığı zayıf kareyi kullan.",
    "Kg1 Nc3 Pc4 Pe4 Pf2 Pg2 Ph2 | Kg8 Bc8 Pc5 Pe5 Pf7 Pg7 Ph7",
    [
      ["Nd5", "d5’i hem c4 hem e4 piyonu destekler. Siyahın c5 ve e5 piyonları geriye gidemediği için bu atı süremez.", "c4 e4 c5 e5 f6"],
      ["Be6", "Fil atı değiştirmek istiyor. Piyonlardan korunan at yine de başka bir taşla değişilebilir.", "d5"],
      ["f3", "e4’ü destekle. Siyah atını filiyle alırsa e veya c piyonuyla geri alıp geçer piyon ihtimalini değerlendirebilirsin.", "e4"]
    ],
    "!Kg1 Bc1 Pc4 Pe4 Pf2 Pg2 Ph2 | Kg8 Nc6 Pe5 Pc5 Pf7 Pg7 Ph7",
    "Siyah atı, iki siyah piyonun koruduğu ve iki beyaz merkez piyonunun süremediği ileri kareye yerleştir.",
    "Nd4",
    "Bir karakolun gücü yalnızca ileri olmasından gelmez. Kaç taşın savunduğu ve hangi rakip taşın onu değiştirebileceği de önemlidir.",
    "Kendi oyunundan bir orta oyun konumu al. Her iki taraf için birer ileri karakol bul ve oraya giden at rotasını çiz."
  ),
  lesson(
    "Açık hatları ele geçir",
    "Üzerinde hiçbir piyon bulunmayan dikeye açık hat denir. Kalelerini bu hatlara yerleştirerek giriş kareleri oluştur.",
    "Şah kanadındaki kaleyi açık e hattına getir. Değişimden sonra kalan kaleni etkinleştir.",
    "Kg1 Ra1 Rf1 Pa2 Pf2 Pg2 Ph2 | Kg8 Ra8 Rf8 Pa7 Pf7 Pg7 Ph7",
    [
      ["Rfe1", "İki kale de e1’e gelebilir. f1 kalesini seç. a1 kalesi a2’yi desteklemeye devam ediyor.", "e7 e8"],
      ["Rfe8", "Rakip kaleyle hattı tutuyor. Artık arkadaki ikinci kalenin yolu belirleyici.", "a8 e1"],
      ["Rxe8+", "Bir çift kaleyi değiş, fakat sonrasında e hattını rakibin tutacağını hesaba kat.", "a8"],
      ["Rxe8", "Siyah kaleyle geri aldı. Şimdi hemen Ke1 oynarsan rakip kaleni alır. Önce e1’i savun.", "e1"],
      ["Kf1", "Önce şah e1’i savunur. Böylece kaleni e1’e getirdiğinde rakip alırsa şahınla geri alabilirsin.", "e1 a1"]
    ],
    "!Kg1 Ra1 Rf1 Pa2 Pf2 Pg2 Ph2 | Kg8 Ra8 Rf8 Pa7 Pf7 Pg7 Ph7",
    "Siyahsın. a7’yi korumaya devam ederek açık d hattına bir kale koy.",
    "Rfd8",
    "Birden fazla kalenin gidebildiği karelerde hangi kaleyi seçtiğine dikkat et. Diğer kalenin görevini korumak çoğu zaman fark yaratır.",
    "Bir oyunda piyon değişiminden hemen sonra hangi dikeyin açıldığını söyle. Kale o hattan yedinci yataya girebilir mi?"
  ),
  lesson(
    "Piyon zincirini kır",
    "Zincirin önündeki piyon güçlü görünür çünkü arkasından destek alır. İleri Fransız Savunması’nda siyah, e5’i ayakta tutan d4’e yüklenir.",
    "Kanattan c5 sür ve taşlarınla piyon zincirinin tabanına baskı kur.",
    "e4 e6 d4 d5 e5",
    [
      ["c5", "Siyahın temel kırışı. d4 piyonuna saldırırken b8 atı için c6 karesini boş bırak.", "d4 e5"],
      ["c3", "Beyaz c piyonu ile d4’ü sağlamlaştırıyor. Onun zinciri artık c3’e kadar uzanıyor.", "c3 d4 e5"],
      ["Nc6", "Atını geliştirerek d4 ve e5 üzerindeki baskıyı artır. Hedefi almak için acele etme.", "d4 e5"],
      ["Nf3", "f3 atı iki merkez piyonunu birden savunur. Başka bir hedef daha bul.", "d4 e5"],
      ["Qb6", "Vezir b2’ye bakıyor. c5 piyonu d4’te değişilirse b6–d4 çaprazı da açılacak.", "b2 c5 d4"]
    ],
    "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3",
    "Siyah c piyonu ile d4’ü al. Beyaz c piyonu ile geri aldığında vezirin artık hangi kareyi görüyor?",
    "cxd4",
    "c5 boşalınca vezir d4’ü görür. Rakibin c3 piyonuyla geri alışı bu yeni hattı kapatmaz.",
    "İki piyon zinciri çiz. Her iki taraf için bir kırış hamlesi seç ve hangi taşının daha etkin olacağını yaz."
  ),
  lesson(
    "Önleyici düşün",
    "Kendi planın iyi olsa bile rakibin tek hamlelik matı varsa önce onu çözmelisin. İyi savunma, tehdidi oluşmadan görür.",
    "Rakip kalenin giriş karesini bul ve arka sırada şahına nefes alanı oluştur.",
    "Kg1 Ra1 Pa2 Pf2 Pg2 Ph2 | Kg8 Re8 Pb7 Pf7 Pg7 Ph7",
    [
      ["h3", "h2 karesi şahına açılır. Burada a1 kalesi de e1’i savunuyor. Kalen ilerlerse bu savunma kaybolacak.", "h2 e1"],
      ["b6", "Siyah b piyonunu sürdü. Kalenin a hattında etkinleşmesi için önce a piyonunun yolunu düşün.", "a2"],
      ["Rd1", "Açık d hattına geç. Artık d7’ye girmeyi düşünüyorsun ve şahının h2 kaçışı hazır.", "d7 h2"]
    ],
    "!Kg1 Re1 Pf2 Pg2 Ph2 | Kg8 Ra8 Pa7 Pf7 Pg7 Ph7",
    "Siyah şahın h7’ye kaçabilmesi için kanat piyonunu bir kare sür.",
    "h6",
    "Kaçış karesi açmak yararlı olabilir ama otomatik değildir. Rakibin fil veya veziri o kareyi kontrol ediyorsa başka savunma ara.",
    "Bir oyununda her 5 hamlede bir dur. Rakibin en iyi şah çekişini yaz ve ona karşı iki farklı savunma bul."
  ),
  lesson(
    "Aday hamleleri hesapla",
    "Bir açmaz gerçek bir yasak mı, yoksa yalnızca materyal kaybı mı? Légal motifinde bırakılan vezirin karşılığında mat tehdidi vardır.",
    "Şah çekişleri, alışlar ve tehditleri sırayla incele. Rakibin veziri almak zorunda olmadığını unutma.",
    "e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6",
    [
      ["Nxe5", "At vezirine bağlı ama şahına bağlı değil. e5’i alırsan siyahın d piyonu ile geri alma seçeneği de var. Önce açgözlü cevabı incele.", "g4 d1 f7"],
      ["Bxd1", "Fil veziri aldı. Artık materyale değil f7’deki şah çekişine odaklan.", "f7"],
      ["Bxf7+", "Şahı e7’ye zorla. e5 atı f7’deki fili koruyor.", "e7 e5"],
      ["Ke7", "Şah merkezde. f7 fili e8’i, e5 atı d7 ve f7’yi denetliyor. Diğer atın hangi kareden şah çekebilir?", "d5"],
      ["Nd5#", "c3 atı d5’e gelerek mat eder. Rakip veziri almak yerine dxe5 seçseydi bu dizi oluşmazdı.", "e7"]
    ],
    "e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 dxe5",
    "Siyah bu kez vezirini almak yerine atını piyonla aldı. Açılan çaprazdan taşını geri kazan.",
    "Qxg4",
    "Rakibin en iyi savunmasını da hesapla. Vezirini kaybetmeden g4 filini almış oldun. Mat tuzağına güvenerek değil, alternatif cevabı da görerek oyna.",
    "Üç aday hamle yaz. Her biri için rakibin en güçlü iki cevabını, ardından kendi yanıtını tahtaya dokunmadan hesapla."
  ),
  lesson(
    "Final · Taşları birleştir",
    "Bir planı sonuna kadar hesapla. 1858’deki Opera Partisi’nin finalinde beyazın bütün taşları aynı hedefe yönelir. Siyah şah hâlâ merkezde.",
    "Açık d hattını, d7 açmazını ve son yatay matını birleştir. Hamle başına bir hedef söyle.",
    "e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5",
    [
      ["Nxb5", "c3 atını b5’te vererek c6 piyonunu b5’e çek. Amacın b5–e8 çaprazını açmak.", "c6 e8"],
      ["cxb5", "c6 boşaldı. Şimdi c4 filin şah çekerek materyalin bir kısmını geri alabilir.", "b5 e8"],
      ["Bxb5+", "Şah çekerek siyahı savunmaya zorla. At d7’ye gelirse açmazda kalır.", "d7 e8"],
      ["Nbd7", "b8 atı araya girdi. d7 atını b5 filin tutuyor. Rokla hangi kaleyi d hattına getirebilirsin?", "d7"],
      ["O-O-O", "Uzun rokla şahı c1’e, a1 kalesini d1’e getir. Güvenlik ve saldırı aynı hamlede.", "d1 d7"],
      ["Rd8", "Siyah d7’yi savunuyor. İkinci kaleni de aynı hattan oyuna sokabilirsin.", "d7 h1"],
      ["Rxd7", "Kale birinci savunucuyu alır. Siyah kale geri alırsa sıra diğer kalene gelir.", "d8"],
      ["Rxd7", "Siyah kale d7’de artık şahına bağlı. h1 kalesinin d1’e kadar yolu açık.", "b5 d7"],
      ["Rd1", "İkinci kale d hattında. f6’daki at da vezirine bağlı. At oynarsa g5 fili e7’deki vezire saldırır.", "d7 f6"],
      ["Qe6", "Vezir e7’yi boşalttı. g5 fili ile d8 arasında artık sadece f6 atı var. Onu nasıl uzaklaştırabilirsin?", "f6 e7 d8"],
      ["Bxd7+", "Filini vererek f6 atını d7’ye çek. Son iki hamleyi taşlara dokunmadan hesapla.", "d7"],
      ["Nxd7", "g5 filinin d8’e görüşü açıldı. d7 atı b8’i savunuyor ama görevini bırakırsa mat var.", "b8 d8"],
      ["Qb8+", "Veziri son yataya bırak. d7 atının uzaklaşması d hattını tamamen açar.", "d7"],
      ["Nxb8", "At gitti. Son kareyi hangi filin koruduğunu yeniden kontrol et.", "g5 d8"],
      ["Rd8#", "d8’deki kale g5 filinin korumasında. Gelişim üstünlüğü, açık hat ve saptırma bir araya gelerek matı getirdi.", "g5 e8"]
    ],
    "Kh1 Re1 Bb5 Qg3 | Kd8 Ne7 Bc8 Pc7",
    "Final konumu ters yönde. Veziri vererek e hattını aç, sonra filin koruduğu kareden mat et.",
    "Qg8+ Nxg8 Re8#",
    "Kareleri ezberlemeden saptırmayı tanıdın. Taşların son konumdaki görevlerini görmek, bir kombinezonu keşfetmenin ilk adımıdır.",
    "Bir 15+10 oyunu oyna. Sonra PGN’yi serbest oyuna yükle. Üç kritik hamlede önce kendi adayını yaz, sonra motorun önerisiyle karşılaştır. Önümüzdeki ay en çok kaçırdığın üç motifi tekrarla."
  )
];


let chapters = turkishChapters, course = turkishCourse
