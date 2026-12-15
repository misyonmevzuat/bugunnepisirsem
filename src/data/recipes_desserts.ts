import { Recipe } from '../types/recipe';

export const DESSERTS_50: Recipe[] = [
  {
    id: 'd-1',
    title: 'Sütlaç',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Kırık pirincin tam yağlı sütle ağır ateşte özleşip yumurta sarılı ve vanilyalı nişasta ile bağlandığı, fırının üst ızgarasında üzeri nar gibi karamelize edilmiş enfes fırın sütlaç. Soğudukça oturup ipeksi kıvamına ulaşır.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 30,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 245, protein: 7, carbs: 44, fat: 5.5, fiber: 0.5 },
    ingredients: [
      { name: 'Tam Yağlı Süt', amount: '1 litre' },
      { name: 'Baldo veya Kırık Pirinç', amount: 'Yarım su bardağı (90g)' },
      { name: 'Su (pirinci haşlamak için)', amount: '2 su bardağı' },
      { name: 'Toz Şeker', amount: '1 su bardağı (200g)' },
      { name: 'Mısır veya Buğday Nişastası', amount: '2.5 yemek kaşığı' },
      { name: 'Yumurta Sarısı', amount: '1 adet (kızarması için)' },
      { name: 'Şekerli Vanilin (veya vanilya özütü)', amount: '1 paket' },
      { name: 'Kırılmış Fındık İçi', amount: 'Servis için üzeri' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yıkanmış pirinci 2 su bardağı suyla tencereye alıp kısık ateşte pirinçler tamamen yumuşayıp suyu çekene kadar yaklaşık 12-15 dakika haşlayın.', timerMinutes: 14 },
      { stepNumber: 2, text: 'Yumuşayan pirinçlerin üzerine 1 litre sütü (1 çay bardağını nişasta için ayırın) ve toz şekeri ekleyin. Orta ateşte karıştırarak kaynamaya bırakın.', timerMinutes: 8 },
      { stepNumber: 3, text: 'Ayrı kasede ayırdığınız soğuk süt, nişasta, yumurta sarısı ve vanilini pürüzsüz çırpın. Kaynayan sütten 1 kepçe alıp karışıma ekleyerek ılıştırın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Nişastalı karışımı yavaş yavaş tencereye döküp hızlıca karıştırın; muhallebi kıvamından biraz daha akışkan bir hal alana kadar 4-5 dakika kısık ateşte fokurdatın.', timerMinutes: 5 },
      { stepNumber: 5, text: 'Sütlacı ısıya dayanıklı toprak güveç kaplarına paylaştırın. Güveçleri derin fırın tepsisine dizip tepsinin tabanına güveçlerin yarısına gelecek kadar soğuk su doldurun.', timerMinutes: 3 },
      { stepNumber: 6, text: 'Önceden ısıtılmış 220°C fırının en üst rafında (sadece üst ızgara ayarında) üzerleri benek benek nar gibi kızarana dek 12-15 dakika pişirin. Soğuyunca fındık serperek servis yapın.', timerMinutes: 13 }
    ],
    tips: [
      'Fırın tepsisinin tabanına soğuk su koymak alttan kaynamayı engelleyip sadece üst kabuğun kızarmasını sağlar.',
      'Sütlacı fırına verirken kaseleri ağzına kadar doldurmayın ki kabarıp taşmasın.',
      'Buzdolabında en az 4 saat dinlendirirseniz kıvamı tam pastane sütlacı olur.'
    ],
    tags: ['Sütlü Tatlı', 'Fırın Tatlısı', 'Klasik'],
    imageUrl: '/recipes/d-1.jpg'
  },
  {
    id: 'd-2',
    title: 'İrmik Helvası',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Tereyağı ve sıvı yağda çam fıstıklarıyla birlikte sabırla kehribar sarısı olana dek kavrulmuş irmiğin sıcacık sütlü şerbetle buluşup tane tane demlenmesi. İsteğe göre ortasına Maraş dondurması gizlenerek sunulur.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 25,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 320, protein: 5.5, carbs: 48, fat: 12.5, fiber: 2 },
    ingredients: [
      { name: 'Orta Boy İrmik', amount: '1.5 su bardağı' },
      { name: 'Köy Tereyağı', amount: '100g (yaklaşık 4 yemek kaşığı)' },
      { name: 'Sıvı Yağ', amount: '2 yemek kaşığı' },
      { name: 'Dolmalık Çam Fıstığı', amount: '2 yemek kaşığı' },
      { name: 'Süt', amount: '1.5 su bardağı' },
      { name: 'Su', amount: '1.5 su bardağı' },
      { name: 'Toz Şeker', amount: '1.5 su bardağı' },
      { name: 'Tarçın & Maraş Dondurması', amount: 'Servis için yanında' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Şerbet için küçük bir tencerede süt, su ve toz şekeri şeker tamamen eriyip el yakmayacak sıcaklığa gelene kadar 5 dakika ısıtın (kaynatmanıza gerek yok).', timerMinutes: 5 },
      { stepNumber: 2, text: 'Geniş yayvan bir tencerede tereyağı ve sıvı yağı eritin. Çam fıstıklarını ekleyip kısık ateşte hafif pembeleşene dek 2-3 dakika kavurun.', timerMinutes: 3 },
      { stepNumber: 3, text: 'İrmiği tencereye dökün ve ocağı kısık-orta ayara getirerek tahta kaşıkla hiç durmadan yaklaşık 12-15 dakika karıştırarak rengi koyu altın/kehribar sarısı olana dek sabırla kavurun.', timerMinutes: 14 },
      { stepNumber: 4, text: 'Ocağı en kısığa alıp ılık sütlü şerbeti sıçramaması için tencere kapağını siper ederek yavaşça irmiğin üzerine dökün; hızla karıştırın.', timerMinutes: 3 },
      { stepNumber: 5, text: 'İrmik şerbeti çekip fokurdamayı bitirince ocağı kapatın, tencere ile kapak arasına kağıt havlu serip helvayı 15 dakika demlenmeye bırakın. Kaselere bastırıp ters çevirerek tarçınla servis edin.', timerMinutes: 15 }
    ],
    tips: [
      'İrmiği kavururken yüksek ateş kullanırsanız yanar ama içi çiğ kalır; kısık ateşte yavaş kavurmak lezzetin sırrıdır.',
      'Demlendikten sonra kase içine önce helvayı bastırıp ortasını açın, dondurma koyup altını helvayle kapatarak ters çevirin.',
      'İrmik içine 1 yemek kaşığı un eklemek daha nemli ve pastane kıvamında bir doku sağlar.'
    ],
    tags: ['Helva', 'Geleneksel', 'Sıcak Tatlı'],
    imageUrl: '/recipes/d-2.jpg'
  },
  {
    id: 'd-3',
    title: 'Baklava',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Gaziantep Mutfağı',
    description: '40 kat incecik baklavalık yufkanın arasına sade yağ ve bol boz Antep fıstığı serilerek ağır ateşte altın sarısı çıtır çıtır pişirildiği, kıvamlı limonlu şerbetle buluşan Gaziantep bayram baklavası.',
    prepTimeMinutes: 45,
    cookTimeMinutes: 40,
    servings: 10,
    difficulty: 'Zor',
    nutrition: { calories: 420, protein: 7, carbs: 54, fat: 21, fiber: 3 },
    ingredients: [
      { name: 'Hazır veya El Açması Baklavalık Yufka', amount: '1 paket (40-44 adet yaprak)' },
      { name: 'Tereyağı (sade yağ haline getirilmiş)', amount: '250g' },
      { name: 'Sıvı Yağ', amount: 'Yarım çay bardağı (tereyağına eklenecek)' },
      { name: 'Boz Antep Fıstığı (veya ceviz içi)', amount: '250g iri çekilmiş' },
      { name: 'Toz Şeker (şerbet için)', amount: '3 su bardağı' },
      { name: 'Su (şerbet için)', amount: '2.5 su bardağı' },
      { name: 'Taze Limon Suyu', amount: '1 tatlı kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Şerbet için şeker ve suyu tencereye alıp kaynamaya bırakın. Kaynadıktan sonra kısık ateşte 15 dakika koyulaşana dek kaynatın, limon suyunu ekleyip 2 dakika daha kaynattıktan sonra tamamen soğumaya bırakın.', timerMinutes: 18 },
      { stepNumber: 2, text: 'Tereyağını kısık ateşte eritin, üzerine çıkan beyaz köpükleri kaşıkla temizleyin ve dibinde biriken süt tortusunu süzüp altta bırakarak berrak sade yağı ayırın; içine yarım çay bardağı sıvı yağ ekleyin.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Fırın tepsisini yağlayın. Yufkaların ilk 20 katını her 2 katta bir fırçayla yağlayarak düzgünce tepsiye serin (yufkaları tepsi boyutunda kesin).', timerMinutes: 15 },
      { stepNumber: 4, text: '20. katın üzerine çekilmiş Antep fıstığının tamamını eşit kalınlıkta yayın. Kalan 20 kat yufkayı da aynı şekilde yağlayarak üzerine serin.', timerMinutes: 15 },
      { stepNumber: 5, text: 'Keskin bir bıçakla baklava dilimleri (kare veya eşkenar dörtgen) şeklinde tabana kadar kesin. Kalan ılık sade yağı kaşıkla her dilimin üzerine eşitçe gezdirin.', timerMinutes: 6 },
      { stepNumber: 6, text: 'Önceden ısıtılmış 170°C alt-üst ayarlı fırında içi de iyice pişip katları kabararak altın sarısı olana dek 40-45 dakika pişirin. Fırından çıktıktan 5 dakika sonra sıcak baklavanın üzerine oda sıcaklığındaki soğuk şerbeti dökün ve en az 3 saat dinlendirin.', timerMinutes: 42 }
    ],
    tips: [
      'Tereyağının beyaz köpüğünü ve dibindeki süt tortusunu almazsanız fırında yanar ve baklava üzerinde siyah benekler oluşur.',
      'Baklava sıcak, şerbet ise mutlaka oda sıcaklığında soğuk olmalı ki çıtırlığını kaybetmesin.',
      'Düşük ısıda (170°C) uzun pişirmek orta katların hamur kalmasını önler.'
    ],
    tags: ['Baklava', 'Gaziantep', 'Şerbetli'],
    imageUrl: '/recipes/d-3.jpg'
  },
  {
    id: 'd-4',
    title: 'Künefe',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Hatay Mutfağı',
    description: 'Tereyağı ve pekmezle harmanlanmış taze tel kadayıfın arasına uzayan tuzsuz Hatay künefe peyniri yerleştirilip ocak üzerinde veya tavada nar gibi kızartıldığı, sıcak şerbeti ve toz Antep fıstığıyla yenen sıcak şölen.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 15,
    servings: 2,
    difficulty: 'Orta',
    nutrition: { calories: 460, protein: 12, carbs: 50, fat: 24, fiber: 2 },
    ingredients: [
      { name: 'Taze Tel Kadayıf', amount: '250g (didiklenip kısaltılmış)' },
      { name: 'Tuzsuz Hatay Künefe Peyniri (veya dil peyniri/mozzarella)', amount: '150g dilimlenmiş' },
      { name: 'Tereyağı', amount: '3 yemek kaşığı (eritilmiş + tepsiye sürmek için)' },
      { name: 'Üzüm Pekmezi', amount: '1 tatlı kaşığı (tepsinin tabanına, nar rengi için)' },
      { name: 'Toz Şeker (şerbet için)', amount: '1 su bardağı' },
      { name: 'Su (şerbet için)', amount: '1 su bardağı' },
      { name: 'Limon Suyu', amount: '3-4 damla' },
      { name: 'Toz Antep Fıstığı & Kaymak', amount: 'Servis için üzeri' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Şerbet için şeker ve suyu küçük tencerede kaynatıp kısık ateşte 10 dakika kıvam alana kadar pişirin; limon suyunu ekleyip 1 dakika sonra ocaktan alın.', timerMinutes: 11 },
      { stepNumber: 2, text: 'Tel kadayıfları elinizle didikleyip 2-3 cm boyutunda doğrayın ve eritilmiş 2 yemek kaşığı tereyağı ile her teli yağlanana kadar iyice ovalayın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Orta boy künefe tepsisinin veya yapışmaz tavanın tabanını kalan tereyağı ve 1 tatlı kaşığı pekmez karışımıyla yağlayın. Kadayıfın yarısını tabana yayıp elinizle veya bir bardak tabanıyla sıkıca bastırın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Ortasına dilimlenmiş tuzsuz peyniri kenarlardan 1 cm boşluk bırakarak yayın; kalan kadayıfı üzerine örtüp tekrar iyice bastırarak düzleyin.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Tavayı kısık-orta ateşe koyup çevire çevire alt yüzü nar gibi kızarana dek 6-7 dakika pişirin; ardından düz bir tabak yardımıyla ters çevirip diğer yüzünü de 5 dakika kızartın.', timerMinutes: 12 },
      { stepNumber: 6, text: 'Sıcak künefe ocaktan iner inmez ılık şerbeti kenarlardan ortaya doğru gezdirin. 2 dakika çekmesini bekleyip bol toz Antep fıstığı ve kaymakla sıcakken hemen servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Tabana sürülen tereyağının içine 1 çay kaşığı üzüm pekmezi karıştırmak Hatay künefesinin o meşhur yanık kehribar rengini verir.',
      'Peyniri kenarlara kadar yaymazsanız pişerken tavaya yapışmaz.',
      'Künefe soğuyunca peyniri sertleşeceği için mutlaka sıcakken tüketilmelidir.'
    ],
    tags: ['Hatay', 'Sıcak Tatlı', 'Peynirli'],
    imageUrl: '/recipes/d-4.jpg'
  },
  {
    id: 'd-5',
    title: 'Kazandibi',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Osmanlı / Geleneksel Türk',
    description: 'Tereyağı ve pudra şekeri serpilmiş tepsi tabanında karamelize edilmiş ipeksi sübye ve pirinç unlu muhallebinin rulo şeklinde kıvrılıp tarçınla sunulduğu, hafif yanık aromalı asırlık Osmanlı saray tatlısı.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 25,
    servings: 6,
    difficulty: 'Orta',
    nutrition: { calories: 260, protein: 7, carbs: 42, fat: 7, fiber: 0.5 },
    ingredients: [
      { name: 'Tam Yağlı Süt', amount: '1 litre' },
      { name: 'Toz Şeker', amount: '1 su bardağı (200g)' },
      { name: 'Pirinç Unu', amount: '3 yemek kaşığı tepeleme' },
      { name: 'Buğday veya Mısır Nişastası', amount: '3 yemek kaşığı' },
      { name: 'Tereyağı', amount: '2 yemek kaşığı (1 yk muhallebiye, 1 yk tepsiye)' },
      { name: 'Pudra Şekeri (tabanı yakmak için)', amount: '3 yemek kaşığı' },
      { name: 'Şekerli Vanilin', amount: '1 paket' },
      { name: 'Toz Tarçın', amount: 'Servis için üzerine' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Muhallebi için soğuk süt, toz şeker, pirinç unu ve nişastayı tencereye alıp ocağı açmadan önce pürüzsüz olana kadar çırpın.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Tencereyi orta ateşe alın ve sürekli karıştırarak göz göz kaynayıp koyulaşana dek yaklaşık 10 dakika pişirin. Ocaktan almadan 1 yemek kaşığı tereyağı ve vanilini katıp karıştırın; ardından mikserle 3 dakika çırpın ki sakız gibi uzayan bir kıvam alsın.', timerMinutes: 13 },
      { stepNumber: 3, text: 'Düz tabanlı alüminyum veya kalın tabanlı bir tepsiyi/tavayı kalan 1 yemek kaşığı tereyağıyla her yerini yağlayın ve tabanına 3 yemek kaşığı pudra şekerini süzgeçle eşitçe eleyin.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Hazırladığınız muhallebiden 2 kepçe alıp pudra şekerinin üzerine ince bir tabaka halinde yayın. Tepsiyi doğrudan ocak üzerine koyup çevire çevire 5-6 dakika şeker karamelize olup koyu kahverengi olana dek yakın (mutlaka başından ayrılmayın).', timerMinutes: 6 },
      { stepNumber: 5, text: 'Taban yanıp hafif dumanı çıkınca kalan muhallebinin tamamını dikkatlice üzerine döküp yayın ve 2 dakika daha kısık ateşte tutup ocaktan alın.', timerMinutes: 3 },
      { stepNumber: 6, text: 'Tepsiyi soğuk su dolu başka bir tepsinin içine oturtup oda sıcaklığına getirin, ardından buzdolabında en az 4 saat soğutun. Uzun şeritler kesip spatula ile yanık kısmı dışa gelecek şekilde rulo sararak tarçınla servis yapın.', timerMinutes: 20 }
    ],
    tips: [
      'Muhallebiyi pişirdikten sonra mikserle 3-4 dakika çırpmak tatlıya hakiki pastane kazandibisi esnekliği verir.',
      'Tepsiyi ocağın üzerinde sürekli döndürerek yakarsanız her yeri eşit karamelize olur.',
      'Tabanın dağılmaması için buzdolabında tamamen soğumasını sabırla bekleyin.'
    ],
    tags: ['Osmanlı', 'Sütlü Tatlı', 'Klasik'],
    imageUrl: '/recipes/d-5.jpg'
  },
  {
    id: 'd-6',
    title: 'Islak Kek',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Modern Türk',
    description: 'Puf puf kabarmış yoğun kakaolu sünger kekin sıcakken kesilip sütle, bitter çikolata ve kakao ile hazırlanmış parlak sıcak çikolata sosunu sünger gibi içine çektiği, çatal dokununca dağılan efsane brownie tadında ıslak kek.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 30,
    servings: 8,
    difficulty: 'Kolay',
    nutrition: { calories: 345, protein: 6, carbs: 44, fat: 16, fiber: 2.5 },
    ingredients: [
      { name: 'Yumurta (oda sıcaklığında)', amount: '3 adet' },
      { name: 'Toz Şeker', amount: '1 su bardağı (keke) + yarım sb (sosa)' },
      { name: 'Süt', amount: '1 su bardağı (keke) + 1.5 su bardağı (sosa)' },
      { name: 'Sıvı Yağ', amount: '1 su bardağı (keke) + yarım çay bardağı (sosa)' },
      { name: 'Koyu Kakao', amount: '3 yemek kaşığı (keke) + 2 yemek kaşığı (sosa)' },
      { name: 'Buğday Unu', amount: '1.5 su bardağı (elenmiş)' },
      { name: 'Kabartma Tozu & Vanilin', amount: '1\'er paket' },
      { name: 'Bitter Çikolata', amount: '60g (sıcak sosa eritmek için)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yumurtaları ve 1 su bardağı toz şekeri derin kapta mikserle rengi bembeyaz olup köpük köpük krema kıvamı alana dek 5 dakika çırpın.', timerMinutes: 5 },
      { stepNumber: 2, text: '1 su bardağı süt ve 1 su bardağı sıvı yağı ekleyip kısa süre karıştırın. Elenmiş un, 3 yemek kaşığı kakao, kabartma tozu ve vanilini ekleyip spatulayla söndürmeden alttan üste karıştırın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Yağlanmış orta boy dikdörtgen borcama harcı döküp önceden ısıtılmış 180°C fırında kürdan temiz çıkana dek yaklaşık 28-30 dakika pişirin.', timerMinutes: 30 },
      { stepNumber: 4, text: 'Kek pişerken sos için sos tenceresinde 1.5 su bardağı süt, yarım su bardağı toz şeker, yarım çay bardağı sıvı yağ ve 2 yemek kaşığı kakaoyu çırparak kaynamaya bırakın. Kaynadıktan 2 dakika sonra ocaktan alıp içine 60g bitter çikolata ekleyip eritin.', timerMinutes: 6 },
      { stepNumber: 5, text: 'Fırından çıkan keki 5 dakika ilk sıcağının çıkması için bekletin, ardından kare dilimler halinde kesin ve kürdanla her dilime birkaç delik açın.', timerMinutes: 5 },
      { stepNumber: 6, text: 'Ilık-sıcak sosu kepçe yardımıyla dilimlerin her yerine ve kesik aralarına yavaş yavaş dökün. Sosunu tamamen çekmesi için 1 saat dinlendirip Hindistan cevizi veya Antep fıstığıyla servis yapın.', timerMinutes: 15 }
    ],
    tips: [
      'Keki kesip sosu öyle dökerseniz sos tabana kadar her dilimin içine eşit şekilde işler.',
      'Sos içine atılan bitter çikolata hem parlak ganaj görünümü hem de yoğun çikolata tadı verir.',
      'Çırpma sosunda çiğ yumurta bırakmak yerine tencerede pişirilen sos çok daha güvenli ve lezzetli olur.'
    ],
    tags: ['Çikolatalı', 'Kek', 'Çay Saati'],
    imageUrl: '/recipes/d-6.jpg'
  },
  {
    id: 'd-7',
    title: 'Tiramisu',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / İtalyan',
    description: 'Sert espresso kahveyle ıslatılmış savoiardi kedi dili bisküvilerinin mascarpone peynirli ve pastörize yumurta sarılı ipeksi zabaglone kremayla kat kat buluştuğu, bol kakao serpilmiş gerçek İtalyan Tiramisu.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 10,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 350, protein: 7, carbs: 34, fat: 21, fiber: 1 },
    ingredients: [
      { name: 'Kedi Dili (Savoiardi) Bisküvi', amount: '1 paket (200g, 24 adet)' },
      { name: 'Mascarpone Peyniri (veya tuzsuz labne)', amount: '400g (suyu süzülmüş)' },
      { name: 'Yumurta Sarısı', amount: '4 adet (benmari usulü pastörize edilecek)' },
      { name: 'Toz Şeker', amount: 'Yarım su bardağı (100g)' },
      { name: 'Sıvı Krema (soğuk)', amount: '1 su bardağı (200ml)' },
      { name: 'Taze Demlenmiş Espresso veya Sert Granül Kahve', amount: '1.5 su bardağı (soğutulmuş)' },
      { name: 'Koyu Kakao', amount: '2 yemek kaşığı (üzerine elemek için)' },
      { name: 'Vanilya Özütü', amount: '1 çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Benmari usulü için kaynayan su dolu tencerenin üzerine ısıya dayanıklı bir cam kase oturtun (tabanı suya değmesin). Kasede 4 yumurta sarısı ve toz şekeri çırpma teliyle sürekli çırparak şeker eriyip açık sarı koyu krema kıvamına gelene dek 6-7 dakika pişirin, ardından oda sıcaklığına soğutun.', timerMinutes: 8 },
      { stepNumber: 2, text: 'Soğuyan yumurtalı kremaya mascarpone peynirini ve vanilyayı ekleyip mikserle pürüzsüz olana kadar düşük devirde çırpın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Ayrı bir kapta soğuk sıvı kremayı katılaşıp tepe oluşturana dek mikserle çırpın ve spatulayla söndürmeden mascarpone karışımına alttan üste yedirin.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Kedi dili bisküvilerini soğumuş kahveye tek tek sadece 1-2 saniye batırıp çıkarın (fazla bekletirseniz dağılır) ve kare bir servis kabının tabanına sıkıca dizin.', timerMinutes: 4 },
      { stepNumber: 5, text: 'Bisküvilerin üzerine kremanın yarısını eşit yayın; ardından ikinci kat kahveli kedi dili dizip kalan kremayla üzerini spatula ile düzleyin.', timerMinutes: 4 },
      { stepNumber: 6, text: 'Tiramisunun lezzetinin oturması ve kremanın kesilebilir kıvam alması için buzdolabında en az 6 saat (tercihen 1 gece) dinlendirin. Servis etmeden hemen önce üzerine bol kakao eleyin.', timerMinutes: 15 }
    ],
    tips: [
      'Kakaoyu mutlaka servis etmeden hemen önce eleyin; buzdolabında uzun süre bekleyen kakao nemlenip kararır.',
      'Yumurta sarılarını benmari usulü pişirmek hem çiğ yumurta riskini ortadan kaldırır hem de kremanın çok daha kadifemsi ve kalıcı olmasını sağlar.',
      'Labne kullanacaksanız süzgeçte 1 saat bekleterek fazla suyunu süzün ki krema sulanmasın.'
    ],
    tags: ['İtalyan', 'Kahveli', 'Soğuk Tatlı'],
    imageUrl: '/recipes/d-7.jpg'
  },
  {
    id: 'd-8',
    title: 'Şekerpare',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Tereyağı, irmik ve pudra şekeriyle yoğrulup üzerine çiğ fındık batırılarak altın sarısı pişirilen, fırından çıkar çıkmaz soğuk şerbeti içine sünger gibi çeken ağızda dağılan kıyır kıyır pastane usulü şekerpare.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 25,
    servings: 8,
    difficulty: 'Kolay',
    nutrition: { calories: 350, protein: 4.5, carbs: 56, fat: 12, fiber: 1.5 },
    ingredients: [
      { name: 'Oda Sıcaklığında Tereyağı', amount: '125g' },
      { name: 'Sıvı Yağ', amount: 'Yarım çay bardağı (50ml)' },
      { name: 'Pudra Şekeri', amount: 'Yarım su bardağı' },
      { name: 'İrmik', amount: '3 yemek kaşığı' },
      { name: 'Yumurta', amount: '2 adet (1 tam + 1 beyaz hamura, 1 sarısı üzerine)' },
      { name: 'Buğday Unu', amount: '2.5 - 3 su bardağı (kontrollü)' },
      { name: 'Kabartma Tozu & Vanilin', amount: '1\'er paket' },
      { name: 'Çiğ Fındık İçi', amount: '20-24 adet bütün' },
      { name: 'Toz Şeker & Su (şerbet için)', amount: '2.5 su bardağı şeker, 3 su bardağı su, 4 damla limon' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Önce şerbeti hazırlayın: şeker ve suyu tencereye alıp kaynattıktan sonra kısık ateşte 12 dakika pişirin; limon suyunu ekleyip 2 dakika daha kaynatın ve tamamen soğumaya bırakın.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Derin kasede yumuşak tereyağı, sıvı yağ, pudra şekeri, irmik ve yumurtaları (1 sarıyı ayırarak) krema gibi olana dek elinizle karıştırın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Unun 2.5 bardağını, kabartma tozunu ve vanilini eleyerek ekleyin. Ele yapışmayan ama çok sert olmayan yumuşak bir hamur yoğurun (gerekirse yarım bardak unu azar azar ilave edin).', timerMinutes: 5 },
      { stepNumber: 4, text: 'Hamurdan ceviz büyüklüğünde parçalar koparıp oval veya yuvarlak şekil vererek yağlı kağıt serili veya hafif yağlanmış tepsiye aralıklı dizin. Üzerlerine ayırdığınız yumurta sarısını sürüp çatalla çizik atın ve ortalarına birer fındık batırın.', timerMinutes: 8 },
      { stepNumber: 5, text: 'Önceden ısıtılmış 180°C alt-üst ayarlı fırında üzerleri koyu altın sarısı kızarana dek 25-28 dakika pişirin.', timerMinutes: 27 },
      { stepNumber: 6, text: 'Fırından çıkan sıcak şekerpareleri 2 dakika ilk sıcağını attıktan sonra üzerlerine tamamen soğumuş şerbeti kepçeyle dökün. Şerbetini çekmesi için 2 saat dinlendirip servis yapın.', timerMinutes: 15 }
    ],
    tips: [
      'Hamurun içine mutlaka irmik ve pudra şekeri koymak tatlıya o kıyır kıyır ağızda dağılan dokuyu verir.',
      'Tatlı sıcak, şerbet ise mutlaka buz gibi soğuk olmalıdır; ikisi de sıcak olursa hamurlaşır.',
      'Üzerine fındık yerine soyulmuş çiğ badem koyarak da nefis bir görünüm elde edebilirsiniz.'
    ],
    tags: ['Şerbetli', 'Bayram', 'Klasik'],
    imageUrl: '/recipes/d-8.jpg'
  },
  {
    id: 'd-9',
    title: 'Şambali',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'İzmir / Sokak Lezzeti',
    description: 'Yağ ve yumurta kullanılmadan sadece irmik, yoğurt, şeker, karbonat ve pekmezli tepsi tabanıyla hazırlanan, üstü tuzsuz yer fıstıklarıyla süslenip şerbetlenen meşhur İzmir kemeraltı sokak tatlısı.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 40,
    servings: 10,
    difficulty: 'Kolay',
    nutrition: { calories: 340, protein: 6, carbs: 64, fat: 6, fiber: 2 },
    ingredients: [
      { name: 'Kalın veya Orta Boy İrmik', amount: '3 su bardağı (500g)' },
      { name: 'Yoğurt', amount: '1.5 su bardağı' },
      { name: 'Toz Şeker', amount: '1 su bardağı (hamura) + 3 su bardağı (şerbete)' },
      { name: 'Su', amount: '3 su bardağı (şerbete)' },
      { name: 'Karbonat', amount: '1 çay kaşığı silme (birkaç damla limonla aktifleştirilmiş)' },
      { name: 'Kabartma Tozu', amount: '1 tatlı kaşığı' },
      { name: 'Üzüm Pekmezi & Su', amount: '2 yemek kaşığı pekmez, 2 yemek kaşığı su (üzeri ve tabanı için)' },
      { name: 'Tuzsuz Yer Fıstığı veya Soyulmuş Badem', amount: '1 çay bardağı' },
      { name: 'Taze Limon Suyu', amount: '1 tatlı kaşığı (şerbet için)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Şerbet için 3 su bardağı şeker ve 3 su bardağı suyu kaynatıp kısık ateşte 15 dakika pişirin, limon suyunu ekleyip 2 dakika daha kaynattıktan sonra ılımaya bırakın.', timerMinutes: 17 },
      { stepNumber: 2, text: 'Geniş kasede yoğurt ve 1 su bardağı toz şekeri şeker eriyene dek çırpın. İrmiği, kabartma tozunu ve limon suyuyla köpürtülmüş karbonatı ekleyip kaşıkla yoğun bir harç elde edene kadar karıştırın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Harçtaki irmiğin şişmesi için üzerini kapatıp oda sıcaklığında 30 dakika dinlendirin.', timerMinutes: 30 },
      { stepNumber: 4, text: 'Orta boy dikdörtgen tepsiyi tereyağıyla yağlayıp tabanına 1 yemek kaşığı pekmez sürün. Dinlenen irmik harcını tepsiye yayıp ıslak elinizle üzerini düzeltin; kalan pekmez-su karışımını yüzeye fırçayla sürün.', timerMinutes: 5 },
      { stepNumber: 5, text: 'Hamuru bıçak sırtıyla dilim yerlerini hafifçe çizerek belirleyin ve her dilimin üzerine ikiye ayrılmış tuzsuz yer fıstıkları veya badem dizin.', timerMinutes: 4 },
      { stepNumber: 6, text: 'Önceden ısıtılmış 180°C fırında üzeri koyu nar rengi kızarana dek 38-42 dakika pişirin. Fırından çıkınca dilimleri tam kesin ve ılık şerbeti sıcak tatlının üzerine dökerek 3 saat dinlendirin.', timerMinutes: 40 }
    ],
    tips: [
      'Gerçek İzmir şambalisi hiç yağ ve un içermez; 30 dakika dinlendirmek irmiğin şişip tane tane kalmasını sağlar.',
      'Üzerine sürülen pekmezli su fırında harika karamelize bir kabuk oluşturur.',
      'Yanında arasına kaymak veya vanilyalı dondurma koyarak sokak lezzeti usulü ikram edebilirsiniz.'
    ],
    tags: ['İzmir', 'Şerbetli', 'Yağsız'],
    imageUrl: '/recipes/d-9.jpg'
  },
  {
    id: 'd-10',
    title: 'Sufle',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / Fransız',
    description: 'Bitter çikolata ve tereyağıyla hazırlanmış dış kabuğu kek gibi pişmiş ama kaşık batırdığınız anda içinden sıcak akışkan çikolata lavı akan 10 dakikalık Fransız klasiği çikolatalı sufle.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 9,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 380, protein: 7, carbs: 32, fat: 25, fiber: 3 },
    ingredients: [
      { name: 'Bitter Kuvertür Çikolata (%60-70)', amount: '160g' },
      { name: 'Tereyağı', amount: '100g (artı kapları yağlamak için 1 tatlı kaşığı)' },
      { name: 'Yumurta (oda sıcaklığında)', amount: '3 adet büyük' },
      { name: 'Toz Şeker', amount: 'Yarım su bardağı (90g)' },
      { name: 'Buğday Unu', amount: '3 yemek kaşığı silme' },
      { name: 'Kakao (kapları kaplamak için)', amount: '1 yemek kaşığı' },
      { name: 'Vanilya & Bir Çimdik Tuz', amount: '1 çk vanilya, 1 çimdik tuz' },
      { name: 'Pudra Şekeri & Vanilyalı Dondurma', amount: 'Servis için' }
    ],
    instructions: [
      { stepNumber: 1, text: '4 adet ısıya dayanıklı porsiyonluk sufle kabının (ramekin) içini tereyağıyla iyice yağlayıp taban ve kenarlarına kakao serpin ve fazlasını silkeleyin.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Bitter çikolata ve tereyağını benmari usulü veya kısık ateşte sürekli karıştırarak tamamen eriyip pürüzsüzleşene dek karıştırın, ardından ılınmaya bırakın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Ayrı bir kapta yumurtaları ve toz şekeri mikserle rengi açılıp hacmi iki katına çıkana dek 4 dakika yüksek devirde çırpın.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Ilımış erimiş çikolata karışımını ve vanilyayı yumurtalara ekleyip spatulayla nazikçe karıştırın; ardından un ve bir çimdik tuzu eleyerek söndürmeden alttan üste katlayın.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Harcı kaplara ağızlarından 1 parmak boşluk kalacak şekilde paylaştırın. Önceden ısıtılmış 200°C alt-üst (fansız) fırında kenarları sabitlenip ortası hafif sallanır halde kalana dek tam 9-10 dakika pişirin.', timerMinutes: 9 },
      { stepNumber: 6, text: 'Fırından çıkarır çıkarmaz sıcakken üzerine pudra şekeri eleyip yanında bir top vanilyalı dondurmayla hemen servis yapın.', timerMinutes: 1 }
    ],
    tips: [
      'Pişirme süresi en kritik noktadır: 9-10 dakika akışkan lav kıvamı verir; 13 dakikaya çıkarsa keke dönüşür.',
      'Fırını mutlaka önceden tam 200°C\'ye ısıtın ki kenarları hızla pişerken ortası akışkan kalsın.',
      'İsterseniz her kabın tam ortasına 1 kare ekstra bitter çikolata batırarak akışkanlığı garantileyebilirsiniz.'
    ],
    tags: ['Fransız', 'Çikolatalı', 'Sıcak Tatlı'],
    imageUrl: '/recipes/d-10.jpg'
  },
  {
    id: 'd-11',
    title: 'Krem Karamel',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / Fransız',
    description: 'Kalın kehribar rengi karamel tabanı üzerinde vanilya çubuğu aromalı yumurta ve sütten oluşan, benmari usulü fırınlandığı için gözeneksiz cam gibi pürüzsüz dokuya sahip zarif Fransız krem karamel.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 40,
    servings: 6,
    difficulty: 'Orta',
    nutrition: { calories: 230, protein: 6.5, carbs: 34, fat: 7.5, fiber: 0 },
    ingredients: [
      { name: 'Tam Yağlı Süt', amount: '2.5 su bardağı (500ml)' },
      { name: 'Yumurta', amount: '3 tam yumurta + 2 yumurta sarısı' },
      { name: 'Toz Şeker (kremaya)', amount: 'Yarım su bardağı (100g)' },
      { name: 'Toz Şeker (karamel için)', amount: '3/4 su bardağı (150g)' },
      { name: 'Su (karamel için)', amount: '3 yemek kaşığı' },
      { name: 'Vanilya Özütü veya Çubuk Vanilya', amount: '1 paket vanilin veya 1 çk özüt' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Karamel için kuru geniş tavaya 150g toz şeker ve 3 yemek kaşığı suyu koyun. Kaşık değdirmeden tavayı ara sıra sallayarak orta ateşte şeker eriyip koyu kehribar rengine dönene dek 6-7 dakika kaynatın.', timerMinutes: 7 },
      { stepNumber: 2, text: 'Hazırladığınız sıcak karameli hemen 6 adet porsiyonluk ısıya dayanıklı cam veya seramik kasenin tabanına paylaştırıp soğumaya bırakın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Sütü ve vanilyayı küçük tencerede kaynama noktasına gelene kadar ısıtıp ocaktan alın. Ayrı kapta yumurtalar ve 100g toz şekeri köpürtmeden nazikçe tel çırpıcıyla karıştırın.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Sıcak sütü yumurtalara bir yandan sürekli karıştırarak ince ip gibi ekleyin; ardından pürüzsüz ve gözeneksiz olması için karışımı ince tel süzgeçten geçirin ve üzerindeki köpükleri alın.', timerMinutes: 4 },
      { stepNumber: 5, text: 'Karışımı karamelli kaselere doldurun. Kaseleri derin bir fırın tepsisine koyup tepsinin içine kaselerin yarısına kadar sıcak su ekleyin (benmari).', timerMinutes: 3 },
      { stepNumber: 6, text: 'Önceden ısıtılmış 160°C fırında kenarları sabit ortası hafif jöle gibi titrer hale gelene dek 35-40 dakika pişirin. Oda sıcaklığına gelince buzdolabında en az 4 saat soğutup kenarlarını bıçakla sıyırarak tabağa ters çevirin.', timerMinutes: 38 }
    ],
    tips: [
      'Yumurtaları mikserle köpürterek çırparsanız fırında tatlının içi sünger gibi gözenekli olur; mutlaka tel çırpıcıyla nazikçe karıştırın.',
      'Düşük ısı (160°C) ve benmari suyu krem karamelin ipek gibi pürüzsüz kalmasını sağlar.',
      'En az 4-5 saat veya bir gece buzdolabında beklediğinde karameli kendini salıp sos gibi akar.'
    ],
    tags: ['Fransız', 'Sütlü Tatlı', 'Karamel'],
    imageUrl: '/recipes/d-11.jpg'
  },
  {
    id: 'd-12',
    title: 'Profiterol',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / Fransız-Türk',
    description: 'Pataşu (choux) hamurundan fırında balon gibi kabarmış hafif çıtır topların içi vanilyalı ipeksi pastacı kremasıyla doldurulup üzerine parlak sıcak bitter çikolata sosu dökülen klasik pastane profiterolü.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 35,
    servings: 8,
    difficulty: 'Orta',
    nutrition: { calories: 360, protein: 7, carbs: 40, fat: 19, fiber: 2 },
    ingredients: [
      { name: 'Su (hamur için)', amount: '1 su bardağı (200ml)' },
      { name: 'Tereyağı (hamur için)', amount: '100g' },
      { name: 'Buğday Unu (hamur için)', amount: '1 su bardağı (120g)' },
      { name: 'Yumurta (hamura)', amount: '4 adet küçük-orta (oda sıcaklığında)' },
      { name: 'Süt (pastacı kreması için)', amount: '2.5 su bardağı (500ml)' },
      { name: 'Toz Şeker & Un & Nişasta (kremaya)', amount: 'Yarım sb şeker, 2 yk un, 2 yk nişasta, 1 yumurta sarısı' },
      { name: 'Vanilin & Tereyağı (kremaya)', amount: '1 paket vanilin, 1 yk tereyağı' },
      { name: 'Sıvı Krema & Bitter Çikolata (ganaj sos için)', amount: '200ml sıvı krema, 180g bitter çikolata' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Krema için süt, şeker, un, nişasta ve yumurta sarısını tencerede koyulaşana dek pişirin; ocaktan alınca tereyağı ve vanilini katıp üzerini streçle temas ettirerek soğumaya bırakın.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Pataşu hamuru için tencerede 1 su bardağı su ve 100g tereyağını kaynatın. Unu ve bir çimdik tuzu tek seferde döküp kısık ateşte hamur tencereden ayrılıp topaklanana dek 3 dakika tahta kaşıkla ezerek pişirin ve 10 dakika ılıtın.', timerMinutes: 13 },
      { stepNumber: 3, text: 'Ilıyan hamura 4 yumurtayı tek tek kırın; her yumurtayı hamura tamamen yedirmeden bir sonrakini eklemeyin. Pürüzsüz, parlak ve sıkılabilir bir hamur elde edin.', timerMinutes: 6 },
      { stepNumber: 4, text: 'Yağlı kağıt serili tepsiye sıkma torbası veya iki kaşıkla ceviz büyüklüğünde aralıklı toplar dökün. 190°C fırında üzerleri kabarıp iyice kızarana dek 30-35 dakika pişirin (ilk 25 dk fırın kapağını asla açmayın!).', timerMinutes: 32 },
      { stepNumber: 5, text: 'Soğuyan profiterol toplarının altından veya yanından minik kesik açıp sıkma torbasıyla pastacı kremasını içlerine doldurun.', timerMinutes: 8 },
      { stepNumber: 6, text: 'Çikolata sosu için 200ml kremayı kaynama noktasına getirip ocaktan alın, 180g doğranmış bitter çikolatayı ekleyip pürüzsüzleşene dek karıştırın. Kremalı topları kule gibi dizip ılık çikolata sosunu üzerine dökerek servis edin.', timerMinutes: 5 }
    ],
    tips: [
      'Fırın pişme süresince kapağı açarsanız içindeki buhar kaçar ve profiterol topları söner; pişince fırını kapatıp kapağı aralık şekilde 5 dk içinde dinlendirin.',
      'Yumurtaları hamura mutlaka hamur el yakmayacak kadar ılıdıktan sonra ve tek tek ekleyin.',
      'Servis öncesi çikolata sosunu dökünce topların hafif çıtırlığıyla kreması muhteşem bir kontrast oluşturur.'
    ],
    tags: ['Pastane', 'Çikolatalı', 'Kremalı'],
    imageUrl: '/recipes/d-12.jpg'
  },
  {
    id: 'd-13',
    title: 'Trileçe',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Balkan & Türkiye',
    description: 'Sünger gibi kabarmış hafif pandispanya kekinin süt, krema ve süt tozu/şekerden oluşan üç sütlü soğuk sosu tamamen emip üzerine krema ve ev yapımı altın sarısı karamel sosla kaplandığı dillere destan trileçe.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 30,
    servings: 10,
    difficulty: 'Orta',
    nutrition: { calories: 295, protein: 7, carbs: 42, fat: 11, fiber: 0.5 },
    ingredients: [
      { name: 'Yumurta (akı ve sarısı ayrılmış, oda sıcaklığında)', amount: '5 adet' },
      { name: 'Toz Şeker (keke)', amount: '1 su bardağı' },
      { name: 'Buğday Unu (keke)', amount: '1.5 su bardağı (elenmiş)' },
      { name: 'Kabartma Tozu & Vanilin', amount: '1\'er paket' },
      { name: 'Tam Yağlı Süt (şerbeti için)', amount: '3.5 su bardağı (700ml)' },
      { name: 'Sıvı Krema (şerbete + üzerine)', amount: '1 paket (200ml şerbete) + 1 paket (üzeri/karamele)' },
      { name: 'Toz Şeker (süt şerbetine)', amount: '3 yemek kaşığı' },
      { name: 'Krem Şanti veya Çırpılmış Krema (ara katman)', amount: '1 su bardağı' },
      { name: 'Toz Şeker & Tereyağı (karamel sos için)', amount: '1 su bardağı şeker, 1 yk tereyağı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yumurta aklarını bir çimdik tuzla kar gibi bembeyaz köpük olana kadar çırpın. Ayrı kapta yumurta sarılarını 1 su bardağı toz şekerle krema kıvamına gelene dek çırpıp elenmiş un, kabartma tozu ve vanilini ekleyin.', timerMinutes: 8 },
      { stepNumber: 2, text: 'Yumurta aklarını sarılı karışıma spatulayla alttan üste köpüğünü söndürmeden 3 seferde yedirin. Yağlı kağıt serili büyük boy dikdörtgen borcama döküp 170°C fırında 28-30 dakika pişirin ve soğumaya bırakın.', timerMinutes: 30 },
      { stepNumber: 3, text: 'Üç süt sosu için soğuk süt, 1 paket (200ml) sıvı krema ve 3 yemek kaşığı şekeri şeker eriyene dek çırpın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Soğuyan kekin yağlı kağıdını çıkarıp keki ters çevirerek borcama geri koyun (alt yüzü sosu daha iyi emer), çatalla her yerine delikler açıp soğuk süt şerbetini üzerine eşitçe dökün.', timerMinutes: 4 },
      { stepNumber: 5, text: 'Sütü tamamen çeken kekin üzerine çırpılmış krem şantiyi (2 yemek kaşığını süsleme için ayırarak) pürüzsüz yayın ve buzdolabında 1 saat soğutun.', timerMinutes: 10 },
      { stepNumber: 6, text: 'Karamel sos için 1 su bardağı şekeri tavada karamelize edin; tereyağı ve 1 paket sıvı kremayı ekleyip pürüzsüz olana dek karıştırarak tamamen soğutun. Soğuk karameli kremanın üzerine yayıp ayırdığınız kremayla ince şeritler çekerek kürdanla ebru deseni verin.', timerMinutes: 12 }
    ],
    tips: [
      'Keki borcama ters çevirip alt tarafından süt şerbeti dökerseniz üst kabuğu engellemez ve şerbeti saniyeler içinde emer.',
      'Karamel sosu kremanın üzerine mutlaka tamamen soğuttuktan sonra dökün ki kremayı eritmesin.',
      'Buzdolabında bir gece beklediğinde kıvamı kusursuzlaşır.'
    ],
    tags: ['Balkan', 'Sütlü Tatlı', 'Karamel'],
    imageUrl: '/recipes/d-13.jpg'
  },
  {
    id: 'd-14',
    title: 'Kalburabastı',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Tereyağı, yoğurt, süt ve irmikle yoğrulup rende veya kalbur üzerinde şekil verilerek içine iri ceviz saklanan, kıtır dış kabuğunun içine buz gibi şerbeti çeken ağızda dağılan geleneksel kalburabastı.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 30,
    servings: 8,
    difficulty: 'Kolay',
    nutrition: { calories: 365, protein: 5, carbs: 54, fat: 14.5, fiber: 2 },
    ingredients: [
      { name: 'Oda Sıcaklığında Tereyağı', amount: '125g' },
      { name: 'Sıvı Yağ', amount: '1 çay bardağı' },
      { name: 'Yoğurt', amount: '1 yemek kaşığı' },
      { name: 'Süt', amount: '1 çay bardağı' },
      { name: 'İrmik', amount: '2 yemek kaşığı' },
      { name: 'Kabartma Tozu & Karbonat', amount: '1 paket kabartma tozu, yarım çk karbonat' },
      { name: 'Buğday Unu', amount: '3.5 - 4 su bardağı' },
      { name: 'İri Kırılmış Ceviz İçi', amount: '1 su bardağı' },
      { name: 'Toz Şeker & Su (şerbet için)', amount: '2.5 su bardağı şeker, 2.5 su bardağı su, 4 damla limon' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Şerbeti hazırlayın: şeker ve suyu tencerede kaynatıp kısık ateşte 12 dakika pişirin, limon suyunu ekleyip 2 dakika daha kaynatarak tamamen soğumaya bırakın.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Tereyağı, sıvı yağ, yoğurt, süt ve irmiği karıştırın. Kabartma tozu, karbonat ve azar azar elenmiş unu ekleyip kulak memesi kıvamında yumuşak bir hamur yoğurun.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Hamurdan ceviz büyüklüğünde parçalar koparıp rendenin kalın dişli veya nihale/silikon kalıp yüzeyinin üzerine elinizle bastırarak oval açın.', timerMinutes: 8 },
      { stepNumber: 4, text: 'Ortasına 1 tatlı kaşığı iri kırılmış ceviz içi koyup iki yan kenarını ortada birleştirerek sıkıca kapatın ve desenli yüzü üste gelecek şekilde tepsiye dizin.', timerMinutes: 8 },
      { stepNumber: 5, text: 'Önceden ısıtılmış 180°C alt-üst ayarlı fırında üzeri ve altı koyu altın sarısı kızarana dek 30 dakika pişirin.', timerMinutes: 30 },
      { stepNumber: 6, text: 'Fırından çıkan sıcak tatlıların üzerine 2 dakika sonra tamamen soğumuş şerbeti gezdirin. Şerbeti çekmesi için 2 saat dinlendirip toz Antep fıstığıyla servis yapın.', timerMinutes: 15 }
    ],
    tips: [
      'Şerbeti yoğun koyu kıvamda kaynatıp soğutursanız kalburabastı yumuşamaz ve günlerce kıyır kıyır kalır.',
      'Ceviz içini çok toz haline getirmeyin, dişe gelen iri parçalar harika olur.',
      'Rende dışında temiz plastik bir elek veya nihale kullanarak da geleneksel petek deseni verebilirsiniz.'
    ],
    tags: ['Bayram', 'Şerbetli', 'Cevizli'],
    imageUrl: '/recipes/d-14.jpg'
  },
  {
    id: 'd-15',
    title: 'Tahin Helvası',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Balıkçı Usulü / Türk',
    description: 'Fırın güveçlerinde süt, tereyağı ve limon suyuyla ezilip pürüzsüzleştirilen bol fıstıklı tahin helvasının ızgara altında üzeri fokurdayıp karamelize olduğu, özellikle balık sofralarının vazgeçilmez sıcak finali.',
    prepTimeMinutes: 8,
    cookTimeMinutes: 12,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 340, protein: 9, carbs: 32, fat: 20, fiber: 3 },
    ingredients: [
      { name: 'Sade veya Fıstıklı Tahin Helvası', amount: '350g' },
      { name: 'Süt', amount: 'Yarım çay bardağı (50ml)' },
      { name: 'Taze Limon Suyu', amount: '1 yemek kaşığı (şekerini dengeler)' },
      { name: 'Tereyağı', amount: '1 yemek kaşığı (güveçleri yağlamak ve üzeri için)' },
      { name: 'Boz Antep Fıstığı veya Ceviz İçi', amount: '3 yemek kaşığı iri kırılmış' },
      { name: 'Portakal Kabuğu Rendesi', amount: 'Yarım çay kaşığı (isteğe bağlı ferah aroma)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tahin helvasını derin kaseye ufalayın. İçine sütü, taze limon suyunu ve portakal kabuğu rendesini ekleyip çatalla veya el blenderıyla pürüzsüz macun kıvamına gelene dek ezin.', timerMinutes: 4 },
      { stepNumber: 2, text: 'İri kıyılmış Antep fıstığının yarısını helva karışımının içine katıp karıştırın.', timerMinutes: 1 },
      { stepNumber: 3, text: 'Küçük porsiyonluk toprak güveç kaplarını tereyağıyla hafifçe yağlayın ve helvayı güveçlere bastırarak paylaştırın; üzerlerini bıçakla düzleyin.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Her güvecin üzerine minik bir parça tereyağı ve kalan Antep fıstıklarını serpin.', timerMinutes: 1 },
      { stepNumber: 5, text: 'Önceden 220°C\'ye ısıtılmış fırının en üst rafında (ızgara konumunda) üzeri köpüklenip altın kahverengi kızarana dek 10-12 dakika fırınlayın ve bekletmeden sıcak servis yapın.', timerMinutes: 11 }
    ],
    tips: [
      'Helvayı ezerken eklenen 1 yemek kaşığı limon suyu tatlılığı kırar ve balık sonrası mideyi rahatlatır.',
      'Üzerinin yanmaması için fırının ızgarasında son 3 dakika gözünüzü ayırmayın.',
      'İçine ekleyeceğiniz 2 yemek kaşığı krema helvanın çok daha yumuşak olmasını sağlar.'
    ],
    tags: ['Balıkçı Usulü', 'Tahinli', 'Sıcak Tatlı'],
    imageUrl: '/recipes/d-15.jpg'
  },
  {
    id: 'd-16',
    title: 'San Sebastian Cheesecake',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / İspanyol',
    description: 'Bisküvi tabanı olmayan, yüksek sıcaklıkta dışı karamelize olup koyu kahverengiye dönen, ortası ise akışkan ipeksi peynir kreması kıvamında kalan Bask bölgesinin dünyaca ünlü yanık cheesecake\'i.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 30,
    servings: 8,
    difficulty: 'Orta',
    nutrition: { calories: 410, protein: 8, carbs: 26, fat: 31, fiber: 0 },
    ingredients: [
      { name: 'Taze Krem Peynir (Pınar Beyaz veya Mascarpone, oda sıcaklığında)', amount: '600g' },
      { name: 'Sıvı Krema (soğuk değil oda sıcaklığında)', amount: '400ml (2 paket)' },
      { name: 'Yumurta (oda sıcaklığında)', amount: '4 adet büyük' },
      { name: 'Toz Şeker', amount: '1.5 su bardağı (250g)' },
      { name: 'Buğday Unu (veya mısır nişastası)', amount: '2 yemek kaşığı tepeleme' },
      { name: 'Vanilya Özütü veya Vanilin', amount: '1 tatlı kaşığı' },
      { name: 'Bitter Çikolata Sosu', amount: 'Servis için yanında (isteğe bağlı)' }
    ],
    instructions: [
      { stepNumber: 1, text: '22 cm kelepçeli kalıbın tabanını ve kenarlarını iki kat buruşturulup düzeltilmiş yağlı kağıtla kenarlardan 3-4 cm taşacak şekilde kaplayın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Oda sıcaklığındaki krem peynir ve toz şekeri geniş kapta mikserle düşük-orta devirde şeker eriyip pürüzsüz krema olana dek 3 dakika çırpın (hava kabarcığı sokmamak için aşırı çırpmayın).', timerMinutes: 3 },
      { stepNumber: 3, text: 'Yumurtaları teker teker ekleyip her birini sadece karışana kadar çırpın; ardından sıvı kremayı ve vanilyayı ekleyin.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Unu eleyerek karışıma ilave edin ve topak kalmayana kadar 30 saniye karıştırıp harcı kelepçeli kalıba dökün (kalıbı tezgaha 2 kez hafifçe vurup büyük kabarcıkları patlatın).', timerMinutes: 3 },
      { stepNumber: 5, text: 'Önceden iyice ısıtılmış 230°C üst-alt (tercihen fanlı) fırında üzeri koyu yanık karamel rengini alana ve kalıbı salladığınızda ortası jöle gibi hafif sallanır halde kalana dek 25-28 dakika pişirin.', timerMinutes: 27 },
      { stepNumber: 6, text: 'Fırından çıkarıp oda sıcaklığında 2 saat soğutun, ardından kalıbıyla birlikte buzdolabında en az 6 saat dinlendirin. Dilimleyip üzerine sıcak akışkan çikolata sosu gezdirerek servis yapın.', timerMinutes: 15 }
    ],
    tips: [
      'Tüm malzemeler (peynir, krema, yumurta) mutlaka oda sıcaklığında olmalıdır; soğuk peynir topaklanır.',
      'Fırından çıkardığınızda ortası mutlaka jöle gibi sallanıyor olmalı; soğudukça tam kıvamına oturacaktır.',
      'Dilimlerken bıçağı sıcak suya batırıp silerseniz her dilim jilet gibi pürüzsüz çıkar.'
    ],
    tags: ['İspanyol', 'Cheesecake', 'Kremalı'],
    imageUrl: '/recipes/d-16.jpg'
  },
  {
    id: 'd-17',
    title: 'Kadayıf Sarma',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Gaziantep Mutfağı',
    description: 'İnce uzun serilmiş taze tel kadayıfın arasına bol boz Antep fıstığı veya ceviz yerleştirilip sıkıca rulo sarılarak tereyağında nar gibi fırınlandığı ve şerbetle buluştuğu çıtır çıtır Antep burma kadayıfı.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 35,
    servings: 8,
    difficulty: 'Zor',
    nutrition: { calories: 430, protein: 8, carbs: 52, fat: 22, fiber: 3 },
    ingredients: [
      { name: 'Taze Uzun Tel Kadayıf', amount: '500g (kırılmamış uzun lifli)' },
      { name: 'Boz Antep Fıstığı veya Ceviz İçi', amount: '250g iri çekilmiş' },
      { name: 'Tereyağı (sade yağ)', amount: '200g eritilmiş' },
      { name: 'Sıvı Yağ', amount: 'Yarım çay bardağı' },
      { name: 'Toz Şeker (şerbet için)', amount: '3 su bardağı' },
      { name: 'Su (şerbet için)', amount: '2.5 su bardağı' },
      { name: 'Limon Suyu', amount: '1 tatlı kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Şerbet için şeker ve suyu kaynatıp kısık ateşte 15 dakika koyulaşana dek pişirin; limon suyunu ekleyip 2 dakika daha kaynatarak tamamen soğumaya bırakın.', timerMinutes: 17 },
      { stepNumber: 2, text: 'Tezgaha uzun bir tutam tel kadayıfı yaklaşık 10 cm genişliğinde şerit halinde serin (teller dağılmazsa avuç içiyle hafifçe bastırın).', timerMinutes: 8 },
      { stepNumber: 3, text: 'Şeridin bir ucuna bolca Antep fıstığı (veya ceviz) koyup kadayıfı sıkıca rulo halinde sarın ve yağlanmış fırın tepsisine sıkıca yan yana dizin.', timerMinutes: 15 },
      { stepNumber: 4, text: 'Eritilmiş sade yağ (köpüğü alınmış tereyağı) ve sıvı yağ karışımını kaşıkla tüm ruloların üzerine eşitçe döküp yağın kadayıfa işlemesini sağlayın.', timerMinutes: 4 },
      { stepNumber: 5, text: 'Önceden ısıtılmış 180°C alt-üst ayarlı fırında altı ve üzeri koyu altın sarısı çıtır olana dek 35-40 dakika pişirin.', timerMinutes: 38 },
      { stepNumber: 6, text: 'Fırından çıkan sıcak sarmaları 2 dakika bekletip üzerine tamamen soğumuş şerbeti gezdirin. 2 saat çekmesini bekleyip dilimleyerek Antep fıstığıyla servis yapın.', timerMinutes: 15 }
    ],
    tips: [
      'Kadayıfları çok sıkı sararsanız tepside açılmaz ve keserken dağılmaz.',
      'Kuru kadayıf kullanırsanız sararken kırılır; mutlaka günlük taze tel kadayıf alın.',
      'Sıcak kadayıfa soğuk şerbet dökmek günlerce çıtır kalmasının ana kuralıdır.'
    ],
    tags: ['Gaziantep', 'Şerbetli', 'Çıtır'],
    imageUrl: '/recipes/d-17.jpg'
  },
  {
    id: 'd-18',
    title: 'Ağlayan Kek',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Türk Mutfağı',
    description: 'Sütle ıslatılmış kakaolu yumuşacık kek tabanı, üzerinde kar gibi çırpılmış vanilyalı krem şanti katmanı ve en üste dökülen parlak akışkan çikolata sosuyla kaşığa doyamayacağınız üç katlı pasta tadında ağlayan kek.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 30,
    servings: 10,
    difficulty: 'Kolay',
    nutrition: { calories: 320, protein: 5.5, carbs: 42, fat: 14, fiber: 2 },
    ingredients: [
      { name: 'Yumurta', amount: '4 adet oda sıcaklığında' },
      { name: 'Toz Şeker', amount: '1 su bardağı' },
      { name: 'Süt (keke + ıslatmaya)', amount: '3 yemek kaşığı (keke) + 1.5 su bardağı (ıslatmaya)' },
      { name: 'Sıvı Yağ', amount: '3 yemek kaşığı' },
      { name: 'Koyu Kakao', amount: '3 yemek kaşığı' },
      { name: 'Buğday Unu', amount: '1 su bardağı (elenmiş)' },
      { name: 'Kabartma Tozu & Vanilin', amount: '1\'er paket' },
      { name: 'Krem Şanti + Soğuk Süt', amount: '2 poşet krem şanti, 1.5 su bardağı buz gibi süt' },
      { name: 'Çikolata Sosu (kremalı ev yapımı)', amount: '200ml sıvı krema, 150g bitter-sütlü çikolata' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yumurtalar ve toz şekeri mikserle rengi beyazlaşıp köpük köpük olana dek 5 dakika çırpın. 3 yk süt ve 3 yk sıvı yağı katın.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Un, kakao, kabartma tozu ve vanilini eleyerek ekleyin ve spatulayla karıştırın. Yağlanmış büyük boy dikdörtgen borcamda 175°C fırında 25-28 dakika pişirin.', timerMinutes: 28 },
      { stepNumber: 3, text: 'Fırından çıkan kek ılıyınca kürdanla delikler açıp 1.5 su bardağı soğuk sütü üzerine kaşıkla gezdirin ve tamamen soğumasını bekleyin.', timerMinutes: 15 },
      { stepNumber: 4, text: 'Krem şantiyi buz gibi sütle katılaşana kadar çırpıp soğuyan kekin üzerine spatula ile pürüzsüz yayın ve buzdolabında 30 dakika dinlendirin.', timerMinutes: 30 },
      { stepNumber: 5, text: 'Sıvı kremayı ısıtıp doğranmış çikolataları içinde eritin ve oda sıcaklığına tamamen soğutun. Soğuk çikolata sosunu kremanın üzerine döküp düzleyin; en az 2 saat soğutarak servis yapın.', timerMinutes: 10 }
    ],
    tips: [
      'Çikolata sosunu asla sıcak dökmeyin; alttaki krem şanti katmanını eritir ve katlar birbirine karışır.',
      'Keki ıslattığınız süt içine 1 tatlı kaşığı granül kahve eklerseniz kekin çikolata tadı çok daha belirginleşir.',
      'Buzdolabında 1 gece dinlendirilince lezzeti tam oturur.'
    ],
    tags: ['Çikolatalı', 'Pasta', 'Çay Saati'],
    imageUrl: '/recipes/d-18.jpg'
  },
  {
    id: 'd-19',
    title: 'Keşkül',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Osmanlı Saray Mutfağı',
    description: 'Toz badem, Hindistan cevizi, pirinç unu ve yumurta sarısıyla ağır ateşte pişirilen kadifemsi beyaz saray muhallebisi; üzerinde kavrulmuş file badem ve boz Antep fıstığıyla hafif ve asil bir tatlı.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 18,
    servings: 6,
    difficulty: 'Orta',
    nutrition: { calories: 235, protein: 6.5, carbs: 30, fat: 10, fiber: 1.5 },
    ingredients: [
      { name: 'Tam Yağlı Süt', amount: '1 litre' },
      { name: 'Toz Çiğ Badem (badem unu)', amount: '1 çay bardağı (70g)' },
      { name: 'Hindistan Cevizi Rendesi', amount: '3 yemek kaşığı' },
      { name: 'Toz Şeker', amount: '1 su bardağı (180g)' },
      { name: 'Mısır Nişastası & Pirinç Unu', amount: '2 yk nişasta, 2 yk pirinç unu' },
      { name: 'Yumurta Sarısı', amount: '1 adet' },
      { name: 'Vanilin', amount: '1 paket' },
      { name: 'Kavrulmuş File Badem & Toz Antep Fıstığı', amount: 'Servis için üzerine' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tencereye soğuk sütü, toz şekeri, toz bademi, Hindistan cevizini, pirinç ununu, nişastayı ve yumurta sarısını alıp ocağı açmadan önce çırpma teliyle pürüzsüz karıştırın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Tencereyi orta ateşe alın ve dibi tutmaması için sürekli karıştırarak muhallebi göz göz kaynayıp koyulaşana dek yaklaşık 12-15 dakika pişirin.', timerMinutes: 14 },
      { stepNumber: 3, text: 'Kıvam alınca vanilini ekleyip 2 dakika daha kısık ateşte fokurdatın ve ocaktan alın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Porsiyonluk cam veya seramik kaselere paylaştırıp oda sıcaklığına getirin, ardından buzdolabında en az 3 saat soğutun.', timerMinutes: 15 },
      { stepNumber: 5, text: 'Kuru tavada hafifçe kavurduğunuz file badem ve toz Antep fıstığıyla süsleyerek soğuk servis yapın.', timerMinutes: 3 }
    ],
    tips: [
      'Gerçek keşkül dokusu için hazır badem unu yerine kabuğu soyulmuş çiğ bademi rondoda ince çekerek kullanmak nefis aroma verir.',
      'Yumurta sarısı tatlıya hem hafif krem rengi hem de zengin bir bağlayıcılık kazandırır.',
      'Çok katı olmamasına dikkat edin; soğudukça bir miktar daha koyulaşacaktır.'
    ],
    tags: ['Osmanlı', 'Bademli', 'Sütlü Tatlı'],
    imageUrl: '/recipes/d-19.jpg'
  },
  {
    id: 'd-20',
    title: 'Tulumba',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Tereyağlı pişirilmiş pataşu hamurunun yıldız uçlu torbadan soğuk yağa sıkılıp ağır ateşte dışı cam gibi çıtır içi boşluksuz kızartıldıktan sonra buz gibi yoğun şerbete atıldığı sokak klasiği tulumba tatlısı.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 25,
    servings: 8,
    difficulty: 'Orta',
    nutrition: { calories: 380, protein: 5.5, carbs: 58, fat: 14, fiber: 1.5 },
    ingredients: [
      { name: 'Su (hamur için)', amount: '2 su bardağı (400ml)' },
      { name: 'Tereyağı', amount: '50g (1.5 yemek kaşığı)' },
      { name: 'Toz Şeker & Tuz (hamura)', amount: '1 tatlı kaşığı şeker, 1 çimdik tuz' },
      { name: 'Buğday Unu', amount: '2.5 su bardağı' },
      { name: 'İrmik & Mısır Nişastası', amount: '2 yk irmik, 1 yk nişasta (ekstra çıtırlık için)' },
      { name: 'Yumurta', amount: '3 adet oda sıcaklığında' },
      { name: 'Sıvı Yağ (kızartmak için)', amount: '3 su bardağı' },
      { name: 'Toz Şeker & Su (şerbet için)', amount: '3 su bardağı şeker, 2.5 su bardağı su, yarım limon' }
    ],
    instructions: [
      { stepNumber: 1, text: 'En önce koyu şerbeti hazırlayın: şeker ve suyu tencerede kaynatıp kısık ateşte 18 dakika koyu bal kıvamına gelene dek pişirin, limon suyunu ekleyip tamamen buzdolabında soğutun.', timerMinutes: 20 },
      { stepNumber: 2, text: 'Tencerede 2 su bardağı su, tereyağı, 1 tatlı kaşığı şeker ve tuzu kaynatın. Unu ekleyip kısık ateşte hamur tencereye yapışmayana dek 4 dakika tahta kaşıkla ezerek pişirin ve tamamen soğumaya bırakın.', timerMinutes: 15 },
      { stepNumber: 3, text: 'Soğuyan hamura yumurtaları tek tek ekleyip her birini mikser veya elinizle iyice yedirin; ardından irmik ve nişastayı katıp pürüzsüz, sıkı bir hamur elde edin.', timerMinutes: 6 },
      { stepNumber: 4, text: 'Hamuru kalın yıldız uçlu sıkma torbasına alın. Geniş tenceredeki SOĞUK (oda sıcaklığındaki) sıvı yağın içine 4-5 cm uzunluğunda makasla keserek sıkın (yağı henüz açmayın!).', timerMinutes: 6 },
      { stepNumber: 5, text: 'Ocağı orta-kısık ateşe açın. Tulumbalar yağ ısındıkça yüzeye çıkacak ve ağır ağır kabaracaktır; ara sıra kevgirle çevirerek her yanı koyu altın rengi çıtır olana dek 12-14 dakika kızartın.', timerMinutes: 14 },
      { stepNumber: 6, text: 'Kızaran sıcak tulumbaları yağdan kevgirle alıp doğrudan buz gibi soğuk şerbete atın; şerbette 2 dakika bekletip kevgirle servis tabağına çıkarın (ikinci parti için yağı tekrar soğutun).', timerMinutes: 3 }
    ],
    tips: [
      'Tulumbaların içinin hamur kalmaması ve dışının cam gibi çıtır olması için mutlaka SOĞUK yağa sıkılıp kısık ateşte yavaş yavaş kızartılmalıdır.',
      'Hamurdaki irmik ve nişasta tatlının ertesi gün bile yumuşamamasını sağlar.',
      'Şerbet mutlaka koyu kıvamlı ve buz gibi soğuk olmalıdır.'
    ],
    tags: ['Sokak Lezzeti', 'Çıtır', 'Şerbetli'],
    imageUrl: '/recipes/d-20.jpg'
  },
  {
    id: 'd-21',
    title: 'İncir Uyutması',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege / Anadolu',
    description: 'Hiç şeker, nişasta veya un eklenmeden sadece kuru incir ve sütün doğal mayalanmasıyla kıvam alan, tarçın ve cevizle taçlandırılan mucizevi hafif ve sağlıklı geleneksel Ege tatlısı.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 5,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 185, protein: 6, carbs: 30, fat: 5, fiber: 4 },
    ingredients: [
      { name: 'Yumuşak Kuru İncir', amount: '10-12 adet (yaklaşık 200g)' },
      { name: 'Tam Yağlı Süt', amount: '3 su bardağı (600ml)' },
      { name: 'Ceviz İçi', amount: 'Yarım su bardağı iri kırılmış' },
      { name: 'Toz Tarçın', amount: '1 çay kaşığı (servis için)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kuru incirleri saplarından ayırıp ılık suda 15 dakika yumuşamaları için bekletin; ardından süzüp küçük küpler halinde doğrayın.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Sütü tencerede yoğurt mayalama sıcaklığına (parmağınızı yakmayacak 42-45°C sıcaklığa) kadar ısıtın; kaynatmayın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Doğranmış incirlerin üzerine ılık sütten yarım su bardağı ekleyip el blenderıyla tamamen pürüzsüz olana kadar çekin.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Kalan ılık sütü incir püresine ekleyip karıştırın ve hemen porsiyonluk cam kaselere paylaştırın.', timerMinutes: 2 },
      { stepNumber: 5, text: 'Kaselerin üzerini bir tepsi veya kapakla kapatıp kalın bir mutfak bezine sararak oda sıcaklığında mayalanması ("uyuması") için 2.5 - 3 saat hiç kıpırdatmadan bekletin. Kıvam alınca buzdolabında soğutup ceviz ve tarçınla servis yapın.', timerMinutes: 30 }
    ],
    tips: [
      'Süt çok sıcak olursa kesilir, çok soğuk olursa mayalanmaz; parmağınızı içine soktuğunuzda 7 saniye dayanabileceğiniz yoğurt sıcaklığı en idealidir.',
      'İncirlerin doğal şekeri sayesinde ekstra şeker kullanmaya hiç gerek kalmaz.',
      'Kapağını açıp buzdolabına aldıktan sonra 2 saat daha dinlendirirseniz kıvamı iyice oturur.'
    ],
    tags: ['Şekersiz', 'Ege', 'Sağlıklı'],
    imageUrl: '/recipes/d-21.jpg'
  },
  {
    id: 'd-22',
    title: 'Supangle',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Klasik Pastane',
    description: 'Bitter çikolata, kakao, yumurta sarısı ve tereyağıyla pişirilip soğutulurken içine buzlu su katılarak pastane usulü o eşsiz ipeksi ve parlak dokuyu yakalayan, altında kek parçaları saklı klasik çikolatalı supangle.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 15,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 295, protein: 6.5, carbs: 38, fat: 13.5, fiber: 2.5 },
    ingredients: [
      { name: 'Tam Yağlı Süt', amount: '1 litre' },
      { name: 'Bitter Çikolata', amount: '100g doğranmış' },
      { name: 'Koyu Kakao', amount: '3 yemek kaşığı' },
      { name: 'Buğday Unu', amount: '3 yemek kaşığı' },
      { name: 'Mısır Nişastası', amount: '1 yemek kaşığı' },
      { name: 'Toz Şeker', amount: '1 su bardağı (180g)' },
      { name: 'Yumurta Sarısı', amount: '1 adet' },
      { name: 'Tereyağı', amount: '1 yemek kaşığı' },
      { name: 'Buzlu Soğuk Su', amount: 'Yarım su bardağı (100ml, ocaktan alınca katılacak)' },
      { name: 'Kakaolu Kek Dilimleri & Antep Fıstığı', amount: 'Kaselerin tabanı ve üzeri için' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tencereye soğuk süt, toz şeker, un, nişasta, kakao ve yumurta sarısını alıp ocağı açmadan önce tel çırpıcıyla pürüzsüzleşene dek çırpın.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Orta ateşte sürekli karıştırarak göz göz kaynayıp koyulaşana kadar yaklaşık 12 dakika pişirin.', timerMinutes: 12 },
      { stepNumber: 3, text: 'Ocaktan alır almaz doğranmış bitter çikolatayı ve 1 yemek kaşığı tereyağını ekleyip çikolata tamamen eriyene dek karıştırın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Supangle oda sıcaklığına hafif ılındığında içine yarım su bardağı buzlu soğuk suyu ekleyip mikserle 3 dakika çırparak o ünlü parlak ve ipeksi pastane kıvamını yakalayın.', timerMinutes: 5 },
      { stepNumber: 5, text: 'Kaselerin tabanına birer dilim ufalanmış kakaolu kek yerleştirip üzerine supangleyi dökün. Buzdolabında en az 3 saat soğutup toz Antep fıstığıyla servis yapın.', timerMinutes: 10 }
    ],
    tips: [
      'Ocaktan aldıktan sonra eklenen buzlu su supanglenin üzerinde kabuk bağlamasını engeller ve pastanedeki o kaygan ipeksi dokuyu verir.',
      'Bitter çikolata oranı yüksek (%60-70) çikolata kullanmak lezzetini ikiye katlar.',
      'Kase dibine artmış kek parçaları koymak geleneksel pastane usulüdür.'
    ],
    tags: ['Çikolatalı', 'Pastane', 'Sütlü Tatlı'],
    imageUrl: '/recipes/d-22.jpg'
  },
  {
    id: 'd-23',
    title: 'Mozaik Pasta',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Fırın çalıştırmadan 15 dakikada hazırlanan, petibör bisküvi kırıklarının tereyağlı bitter çikolata ve kakao sosuyla ceviz-fındık eşliğinde harmanlanıp buzlukta dondurulduğu çocukluğumuzun en sevilen mozaik pastası.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 5,
    servings: 8,
    difficulty: 'Kolay',
    nutrition: { calories: 270, protein: 4.5, carbs: 36, fat: 12, fiber: 2 },
    ingredients: [
      { name: 'Petibör Bisküvi', amount: '2 paket (yaklaşık 350g)' },
      { name: 'Tereyağı', amount: '100g eritilmiş' },
      { name: 'Süt', amount: '1 su bardağı' },
      { name: 'Koyu Kakao', amount: '3 yemek kaşığı' },
      { name: 'Toz veya Pudra Şekeri', amount: 'Yarım su bardağı' },
      { name: 'Bitter Çikolata', amount: '60g (sıcak tereyağında eritilmiş)' },
      { name: 'Ceviz veya Fındık İçi', amount: 'Yarım su bardağı iri kırılmış' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tereyağını küçük bir tencerede eritip ocaktan alın; içine doğranmış bitter çikolatayı ekleyip eritin.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Geniş karıştırma kabında süt, kakao ve şekeri pürüzsüz çırpın, ardından ılınmış çikolatalı tereyağını ekleyip parlak bir sos elde edin.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Petibör bisküvileri çok ufalamadan elinizle iri parçalar halinde sosun üzerine kırın; ceviz içini de ilave edip bisküvileri ezmeden kaşıkla alttan üste nazikçe harmanlayın.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Tezgaha geniş bir streç film veya yağlı kağıt serin, harcı uzunlamasına ortasına döküp elinizle üçgen piramit veya rulo formu vererek sıkıca sarın.', timerMinutes: 4 },
      { stepNumber: 5, text: 'Derin dondurucuda en az 3 saat sertleşene dek bekletin. Dilimlemeden 10 dakika önce buzluktan çıkarıp üzerine Hindistan cevizi veya erimiş çikolata serperek servis yapın.', timerMinutes: 15 }
    ],
    tips: [
      'Bisküvileri çok küçük parçalarsanız mozaik deseni görünmez; mutlaka iri kırıklar bırakın.',
      'Harcı karıştırırken sos çok sıcak olmamalı, yoksa bisküviler hemen yumuşayıp dağılır.',
      'İçine doğranmış kuru kayısı veya portakal kabuğu rendesi eklerseniz aroması harika zenginleşir.'
    ],
    tags: ['Fırınsız', 'Pratik', 'Çikolatalı'],
    imageUrl: '/recipes/d-23.jpg'
  },
  {
    id: 'd-24',
    title: 'Kıbrıs Tatlısı',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Kıbrıs / Türk Mutfağı',
    description: 'Un kullanılmadan galeta unu, ceviz ve Hindistan ceviziyle yapılan nemli şerbetli kekin üzerinde vanilyalı muhallebi ve bol Hindistan cevizi katmanıyla Akdeniz\'in en hafif ve ferah şerbetli tatlısı.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 30,
    servings: 10,
    difficulty: 'Kolay',
    nutrition: { calories: 310, protein: 5.5, carbs: 44, fat: 12, fiber: 2.5 },
    ingredients: [
      { name: 'Yumurta', amount: '3 adet oda sıcaklığında' },
      { name: 'Toz Şeker (keke + şerbete)', amount: 'Yarım sb (keke) + 1.5 sb (şerbete)' },
      { name: 'Sıvı Yağ', amount: 'Yarım su bardağı' },
      { name: 'Galeta Unu', amount: '1 su bardağı (un yerine!)' },
      { name: 'Hindistan Cevizi Rendesi', amount: '1 su bardağı (keke) + 3 yk (üzerine)' },
      { name: 'İri Kırılmış Ceviz İçi', amount: '1 su bardağı' },
      { name: 'Kabartma Tozu', amount: '1 paket' },
      { name: 'Su (şerbete)', amount: '2 su bardağı, 3 damla limon' },
      { name: 'Süt & Mısır Nişastası & Krem Şanti (muhallebiye)', amount: '1L süt, 1 sb nişasta, yarım sb şeker, 1 poşet krem şanti' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Şerbet için 1.5 su bardağı şeker ve 2 su bardağı suyu kaynatıp kısık ateşte 12 dakika pişirin; limon damlatıp tamamen soğumaya bırakın.', timerMinutes: 14 },
      { stepNumber: 2, text: 'Kek için yumurta ve yarım su bardağı şekeri mikserle 4 dakika çırpın. Sıvı yağı, galeta ununu, Hindistan cevizini, kırılmış cevizi ve kabartma tozunu ekleyip karıştırın.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Yağlanmış orta boy dikdörtgen borcamda önceden ısıtılmış 175°C fırında üzeri kızarana dek 28-30 dakika pişirin. Sıcak keke soğumuş şerbeti döküp soğutun.', timerMinutes: 30 },
      { stepNumber: 4, text: 'Muhallebi için 1 litre süt, 1 su bardağı nişasta ve yarım su bardağı şekeri koyulaşana dek pişirip soğutun. Soğuyunca içine 1 poşet toz krem şanti ekleyip mikserle 3 dakika pürüzsüz çırpın.', timerMinutes: 12 },
      { stepNumber: 5, text: 'Kremayı şerbetini çekmiş kekin üzerine düzleyip bol Hindistan cevizi serpin; buzdolabında en az 3 saat dinlendirip kare dilimleyerek servis yapın.', timerMinutes: 10 }
    ],
    tips: [
      'Klasik kekten farklı olarak hiç beyaz un yerine galeta unu ve Hindistan cevizi kullanıldığı için şerbeti emdiğinde asla hamurlaşmaz.',
      'Muhallebi soğuduktan sonra toz krem şantiyi doğrudan ekleyip çırpmak inanılmaz ipeksi bir krema sağlar.',
      'Bir gece buzdolabında dinlenince bıçakla jilet gibi kesilir.'
    ],
    tags: ['Kıbrıs', 'Hindistan Cevizli', 'Şerbetli'],
    imageUrl: '/recipes/d-24.jpg'
  },
  {
    id: 'd-25',
    title: 'Magnolia',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / New York',
    description: 'Yumurta sarılı, vanilyalı ve taze çırpılmış kremalı ipeksi pastacı pudingi arasında ufalanmış tereyağlı burçak-bebek bisküvileri ve taze çilek-muz dilimlerinin kat kat dizildiği meşhur New York usulü kuplu tatlı.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 12,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 285, protein: 6, carbs: 36, fat: 13, fiber: 1.5 },
    ingredients: [
      { name: 'Tam Yağlı Süt', amount: '1 litre' },
      { name: 'Toz Şeker', amount: '3/4 su bardağı (150g)' },
      { name: 'Mısır Nişastası', amount: '3 yemek kaşığı tepeleme' },
      { name: 'Buğday Unu', amount: '2 yemek kaşığı' },
      { name: 'Yumurta Sarısı', amount: '1 adet' },
      { name: 'Sıvı Krema', amount: '1 paket (200ml)' },
      { name: 'Vanilya Özütü veya Vanilin', amount: '1 tatlı kaşığı' },
      { name: 'Tereyağlı Yulaflı veya Bebek Bisküvisi', amount: '1.5 paket (rondoda çekilmiş)' },
      { name: 'Taze Çilek & Muz', amount: '250g çilek, 2 muz (ince dilimlenmiş)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tencereye soğuk süt, toz şeker, mısır nişastası, un ve yumurta sarısını alıp ocağı açmadan önce topaksız kalana kadar tel çırpıcıyla çırpın.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Orta ateşte sürekli karıştırarak göz göz kaynayıp koyulaşana dek yaklaşık 10-12 dakika pişirin. Ocaktan alıp vanilyayı katın ve üzerini streçle temas ettirerek oda sıcaklığına soğutun.', timerMinutes: 15 },
      { stepNumber: 3, text: 'Soğuyan muhallebinin içine soğuk sıvı kremayı döküp mikserle 4 dakika pürüzsüz ve hacimli ipeksi bir kıvam alana dek çırpın.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Bisküvileri rondoda ince kum gibi çekin; çilekleri dikey, muzları halka ince dilimler halinde kesin.', timerMinutes: 5 },
      { stepNumber: 5, text: 'Şeffaf cam kupların tabanına 2 yemek kaşığı bisküvi kırıntısı koyup kenarlarına dikey çilek ve muz dilimlerini yapıştırın. Üzerine puding, tekrar bisküvi, meyve ve en üste puding doldurup buzdolabında 2 saat soğutarak servis yapın.', timerMinutes: 8 }
    ],
    tips: [
      'Sıvı kremayı mutlaka muhallebi tamamen soğuduktan sonra katıp çırpın; sıcakken eklerseniz kıvamı tutmaz ve sulanır.',
      'Üzerindeki bisküvi kırıntılarının çıtır kalması için en üst süsleme bisküvisini servis anında ekleyin.',
      'Yulaflı tereyağlı bisküvi magnolia\'ya en otantik tadı verir.'
    ],
    tags: ['Meyveli', 'Sütlü Tatlı', 'Kremalı'],
    imageUrl: '/recipes/d-25.jpg'
  },
  {
    id: 'd-26',
    title: 'Ayva Tatlısı',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Çekirdekleri ve kabuklarıyla birlikte karanfil, tarçın çubuğu ve şekerle kısık ateşte kendi doğal yakut kırmızısı rengini alana dek ağır ağır pişirilen, kaymak ve dövülmüş cevizle sunulan asil kış tatlısı.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 60,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 260, protein: 2, carbs: 58, fat: 3, fiber: 5 },
    ingredients: [
      { name: 'Ekmek Ayvası', amount: '3 adet büyük (soyulup ikiye bölünmüş, çekirdekleri ayrılmış)' },
      { name: 'Toz Şeker', amount: '1.5 su bardağı (her yarım ayvaya 2.5 yk)' },
      { name: 'Su', amount: '1.5 su bardağı' },
      { name: 'Karanfil & Çubuk Tarçın', amount: '5-6 karanfil, 1 çubuk tarçın' },
      { name: 'Hibiskus veya Kırmızı Vişne Suyu (isteğe bağlı)', amount: '3-4 yaprak hibiskus (doğal yakut rengi için)' },
      { name: 'Taze Limon Suyu', amount: 'Yarım limon (kararmasını önlemek için)' },
      { name: 'Manda Kaymağı & Ceviz/Antep Fıstığı', amount: 'Servis için üzeri' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Ayvaları soyup ortadan ikiye kesin, çekirdek yuvalarını oyun ama çekirdeklerini ve soyduğunuz kabukların bir kısmını asla atmayın (renk ve jöle kıvamı verecek). Kararmaması için limonlu suda bekletin.', timerMinutes: 8 },
      { stepNumber: 2, text: 'Geniş yayvan tencerenin tabanına ayva kabuklarını serin. Ayva çanaklarını oyuk kısımları üste bakacak şekilde kabukların üzerine yan yana dizin.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Tencereye ayırdığınız ayva çekirdeklerini, karanfilleri ve çubuk tarçını serpin. Her yarım ayvanın oyuğuna 2.5 yemek kaşığı toz şeker doldurun ve tencerenin kenarından 1.5 su bardağı su dökün.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Tencerenin kapağını kapatıp kaynadıktan sonra ocağı en kısık ayara getirin. Ayvalar tamamen yumuşayıp şerbet jöleleşerek ayvalar kıpkırmızı yakut rengine dönene dek yaklaşık 55-65 dakika pişirin.', timerMinutes: 60 },
      { stepNumber: 5, text: 'Dilerseniz son 10 dakikada 190°C fırında hafifçe üzerini karamelize edin. Tamamen soğuduktan sonra ortalarına manda kaymağı ve ceviz koyarak şerbetinden gezdirip servis yapın.', timerMinutes: 10 }
    ],
    tips: [
      'Hiç gıda boyası kullanmadan ayva çekirdekleri + kabukları + en kısık ateşte uzun süre pişirme yöntemi doğal yakut kırmızısını verir.',
      'Pişme sırasında ara sıra tenceredeki şerbetten kaşıkla ayvaların üzerine gezdirirseniz her yanı eşit renk alır.',
      'Kaymak yerine vanilyalı dondurma ile de harika uyum sağlar.'
    ],
    tags: ['Kış Tatlısı', 'Meyveli', 'Geleneksel'],
    imageUrl: '/recipes/d-26.jpg'
  },
  {
    id: 'd-27',
    title: 'Kabak Tatlısı',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Bir gece önceden şekerle bekletilip suyunu salmış bal kabağının hiç su eklemeden kendi nefis şerbetinde ağır ağır lokum gibi pişirildiği, fırında hafif karamelize edildikten sonra bol tahin ve cevizle taçlandırılan kış klasiği.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 45,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 280, protein: 3, carbs: 56, fat: 6, fiber: 4 },
    ingredients: [
      { name: 'Soyulmuş Bal Kabağı', amount: '1 kg (iri küp/dikdörtgen dilimlenmiş)' },
      { name: 'Toz Şeker', amount: '2 su bardağı (yaklaşık 400g)' },
      { name: 'Karanfil (isteğe bağlı)', amount: '3-4 adet' },
      { name: 'Halis Tahin', amount: 'Yarım çay bardağı (üzerine gezdirmek için)' },
      { name: 'Ceviz İçi', amount: '1 su bardağı iri kırılmış' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Soyulup dilimlenmiş bal kabaklarını geniş yayvan bir tencereye dizin ve üzerine toz şekeri eşitçe serpin. Kapağını kapatıp kabakların kendi suyunu tamamen salması için oda sıcaklığında en az 4-5 saat (tercihen bir gece) bekletin.', timerMinutes: 30 },
      { stepNumber: 2, text: 'Kabaklar bolca suyunu saldıktan sonra hiç ekstra su eklemeden tencereyi orta-harlı ateşe koyup kaynamaya bırakın.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Kaynadıktan sonra ocağı kısığa alın, karanfilleri katın ve kapağı yarı aralık şekilde kabaklar çatalla kolayca ezilecek yumuşaklığa gelip şerbeti ağdalaşana dek yaklaşık 40 dakika pişirin.', timerMinutes: 40 },
      { stepNumber: 4, text: 'İsteğe bağlı olarak pişen kabakları şerbetiyle birlikte fırın tepsisine alıp 200°C fırının üst rafında 10 dakika üzerlerini hafifçe karamelize edebilirsiniz.', timerMinutes: 10 },
      { stepNumber: 5, text: 'Tamamen soğuyan kabakları servis tabağına alıp üzerine bolca tahin gezdirerek iri kırılmış cevizle servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Şekerle bekletilen kabaklara asla su eklemeyin; kendi suyu karamelize olduğunda lokum gibi kıvamlı bir şerbet oluşur.',
      'Fırında son 10 dakika kızartmak kabağın dışını hafifçe mühürler ve suyunun içine hapsolmasını sağlar.',
      'Tahin ve ceviz ikilisi bal kabağının tatlılığını mükemmel dengeler.'
    ],
    tags: ['Kış Tatlısı', 'Vegan', 'Tahinli'],
    imageUrl: '/recipes/d-27.jpg'
  },
  {
    id: 'd-28',
    title: 'Revani',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Osmanlı Saray Mutfağı',
    description: 'Yoğurtlu ve limon kabuğu rendeli yumuşacık irmikli sünger kekin, fırından çıkar çıkmaz soğuk limonlu şerbetle buluşup pürüzsüz ıslak dokusuna ulaştığı, Hindistan cevizi ve kaymakla sunulan Osmanlı saray klasiği.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 30,
    servings: 8,
    difficulty: 'Kolay',
    nutrition: { calories: 330, protein: 6, carbs: 56, fat: 9, fiber: 1.5 },
    ingredients: [
      { name: 'Yumurta', amount: '3 adet oda sıcaklığında' },
      { name: 'Toz Şeker', amount: '1 çay bardağı (keke) + 3 su bardağı (şerbete)' },
      { name: 'Yoğurt', amount: '1 su bardağı' },
      { name: 'Sıvı Yağ', amount: '1 çay bardağı' },
      { name: 'İrmik', amount: '1 su bardağı' },
      { name: 'Buğday Unu', amount: '1 su bardağı (elenmiş)' },
      { name: 'Limon Kabuğu Rendesi', amount: '1 limonun kabuğu (ferah aroma için)' },
      { name: 'Kabartma Tozu & Vanilin', amount: '1\'er paket' },
      { name: 'Su & Limon Suyu (şerbet için)', amount: '3.5 su bardağı su, yarım limon suyu' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Şerbet için 3 su bardağı şeker ve 3.5 su bardağı suyu tencerede kaynatıp kısık ateşte 12 dakika pişirin; limon suyunu ekleyip 2 dakika daha kaynatarak tamamen soğumaya bırakın.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Geniş kapta yumurta ve 1 çay bardağı şekeri mikserle rengi beyazlaşıp köpüklenene kadar 4 dakika çırpın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Yoğurt, sıvı yağ ve limon kabuğu rendesini ekleyip karıştırın; ardından irmik, elenmiş un, kabartma tozu ve vanilini ilave edip pürüzsüz bir harç elde edin.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Yağlanmış orta boy dikdörtgen borcama harcı döküp önceden ısıtılmış 175°C fırında üzeri altın sarısı kızarana dek 28-30 dakika pişirin.', timerMinutes: 30 },
      { stepNumber: 5, text: 'Fırından çıkan keki 3 dakika dinlendirip kare dilimler halinde kesin ve soğuk şerbeti sıcak kekin üzerine yavaşça gezdirin. 2 saat dinlendirip Hindistan cevizi veya toz fıstıkla servis yapın.', timerMinutes: 15 }
    ],
    tips: [
      'Kek sıcak, şerbet mutlaka tamamen soğuk olmalıdır.',
      'Hamura rendelenen taze limon veya portakal kabuğu klasik şerbetli tadı çok hafif ve ferah hale getirir.',
      'Yanında 1 yemek kaşığı kaymak veya sade dondurmayla ikram edebilirsiniz.'
    ],
    tags: ['Osmanlı', 'Şerbetli', 'İrmikli'],
    imageUrl: '/recipes/d-28.jpg'
  },
  {
    id: 'd-29',
    title: 'Haşhaşlı Tatlı',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Modern Türk',
    description: 'Mavi haşhaş tohumlarının çıtır dokusuyla zenginleşen şerbetli irmikli kekin üzerinde çırpılmış krem şanti katmanıyla buluştuğu, her kaşıkta hem çıtırtı hem yumuşaklık sunan haşhaşlı revani.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 30,
    servings: 10,
    difficulty: 'Kolay',
    nutrition: { calories: 340, protein: 6, carbs: 50, fat: 13, fiber: 3 },
    ingredients: [
      { name: 'Yumurta', amount: '3 adet oda sıcaklığında' },
      { name: 'Toz Şeker', amount: '1 su bardağı (keke) + 2 su bardağı (şerbete)' },
      { name: 'Süt', amount: '1 su bardağı (keke) + 1.5 su bardağı (krem şantiye)' },
      { name: 'Sıvı Yağ', amount: '1 su bardağı' },
      { name: 'İrmik', amount: '1 su bardağı' },
      { name: 'Mavi Haşhaş Tohumu', amount: 'Yarım su bardağı' },
      { name: 'Buğday Unu', amount: '1 su bardağı (elenmiş)' },
      { name: 'Kabartma Tozu & Vanilin', amount: '1\'er paket' },
      { name: 'Krem Şanti & Su (şerbete)', amount: '1 poşet krem şanti, 2.5 su bardağı su' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Şerbet için 2 su bardağı şeker ve 2.5 su bardağı suyu kaynatıp 10 dakika pişirin ve tamamen soğumaya bırakın.', timerMinutes: 12 },
      { stepNumber: 2, text: 'Yumurtaları ve 1 su bardağı toz şekeri mikserle krema gibi beyazlaşana dek 4 dakika çırpın. Süt ve sıvı yağı ekleyip karıştırın.', timerMinutes: 5 },
      { stepNumber: 3, text: 'İrmik, mavi haşhaş, elenmiş un, kabartma tozu ve vanilini katıp karıştırın; yağlanmış büyük dikdörtgen borcama dökün.', timerMinutes: 4 },
      { stepNumber: 4, text: '175°C fırında 28-30 dakika altın rengi olana dek pişirin. Fırından çıkınca 5 dakika bekleyip soğuk şerbeti üzerine dökün ve keki tamamen soğutun.', timerMinutes: 35 },
      { stepNumber: 5, text: 'Soğuk sütle çırpılmış krem şantiyi soğuyan kekin üzerine pürüzsüz yayın, üzerine ekstra mavi haşhaş serpip buzdolabında 2 saat soğutarak dilimleyip servis yapın.', timerMinutes: 15 }
    ],
    tips: [
      'Krem şantiyi sürmeden önce kekin şerbetini çekip tamamen oda sıcaklığına soğumasını mutlaka bekleyin.',
      'Mavi haşhaş hem görselliğiyle hem çıtır dokusuyla çayın yanına çok yakışır.',
      'İçine 1 adet portakal kabuğu rendesi ekleyerek harika bir narenciye dokunuşu katabilirsiniz.'
    ],
    tags: ['Çay Saati', 'Haşhaşlı', 'Kremalı'],
    imageUrl: '/recipes/d-29.jpg'
  },
  {
    id: 'd-30',
    title: 'Etimek Tatlısı',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Klasik Türk',
    description: 'Kızarmış etimeklerin tavada şeker yakılarak hazırlanan karamel şerbetle ıslatılıp üzerine vanilyalı ipeksi muhallebi ve krem şanti katmanlarının eklendiği, ceviz ve tarçınla süslenen efsane etimek tatlısı.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 18,
    servings: 8,
    difficulty: 'Kolay',
    nutrition: { calories: 270, protein: 6, carbs: 42, fat: 8.5, fiber: 1.5 },
    ingredients: [
      { name: 'Tuzsuz Etimek', amount: '1 paket (12-14 adet)' },
      { name: 'Toz Şeker (karamel şerbete + muhallebiye)', amount: '1.5 su bardağı (şerbete) + yarım sb (muhallebiye)' },
      { name: 'Su (karamel şerbet için)', amount: '2 su bardağı' },
      { name: 'Tam Yağlı Süt', amount: '1 litre (muhallebiye) + 1 sb (krem şantiye)' },
      { name: 'Buğday Unu & Mısır Nişastası', amount: '5 yk un, 2 yk nişasta' },
      { name: 'Tereyağı & Vanilin', amount: '1 yk tereyağı, 1 paket vanilin' },
      { name: 'Krem Şanti', amount: '1 poşet' },
      { name: 'Toz Antep Fıstığı, Ceviz & Tarçın', amount: 'Servis için üzerine' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Etimekleri büyük dikdörtgen borcama yan yana boşluk kalmayacak şekilde dizin (gerekirse kırıp boşlukları doldurun).', timerMinutes: 3 },
      { stepNumber: 2, text: 'Karamel şerbet için tencerede 1.5 su bardağı şekeri kısık ateşte karıştırmadan eriyip kehribar rengi karamel olana dek 6 dakika tutun. Dikkatlice 2 su bardağı suyu dökün; sertleşen karamel 3-4 dakika kaynayınca tamamen eriyip şerbetleşecektir. Sıcak şerbeti etimeklerin üzerine eşitçe dökün.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Muhallebi için 1 litre süt, yarım su bardağı şeker, un ve nişastayı koyulaşana dek sürekli karıştırarak pişirin; ocaktan alınca tereyağı ve vanilini katıp karıştırın.', timerMinutes: 10 },
      { stepNumber: 4, text: 'Sıcak muhallebiyi şerbetini çekmiş etimeklerin üzerine spatula ile yayın ve tamamen soğumasını bekleyin.', timerMinutes: 15 },
      { stepNumber: 5, text: 'Çırpılmış krem şantiyi soğuyan muhallebinin üzerine pürüzsüz yayın; üzerine bol Antep fıstığı, ceviz ve tarçın serperek buzdolabında en az 3 saat soğutup dilimleyerek servis yapın.', timerMinutes: 10 }
    ],
    tips: [
      'Şekeri karamelize ederek şerbet yapmak etimek tatlısına o eşsiz yanık süt-karamel tadını verir (yakmamaya dikkat edin, kehribar rengi yeterlidir).',
      'Karamelin üzerine su dökerken buhar çıkacağı için yüzünüzü uzak tutun ve yavaş dökün.',
      'Tuzsuz etimek kullanmaya özen gösterin.'
    ],
    tags: ['Karamelli', 'Sütlü Tatlı', 'Klasik'],
    imageUrl: '/recipes/d-30.jpg'
  },
  {
    id: 'd-31',
    title: 'Muhallebili Kadayıf',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Türk Mutfağı',
    description: 'Tereyağı ve toz şekerle tavada çıtır çıtır altın rengi kavrulmuş tel kadayıf ile cevizlerin, ipeksi kremalı vanilyalı muhallebinin alt ve üst katmanında buluştuğu hem çıtır hem sütlü modern Türk tatlısı.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 20,
    servings: 8,
    difficulty: 'Kolay',
    nutrition: { calories: 345, protein: 7, carbs: 42, fat: 16, fiber: 2 },
    ingredients: [
      { name: 'Kavrulmalık Tel Kadayıf (ince doğranmış)', amount: '300g' },
      { name: 'Tereyağı', amount: '3 yemek kaşığı (50g)' },
      { name: 'Toz Şeker (kadayıfa + muhallebiye)', amount: '4 yemek kaşığı (kadayıfa) + 3/4 su bardağı (muhallebiye)' },
      { name: 'İri Kırılmış Ceviz İçi', amount: '1 su bardağı' },
      { name: 'Tam Yağlı Süt', amount: '1 litre' },
      { name: 'Buğday Unu & Mısır Nişastası', amount: '4 yk un, 3 yk nişasta' },
      { name: 'Sıvı Krema & Vanilin', amount: '1 paket (200ml) krema, 1 paket vanilin' },
      { name: 'Yumurta Sarısı', amount: '1 adet (muhallebiye)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş tavada tereyağını eritin. İnce doğranmış tel kadayıfları ve 4 yemek kaşığı toz şekeri ekleyip kısık-orta ateşte hiç durmadan karıştırarak kadayıf altın kahverengi çıtır olana dek 12 dakika kavurun. Son 2 dakikada cevizi ekleyip soğuması için başka bir kaba alın.', timerMinutes: 14 },
      { stepNumber: 2, text: 'Muhallebi için süt, 3/4 su bardağı şeker, un, nişasta ve yumurta sarısını tencerede koyulaşana kadar sürekli çırparak pişirin ve ılımaya bırakın.', timerMinutes: 12 },
      { stepNumber: 3, text: 'Ilıyan muhallebiye vanilini ve 1 paket sıvı kremayı ekleyip mikserle 3 dakika pürüzsüz krema kıvamına gelene dek çırpın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Dikdörtgen borcama veya kuplara önce soğumuş çıtır kadayıfın yarısını bastırarak yayın.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Üzerine muhallebinin tamamını boşaltıp spatula ile düzleyin ve en üste kalan çıtır kadayıfı serperek buzdolabında 3 saat soğutup servis yapın.', timerMinutes: 10 }
    ],
    tips: [
      'Kadayıfı kavurduğunuz sıcak tavada bırakırsanız kendi ısısıyla yanmaya devam eder; hemen soğuk bir kaba aktarın.',
      'Üst katmandaki kadayıfın çıtır kalması için streçle kapatmadan buzdolabında saklayın.',
      'Kadayıfları önceden dondurucuda 2 saat bekletirseniz elinizle ufalayıp doğramak çok kolay olur.'
    ],
    tags: ['Kadayıf', 'Sütlü Tatlı', 'Çıtır'],
    imageUrl: '/recipes/d-31.jpg'
  },
  {
    id: 'd-32',
    title: 'Pavlova',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / Avustralya',
    description: 'Dışı gevrek kırılgan, içi marshmallow gibi yumuşacık pişmiş dev mereng (beze) çanağının taze çırpılmış vanilyalı krema ve çilek, böğürtlen, kivi gibi mayhoş meyvelerle taçlandırıldığı bulut gibi hafif dünya tatlısı.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 75,
    servings: 6,
    difficulty: 'Orta',
    nutrition: { calories: 225, protein: 4, carbs: 36, fat: 7.5, fiber: 2 },
    ingredients: [
      { name: 'Yumurta Akı (oda sıcaklığında, tek damla sarısız)', amount: '4 adet' },
      { name: 'İnce Toz Şeker', amount: '1 su bardağı (200g)' },
      { name: 'Mısır Nişastası', amount: '1 tatlı kaşığı' },
      { name: 'Beyaz Üzüm veya Elma Sirkesi', amount: '1 tatlı kaşığı' },
      { name: 'Vanilya Özütü', amount: '1 çay kaşığı' },
      { name: 'Soğuk Sıvı Krema + Pudra Şekeri', amount: '200ml krema, 2 yemek kaşığı pudra şekeri (üzerine)' },
      { name: 'Taze Çilek, Frambuaz, Yaban Mersini & Nane', amount: '250g karışık orman meyveleri' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tamamen kuru ve yağsız cam/metal kapta yumurta aklarını mikserle orta hızda köpüklenene kadar 2 dakika çırpın.', timerMinutes: 2 },
      { stepNumber: 2, text: 'Toz şekeri birer yemek kaşığı olarak azar azar ekleyip her eklemeden sonra 30 saniye çırpın; karışım sertleşip parlak saten gibi dik tepeler oluşturana dek toplam 8-10 dakika yüksek devirde çırpmaya devam edin.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Nişasta, sirke ve vanilyayı ekleyip spatulayla sadece karışana kadar nazikçe katlayın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Yağlı kağıt serili tepsiye merengi 20 cm çapında yüksek bir daire halinde yayın, kaşığın tersiyle ortasını hafifçe çukurlaştırın.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Önceden ısıtılmış 110°C fırında rengi beyaz kalacak şekilde dışı kuruyana dek 70-75 dakika pişirin; ardından fırını kapatıp kapağını açmadan tamamen soğuyana kadar (1.5 saat) fırının içinde bırakın.', timerMinutes: 75 },
      { stepNumber: 6, text: 'Servis edeceğiniz zaman soğuk kremayı pudra şekeriyle çırpıp mereng çanağının ortasına doldurun ve taze orman meyveleriyle süsleyerek hemen servis yapın.', timerMinutes: 5 }
    ],
    tips: [
      'Mereng fırından hemen çıkarılırsa ısı şokuyla çatlayıp çöker; mutlaka kapalı fırın içinde soğumaya bırakın.',
      'Sirke ve mısır nişastası Pavlovaya o imza dışı kıtır içi marshmallow yumuşaklığını verir.',
      'Krema ve meyveyi mutlaka servis etmeden hemen önce ekleyin ki beze erimesin.'
    ],
    tags: ['Avustralya', 'Meyveli', 'Glutensiz'],
    imageUrl: '/recipes/d-32.jpg'
  },
  {
    id: 'd-33',
    title: 'Sultan Sarması',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Saray Mutfağı',
    description: 'Bol Hindistan cevizi serpilmiş tepsi üzerinde yayılan sütlü vanilyalı veya kakaolu muhallebinin üzerine krem şanti sürülüp rulo halinde sarıldığı, lokum gibi hafif ve gösterişli paşa lokumu.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    servings: 8,
    difficulty: 'Orta',
    nutrition: { calories: 260, protein: 5.5, carbs: 36, fat: 10, fiber: 2 },
    ingredients: [
      { name: 'Tam Yağlı Süt', amount: '1 litre' },
      { name: 'Buğday Unu', amount: '1 su bardağı' },
      { name: 'Toz Şeker', amount: '1 su bardağı (180g)' },
      { name: 'Tereyağı', amount: '1 yemek kaşığı' },
      { name: 'Vanilin', amount: '1 paket' },
      { name: 'Hindistan Cevizi Rendesi (tepsi tabanı için)', amount: '1.5 su bardağı' },
      { name: 'Krem Şanti + Soğuk Süt', amount: '1 poşet krem şanti, 1 su bardağı soğuk süt' },
      { name: 'Toz Antep Fıstığı veya Ceviz', amount: 'Rulo içi ve süsleme için' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Büyük boy dikdörtgen fırın tepsisinin tabanını hiç boşluk kalmayacak şekilde bolca Hindistan ceviziyle kaplayın (1.5 su bardağı).', timerMinutes: 2 },
      { stepNumber: 2, text: 'Tencereye süt, un ve şekeri alıp ocağı açmadan önce pürüzsüz çırpın. Orta ateşte sürekli karıştırarak koyulaşıp kaynayana kadar 12 dakika pişirin.', timerMinutes: 12 },
      { stepNumber: 3, text: 'Ocaktan alınca tereyağı ve vanilini katıp mikserle 3 dakika pürüzsüz çırpın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Sıcak muhallebiyi Hindistan cevizli tabanın üzerine kaşıkla her yerine azar azar döküp spatula ile ince eşit tabaka halinde düzleyin (Hindistan cevizini kaydırmamaya dikkat edin) ve tamamen soğutun.', timerMinutes: 15 },
      { stepNumber: 5, text: 'Soğuk sütle çırpılmış krem şantiyi soğuyan muhallebinin üzerine ince bir katman halinde yayın ve buzdolabında 2 saat soğutun.', timerMinutes: 10 },
      { stepNumber: 6, text: 'Tepsiyi uzun şeritler halinde kesin; aralarına Antep fıstığı/ceviz serpip spatula yardımıyla dikkatlice rulo şeklinde sararak servis tabağına alın.', timerMinutes: 8 }
    ],
    tips: [
      'Tabandaki Hindistan cevizi ne kadar bol olursa ruloyu sararken yapışmaz ve hiç kırılmadan yuvarlanır.',
      'Muhallebi soğuyup buzdolabında dinlenmeden sararsanız çatlar; mutlaka soğumasını bekleyin.',
      'İsteğe bağlı olarak muhallebiye 2 yemek kaşığı kakao ekleyip kakaolu versiyonunu da yapabilirsiniz.'
    ],
    tags: ['Saray Mutfağı', 'Sütlü Tatlı', 'Hindistan Cevizli'],
    imageUrl: '/recipes/d-33.jpg'
  },
  {
    id: 'd-34',
    title: 'Lokma Tatlısı',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'İzmir / Ege',
    description: 'Mayalı akışkan hamurun avuç içinden kaşıkla yağa bırakılıp altın sarısı çıtır toplar halinde kızartıldığı, hemen soğuk şerbete batırılıp üzerine tarçın ve susam serpilerek yenen meşhur İzmir lokması.',
    prepTimeMinutes: 45,
    cookTimeMinutes: 15,
    servings: 8,
    difficulty: 'Orta',
    nutrition: { calories: 330, protein: 5, carbs: 54, fat: 10, fiber: 1.5 },
    ingredients: [
      { name: 'Buğday Unu', amount: '2.5 su bardağı' },
      { name: 'Ilık Su', amount: '1.5 su bardağı' },
      { name: 'İnstant Kuru Maya', amount: '1 tatlı kaşığı' },
      { name: 'Toz Şeker & Tuz (hamura)', amount: '1 tatlı kaşığı şeker, 1 çimdik tuz' },
      { name: 'Sıvı Yağ (kızartma için)', amount: '2.5 su bardağı' },
      { name: 'Toz Şeker (şerbet için)', amount: '2.5 su bardağı' },
      { name: 'Su (şerbet için)', amount: '2 su bardağı' },
      { name: 'Limon Suyu & Tarçın', amount: '1 tatlı kaşığı limon suyu, servis için tarçın' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Şerbet için 2.5 su bardağı şeker ve 2 su bardağı suyu kaynatıp kısık ateşte 15 dakika yoğunlaşıncaya dek pişirin; limon suyunu ekleyip tamamen soğumaya bırakın.', timerMinutes: 17 },
      { stepNumber: 2, text: 'Derin kasede un, kuru maya, 1 tatlı kaşığı şeker ve tuzu karıştırın. Ilık suyu ekleyip elinizle veya mikserin hamur ucuyla yapışkan, bozadan biraz koyu akışkan bir hamur elde edene dek 4 dakika çırpın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Kaseninin üzerini kapatıp hamur iki katına çıkıp göz göz kabarana dek 40 dakika ılık ortamda mayalandırın.', timerMinutes: 40 },
      { stepNumber: 4, text: 'Derin tencerede sıvı yağı orta-yüksek ateşte kızdırın. Sol elinize bir avuç hamur alıp yumruğunuzu sıkın; başparmak ile işaret parmağı arasından çıkan hamur topunu sıvı yağa batırılmış çay kaşığıyla alıp kızgın yağa bırakın.', timerMinutes: 8 },
      { stepNumber: 5, text: 'Lokmaları kevgirle sürekli çevirerek her yanı çıtır altın rengi olana dek 4-5 dakika kızartın; yağdan alıp doğrudan buz gibi soğuk şerbete atın, 1 dakika çevirip kevgirle çıkararak tarçınla sıcak servis yapın.', timerMinutes: 6 }
    ],
    tips: [
      'Çay kaşığını her seferinde bir kasedeki sıvı yağa batırırsanız hamur kaşığa hiç yapışmadan yağa kayar.',
      'Lokmaları kızgın yağdan çıkarıp soğuk şerbette çok uzun tutmayın; 1 dakika yeterli olur, böylece dışı cam gibi çıtır kalır.',
      'Üzerine toz tarçın ve tahin gezdirerek de nefis bir sunum yapabilirsiniz.'
    ],
    tags: ['İzmir', 'Şerbetli', 'Çıtır'],
    imageUrl: '/recipes/d-34.jpg'
  },
  {
    id: 'd-35',
    title: 'Zerde',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Osmanlı Saray Mutfağı',
    description: 'Safran ve zerdeçalın altın rengini ve mistik kokusunu verdiği, gül suyu, kuş üzümü ve çam fıstığıyla bezeli hafif, şeffaf pirinçli şerbetli Osmanlı düğün ve saray tatlısı.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 25,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 195, protein: 2, carbs: 46, fat: 0.8, fiber: 0.5 },
    ingredients: [
      { name: 'Kırık veya Baldo Pirinç', amount: 'Yarım su bardağı (yıkanmış)' },
      { name: 'Su', amount: '5.5 su bardağı (1.1 litre)' },
      { name: 'Toz Şeker', amount: '1 su bardağı (180g)' },
      { name: 'Mısır Nişastası', amount: '2 yemek kaşığı' },
      { name: 'Safran (veya safran + zerdeçal)', amount: '1 tutam safran (yarım çay bardağı sıcak suda demlenmiş) + 1/4 çk zerdeçal' },
      { name: 'Gül Suyu (hakiki yemeklik)', amount: '2 yemek kaşığı' },
      { name: 'Kuş Üzümü & Dolmalık Çam Fıstığı', amount: '2\'şer yemek kaşığı (süsleme için)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Safran tellerini yarım çay bardağı sıcak suda 15 dakika demlenmeye bırakın ki tüm rengini ve kokusunu salsın. Kuş üzümlerini de ayrı suda bekletip süzün.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Yıkanmış pirinci 5 su bardağı suyla tencereye alıp kısık ateşte pirinçler iyice yumuşayıp açılana dek yaklaşık 20 dakika haşlayın.', timerMinutes: 20 },
      { stepNumber: 3, text: 'Yumuşayan pirinçlere toz şekeri, demlenmiş safran suyunu ve bir çimdik zerdeçalı ekleyip 5 dakika kaynatın.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Kalan yarım su bardağı soğuk suyla nişastayı pürüzsüz açıp tencereye yavaşça dökerek karıştırın; hafif jöle kıvamına gelene dek 3 dakika daha pişirin.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Ocağı kapatıp gül suyunu ilave edin ve karıştırın. Cam kaselere paylaştırıp soğuduktan sonra üzerine kuş üzümü, çam fıstığı ve nar taneleri serperek soğuk servis yapın.', timerMinutes: 10 }
    ],
    tips: [
      'Sadece pirinç ve suyla yapıldığı için sütlü tatlılara göre çok hafif ve laktozsuz/vegandır.',
      'Safranı önceden sıcak suda demlemek hem altın renginin canlı çıkmasını sağlar hem de aromasını açığa çıkarır.',
      'Gül suyunu mutlaka ocaktan indirdikten sonra ekleyin ki kokusu uçmasın.'
    ],
    tags: ['Osmanlı', 'Vegan', 'Hafif'],
    imageUrl: '/recipes/d-35.jpg'
  },
  {
    id: 'd-36',
    title: 'Sakızlı Muhallebi',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege / Alaçatı',
    description: 'Çeşme\'nin hakiki damla sakızı reçinesinin şekerle havanda dövülüp tam yağlı süt, pirinç unu ve nişastayla ağır ateşte pişirildiği, mis gibi çam sakızı kokulu pürüzsüz Alaçatı muhallebisi.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 230, protein: 6.5, carbs: 35, fat: 6.5, fiber: 0 },
    ingredients: [
      { name: 'Tam Yağlı Süt', amount: '1 litre' },
      { name: 'Hakiki Damla Sakızı (nohut büyüklüğünde)', amount: '3-4 parça (yaklaşık 2-3g)' },
      { name: 'Toz Şeker', amount: '1 su bardağı (180g)' },
      { name: 'Pirinç Unu', amount: '3 yemek kaşığı' },
      { name: 'Mısır Nişastası', amount: '2 yemek kaşığı' },
      { name: 'Tereyağı', amount: '1 tatlı kaşığı' },
      { name: 'Toz Antep Fıstığı veya Tarçın', amount: 'Süsleme için üzeri' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Damla sakızı parçalarını sertleşmesi için buzlukta 10 dakika bekletin, ardından 1 yemek kaşığı toz şekerle birlikte havanda incecik toz haline gelene dek dövün.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Tencereye soğuk sütü, kalan şekeri, pirinç ununu ve nişastayı alıp ocağı açmadan önce tel çırpıcıyla pürüzsüz karıştırın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Orta ateşte sürekli karıştırarak muhallebi göz göz kaynayıp koyulaşana dek 12 dakika pişirin.', timerMinutes: 12 },
      { stepNumber: 4, text: 'Muhallebi kaynamaya başlayınca dövülmüş damla sakızını ve 1 tatlı kaşığı tereyağını ekleyip 3 dakika daha kısık ateşte kokusu çıkana dek karıştırın (çok uzun kaynatmayın yoksa sakız acılaşır).', timerMinutes: 3 },
      { stepNumber: 5, text: 'Ocaktan alıp kaselere dökün. Oda sıcaklığına gelince buzdolabında 3 saat soğutup toz Antep fıstığı veya vişne sosuyla servis yapın.', timerMinutes: 10 }
    ],
    tips: [
      'Damla sakızını buzluğa atıp soğuttuktan sonra şekerle havanda dövmek yapışmadan toz olmasını sağlar.',
      'Sakızı çok fazla koyarsanız ve uzun kaynatırsanız muhallebi acılaşabilir; 3-4 küçük parça 1 litre süt için tam ölçüdür.',
      'Sade halinin yanı sıra üzerine karamel veya vişne sosu da çok yakışır.'
    ],
    tags: ['Ege', 'Alaçatı', 'Sütlü Tatlı'],
    imageUrl: '/recipes/d-36.jpg'
  },
  {
    id: 'd-37',
    title: 'Çilekli Tartlet',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / Fransız',
    description: 'Soğuk tereyağlı kıyır kıyır sable tart hamurunun mini kalıplarda altın sarısı pişirilip içi ipeksi vanilyalı pastacı kremasıyla doldurulduğu, taze parlak çileklerle süslü pastane vitrini şıklığında tartletler.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 18,
    servings: 6,
    difficulty: 'Orta',
    nutrition: { calories: 280, protein: 5, carbs: 32, fat: 15, fiber: 2 },
    ingredients: [
      { name: 'Soğuk Tereyağı (küp doğranmış)', amount: '100g' },
      { name: 'Buğday Unu', amount: '1.5 su bardağı (180g)' },
      { name: 'Pudra Şekeri', amount: 'Yarım su bardağı' },
      { name: 'Yumurta Sarısı (hamura + kremaya)', amount: '1 adet (hamura) + 2 adet (kremaya)' },
      { name: 'Tam Yağlı Süt (krema için)', amount: '1.5 su bardağı (300ml)' },
      { name: 'Toz Şeker & Mısır Nişastası (kremaya)', amount: '3 yk şeker, 2.5 yk nişasta' },
      { name: 'Vanilya Özütü', amount: '1 çay kaşığı' },
      { name: 'Taze Çilek', amount: '250g yıkanıp kurulanmış' },
      { name: 'Kayısı Marmelatı (parlaklık için)', amount: '1 yemek kaşığı (isteğe bağlı)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tart hamuru için un, pudra şekeri, bir çimdik tuz ve soğuk tereyağını parmak uçlarınızla kum kıvamına gelene dek ufalayın; 1 yumurta sarısı ekleyip toparlayın (gerekirse 1 yk buzlu su katın) ve streçleyip buzdolabında 30 dakika dinlendirin.', timerMinutes: 30 },
      { stepNumber: 2, text: 'Krema için süt, 2 yumurta sarısı, toz şeker, nişasta ve vanilyayı koyulaşana dek pişirip soğumaya bırakın.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Soğuyan hamuru 3 mm açıp 6 adet mini tartlet kalıbına yerleştirin; kabarmaması için tabanlarına çatalla delikler açın ve 180°C fırında altın rengi olana dek 16-18 dakika pişirip soğutun.', timerMinutes: 18 },
      { stepNumber: 4, text: 'Soğuyan tartlet çanaklarının içini sıkma torbasıyla vanilyalı pastacı kremasıyla doldurun.', timerMinutes: 5 },
      { stepNumber: 5, text: 'Çilekleri ikiye veya dilimlere bölüp kremanın üzerine çiçek gibi dizin; 1 yemek kaşığı kayısı marmelatını 1 tatlı kaşığı sıcak suyla açıp fırçayla çileklerin üzerine sürerek pastane parlaklığı verin.', timerMinutes: 5 }
    ],
    tips: [
      'Tart hamurunda tereyağı mutlaka buz gibi soğuk olmalı ve hamur el ısısıyla erimeden hızla toparlanmalıdır.',
      'Kremayı doldurduktan sonra çilekleri servis edeceğiniz gün dizmek hamurun kıtırlığını korur.',
      'Böğürtlen, kivi veya şeftali dilimleriyle de aynı tarifi çeşitlendirebilirsiniz.'
    ],
    tags: ['Fransız', 'Çilekli', 'Tart'],
    imageUrl: '/recipes/d-37.jpg'
  },
  {
    id: 'd-38',
    title: 'Un Helvası',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Tereyağı ve sıvı yağda kısık ateşte sabırla kavrularak fındık kokusunu salıp sütlü kahve rengine ulaşan unun ılık şerbetle bağlandığı, ağızda kadife gibi eriyen geleneksel Anadolu un helvası.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 25,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 330, protein: 4.5, carbs: 46, fat: 14, fiber: 1.5 },
    ingredients: [
      { name: 'Buğday Unu', amount: '2 su bardağı (elenmiş)' },
      { name: 'Tereyağı', amount: '125g' },
      { name: 'Sıvı Yağ', amount: 'Yarım çay bardağı (50ml)' },
      { name: 'Toz Şeker (şerbet için)', amount: '1.5 su bardağı' },
      { name: 'Sıcak Su (veya süt + su karışımı)', amount: '2 su bardağı' },
      { name: 'Ceviz veya Fındık İçi', amount: 'Yarım su bardağı iri kıyılmış' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Şerbet için 1.5 su bardağı toz şeker ve 2 su bardağı suyu küçük bir tencerede şeker tamamen eriyene dek 4 dakika ısıtıp ılımaya bırakın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Geniş yayvan tencerede tereyağı ve sıvı yağı eritin. Elenmiş unu döküp ocağı en kısık ayara alın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Tahta kaşıkla hiç durmadan ezerek ve kenarları sıyırarak yaklaşık 18-20 dakika boyunca un pürüzsüz akışkan bir hal alıp koyu fındık/karamel rengine dönene dek kavurun.', timerMinutes: 20 },
      { stepNumber: 4, text: 'İsteğe bağlı olarak ceviz içini ekleyip 1 dakika daha kavurun. Ardından ocağı iyice kısıp ılık şerbeti sıçramamasına dikkat ederek bir yandan hızlıca karıştırarak dökün.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Helva şerbeti hızla çekip tencere kenarlarından ayrılan pürüzsüz bir hamur kıvamına gelince ocağı kapatın ve 5 dakika dinlendirin. Kaşıkla klasik yassı şekil verip sıcak veya ılık servis yapın.', timerMinutes: 5 }
    ],
    tips: [
      'Un kavururken sabırlı olun: ilk 10 dakikada un topaklanır, 15. dakikadan sonra yağını salıp akışkanlaşır ve gerçek kokusunu verir.',
      'Şerbeti dökerken tencere çok kızgınsa bir anda sıçrayabilir; ocağı kapatıp 1 dakika bekledikten sonra dökerseniz pürüzsüz bağlanır.',
      'Kaşıkla klasik üçgen/oval izler vermek hem geleneksel görünüm hem de porsiyon kolaylığı sağlar.'
    ],
    tags: ['Helva', 'Geleneksel', 'Ekonomik'],
    imageUrl: '/recipes/d-38.jpg'
  },
  {
    id: 'd-39',
    title: 'Makaron',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / Fransız',
    description: 'İncecik elenmiş badem unu ve pudra şekerinin parlak Fransız merengiyle (macaronage) katlanıp tepside kabuk bağlayarak fırınlandığı, etekli pürüzsüz kabukları arasında çikolata ganaj dolgulu zarif Fransız makaronları.',
    prepTimeMinutes: 45,
    cookTimeMinutes: 15,
    servings: 8,
    difficulty: 'Zor',
    nutrition: { calories: 195, protein: 4, carbs: 26, fat: 8.5, fiber: 1.5 },
    ingredients: [
      { name: 'İnce Çekilmiş Badem Unu', amount: '120g' },
      { name: 'Pudra Şekeri', amount: '180g' },
      { name: 'Yumurta Akı (1 gün oda sıcaklığında bekletilmiş)', amount: '100g (yaklaşık 3 yumurta akı)' },
      { name: 'İnce Toz Şeker', amount: '80g' },
      { name: 'Sıvı Krema & Bitter/Beyaz Çikolata (ganaj için)', amount: '100ml krema, 120g çikolata' },
      { name: 'Gıda Boyası (isteğe bağlı jel boya)', amount: '1 kürdan ucu' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Badem unu ve pudra şekerini birlikte mutfak robotundan 15 saniye geçirip ince elekten 2 kez eleyin (iri parçaları mutlaka ayırın ki kabuklar pürüzsüz olsun).', timerMinutes: 5 },
      { stepNumber: 2, text: 'Kuru kapta yumurta aklarını mikserle köpürtüp toz şekeri 3 seferde ekleyerek parlak ve sert tepeler oluşana kadar çırpın (varsa jel boyayı katın).', timerMinutes: 8 },
      { stepNumber: 3, text: 'Elenmiş badem unlu karışımı merenge iki partide ekleyip spatulayla kenarlardan ortaya katlayarak (macaronage) harç şerit halinde kesilmeden lav gibi akana dek nazikçe karıştırın.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Sıkma torbasıyla yağlı kağıda 3 cm çapında eşit yuvarlaklar sıkın ve hava kabarcıklarını patlatmak için tepsiyi tezgaha 3 kez sertçe vurun. Üzerleri parmakla dokunulduğunda yapışmayacak ince bir kabuk bağlayana dek oda sıcaklığında 35-45 dakika kurutun.', timerMinutes: 40 },
      { stepNumber: 5, text: 'Önceden ısıtılmış 145°C fansız fırında altlarında klasik makaron etekleri oluşup sabitlenene dek 13-15 dakika pişirin ve tamamen soğutun.', timerMinutes: 15 },
      { stepNumber: 6, text: 'Sıcak kremada eritilip soğutulmuş ganajı bir kabuğun içine sıkıp diğer kabuğu kapatın. İdeal sakızsı doku için kapalı kapta buzdolabında 24 saat dinlendirip servis yapın.', timerMinutes: 10 }
    ],
    tips: [
      'Tepside kurutma adımını asla atlamayın; üzeri kabuk bağlamazsa fırında makaronlar çatlar ve etek çıkarmaz.',
      'Sıvı gıda boyası kıvamı bozacağı için mutlaka jel veya toz boya kullanın.',
      'Dolguyu sıktıktan sonra 1 gün buzdolabında bekletmek Fransız pastanelerindeki o çıtır dış-yumuşak iç dengesini oluşturur.'
    ],
    tags: ['Fransız', 'Pastane', 'Bademli'],
    imageUrl: '/recipes/d-39.jpg'
  },
  {
    id: 'd-40',
    title: 'Donut',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / Amerikan',
    description: 'Süt, tereyağı ve yumurtayla mayalanmış pamuk gibi hamurun yağda altın sarısı kızartılıp pembe çilek veya parlak bitter çikolata glazürüne ve renkli şekerlemelere batırıldığı Amerikan klasiği donutlar.',
    prepTimeMinutes: 55,
    cookTimeMinutes: 12,
    servings: 8,
    difficulty: 'Orta',
    nutrition: { calories: 310, protein: 5.5, carbs: 42, fat: 13.5, fiber: 1.5 },
    ingredients: [
      { name: 'Buğday Unu', amount: '3.5 su bardağı' },
      { name: 'Ilık Süt', amount: '1 su bardağı (200ml)' },
      { name: 'Yumurta', amount: '1 adet oda sıcaklığında' },
      { name: 'Oda Sıcaklığında Tereyağı', amount: '50g (2 yemek kaşığı)' },
      { name: 'Toz Şeker & Tuz', amount: '3 yemek kaşığı şeker, yarım çk tuz' },
      { name: 'İnstant Kuru Maya', amount: '1 paket (10g)' },
      { name: 'Pudra Şekeri & Süt (glazür için)', amount: '1 su bardağı pudra şekeri, 2 yk süt (veya 100g bitter çikolata)' },
      { name: 'Sıvı Yağ (kızartma için)', amount: '2.5 su bardağı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Ilık süt, kuru maya ve şekeri kapta karıştırın; yumurta, un ve tuzu ekleyip yoğurmaya başlayın. Son olarak yumuşak tereyağını hamura yedirip 6-7 dakika pürüzsüz pamuk gibi bir hamur yoğurun ve üzerini örtüp 45 dakika mayalandırın.', timerMinutes: 45 },
      { stepNumber: 2, text: 'Mayalanan hamuru unlu tezgahta 1.5 cm kalınlığında açın. Geniş su bardağıyla daireler kesin ve ortalarını şişe kapağıyla çıkarıp kare kesilmiş yağlı kağıt parçalarının üzerine yerleştirin; 20 dakika tekrar tepside mayalandırın.', timerMinutes: 20 },
      { stepNumber: 3, text: 'Sıvı yağı tencerede orta-kısık ateşte (175°C) kızdırın. Donutları yağlı kağıtla birlikte yağa bırakıp kağıdı maşayla çıkarın; her iki yüzü altın kahverengi olana dek 1.5-2\'şer dakika kızartın ve kağıt havluya alın.', timerMinutes: 8 },
      { stepNumber: 4, text: 'Glazür için pudra şekerini 2 yemek kaşığı süt ve 1 damla çilek suyu/vanilyayla karıştırın (veya benmari çikolata eritin).', timerMinutes: 3 },
      { stepNumber: 5, text: 'Ilımış donutların üst yüzünü glazüre batırıp çıkarın, üzerine renkli pasta süsü veya kırılmış fındık serpip glazür donunca servis yapın.', timerMinutes: 4 }
    ],
    tips: [
      'Kare yağlı kağıt üzerinde tepsi mayası yapmak donutları yağa atarken şekillerinin bozulmasını tamamen engeller.',
      'Yağ çok kızgın olursa dışı hızla yanar içi hamur kalır; orta ısıda kızartmak puf puf olmasını sağlar.',
      'Aynı gün taze tüketildiğinde pamuksu dokusu en üst seviyededir.'
    ],
    tags: ['Amerikan', 'Çörek', 'Glazürlü'],
    imageUrl: '/recipes/d-40.jpg'
  },
  {
    id: 'd-41',
    title: 'Elmalı Turta',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / İngiliz',
    description: 'Buz gibi tereyağlı ağızda dağılan tart hamuru içinde tarçın, muskat, esmer şeker ve cevizle karamelize olmuş elma dilimlerinin kafes hamur altında nar gibi piştiği buram buram tarçın kokulu klasik elmalı turta.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 38,
    servings: 8,
    difficulty: 'Kolay',
    nutrition: { calories: 295, protein: 3.5, carbs: 42, fat: 13, fiber: 3 },
    ingredients: [
      { name: 'Ekşi Yeşil veya Starking Elma', amount: '5 adet (soyulup ince dilimlenmiş veya iri rendelenmiş)' },
      { name: 'Toz veya Esmer Şeker', amount: 'Yarım su bardağı (elmalara)' },
      { name: 'Toz Tarçın & Muskat', amount: '1.5 çk tarçın, 1 çimdik muskat' },
      { name: 'Ceviz İçi', amount: 'Yarım su bardağı iri kırılmış' },
      { name: 'Soğuk Tereyağı (hamur için)', amount: '150g küp kesilmiş' },
      { name: 'Buğday Unu (hamura)', amount: '2.5 su bardağı' },
      { name: 'Pudra Şekeri (hamura)', amount: 'Yarım su bardağı' },
      { name: 'Yumurta + Soğuk Su', amount: '1 yumurta, 2 yk buzlu su, 1 paket vanilin' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Hamur için un, pudra şekeri, vanilin ve bir çimdik tuzu karıştırıp soğuk tereyağı küplerini parmak uçlarıyla kum gibi olana dek ufalayın. Yumurtayı ve buzlu suyu ekleyip yoğurmadan toparlayın; iki parçaya bölüp streçleyerek buzdolabında 30 dakika dinlendirin.', timerMinutes: 30 },
      { stepNumber: 2, text: 'İç harç için dilimlenmiş elmaları tavada 1 yemek kaşığı tereyağı ve şekerle elmalar yumuşayıp suyunu çekene dek 8 dakika pişirin; ocaktan alınca tarçın, muskat ve cevizi katıp tamamen soğutun.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Dinlenen hamurun büyük parçasını yağlı kağıt arasında merdane ile açıp 24 cm tart kalıbının taban ve kenarlarına yayın; tabanına çatalla delikler açın.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Soğuyan elmalı harcı kalıba yayın. Kalan hamuru açıp şeritler keserek elmaların üzerine çapraz kafes deseni örün ve üzerine hafif süt veya yumurta sarısı sürün.', timerMinutes: 8 },
      { stepNumber: 5, text: 'Önceden ısıtılmış 180°C fırında üzeri altın sarısı kızarana dek 35-38 dakika pişirin. Ilıkken pudra şekeri serperek bir top vanilyalı dondurmayla servis yapın.', timerMinutes: 37 }
    ],
    tips: [
      'Elmalı harcı hamurun üzerine dökmeden önce mutlaka tamamen soğutun; sıcak harç tart tabanını hamurlaştırır.',
      'Kıyır hamur için tereyağının soğuk kalması ve elinizle fazla yoğurmadan sadece toparlamanız gerekir.',
      'Elmaları pişirirken ekleyeceğiniz 1 yemek kaşığı limon suyu hem kararmasını önler hem de tadını dengeler.'
    ],
    tags: ['Elmalı', 'Tarçınlı', 'Turta'],
    imageUrl: '/recipes/d-41.jpg'
  },
  {
    id: 'd-42',
    title: 'Güllaç',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Osmanlı / Ramazan Klasiği',
    description: 'Nişastalı incecik güllaç yapraklarının gül suyu aromalı ılık şekerli sütle ıslatılıp orta katında bol dövülmüş ceviz veya Antep fıstığıyla buluştuğu, nar taneleriyle süslü hafiflerin hafifliği Osmanlı Ramazan klasiği.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 5,
    servings: 8,
    difficulty: 'Kolay',
    nutrition: { calories: 220, protein: 6.5, carbs: 35, fat: 6, fiber: 1 },
    ingredients: [
      { name: 'Güllaç Yaprağı', amount: '10 yaprak (yaklaşık 250g)' },
      { name: 'Tam Yağlı Süt', amount: '1.5 litre' },
      { name: 'Toz Şeker', amount: '1.5 su bardağı (260g)' },
      { name: 'Yemeklik Gül Suyu', amount: '2 yemek kaşığı (veya 1 paket vanilin)' },
      { name: 'İri Kırılmış Ceviz İçi veya Fındık', amount: '1.5 su bardağı' },
      { name: 'Nar Taneleri & Toz Antep Fıstığı', amount: 'Süsleme için üzeri' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş bir tencerede sütü ve toz şekeri şeker tamamen eriyip süt el yakmayacak ılık sıcaklığa (yaklaşık 45°C) gelene dek ısıtın (kaynatmayın!). Ocaktan alınca gül suyunu katıp karıştırın.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Güllaç yapraklarının parlak yüzeyi üste gelecek şekilde geniş yuvarlak veya dikdörtgen tepsiye (gerekirse yaprakları ikiye kırarak) yerleştirin.', timerMinutes: 2 },
      { stepNumber: 3, text: 'İlk 5 yaprağın her birini aralarına kepçeyle ılık şekerli süt dökerek teker teker ıslatın (her yaprağın her köşesi ıslanmalı).', timerMinutes: 5 },
      { stepNumber: 4, text: '5. yaprağın üzerine iri kırılmış ceviz içini (kararmaması için sadece orta kata konur) eşitçe yayın ve kalan 5 yaprağı da aynı şekilde sütle ıslatarak üzerine dizin.', timerMinutes: 5 },
      { stepNumber: 5, text: 'Kalan tüm ılık sütü tatlının üzerine dökün. Sütü tamamen çekip soğuması için buzdolabında en az 2-3 saat dinlendirin; dilimleyip üzerini nar taneleri ve Antep fıstığıyla süsleyerek servis yapın.', timerMinutes: 15 }
    ],
    tips: [
      'Süt çok sıcak olursa güllaç yaprakları eriyip hamurlaşır; parmağınızı yakmayan ılık sıcaklıkta olması en önemli püf noktasıdır.',
      'Cevizi sütlü karışımda bekletirseniz kararabileceğinden fındık veya Antep fıstığı tercih edebilir ya da cevizi iri bırakabilirsiniz.',
      'Gül suyu sevmeyenler için vanilya özütü veya portakal çiçeği suyu harika bir alternatif olur.'
    ],
    tags: ['Osmanlı', 'Ramazan', 'Hafif'],
    imageUrl: '/recipes/d-42.jpg'
  },
  {
    id: 'd-43',
    title: 'Brownie',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / Amerikan',
    description: 'Kabartma tozu kullanılmadan bol gerçek bitter çikolata ve tereyağıyla hazırlanan, üzeri kağıt gibi incecik çıtır çatlak kabuklu, içi yoğun fudge kıvamında nemli ve cevizli Amerikan brownie.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 25,
    servings: 9,
    difficulty: 'Kolay',
    nutrition: { calories: 380, protein: 5.5, carbs: 36, fat: 24, fiber: 3 },
    ingredients: [
      { name: 'Bitter Çikolata (%60-70)', amount: '220g (160g eritmeye, 60g iri parça içine)' },
      { name: 'Tereyağı', amount: '150g' },
      { name: 'Yumurta (oda sıcaklığında)', amount: '3 adet' },
      { name: 'Toz Şeker & Esmer Şeker', amount: 'Yarım sb toz şeker, yarım sb esmer şeker (veya 1 sb toz)' },
      { name: 'Buğday Unu', amount: 'Yarım su bardağı (65g, elenmiş)' },
      { name: 'Koyu Kakao', amount: '2 yemek kaşığı' },
      { name: 'Vanilya & Bir Çimdik Deniz Tuzu', amount: '1 çk vanilya, yarım çk tuz' },
      { name: 'Ceviz veya Fındık Parçaları', amount: 'Yarım su bardağı (isteğe bağlı)' }
    ],
    instructions: [
      { stepNumber: 1, text: '160g bitter çikolata ve 150g tereyağını benmari usulü veya kısık ateşte tamamen eriyip pürüzsüzleşene dek karıştırın ve oda sıcaklığına soğumaya bırakın.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Geniş kapta yumurtalar ve şekeri mikserle rengi açık krem rengine dönüp şeker tamamen eriyene ve yoğun köpük olana dek 5 dakika çırpın (bu adım üstteki parlak çatlak kabuğu oluşturur!).', timerMinutes: 5 },
      { stepNumber: 3, text: 'Ilımış çikolatalı tereyağını ve vanilyayı yumurtalı karışıma döküp spatulayla alttan üste nazikçe karıştırın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Un, kakao ve tuzu eleyerek ekleyin; spatulayla un kaybolana dek sadece birkaç tur katlayın (aşırı karıştırmayın), ardından doğranmış 60g çikolata parçalarını ve cevizi ekleyin.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Yağlı kağıt serili 20x20 cm kare kalıba döküp önceden ısıtılmış 175°C fırında kenarları sabit ortası kürdana hafif nemli kırıntı yapışacak şekilde 22-25 dakika pişirin. Kalıpta tamamen soğutup kare dilimleyerek servis yapın.', timerMinutes: 24 }
    ],
    tips: [
      'Brownie\'de kabartma tozu kullanılmaz; nemli ve yoğun fudge dokusu az un, bol çikolata ve kısa pişirme süresinden gelir.',
      'Fırından çıkardığınızda kürdan tamamen kuru çıkarsa kekleşmiş demektir; kürdana hafif nemli çikolata parçaları yapışırken çıkarın.',
      'Dilimlemeden önce tamamen soğumasını beklerseniz kalıp gibi düzgün kesilir.'
    ],
    tags: ['Amerikan', 'Çikolatalı', 'Fudge'],
    imageUrl: '/recipes/d-43.jpg'
  },
  {
    id: 'd-44',
    title: 'Tavuk Göğsü',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Osmanlı Saray Mutfağı',
    description: 'Tel tel liflerine ayrılıp soğuk suda bekletilerek kokusundan arındırılan haşlanmış tavuk göğsünün süt, pirinç unu, nişasta ve tereyağıyla sakız gibi uzayan ipeksi kıvamda pişirildiği asırlık Osmanlı saray tatlısı.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 20,
    servings: 6,
    difficulty: 'Zor',
    nutrition: { calories: 235, protein: 11, carbs: 32, fat: 7, fiber: 0 },
    ingredients: [
      { name: 'Haşlanmış Derisiz Tavuk Göğsü Eti', amount: '120g (çok ince tel tel didiklenmiş)' },
      { name: 'Tam Yağlı Süt', amount: '1 litre' },
      { name: 'Toz Şeker', amount: '1 su bardağı (180g)' },
      { name: 'Pirinç Unu', amount: '3 yemek kaşığı' },
      { name: 'Mısır veya Buğday Nişastası', amount: '3 yemek kaşığı' },
      { name: 'Tereyağı & Vanilin', amount: '1.5 yk tereyağı, 1 paket vanilin' },
      { name: 'Toz Tarçın', amount: 'Servis için üzerine' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tavuk göğsünü tuzsuz suda iyice yumuşayana dek 25 dakika haşlayın. Ilıyınca liflerini iplik inceliğinde tel tel didikleyip bir kase soğuk suda 15 dakika bekletin, ardından suyunu süzüp temiz bezle sıkın (bu işlem kokuyu tamamen alır).', timerMinutes: 25 },
      { stepNumber: 2, text: 'Tencereye soğuk süt, toz şeker, pirinç unu ve nişastayı alıp pürüzsüz karıştırın. Orta ateşte sürekli çırparak koyu muhallebi kıvamına gelene dek 12 dakika pişirin.', timerMinutes: 12 },
      { stepNumber: 3, text: 'Muhallebi kaynamaya başlayınca iplik iplik hazırladığınız tavuk etlerini, tereyağını ve vanilini tencereye ekleyip kısık ateşte 5 dakika daha karıştırarak pişirin.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Ocaktan aldıktan sonra tatlıyı el mikseri veya blenderdan 4-5 dakika yüksek devirde geçirerek tavuk liflerinin muhallebiyle sakız gibi esnek bir bütün oluşturmasını sağlayın.', timerMinutes: 5 },
      { stepNumber: 5, text: 'Suyla hafifçe ıslatılmış dikdörtgen borcama döküp üzerini düzleyin ve buzdolabında en az 4 saat soğutun. Kare kesip üzerine bol toz tarçın serperek servis yapın.', timerMinutes: 15 }
    ],
    tips: [
      'Tavuk liflerini haşladıktan sonra birkaç kez soğuk suda yıkayıp sıkmak tavuk kokusunu %100 giderir, tatlıya sadece eşsiz lifli sakız dokusunu bırakır.',
      'Mikserle uzun süre çırpmak sakızsı saray kıvamını elde etmenin sırrıdır.',
      'Buzdolabında soğuduktan sonra rulo yaparak da servis edebilirsiniz.'
    ],
    tags: ['Osmanlı', 'Saray Mutfağı', 'Sütlü Tatlı'],
    imageUrl: '/recipes/d-44.jpg'
  },
  {
    id: 'd-45',
    title: 'Karpatka',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / Polonya',
    description: 'Dağ silsilesi gibi dalgalı kabarmış iki kat şu (pataşu) hamuru arasında tereyağlı vanilyalı kadife pastacı kremasının yer aldığı, üzerine pudra şekeri serpilmiş Polonya\'nın ünlü Karpat Dağları pastası.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 35,
    servings: 8,
    difficulty: 'Orta',
    nutrition: { calories: 330, protein: 7, carbs: 32, fat: 19, fiber: 1 },
    ingredients: [
      { name: 'Su (hamur için)', amount: '1 su bardağı (200ml)' },
      { name: 'Tereyağı (hamura + kremaya)', amount: '100g (hamura) + 150g oda sıcaklığında (kremaya)' },
      { name: 'Buğday Unu (hamura)', amount: '1 su bardağı' },
      { name: 'Yumurta (hamura)', amount: '4 adet oda sıcaklığında' },
      { name: 'Kabartma Tozu (hamura)', amount: 'Yarım çay kaşığı' },
      { name: 'Tam Yağlı Süt (kremaya)', amount: '2.5 su bardağı (500ml)' },
      { name: 'Toz Şeker, Mısır Nişastası & Un (kremaya)', amount: 'Yarım sb şeker, 3 yk nişasta, 2 yk un' },
      { name: 'Vanilya Özütü & Pudra Şekeri', amount: '1 çk vanilya, üzerine pudra şekeri' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Krema için süt, şeker, nişasta, un ve vanilyayı tencerede koyulaşana dek pişirip üzerini streçle kapatarak oda sıcaklığına soğutun.', timerMinutes: 12 },
      { stepNumber: 2, text: 'Soğuyan kremaya oda sıcaklığındaki 150g tereyağını parça parça ekleyip mikserle 4 dakika kabarık ve ipeksi olana dek çırpın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Hamur için su ve 100g tereyağını kaynatın; unu ve bir çimdik tuzu döküp 3 dakika ezerek pişirin ve 10 dakika ılıtın. Yumurtaları tek tek ve kabartma tozunu ekleyip pürüzsüz bir hamur elde edin.', timerMinutes: 15 },
      { stepNumber: 4, text: 'Hamuru iki eşit parçaya bölüp yağlı kağıt serili 24 cm kelepçeli kalıpta ayrı ayrı (kaşıkla dalgalı tepecikler bırakarak) 190°C fırında 22-25\'er dakika altın sarısı kabarıp dağ tepesi gibi olana dek pişirin.', timerMinutes: 25 },
      { stepNumber: 5, text: 'Kalıba ilk hamuru koyup tüm kremayı yayın, ikinci dalgalı hamuru üzerine kapatıp buzdolabında en az 4 saat soğutun. Pudra şekeri serperek dilimleyip servis yapın.', timerMinutes: 15 }
    ],
    tips: [
      'Hamuru kalıba yayarken kaşıkla yüzeyi bilerek engebeli bırakın ki pişince Karpat Dağları gibi dalgalı bir görünüm oluşsun.',
      'Krema ile tereyağı mutlaka aynı oda sıcaklığında olmalı ki çırparken kesilmesin.',
      'Buzdolabında dinlendikçe hamur kremadan hafif nem alır ve mükemmel kesilir.'
    ],
    tags: ['Polonya', 'Kremalı', 'Pasta'],
    imageUrl: '/recipes/d-45.jpg'
  },
  {
    id: 'd-46',
    title: 'Şöbiyet',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Gaziantep Mutfağı',
    description: 'İncecik baklava yufkası katmanlarının üçgen katlanıp içine irmikli ev yapımı kaymak ve bol boz Antep fıstığı doldurulduğu, sade yağda çıtır çıtır pişip soğuk şerbetle buluşan Gaziantep şöbiyeti.',
    prepTimeMinutes: 35,
    cookTimeMinutes: 35,
    servings: 8,
    difficulty: 'Zor',
    nutrition: { calories: 440, protein: 7.5, carbs: 50, fat: 24, fiber: 2.5 },
    ingredients: [
      { name: 'Baklavalık Yufka', amount: '24 yaprak' },
      { name: 'Süt (ev yapımı kaymak için)', amount: '1.5 su bardağı (300ml)' },
      { name: 'İrmik (kaymak için)', amount: '2.5 yemek kaşığı' },
      { name: 'Boz Antep Fıstığı', amount: '1.5 su bardağı çekilmiş' },
      { name: 'Tereyağı (sade yağ yapılmış)', amount: '200g' },
      { name: 'Toz Şeker & Su (şerbet için)', amount: '2.5 su bardağı şeker, 2 su bardağı su, 4 damla limon' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Şerbet için şeker ve suyu kaynatıp kısık ateşte 15 dakika pişirin; limon damlatıp tamamen soğumaya bırakın.', timerMinutes: 16 },
      { stepNumber: 2, text: 'Kaymak için süt ve irmiği kısık ateşte sürekli karıştırarak koyu katı bir muhallebi kıvamına gelene dek 6 dakika pişirin ve tamamen soğumaya bırakın.', timerMinutes: 8 },
      { stepNumber: 3, text: 'Tereyağını eritip köpük ve tortusunu ayırarak sade yağ elde edin. 12 yufkayı her katı hafifçe yağlayarak üst üste serin (kalan 12 yufkayı ikinci grup için ayırın) ve keskin bıçakla 7x7 cm kareler kesin.', timerMinutes: 15 },
      { stepNumber: 4, text: 'Her yufka karesinin ortasına 1 tatlı kaşığı soğumuş irmikli kaymak ve 1 tatlı kaşığı bol Antep fıstığı koyup üçgen (muska) şeklinde katlayın ve uçları hafifçe üst üste binecek şekilde tepsiye dizin.', timerMinutes: 10 },
      { stepNumber: 5, text: 'Kalan ılık sade yağı üzerlerine gezdirip 175°C fırında katları açılıp altın rengi çıtır olana dek 32-35 dakika pişirin.', timerMinutes: 34 },
      { stepNumber: 6, text: 'Fırından çıktıktan 3 dakika sonra sıcak şöbiyetlerin üzerine tamamen soğumuş şerbeti gezdirin. 2 saat çekmesini bekleyip Antep fıstığıyla servis yapın.', timerMinutes: 15 }
    ],
    tips: [
      'Şöbiyetleri tepsiye üçgen uçları hafifçe birbirinin altına girecek şekilde sıkı dizmek pişerken açılıp kaymağın taşmasını engeller.',
      'İrmikli kaymağı mutlaka tamamen soğuttuktan sonra yufkalara doldurun.',
      'Yapıldığı gün tüketildiğinde dışındaki çıtırtı ve içindeki taze kaymak uyumu doruktadır.'
    ],
    tags: ['Gaziantep', 'Kaymaklı', 'Şerbetli'],
    imageUrl: '/recipes/d-46.jpg'
  },
  {
    id: 'd-47',
    title: 'Panna Cotta',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / İtalyan',
    description: 'Pişirilmiş krema, süt, şeker ve vanilya çubuğunun jelatinle zarifçe bağlanıp soğutularak titrek ipeksi kıvamına ulaştığı, üzerinde taze çilek-frambuaz sosuyla sunulan minimalist İtalyan tatlısı.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 8,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 270, protein: 4, carbs: 22, fat: 18, fiber: 1 },
    ingredients: [
      { name: 'Sıvı Krema', amount: '400ml (2 paket)' },
      { name: 'Tam Yağlı Süt', amount: '100ml (yarım su bardağı)' },
      { name: 'Toz Şeker', amount: '4 yemek kaşığı (60g)' },
      { name: 'Yaprak Jelatin (veya helal sığır tozu)', amount: '2.5 yaprak (veya 7g toz jelatin)' },
      { name: 'Vanilya Özütü veya Çubuk Vanilya', amount: '1 tatlı kaşığı' },
      { name: 'Taze Çilek/Frambuaz + Şeker (sos için)', amount: '150g meyve, 2 yk şeker, 1 çk limon suyu' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Jelatin yapraklarını soğuk su dolu bir kasede 6 dakika yumuşaması için bekletin (toz jelatin kullanıyorsanız 2 yk soğuk suyla ıslatın).', timerMinutes: 6 },
      { stepNumber: 2, text: 'Sıvı krema, süt, toz şeker ve vanilyayı küçük tencerede orta ateşte şeker eriyip kenarlardan küçük kabarcıklar çıkana kadar ısıtın (kaynatmayın!).', timerMinutes: 5 },
      { stepNumber: 3, text: 'Tencereyi ocaktan alıp suyunu sıktığınız yumuşamış jelatini sıcak kremaya atın ve tamamen eriyene dek 1 dakika çırpın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Karışımı porsiyonluk cam kaselere veya hafif yağlanmış kaplara döküp oda sıcaklığına getirdikten sonra buzdolabında en az 4 saat soğutun.', timerMinutes: 10 },
      { stepNumber: 5, text: 'Sos için doğranmış çilek/frambuaz, şeker ve limon suyunu küçük tavada 5 dakika kaynatıp ezin ve soğutun. Panna cotta\'yı tabağa ters çevirip üzerine soğuk meyve sosunu dökerek servis yapın.', timerMinutes: 6 }
    ],
    tips: [
      'Kremayı asla fokurdatarak kaynatmayın; jelatin yüksek kaynama ısısında bağlama gücünü kaybeder.',
      'Kaliteli vanilya çubuğu veya özütü sade tatlının lezzetini restoran seviyesine çıkarır.',
      'Tabağa ters çevirmek isterseniz kalıbın dışını 5 saniye ılık suya batırmanız yeterlidir.'
    ],
    tags: ['İtalyan', 'Kremalı', 'Meyveli'],
    imageUrl: '/recipes/d-47.jpg'
  },
  {
    id: 'd-48',
    title: 'Çikolatalı Mousse',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / Fransız',
    description: 'Kaliteli %70 bitter çikolatanın çırpılmış yumurta beyazı karı ve soğuk kremayla havalı köpük formunda buluştuğu, her kaşıkta ağızda köpük gibi eriyip yoğun kakao tadı bırakan klasik Fransız Mousse au Chocolat.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 5,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 295, protein: 5.5, carbs: 22, fat: 21, fiber: 3 },
    ingredients: [
      { name: 'Bitter Çikolata (%70)', amount: '160g ince doğranmış' },
      { name: 'Tereyağı', amount: '20g (1 yemek kaşığı)' },
      { name: 'Yumurta (akı ve sarısı ayrılmış, oda sıcaklığında)', amount: '3 adet' },
      { name: 'Toz Şeker', amount: '3 yemek kaşığı' },
      { name: 'Sıvı Krema (soğuk)', amount: '100ml (yarım paket)' },
      { name: 'Bir Çimdik Tuz & Espresso (isteğe bağlı)', amount: '1 çimdik tuz, 1 tatlı kaşığı demli kahve' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Bitter çikolata ve tereyağını benmari usulü eritip içine 1 tatlı kaşığı kahve ekleyerek pürüzsüzleştirin ve el yakmayacak ılık ısıya gelmesi için 5 dakika bekletin.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Ilıyan çikolataya 3 yumurta sarısını hızlıca teker teker ekleyip pürüzsüz krema kıvamına gelene dek karıştırın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Ayrı bir kuru kapta yumurta aklarını bir çimdik tuz ve toz şekerle kar gibi katılaşıp parlaklaşana dek mikserle 4 dakika çırpın.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Başka bir kapta soğuk kremayı koyulaşıp tepe oluşturana dek 2 dakika çırpın.', timerMinutes: 2 },
      { stepNumber: 5, text: 'Önce çırpılmış kremayı çikolatalı harca nazikçe yedirin; ardından yumurta akı köpüğünü 3 seferde spatulayla alttan üste söndürmeden katlayarak havadar bir köpük oluşturun. Kuplara paylaştırıp buzdolabında en az 3 saat soğutarak servis yapın.', timerMinutes: 10 }
    ],
    tips: [
      'Yumurta aklarını katlarken kesinlikle mikser kullanmayın, sadece spatula ile yavaşça alttan üste katlayın ki köpük dokusu korunsun.',
      'Bir tatlı kaşığı espresso veya granül kahve çikolatanın derinliğini artırır ama kahve tadı vermez.',
      'Üzerine taze frambuaz ve rendelenmiş bitter çikolata bukleleri çok yakışır.'
    ],
    tags: ['Fransız', 'Çikolatalı', 'Köpük'],
    imageUrl: '/recipes/d-48.jpg'
  },
  {
    id: 'd-49',
    title: 'Waffle',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / Belçika',
    description: 'Yumurta akının ayrı çırpılmasıyla dışı gevrek içi pamuk gibi yumuşak pişmiş kare Belçika waffle\'ı; üzerine sürülen sıcak fındıklı çikolata kreması, çilek, muz, kivi ve fındık kırığıyla tam bir şölen.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 12,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 340, protein: 7, carbs: 44, fat: 15, fiber: 2 },
    ingredients: [
      { name: 'Yumurta (akı ve sarısı ayrılmış)', amount: '2 adet oda sıcaklığında' },
      { name: 'Süt', amount: '1.5 su bardağı (300ml)' },
      { name: 'Eritilmiş Tereyağı (veya sıvı yağ)', amount: '50g (3 yemek kaşığı)' },
      { name: 'Toz Şeker', amount: '2 yemek kaşığı' },
      { name: 'Buğday Unu', amount: '1.5 su bardağı (180g)' },
      { name: 'Kabartma Tozu & Vanilin', amount: '1\'er paket' },
      { name: 'Sürülebilir Çikolata, Çilek, Muz & Fındık', amount: 'Üzeri için bolca' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yumurta aklarını bir çimdik tuzla kar gibi bembeyaz köpük olana kadar mikserle 3 dakika çırpıp kenara alın.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Ayrı kapta yumurta sarılarını, şekeri ve vanilini çırpın; süt, erimiş ılık tereyağı, elenmiş un ve kabartma tozunu ekleyip pürüzsüz akışkan bir hamur elde edin.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Köpürttüğünüz yumurta aklarını hamura spatulayla söndürmeden 2 seferde nazikçe katlayın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Waffle makinesini (veya döküm waffle tavasını) iyice ısıtıp fırçayla çok az yağlayın; hamurdan 1 kepçe döküp kapağı kapatarak altın sarısı çıtır olana dek 3.5-4 dakika pişirin.', timerMinutes: 8 },
      { stepNumber: 5, text: 'Sıcak waffle\'ın üzerine hemen kakaolu fındık kreması sürün; dilimlenmiş çilek, muz, kivi ve kavrulmuş fındık serperek sıcak servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Yumurta akını ayrı çırpıp sonradan eklemek Belçika waffle\'ının dışının çıtır içinin bulut gibi hafif olmasını sağlar.',
      'Pişen waffle\'ları üst üste koyarsanız buharıyla yumuşarlar; tek kat halinde tel ızgarada soğutursanız çıtırlığı kalır.',
      'Yanında bir top vanilyalı dondurma ve erimiş beyaz çikolata harika gider.'
    ],
    tags: ['Belçika', 'Kahvaltı', 'Meyveli'],
    imageUrl: '/recipes/d-49.jpg'
  },
  {
    id: 'd-50',
    title: 'Katmer',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Gaziantep Mutfağı',
    description: 'Tül gibi zar inceliğinde açılmış çıtır hamurun içine taze manda kaymağı, toz şeker ve bol boz Antep fıstığı serilip zarf gibi katlanarak sac veya fırında nar gibi kızartıldığı efsane Gaziantep katmeri.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 10,
    servings: 4,
    difficulty: 'Zor',
    nutrition: { calories: 435, protein: 8, carbs: 42, fat: 26, fiber: 2.5 },
    ingredients: [
      { name: 'Baklavalık / Yüksek Proteinli Un', amount: '2.5 su bardağı' },
      { name: 'Ilık Su & Tuz', amount: '1 su bardağı su, yarım çk tuz' },
      { name: 'Taze Manda veya Süt Kaymağı', amount: '200g' },
      { name: 'Boz Antep Fıstığı (ince çekilmiş)', amount: '1 su bardağı (120g)' },
      { name: 'Toz Şeker', amount: '6 yemek kaşığı' },
      { name: 'Eritilmiş Tereyağı (sade yağ)', amount: '3 yemek kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Un, tuz ve ılık suyu yoğurarak pürüzsüz, elastik bir hamur yapın; 4 eşit bezeye ayırıp üzerini yağlayarak streç altında en az 1 saat dinlendirin (hamur dinlendikçe tül gibi açılır).', timerMinutes: 60 },
      { stepNumber: 2, text: 'Hafif yağlanmış tezgahta her bezeyi merdane ve elinizle kenarlarından çekiştirerek arkası görünecek kadar zar inceliğinde (50x50 cm) açın.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Açılan yufkanın orta kısmına 1 yemek kaşığı erimiş tereyağı gezdirin; üzerine parça parça 50g taze kaymak, 1.5 yemek kaşığı toz şeker ve bolca Antep fıstığı serpin.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Yufkanın dört kenarını ortaya doğru kare zarf şeklinde katlayın ve kenarların açılmaması için hafifçe bastırın.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Geniş sac/tavada 1 tatlı kaşığı tereyağıyla veya 220°C önceden ısıtılmış fırında altı üstü çıtır altın rengi olana dek 8-10 dakika pişirin. Kare dilimleyip ekstra Antep fıstığı serperek sıcak servis yapın.', timerMinutes: 10 }
    ],
    tips: [
      'Hamuru yağlayıp en az 1 saat dinlendirmek glutenin gevşemesini sağlar, böylece yırtılmadan tül gibi açılır.',
      'Evde açmakta zorlanırsanız 2 kat taze günlük baklavalık yufkayı aralarını yağlayıp üst üste koyarak da hızlı Antep katmeri yapabilirsiniz.',
      'Gaziantep usulü yanında soğuk sütle veya demli çayla sıcakken tüketilir.'
    ],
    tags: ['Gaziantep', 'Kaymaklı', 'Fıstıklı'],
    imageUrl: '/recipes/d-50.jpg'
  }
];
