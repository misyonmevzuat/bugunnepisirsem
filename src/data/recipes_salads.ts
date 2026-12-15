import { Recipe } from '../types/recipe';

export const SALADS_30: Recipe[] = [
  {
    id: 's-1',
    title: 'Çoban Salata',
    category: 'salata',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Taptaze sulu domates, çıtır salatalık, yeşil sivri biber, kuru soğan ve maydanozun sızma zeytinyağı, taze limon suyu ve sumakla harmanlandığı sofralarımızın bir numaralı salatası. Kuru fasulyeden ızgara kebaba kadar her yemeğin ayrılmaz tamamlayıcısıdır.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 115, protein: 2, carbs: 10, fat: 8, fiber: 3 },
    ingredients: [
      { name: 'Olgun Domates', amount: '4 adet orta boy (eşit küp doğranmış)' },
      { name: 'Çengelköy Salatalık', amount: '3 adet (küp doğranmış)' },
      { name: 'Yeşil Sivri Biber', amount: '3 adet (ince doğranmış)' },
      { name: 'Kuru veya Kırmızı Soğan', amount: '1 adet küçük (ince doğranmış)' },
      { name: 'Taze Maydanoz', amount: '1/2 demet ince kıyılmış' },
      { name: 'Sızma Zeytinyağı, Limon Suyu & Sumak', amount: '4 yemek kaşığı zeytinyağı, 1 limon suyu, 1 çk sumak, 1 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Domatesleri, salatalıkları ve çekirdeklerini aldığınız yeşil biberleri aynı irilikte küpler halinde doğrayıp salata kasesine alın.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Soğanı çok ince doğrayıp 1 fiske tuzla hafifçe ovarak acısını alın (isteğe bağlı durulayın) ve kıyılmış maydanozla birlikte kaseye ekleyin.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Ayrı küçük kapta zeytinyağı, taze sıkılmış limon suyu, tuz ve sumağı çırparak emülsiyon haline getirin.', timerMinutes: 1 },
      { stepNumber: 4, text: 'Sosu servisten hemen önce salatanın üzerine döküp nazikçe harmanlayarak taze servis yapın.', timerMinutes: 1 }
    ],
    tips: [
      'Salatayı doğradıktan sonra tuzu ve sosu mutlaka masaya getirirken ekleyin; erken tuzlamak domatesin sulanmasına sebep olur.',
      'Kırmızı soğan ve 1 tatlı kaşığı sumak çoban salataya meyhane usulü derinlik katar.'
    ],
    tags: ['Klasik', 'Vegan', 'Düşük Kalori'],
    imageUrl: '/recipes/s-1.jpg'
  },
  {
    id: 's-2',
    title: 'Mevsim Salata',
    category: 'salata',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'İnce kıyılmış kıvırcık marul, mor lahana, rendelenmiş havuç, turp ve taze yeşilliklerin nar ekşili zeytinyağlı sosla buluştuğu rengarenk vitamin deposu salata. Balık ve et sofralarının en çıtır ve ferah eşlikçisidir.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 105, protein: 2, carbs: 9, fat: 7, fiber: 4 },
    ingredients: [
      { name: 'Kıvırcık veya Göbek Marul', amount: '1/2 adet (yıkanıp kurutulmuş, ince kıyılmış)' },
      { name: 'Mor Lahana', amount: '1/4 küçük boy (çok ince kıyılmış)' },
      { name: 'Havuç & Kırmızı Turp', amount: '2 havuç (rendelenmiş), 4 küçük turp (ince dilimli)' },
      { name: 'Roka, Tere & Maydanoz', amount: 'Birer tutam' },
      { name: 'Sızma Zeytinyağı, Limon Suyu & Nar Ekşisi', amount: '3 yk zeytinyağı, 1 limon suyu, 1 yk nar ekşisi, 1 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'İnce kıydığınız mor lahanayı ayrı kasede yarım çay kaşığı tuz ve 1 yemek kaşığı limon suyuyla 1 dakika ovarak yumuşatıp rengini canlandırın.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Yıkanıp tamamen kurutulmuş kıvırcık marulu, roka ve maydanozu iri olmayan lokmalık parçalara doğrayın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Geniş salata tabağına yeşillikleri, rendelenmiş havuçları, turp dilimlerini ve ovulmuş mor lahanayı renk renk yerleştirin.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Zeytinyağı, kalan limon suyu, nar ekşisi ve tuzu çırpıp üzerine gezdirerek servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Yeşillikleri salata kurutucuda tamamen kurutmadan sos eklerseniz sos yapraklara tutunmaz, tabağın dibine akar.',
      'Mor lahanayı önceden limon ve tuzla ovmak sertliğini alır ve canlı pembe-mor renk verir.'
    ],
    tags: ['Vitamin Deposu', 'Düşük Kalori', 'Vegan'],
    imageUrl: '/recipes/s-2.jpg'
  },
  {
    id: 's-3',
    title: 'Akdeniz Salatası',
    category: 'salata',
    cuisine: 'turkish',
    cuisineOrigin: 'Akdeniz Mutfağı',
    description: 'Körpe marul, roka, çeri domates, salatalık, siyah zeytin, mısır ve küp beyaz peynirin kekikli, zeytinyağlı ve limonlu sosla harmanlandığı doyurucu Akdeniz klasiği. Öğle öğünü olarak tek başına bile hafif ve besleyici bir seçenektir.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 190, protein: 7, carbs: 10, fat: 14, fiber: 3 },
    ingredients: [
      { name: 'Akdeniz Yeşillikleri (Lolorosso, Kıvırcık, Roka)', amount: '1 demet karışık (kurutulmuş)' },
      { name: 'Çeri Domates & Salatalık', amount: '12 çeri domates (ikiye kesilmiş), 2 salatalık' },
      { name: 'Ezine Beyaz Peynir', amount: '120g (küp doğranmış)' },
      { name: 'Dilimlenmiş Siyah Zeytin & Haşlanmış Mısır', amount: '1/2 su bardağı siyah zeytin, 3 yemek kaşığı mısır' },
      { name: 'Sos: Zeytinyağı, Limon Suyu, Nar Ekşisi & Kekik', amount: '4 yk zeytinyağı, 1 limon suyu, 1 tatlı kaşığı nar ekşisi, 1 çk kekik' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yıkanıp tamamen kurulanmış Akdeniz yeşilliklerini elinizle lokmalık parçalara koparıp geniş salata kasesine alın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'İkiye bölünmüş çeri domatesleri, yarım ay doğranmış salatalıkları, siyah zeytin ve mısırı yeşilliklerin üzerine ekleyin.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Küçük kavanozda zeytinyağı, limon suyu, nar ekşisi, kekik ve çok az tuzu çalkalayarak sos hazırlayın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Sosun yarısını yeşilliklerle harmanlayın, en üste beyaz peynir küplerini ve kalan sosu gezdirerek servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Beyaz peynirleri ezilmemesi için salatayı karıştırdıktan sonra en son üzerine yerleştirin.',
      'İsterseniz üzerine 2 yemek kaşığı kavrulmuş ceviz içi de serpebilirsiniz.'
    ],
    tags: ['Akdeniz', 'Peynirli', 'Hafif'],
    imageUrl: '/recipes/s-3.jpg'
  },
  {
    id: 's-4',
    title: 'Kaşık Salata',
    category: 'salata',
    cuisine: 'turkish',
    cuisineOrigin: 'Güneydoğu Anadolu',
    description: 'Domates, salatalık, yeşil biber, kırmızı soğan ve cevizin bıçakla mercimek iriliğinde minicik doğranıp sumak, nar ekşisi ve sızma zeytinyağıyla buluşturulduğu meşhur kebap salatası. Adı gibi kaşıkla yenilen bu salata suyuna ekmek banmalık nefis sosuyla meşhurdur.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 165, protein: 3, carbs: 11, fat: 13, fiber: 3 },
    ingredients: [
      { name: 'Sert Olgun Domates', amount: '4 adet (çok minik tavla zarı gibi doğranmış)' },
      { name: 'Salatalık & Yeşil Sivri Biber', amount: '2 salatalık, 3 sivri biber (çok minik küp)' },
      { name: 'Kırmızı Soğan & Taze Maydanoz', amount: '1 küçük soğan, yarım demet maydanoz (incecik kıyılmış)' },
      { name: 'Ceviz İçi', amount: '1/2 çay bardağı (minik doğranmış)' },
      { name: 'Hakiki Nar Ekşisi, Sumak & Sızma Zeytinyağı', amount: '2.5 yk nar ekşisi, 1 tatlı kaşığı sumak, 4 yk zeytinyağı, 1 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Domateslerin çekirdekli sulu kısımlarını hafifçe ayırıp etli kısımlarını keskin bir bıçakla minicik küpler halinde doğrayın.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Salatalık, yeşil biber, kırmızı soğan ve maydanozu da aynı miniklikte doğrayıp çukur kaseye alın.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Üzerine zeytinyağı, hakiki nar ekşisi, sumak, tuz ve ince doğranmış ceviz içini ekleyip iyice karıştırın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Çukur servis tabağına alın ve kaşıkla sosundan alarak hemen servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Tüm malzemeleri birbirine eşit mercimek büyüklüğünde doğramak her kaşıkta bütün lezzetlerin gelmesini sağlar.',
      'Asla robottan çekmeyin; bıçakla doğranınca sebzeler suyunu bırakıp lapa olmaz, çıtır kalır.'
    ],
    tags: ['Güneydoğu', 'Kebap Yanı', 'Cevizli'],
    imageUrl: '/recipes/s-4.jpg'
  },
  {
    id: 's-5',
    title: 'Bostana Salatası',
    category: 'salata',
    cuisine: 'turkish',
    cuisineOrigin: 'Şanlıurfa Mutfağı',
    description: 'Şanlıurfa’nın buz gibi serinleten yöresel salatası; incecik doğranmış domates, salatalık, yeşil biber, semizotu ve taze nanenin isot, sumak ve bol nar ekşili buzlu sosla harmanlanmasıyla hazırlanır. Lahmacun ve çiğ köftenin en yakışan yancısıdır.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 120, protein: 2, carbs: 11, fat: 8, fiber: 3 },
    ingredients: [
      { name: 'Domates & Salatalık', amount: '3 domates, 2 salatalık (minicik doğranmış)' },
      { name: 'Yeşil Sivri Biber & Taze Soğan', amount: '3 biber, 3 dal taze soğan (ince kıyılmış)' },
      { name: 'Taze Semizotu & Maydanoz/Nane', amount: '1/2 demet semizotu yaprağı, çeyrek demet maydanoz-nane' },
      { name: 'Şanlıurfa İsotu & Sumak', amount: '1 tatlı kaşığı isot, 1 tatlı kaşığı sumak' },
      { name: 'Nar Ekşisi, Koruk Ekşisi/Limon & Zeytinyağı', amount: '2.5 yk nar ekşisi, yarım limon suyu, 3 yk zeytinyağı, 2-3 buz küpü' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Domates, salatalık, sivri biber ve taze soğanları olabildiğince minik şekilde doğrayın.', timerMinutes: 8 },
      { stepNumber: 2, text: 'Semizotu yapraklarını, maydanozu ve taze naneyi ince kıyıp salata kasesine ekleyin.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Üzerine zeytinyağı, nar ekşisi, limon suyu, isot, sumak, tuz ve 2 yemek kaşığı buzlu soğuk su (veya 2 buz küpü) koyup iyice harmanlayın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Çukur kaseye alıp kaşıkla ve sosuyla birlikte soğuk servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Gerçek Urfa bostanasına servisten önce atılan birkaç buz küpü ve buzlu su yaz sıcağında salatayı ferah tutar ve sosunu çoğaltır.',
      'İsot yerine normal pul biber de kullanabilirsiniz ancak Urfa isotu özgün rengi ve tadı verir.'
    ],
    tags: ['Şanlıurfa', 'Vegan', 'Ferah'],
    imageUrl: '/recipes/s-5.jpg'
  },
  {
    id: 's-6',
    title: 'Yeşil Mercimek Salatası',
    category: 'salata',
    cuisine: 'turkish',
    cuisineOrigin: 'Anadolu & Modern Mutfak',
    description: 'Dağılmadan diri kalacak şekilde haşlanmış yeşil mercimeğin köz kırmızı biber, kornişon turşu, taze soğan, dereotu ve nar ekşili zeytinyağı sosuyla buluştuğu yüksek proteinli doyurucu salata. Çay saatlerinin ve diyet öğünlerinin yıldızıdır.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 18,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 235, protein: 12, carbs: 29, fat: 8, fiber: 9 },
    ingredients: [
      { name: 'Yeşil Mercimek', amount: '1.5 su bardağı' },
      { name: 'Közlenmiş Kırmızı Kapya Biber', amount: '2 adet (küp doğranmış)' },
      { name: 'Kornişon Turşu & Haşlanmış Mısır', amount: '6 adet kornişon (küp), yarım su bardağı mısır' },
      { name: 'Taze Soğan, Maydanoz & Dereotu', amount: '4 dal taze soğan, çeyrekşer demet maydanoz-dereotu' },
      { name: 'Sızma Zeytinyağı, Nar Ekşisi & Limon Suyu', amount: '4 yk zeytinyağı, 2 yk nar ekşisi, yarım limon suyu, 1 çk kimyon, 1 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yıkanmış yeşil mercimeği üzerini 3 parmak geçecek suyla kabukları çatlamadan yumuşayana (diri kalacak şekilde) dek yaklaşık 18 dakika haşlayın ve soğuk sudan geçirip tamamen süzün.', timerMinutes: 18 },
      { stepNumber: 2, text: 'Köz kapya biberleri, kornişon turşuları, taze soğanları, dereotu ve maydanozu ince doğrayıp geniş kaseye alın.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Soğumuş mercimek ve mısırı ekleyip karıştırın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Zeytinyağı, nar ekşisi, limon suyu, kimyon ve tuzu çırpıp salataya yedirin; 30 dakika dinlendirdikten sonra ceviz veya narla süsleyip servis yapın.', timerMinutes: 3 }
    ],
    tips: [
      'Mercimekleri çok yumuşatıp kabuklarını soydurmayın; 18 dakikada diri bırakmak salatada tane tane görünüm sağlar.',
      'Kimyon eklemek hem lezzet katar hem de sindirimi kolaylaştırır.'
    ],
    tags: ['Yüksek Protein', 'Vegan', 'Çay Saati'],
    imageUrl: '/recipes/s-6.jpg'
  },
  {
    id: 's-7',
    title: 'Nohut Salatası',
    category: 'salata',
    cuisine: 'turkish',
    cuisineOrigin: 'Akdeniz & Türk Mutfağı',
    description: 'Haşlanmış nohudun renkli kapya biber, salatalık, çeri domates, kırmızı soğan, maydanoz ve kimyon-sumak-limonlu zeytinyağı sosuyla harmanlandığı hem hafif hem uzun süre tok tutan besleyici salata. Öğle yemeği veya meze olarak harikadır.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 255, protein: 10, carbs: 32, fat: 10, fiber: 8 },
    ingredients: [
      { name: 'Haşlanmış Nohut', amount: '2.5 su bardağı (süzülmüş)' },
      { name: 'Çeri Domates & Salatalık', amount: '10 çeri domates, 2 salatalık (küp doğranmış)' },
      { name: 'Kırmızı Kapya Biber & Kırmızı Soğan', amount: '1 kapya biber (küp), yarım kırmızı soğan (ince piyazlık)' },
      { name: 'Taze Maydanoz & Dereotu', amount: 'Yarım demet ince kıyılmış' },
      { name: 'Sos: Zeytinyağı, Limon Suyu, Kimyon & Sumak', amount: '4 yk zeytinyağı, 1 limon suyu, 1 çk kimyon, 1 çk sumak, 1 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Haşlanmış nohutları kaseye alın (isterseniz 1 yemek kaşığı yağ ve toz biberle tavada 5 dakika çıtırlaştırıp soğutabilirsiniz).', timerMinutes: 3 },
      { stepNumber: 2, text: 'Küp doğranmış domates, salatalık, kapya biber, ince kırmızı soğan ve kıyılmış yeşillikleri nohutların üzerine ekleyin.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Küçük kavanozda zeytinyağı, taze limon suyu, kimyon, sumak ve tuzu çalkalayın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Sosu döküp tüm malzemeleri harmanlayın; dilerseniz üzerine ufalanmış beyaz peynir veya avokado ekleyerek servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Nohut salatası dolapta 1-2 saat dinlendiğinde sosu içine çekip çok daha lezzetli olur.',
      'İsterseniz içine 1 tatlı kaşığı nar ekşisi de katabilirsiniz.'
    ],
    tags: ['Baklagil', 'Vegan', 'Doyurucu'],
    imageUrl: '/recipes/s-7.jpg'
  },
  {
    id: 's-8',
    title: 'Mor Lahana Salatası',
    category: 'salata',
    cuisine: 'turkish',
    cuisineOrigin: 'Lokanta & Ev Mutfağı',
    description: 'İncecik kıyılmış mor lahananın elma sirkesi, limon suyu ve tuzla ovularak yumuşatılıp zeytinyağı (veya isteğe bağlı süzme yoğurt ve havuçla) buluştuğu canlı renkli salata. Kebap, balık ve et yemeklerinin yanında iştah açıcı lokanta klasikidir.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 95, protein: 2, carbs: 8, fat: 6, fiber: 3 },
    ingredients: [
      { name: 'Orta Boy Mor (Kırmızı) Lahana', amount: '1/2 adet (incecik kıyılmış)' },
      { name: 'Üzüm veya Elma Sirkesi', amount: '3 yemek kaşığı' },
      { name: 'Taze Limon Suyu', amount: '1 adet limonun suyu' },
      { name: 'Sızma Zeytinyağı', amount: '3 yemek kaşığı' },
      { name: 'Deniz Tuzu & Toz Şeker', amount: '1.5 çay kaşığı tuz, yarım çay kaşığı şeker (isteğe bağlı)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Mor lahanayı bıçakla veya sebze soyucuyla olabildiğince ince şeritler halinde kıyıp derin kaseye alın.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Üzerine tuzu ve yarım çay kaşığı şekeri serpin; elinizle lahananın sertliği kırılıp suyunu hafifçe salana dek 2-3 dakika iyice ovun.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Sirkeyi ve limon suyunu ekleyip karıştırın (asitle buluşan mor lahana anında parlak yakut pembesi rengini alacaktır) ve 15 dakika bekletin.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Sızma zeytinyağını ekleyip harmanlayın; üzerine dereotu veya ceviz serperek servis yapın.', timerMinutes: 1 }
    ],
    tips: [
      'Lahanayı tuz ve şekerle elinizle ovmak hem diriliğini yumuşatır hem de sindirimini kolaylaştırır.',
      'Cam kavanozda kapağı kapalı halde buzdolabında 1 hafta boyunca tazeliğini korur.'
    ],
    tags: ['Düşük Kalori', 'Vegan', 'Lokanta Usulü'],
    imageUrl: '/recipes/s-8.jpg'
  },
  {
    id: 's-9',
    title: 'Börülce Salatası',
    category: 'salata',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege Mutfağı',
    description: 'Dağılmadan haşlanmış kuru veya taze börülcenin köz kapya biber, taze soğan, maydanoz, dereotu ve bol nar ekşili-sarımsaklı Ege zeytinyağı sosuyla harmanlandığı geleneksel salata. Hem meze masasında hem de hafif bir öğün olarak başroldedir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 25,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 225, protein: 10, carbs: 27, fat: 9, fiber: 7 },
    ingredients: [
      { name: 'Kuru Börülce', amount: '1.5 su bardağı (veya 500g taze börülce)' },
      { name: 'Közlenmiş Kırmızı Kapya Biber', amount: '2 adet (küp doğranmış)' },
      { name: 'Kornişon Turşu & Mısır', amount: '5 adet kornişon (minik küp), 3 yk mısır' },
      { name: 'Taze Soğan, Dereotu & Maydanoz', amount: '4 dal taze soğan, çeyrekşer demet dereotu-maydanoz' },
      { name: 'Sos: Sızma Zeytinyağı, Limon Suyu, Nar Ekşisi & Sarımsak', amount: '4 yk yağ, 1 limon suyu, 1.5 yk nar ekşisi, 1 diş sarımsak, 1 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kuru börülceyi yıkayıp tencereye alın; üzerini geçecek suyla taneler dağılmadan yumuşayana kadar yaklaşık 25 dakika haşlayıp süzün ve soğutun.', timerMinutes: 25 },
      { stepNumber: 2, text: 'Köz biberleri, kornişon turşuları, taze soğanları, dereotunu ve maydanozu ince doğrayın.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Soğumuş börülceleri tüm doğranmış malzemeler ve mısırla geniş bir kasede birleştirin.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Zeytinyağı, limon suyu, nar ekşisi, ezilmiş sarımsak ve tuzu çırpıp salataya gezdirin; 20 dakika sosu çekmesini bekleyip servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Börülce diğer baklagillere göre çok hızlı pişer; 20. dakikadan sonra sık sık kontrol edin ki kabukları patlamasın.',
      'Taze börülce mevsimindeyse aynı sosu haşlanmış taze börülceyle de hazırlayabilirsiniz.'
    ],
    tags: ['Ege', 'Baklagil', 'Vegan'],
    imageUrl: '/recipes/s-9.jpg'
  },
  {
    id: 's-10',
    title: 'Taze Fasulye Salatası',
    category: 'salata',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege & Modern Mutfak',
    description: 'Buharda veya kaynar suda canlı yeşil rengini kaybetmeden diri şekilde haşlanıp buzlu şoklanan körpe taze fasulyelerin; çeri domates, kırmızı soğan, sarımsak ve hardallı-limonlu zeytinyağı sosuyla harmanlandığı hafif yaz salatası. Hem göz alıcı hem çok sağlıklıdır.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 8,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 135, protein: 3, carbs: 11, fat: 9, fiber: 4 },
    ingredients: [
      { name: 'Körpe Taze Fasulye (Ayşe Kadın veya Şeker)', amount: '400g (uçları alınmış, ikiye bölünmüş)' },
      { name: 'Çeri Domates & Kırmızı Soğan', amount: '12 çeri domates (ikiye kesilmiş), yarım kırmızı soğan (ince piyazlık)' },
      { name: 'Kavrulmuş File Badem veya Ceviz', amount: '2 yemek kaşığı' },
      { name: 'Taze Maydanoz veya Fesleğen', amount: '1/4 demet' },
      { name: 'Sos: Zeytinyağı, Limon Suyu, Hardal & Sarımsak', amount: '4 yk yağ, 1 limon suyu, 1 tatlı kaşığı hardal, 1 diş sarımsak, 1 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Derin tencerede tuzlu su kaynatın; taze fasulyeleri atıp canlı yeşil rengini koruyarak çıtır-diri kalana kadar sadece 6-7 dakika haşlayın.', timerMinutes: 7 },
      { stepNumber: 2, text: 'Fasulyeleri süzüp anında buzlu soğuk su dolu kaba aktarın (renk şoklama işlemi zümrüt yeşilini korur) ve kağıt havluyla kurulayın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Kasede zeytinyağı, limon suyu, hardal, ezilmiş sarımsak ve tuzu krema kıvamına gelene dek çırpın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Kurulanan fasulyeleri çeri domates, ince kırmızı soğan ve kıyılmış yeşilliklerle soslayıp üzerine kavrulmuş badem veya ceviz serperek servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Haşlar haşlamaz buzlu suya daldırmak fasulyelerin hem rengini zümrüt yeşili tutar hem de yumuşayıp sönmesini önler.',
      'İçine biraz tulum veya beyaz peynir ufalamak da çok yakışır.'
    ],
    tags: ['Düşük Kalori', 'Ege', 'Vegan'],
    imageUrl: '/recipes/s-10.jpg'
  },
  {
    id: 's-11',
    title: 'Şehriyeli Tavuk Salatası',
    category: 'salata',
    cuisine: 'turkish',
    cuisineOrigin: 'Modern Türk Mutfağı',
    description: 'Kavrularak tavuk suyunda demlenmiş arpa şehriyelerin didilmiş haşlanmış tavuk göğsü, renkli biber, kornişon turşu, mısır ve dereotuyla birleştiği doyurucu salata. Gün sofralarının ve pratik öğle yemeklerinin vazgeçilmez lezzetidir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 20,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 310, protein: 21, carbs: 32, fat: 11, fiber: 3 },
    ingredients: [
      { name: 'Arpa Şehriye', amount: '1.5 su bardağı' },
      { name: 'Tavuk Göğsü', amount: '350g (haşlanıp ince didilmiş)' },
      { name: 'Kırmızı Kapya Biber & Kornişon Turşu', amount: '1 büyük kapya biber, 6 kornişon turşu (küp)' },
      { name: 'Haşlanmış Mısır & Taze Soğan/Dereotu', amount: '1/2 sb mısır, 3 taze soğan, çeyrek demet dereotu' },
      { name: 'Sos: Zeytinyağı, Limon Suyu, Nar Ekşisi & Mayonez/Yoğurt (isteğe bağlı)', amount: '4 yk zeytinyağı, 1 limon suyu, 1 yk nar ekşisi, 1 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tavuk göğsünü tuzlu suda 15 dakika haşlayıp suyunu ayırın ve etleri incecik didin.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Pilav tenceresinde 2 yemek kaşığı sıvı yağda arpa şehriyeleri yarısı kahverengi olana dek 4 dakika kavurun; ayırdığınız tavuk suyundan 2.5 su bardağı ekleyip suyunu çekene dek 10 dakika pişirerek soğumaya bırakın.', timerMinutes: 14 },
      { stepNumber: 3, text: 'Geniş kasede soğumuş arpa şehriyeleri, didilmiş tavukları, minik doğranmış kapya biberi, kornişon turşuyu, mısırı, taze soğan ve dereotunu karıştırın.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Zeytinyağı, limon suyu, nar ekşisi, tuz ve karabiberi ekleyip harmanlayarak soğuk servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Şehriyeyi tavuk suyunda pişirmek salataya ekstra lezzet katar.',
      'Arzu ederseniz içine 2 yemek kaşığı süzme yoğurt + 1 yemek kaşığı mayonez ekleyerek kremalı versiyonunu da yapabilirsiniz.'
    ],
    tags: ['Doyurucu', 'Tavuklu', 'Gün Sofrası'],
    imageUrl: '/recipes/s-11.jpg'
  },
  {
    id: 's-12',
    title: 'Bulgur Salatası',
    category: 'salata',
    cuisine: 'turkish',
    cuisineOrigin: 'Anadolu (Kısır Usulü)',
    description: 'İnce bulgurun domates ve biber salçası, nar ekşisi, taze soğan, kıvırcık marul, maydanoz ve nane ile yoğrulmadan harmanlandığı klasik kısır tarzı bulgur salatası. Yanında turşu ve marul yapraklarıyla çay saatlerinin baş tacıdır.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 0,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 255, protein: 7, carbs: 42, fat: 7, fiber: 7 },
    ingredients: [
      { name: 'İnce Köftelik Bulgur', amount: '2 su bardağı' },
      { name: 'Kaynar Su', amount: '1.5 - 2 su bardağı (bulguru ıslatmak için)' },
      { name: 'Domates & Biber Salçası', amount: '1 yk domates, 1 yk tatlı/acı biber salçası' },
      { name: 'Taze Soğan, Maydanoz, Nane & Kıvırcık Marul', amount: '5 sap soğan, yarımşar demet maydanoz-nane, 5 yaprak marul' },
      { name: 'Domates & Salatalık', amount: '2 domates, 2 salatalık (küp doğranmış)' },
      { name: 'Sızma Zeytinyağı, Nar Ekşisi, Limon & Kimyon', amount: '1/2 sb zeytinyağı, 3 yk nar ekşisi, 1 limon suyu, 1 çk kimyon, 1.5 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'İnce bulguru derin kaba alıp üzerine 1.5 - 2 su bardağı kaynar su gezdirin; kapağını kapatıp 15 dakika şişmesini bekleyin.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Şişen bulguru çatalla havalandırın; üzerine salçaları, kimyonu, tuzu, zeytinyağını, nar ekşisini ve limon suyunu ekleyip bulgur salçayı eşit alana dek iyice karıştırın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'İnce doğranmış taze soğan, maydanoz, nane, doğranmış domates, salatalık ve kıvırcık marulları katıp ezmeden harmanlayın.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Salata kasesine veya marul yapraklarının içine paylaştırıp kornişon turşu eşliğinde servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Domates ve marulu mutlaka en son, bulgur tamamen soğuduktan sonra ekleyin ki yeşillikler diriliğini korusun.',
      'Salçayı 2 yemek kaşığı zeytinyağında 1 dakika ısıtıp bulgura katmak çiğ salça tadını alır.'
    ],
    tags: ['Çay Saati', 'Vegan', 'Anadolu'],
    imageUrl: '/recipes/s-12.jpg'
  },
  {
    id: 's-13',
    title: 'Narlı Yeşil Salata',
    category: 'salata',
    cuisine: 'turkish',
    cuisineOrigin: 'Akdeniz & Modern Türk',
    description: 'Bebek roka, ıspanak ve marul yapraklarının yakut gibi parlayan taze nar taneleri, karamelize ceviz (veya çiğ ceviz), tulum peyniri ve bal-hardal-nar ekşili sosla buluştuğu göz alıcı sonbahar-kış salatası. Davet sofralarında tabağıyla ışıldar.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 215, protein: 7, carbs: 14, fat: 15, fiber: 3 },
    ingredients: [
      { name: 'Bebek Roka, Marul & Körpe Ispanak', amount: '1 demet karışık (kurutulmuş)' },
      { name: 'Ayıklanmış Taze Nar Taneleri', amount: '1 su bardağı' },
      { name: 'Ceviz İçi & Tulum/Beyaz Peynir', amount: '1/2 su bardağı iri ceviz, 80g ufalanmış peynir' },
      { name: 'Kırmızı Soğan', amount: '1/2 küçük (çok ince halka)' },
      { name: 'Sos: Zeytinyağı, Nar Ekşisi, Limon & Bal', amount: '3 yk zeytinyağı, 1.5 yk nar ekşisi, yarım limon, 1 tatlı kaşığı bal, tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yeşillikleri yıkayıp salata kurutucuda kurutun ve geniş yayvan bir servis tabağına yayın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Küçük kavanozda zeytinyağı, nar ekşisi, limon suyu, bal ve tuzu iyice çalkalayarak parlak sos elde edin.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Yeşillikleri sosun yarısıyla harmanlayın; üzerine ayıklanmış taze nar tanelerini, iri ceviz içini, kırmızı soğan halkalarını ve ufalanmış tulum peynirini serpiştirin.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Kalan sosu en üste gezdirip bekletmeden servis yapın.', timerMinutes: 1 }
    ],
    tips: [
      'Cevizleri yağsız tavada 2 dakika hafifçe kavurup eklemek salataya nefis bir çıtırtı ve koku katar.',
      'Narı kabuğundan sıçratmadan kolayca ayıklamak için su dolu kapta ayıklayabilirsiniz.'
    ],
    tags: ['Şık Sunum', 'Antioksidan', 'Kış'],
    imageUrl: '/recipes/s-13.jpg'
  },
  {
    id: 's-14',
    title: 'Hellim Peynirli Salata',
    category: 'salata',
    cuisine: 'turkish',
    cuisineOrigin: 'Kıbrıs & Akdeniz Mutfağı',
    description: 'Döküm tavada yağsız ızgaralanmış sıcak hellim peyniri dilimlerinin körpe yeşillikler, çeri domates, salatalık, kuru kayısı/ceviz ve ballı hardal sosuyla buluştuğu tok tutan öğün salatası. Sıcak peynirle soğuk çıtır yeşilliklerin harika kontrastını sunar.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 6,
    servings: 2,
    difficulty: 'Kolay',
    nutrition: { calories: 330, protein: 19, carbs: 12, fat: 23, fiber: 3 },
    ingredients: [
      { name: 'Kıbrıs Hellim Peyniri', amount: '160g (0.8 cm kalınlığında dilimlenmiş)' },
      { name: 'Karışık Akdeniz Yeşillikleri & Roka', amount: '1 büyük kase (kurutulmuş)' },
      { name: 'Çeri Domates & Salatalık', amount: '10 çeri domates, 1 salatalık' },
      { name: 'Ceviz İçi & Kuru Turna Yemişi/Kayısı', amount: '2 yk ceviz, 2 adet doğranmış kuru kayısı' },
      { name: 'Sos: Zeytinyağı, Limon Suyu, Hardal & Bal', amount: '3 yk yağ, 1 yk limon suyu, 1 tatlı kaşığı hardal, 1 çay kaşığı bal' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yeşillikleri, ikiye bölünmüş çeri domatesleri, salatalığı ve kuru meyveleri geniş kaseye alın.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Zeytinyağı, limon suyu, hardal, bal ve çok az karabiberi çırpıp yeşilliklerle karıştırın ve tabaklara paylaştırın (hellim tuzlu olduğu için sosa ekstra tuz koymayın).', timerMinutes: 2 },
      { stepNumber: 3, text: 'Döküm veya yapışmaz tavayı yüksek ateşte ısıtıp hellim dilimlerini yağ koymadan her iki yüzü altın iz alana kadar 2\'şer dakika ızgaralayın.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Sıcak kızarmış hellimleri yeşilliklerin üzerine yerleştirip ceviz serperek hemen servis edin.', timerMinutes: 1 }
    ],
    tips: [
      'Hellimi pişirir pişirmez salataya koyup servis edin; beklerse sertleşir.',
      'Tavada çok hafif yağ veya kekik serperek kızartmak peynirin aromasına harika bir dokunuş katar.'
    ],
    tags: ['Yüksek Protein', 'Öğün Salatası', 'Kıbrıs'],
    imageUrl: '/recipes/s-14.jpg'
  },
  {
    id: 's-15',
    title: 'Tahinli Köz Patlıcan Salatası',
    category: 'salata',
    cuisine: 'turkish',
    cuisineOrigin: 'Orta Doğu & Akdeniz (Mütebbel Tarzı)',
    description: 'İs kokulu közlenmiş patlıcanların halis tahin, taze limon suyu, sarımsak, süzme yoğurt ve zeytinyağıyla harmanlanıp üzerine nar taneleri ve maydanoz serpildiği ipeksi meze salatası. Etten ve balıktan rol çalan efsanevi lezzetlerden biridir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 195, protein: 5, carbs: 11, fat: 15, fiber: 4 },
    ingredients: [
      { name: 'Bostan Patlıcanı', amount: '3 adet büyük' },
      { name: 'Halis Tahin & Süzme Yoğurt', amount: '3 yemek kaşığı tahin, 3 yemek kaşığı süzme yoğurt' },
      { name: 'Taze Limon Suyu & Sarımsak', amount: '1 adet limon suyu, 2 diş ezilmiş sarımsak' },
      { name: 'Sızma Zeytinyağı & Kimyon', amount: '3 yk zeytinyağı, yarım çk kimyon, 1 çk tuz' },
      { name: 'Nar Taneleri & Maydanoz', amount: 'Süsleme için 2\'şer yemek kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Patlıcanları birkaç yerinden bıçakla delip ocak ateşinde veya 220°C fırında kabukları yanıp içi tamamen yumuşayana kadar 20 dakika közleyin.', timerMinutes: 20 },
      { stepNumber: 2, text: 'Soyduğunuz patlıcanları süzgeçte 5 dakika bekletip acı suyunu süzün, ardından bıçakla incecik kıyın.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Derin kasede tahin, süzme yoğurt, limon suyu, ezilmiş sarımsak, kimyon ve tuzu pürüzsüz çırpın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Közlenmiş patlıcanı tahinli karışıma ekleyip harmanlayın; yayvan tabağa alıp üzerine zeytinyağı, nar taneleri ve maydanoz gezdirerek servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Süzme yoğurt eklemeden tamamen vegan yapmak isterseniz sadece 4 yemek kaşığı tahin ve 2 yemek kaşığı buzlu su ile de çırpabilirsiniz.',
      'Patlıcanların kabuğundan ufak yanık taneler kalmamasına özen gösterin.'
    ],
    tags: ['Köz', 'Tahinli', 'Orta Doğu'],
    imageUrl: '/recipes/s-15.jpg'
  },
  {
    id: 's-16',
    title: 'Sezar Salata',
    category: 'salata',
    cuisine: 'world',
    cuisineOrigin: 'Klasik Bistro',
    description: 'Çıtır Yedikule marulu yapraklarının sarımsaklı parmesan sos, ev yapımı sarımsaklı kruton ekmek kıtırları ve ızgara tavuk dilimleriyle buluştuğu dünyaca ünlü klasik. Ançüezsiz pratik ev sosuyla dışarıda yediklerinizden bile daha lezzetli olur.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 10,
    servings: 2,
    difficulty: 'Kolay',
    nutrition: { calories: 390, protein: 28, carbs: 20, fat: 22, fiber: 3 },
    ingredients: [
      { name: 'Çıtır Yedikule veya Göbek Marul', amount: '1 adet orta boy (iri doğranmış)' },
      { name: 'Tavuk Göğsü', amount: '250g (ızgara pişirilip dilimlenmiş)' },
      { name: 'Kruton: Bayat Ekmek Küpleri', amount: '1.5 su bardağı (1 yk zeytinyağı ve sarımsakla fırınlanmış)' },
      { name: 'Tıraşlanmış Eski Parmesan Peyniri', amount: '1/2 su bardağı' },
      { name: 'Sos: Mayonez, Yoğurt, Limon, Hardal, Sarımsak & Parmesan', amount: '3 yk mayonez, 1 yk yoğurt, 1 limon suyu, 1 tatlı kaşığı hardal, 1 diş sarımsak, 2 yk rendelenmiş parmesan' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Küp ekmekleri 1 yemek kaşığı zeytinyağı ve az sarımsak tozuyla karıştırıp 190°C fırında 8 dakika çıtır kruton olana dek kızartın.', timerMinutes: 8 },
      { stepNumber: 2, text: 'Tuz ve karabiber serptiğiniz tavuk göğsünü az yağlı tavada her yüzü 4\'er dakika altın kızarana dek ızgara yapıp ince dilimleyin.', timerMinutes: 8 },
      { stepNumber: 3, text: 'Kasede mayonez, yoğurt, limon suyu, hardal, ezilmiş sarımsak, rendelenmiş parmesan ve karabiberi (gerekirse 1 yk suyla açarak) pürüzsüz çırpın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Buz gibi soğuk ve tamamen kuru marul yapraklarını sosla güzelce harmanlayıp tabağa alın; üzerine çıtır krutonları, sıcak tavuk dilimlerini ve parmesan yapraklarını koyup servis edin.', timerMinutes: 3 }
    ],
    tips: [
      'Marulları yıkadıktan sonra buzdolabında 15 dakika bekletmek o meşhur kütür kütür çıtırlığı verir.',
      'Krutonları sosladıktan hemen sonra en üste koyun ki yumuşamasın.'
    ],
    tags: ['Dünya Mutfağı', 'Yüksek Protein', 'Tavuklu'],
    imageUrl: '/recipes/s-16.jpg'
  },
  {
    id: 's-17',
    title: 'Ton Balıklı Salata',
    category: 'salata',
    cuisine: 'world',
    cuisineOrigin: 'Akdeniz & Fit Mutfak',
    description: 'Zeytinyağlı konserve ton balığının taze roka, marul, haşlanmış mısır, çeri domates, kornişon turşu ve kırmızı soğanla buluştuğu 10 dakikalık yüksek proteinli öğün salatası. Spor sonrası veya yoğun iş günlerinde en pratik ve doyurucu tercihtir.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 0,
    servings: 2,
    difficulty: 'Kolay',
    nutrition: { calories: 270, protein: 26, carbs: 11, fat: 14, fiber: 3 },
    ingredients: [
      { name: 'Konserve Ton Balığı', amount: '2 adet küçük (160g net, süzülmüş)' },
      { name: 'Karışık Marul, Roka & Maydanoz', amount: '1 büyük kase (kurutulmuş)' },
      { name: 'Çeri Domates, Salatalık & Kırmızı Soğan', amount: '8 çeri domates, 1 salatalık, çeyrek kırmızı soğan' },
      { name: 'Haşlanmış Mısır & Kornişon Turşu', amount: '3 yk mısır, 4 adet kornişon (dilimli)' },
      { name: 'Sos: Zeytinyağı, Limon Suyu & Hardal', amount: '2 yk zeytinyağı, 1 limon suyu, 1 çk hardal, yarım çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yıkanıp kurulanmış yeşillikleri geniş kaseye alın; doğranmış çeri domates, salatalık, ince kırmızı soğan, kornişon turşu ve mısırı ekleyin.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Zeytinyağı, taze limon suyu, hardal ve tuzu çırpıp sebzelerle harmanlayın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Salatayı tabağa alın, üzerine fazla yağı süzülmüş ton balığı parçalarını (ezmeden iri parçalar halinde) ve limon dilimlerini yerleştirerek servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Ton balığının kendi yağını süzüp yerine taze sızma zeytinyağı ve limon kullanmak tadını çok daha hafif ve taze yapar.',
      'İsterseniz haşlanmış yumurta veya siyah zeytin de ekleyebilirsiniz.'
    ],
    tags: ['Yüksek Protein', '10 Dakika', 'Diyet'],
    imageUrl: '/recipes/s-17.jpg'
  },
  {
    id: 's-18',
    title: 'Yunan Salatası',
    category: 'salata',
    cuisine: 'world',
    cuisineOrigin: 'Yunan & Ege Mutfağı (Horiatiki)',
    description: 'Yeşillik kullanılmadan sadece iri doğranmış sulu domates, salatalık, yeşil dolmalık biber, kırmızı soğan halkaları, Kalamata zeytini ve tepesinde bütün dilim beyaz peynirle (Feta) hazırlanan otantik Yunan salatası. Kekik ve sızma zeytinyağı aromasıyla yazın en saf lezzetidir.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 220, protein: 8, carbs: 10, fat: 17, fiber: 3 },
    ingredients: [
      { name: 'Sulu Olgun Domates', amount: '4 adet (iri elma dilimi kesilmiş)' },
      { name: 'Salatalık & Yeşil Dolmalık Biber', amount: '2 salatalık (kalın yarım ay), 1 yeşil biber (halka)' },
      { name: 'Kırmızı Soğan', amount: '1 küçük (ince halkalar)' },
      { name: 'Kalamata veya İri Siyah Zeytin', amount: '12-15 adet bütün' },
      { name: 'Kalıp Beyaz Peynir (Feta)', amount: '150g (kalın tek dilim halinde)' },
      { name: 'Sızma Zeytinyağı, Kırmızı Şarap/Üzüm Sirkesi & Kekik', amount: '4 yk zeytinyağı, 1 yk sirke, 1.5 çay kaşığı kuru kekik' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş yayvan salata tabağına iri doğranmış domatesleri, kalın doğranmış salatalıkları, yeşil biber ve kırmızı soğan halkalarını yerleştirin.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Üzerine zeytinleri serpiştirin; sızma zeytinyağı, 1 yemek kaşığı sirke ve tuzu gezdirip hafifçe karıştırın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Salatanın tam ortasına ufalamadan bütün kalıp dilim beyaz peyniri koyun; peynirin üzerine ekstra zeytinyağı ve bol kuru kekik serpip hemen servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Orijinal Yunan salatasında marul bulunmaz; domatesin suyu zeytinyağı ve kekikle birleşip ekmek banmalık nefis bir sos oluşturur.',
      'Peyniri küp küp kesmek yerine bütün kalıp koymak geleneksel sunumdur.'
    ],
    tags: ['Ege', 'Peynirli', 'Pratik'],
    imageUrl: '/recipes/s-18.jpg'
  },
  {
    id: 's-19',
    title: 'Caprese Salata',
    category: 'salata',
    cuisine: 'world',
    cuisineOrigin: 'İtalyan (Capri) Mutfağı',
    description: 'İtalyan bayrağının renklerini taşıyan; etli olgun pembe domates dilimleri, taze manda mozzarella peyniri ve taptaze fesleğen yapraklarının kaliteli sızma zeytinyağı ve balzamik glaze ile dizildiği 5 dakikalık başyapıt. Sadeliğin en lezzetli halidir.',
    prepTimeMinutes: 8,
    cookTimeMinutes: 0,
    servings: 2,
    difficulty: 'Kolay',
    nutrition: { calories: 275, protein: 14, carbs: 7, fat: 21, fiber: 1.5 },
    ingredients: [
      { name: 'Olgun Pembe veya Etli Domates', amount: '2 büyük (0.5 cm halka dilimlenmiş)' },
      { name: 'Taze Suda Mozzarella Peyniri', amount: '1 top (125-150g, aynı kalınlıkta dilimlenmiş)' },
      { name: 'Taze Fesleğen Yaprakları', amount: '10-12 yaprak' },
      { name: 'Kaliteli Sızma Zeytinyağı & Balzamik Glaze', amount: '3 yemek kaşığı zeytinyağı, 1 yk balzamik sos' },
      { name: 'İri Deniz Tuzu & Taze Çekilmiş Karabiber', amount: 'Yarımşar çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Oda sıcaklığındaki domatesleri ve suyu süzülmüş taze mozzarella topunu eşit kalınlıkta halkalar halinde dilimleyin.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Düz servis tabağına bir dilim domates, bir dilim mozzarella, bir yaprak taze fesleğen olacak şekilde sırayla hafif üst üste dizin.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Üzerine sızma zeytinyağı, balzamik glaze (veya sirke), iri deniz tuzu ve taze çekilmiş karabiber gezdirip bekletmeden servis edin.', timerMinutes: 1 }
    ],
    tips: [
      'Domatesleri asla buzdolabından yeni çıkmış buz gibi halde kullanmayın; oda sıcaklığındaki domatesin aroması kat kat güçlüdür.',
      'Klasik sert kaşar değil mutlaka suda satılan taze beyaz mozzarella kullanın.'
    ],
    tags: ['İtalyan', '5 Dakika', 'Peynirli'],
    imageUrl: '/recipes/s-19.jpg'
  },
  {
    id: 's-20',
    title: 'Kinoa Salatası',
    category: 'salata',
    cuisine: 'world',
    cuisineOrigin: 'Modern Fit Mutfak',
    description: 'Acılığı yıkanarak haşlanmış beyaz/üç renkli kinoanın küp salatalık, renkli biber, çeri domates, avokado, nar ve bol maydanozla nar ekşili zeytinyağı sosunda harmanlandığı süper besin salatası. Yüksek bitkisel proteini ve glutensiz yapısıyla diyetlerin bir numarasıdır.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 255, protein: 8, carbs: 29, fat: 12, fiber: 6 },
    ingredients: [
      { name: 'Kinoa (Beyaz veya Üç Renkli)', amount: '1 su bardağı (iyice yıkanmış)' },
      { name: 'Su', amount: '2 su bardağı (haşlamak için)' },
      { name: 'Salatalık, Çeri Domates & Kapya Biber', amount: '2 salatalık, 10 çeri domates, 1 kapya biber' },
      { name: 'Avokado & Taze Maydanoz/Nane', amount: '1/2 avokado, yarım demet maydanoz, 5 dal nane' },
      { name: 'Sos: Zeytinyağı, Limon Suyu & Nar Ekşisi', amount: '3 yk yağ, 1 limon suyu, 1.5 yk nar ekşisi, 1 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kinoayı ince süzgeçte akan soğuk su altında 1 dakika elinizle ovalayarak iyice yıkayın (üzerindeki acı saponin tabakasını alır).', timerMinutes: 2 },
      { stepNumber: 2, text: 'Küçük tencerede 1 su bardağı kinoayı 2 su bardağı su ve 1 tutam tuzla kısık ateşte suyu tamamen çekip beyaz spiralleri çıkana kadar 15 dakika haşlayın ve kapağı kapalı 10 dakika dinlendirip soğutun.', timerMinutes: 15 },
      { stepNumber: 3, text: 'Küp doğranmış salatalık, domates, kapya biber, avokado ve ince kıyılmış bol maydanoz-naneyi kaseye alın; soğumuş kinoayı ekleyin.', timerMinutes: 6 },
      { stepNumber: 4, text: 'Zeytinyağı, limon suyu, nar ekşisi ve tuzu çırpıp salatayla karıştırarak nar veya cevizle servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Kinoayı haşlamadan önce süzgeçte iyice yıkamazsanız acımsı bir tat kalır; mutlaka durulayın.',
      'Soğuması için kinoayı geniş bir tabağa yaymak yapışmadan tane tane olmasını sağlar.'
    ],
    tags: ['Süper Besin', 'Glutensiz', 'Vegan'],
    imageUrl: '/recipes/s-20.jpg'
  },
  {
    id: 's-21',
    title: 'Tabule',
    category: 'salata',
    cuisine: 'world',
    cuisineOrigin: 'Lübnan & Orta Doğu Mutfağı',
    description: 'Başrolünde bulgurun değil incecik kıyılmış taptaze maydanoz ve nanenin yer aldığı, az miktarda ince bulgur, küp domates, taze soğan ve bol limonlu zeytinyağıyla hazırlanan ferahlatıcı Lübnan salatası. Zümrüt yeşili görüntüsü ve taze nane kokusuyla kebap sofralarına nefes aldırır.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 175, protein: 4, carbs: 18, fat: 10, fiber: 4 },
    ingredients: [
      { name: 'Taze Maydanoz', amount: '2 büyük demet (sapları alınmış, çok ince kıyılmış)' },
      { name: 'Taze Nane & Taze Soğan', amount: '1/2 demet taze nane, 4 dal taze soğan (incecik)' },
      { name: 'İnce Köftelik Bulgur', amount: '1/2 su bardağı (sadece az miktar)' },
      { name: 'Sert Olgun Domates', amount: '3 adet (çekirdekleri alınıp minik küp doğranmış)' },
      { name: 'Taze Limon Suyu & Sızma Zeytinyağı', amount: '1.5 adet limonun suyu, 4 yk zeytinyağı, 1 çk tuz, yarım çk yenibahar' }
    ],
    instructions: [
      { stepNumber: 1, text: 'İnce bulguru kasede yarım limon suyu ve yarım çay bardağı soğuk suyla karıştırıp 15 dakika şişmeye bırakın (kaynar su yerine limon suyunda şişirilir).', timerMinutes: 15 },
      { stepNumber: 2, text: 'Maydanoz ve naneyi yıkayıp kağıt havluyla tamamen kuruttuktan sonra keskin bıçakla ezmeden çok ince kıyın.', timerMinutes: 8 },
      { stepNumber: 3, text: 'Minicik doğranmış domates ve taze soğanları yeşilliklerle geniş kasede birleştirip şişmiş bulguru ekleyin.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Kalan limon suyu, sızma zeytinyağı, tuz ve yenibaharı ekleyip nazikçe harmanlayarak hemen servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Kısır ile tabule arasındaki fark; tabulede bulgur değil maydanoz ana malzemedir ve kesinlikle salça konmaz.',
      'Maydanozları ıslakken doğrarsanız kararır ve yapışır; mutlaka kuruttuktan sonra doğrayın.'
    ],
    tags: ['Lübnan', 'Vegan', 'Ferah'],
    imageUrl: '/recipes/s-21.jpg'
  },
  {
    id: 's-22',
    title: 'Waldorf Salatası',
    category: 'salata',
    cuisine: 'world',
    cuisineOrigin: 'New York & Klasik Dünya Mutfağı',
    description: 'Kütür kütür ekşi yeşil elma, ince doğranmış taze kereviz sapı, çekirdeksiz tatlı üzüm ve kavrulmuş cevizlerin yoğurtlu-mayonezli limon sosuyla marul yaprakları üzerinde buluştuğu efsanevi klasik. Meyve, kuruyemiş ve kıtır kereviz uyumuyla şaşırtıcı derecede ferahdır.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 250, protein: 5, carbs: 18, fat: 18, fiber: 3.5 },
    ingredients: [
      { name: 'Kütür Yeşil Elma (Granny Smith)', amount: '2 adet (kabuklu küp doğranmış)' },
      { name: 'Taze Kereviz Sapı', amount: '3 dal (lifleri sıyrılıp ince yarım ay doğranmış)' },
      { name: 'Çekirdeksiz Üzüm (Kırmızı/Yeşil)', amount: '1 su bardağı (ikiye bölünmüş)' },
      { name: 'Kavrulmuş Ceviz İçi', amount: '3/4 su bardağı (iri kırılmış)' },
      { name: 'Sos: Süzme Yoğurt, Mayonez, Limon & Bal', amount: '3 yk yoğurt, 2 yk mayonez, 1 yk limon suyu, 1 tatlı kaşığı bal, tuz-karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Küp doğradığınız yeşil elmaların kararmaması için üzerlerine hemen limon suyunun yarısını gezdirin.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Küçük kasede süzme yoğurt, mayonez, kalan limon suyu, bal, tuz ve karabiberi pürüzsüz çırpın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Elma, ince doğranmış kereviz sapı, ikiye bölünmüş üzümler ve cevizlerin çoğunu sosla nazikçe harmanlayın.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Tabaklara serilmiş çıtır marul yapraklarının üzerine doldurup kalan cevizlerle süsleyerek soğuk servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Cevizleri yağsız tavada 2-3 dakika hafifçe kavurmak salataya muazzam bir fındıksı aroma katar.',
      'Mayonez miktarını azaltıp süzme yoğurdu artırarak daha hafif ve diyet dostu yapabilirsiniz.'
    ],
    tags: ['Meyveli', 'Cevizli', 'Klasik'],
    imageUrl: '/recipes/s-22.jpg'
  },
  {
    id: 's-23',
    title: 'Nicoise Salata',
    category: 'salata',
    cuisine: 'world',
    cuisineOrigin: 'Fransız (Nice) Mutfağı',
    description: 'Fransa’nın Riviera kıyılarından gelen; ton balığı, kayısı kıvamında haşlanmış yumurta, haşlanmış taze fasulye, bebek patates, domates ve siyah zeytinlerin hardallı Fransız vinegret sosuyla tabağa dizildiği eksiksiz bir öğün salatası.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    servings: 2,
    difficulty: 'Kolay',
    nutrition: { calories: 390, protein: 28, carbs: 22, fat: 21, fiber: 5 },
    ingredients: [
      { name: 'Konserve Ton Balığı (iri parça)', amount: '160g (süzülmüş)' },
      { name: 'Yumurta', amount: '2 adet (7 dakika haşlanmış, dörde bölünmüş)' },
      { name: 'Bebek Patates & Taze Fasulye', amount: '150g bebek patates, 150g taze fasulye (haşlanmış)' },
      { name: 'Çeri Domates, Marul & Siyah Zeytin', amount: '8 çeri domates, 1 kase marul, 10 siyah zeytin' },
      { name: 'Fransız Sos: Zeytinyağı, Limon/Sirke, Dijon Hardal & Sarımsak', amount: '4 yk yağ, 1.5 yk sirke/limon, 1 tatlı kaşığı hardal, 1 diş sarımsak, tuz-karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Bebek patatesleri 15 dakika haşlayıp dilimleyin; taze fasulyeleri ayrı suda 6 dakika haşlayıp buzlu suda soğutun. Yumurtaları 7-8 dakika haşlayıp soyun.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Küçük kavanozda zeytinyağı, sirke/limon suyu, Dijon hardal, ezilmiş sarımsak, tuz ve karabiberi krema gibi olana dek çalkalayın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Geniş servis tabağına marul yapraklarını serin; üzerine gruplar halinde haşlanmış patatesleri, yeşil fasulyeleri, çeri domatesleri, zeytinleri, yumurtaları ve ton balığını düzenli yerleştirin.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Hazırladığınız hardallı sosu tüm tabağa gezdirip taze karabiber serperek hemen servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Nicoise salatanın özelliği malzemeleri karıştırmak yerine renk blokları halinde tabağa sanat eseri gibi dizmektir.',
      'Patatesler ılıkken birkaç kaşık vinegret sosla karıştırılırsa sosu sünger gibi çeker.'
    ],
    tags: ['Fransız', 'Yüksek Protein', 'Öğün Salatası'],
    imageUrl: '/recipes/s-23.jpg'
  },
  {
    id: 's-24',
    title: 'Somonlu Salata',
    category: 'salata',
    cuisine: 'world',
    cuisineOrigin: 'İskandinav & Fit Mutfak',
    description: 'Fırında veya tavada dışı çıtır nar gibi pişirilmiş taze somon filetosunun bebek ıspanak, roka, avokado, çeri domates ve limonlu ballı-dereotlu sosla buluştuğu Omega-3 deposu süper öğün salatası. Hem çok hafif hem de uzun süre tok tutar.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 10,
    servings: 2,
    difficulty: 'Kolay',
    nutrition: { calories: 410, protein: 30, carbs: 10, fat: 28, fiber: 4 },
    ingredients: [
      { name: 'Taze Somon Fileto', amount: '2 dilim (yaklaşık 300g)' },
      { name: 'Bebek Ispanak & Roka', amount: '1 büyük kase (kurutulmuş)' },
      { name: 'Avokado, Salatalık & Çeri Domates', amount: '1/2 avokado (dilimli), 1 salatalık, 8 çeri domates' },
      { name: 'Kapari veya Kırmızı Soğan', amount: '1 tatlı kaşığı kapari, ince kırmızı soğan' },
      { name: 'Sos: Zeytinyağı, Limon Suyu, Hardal & Dereotu', amount: '3 yk yağ, 1 limon suyu, 1 çk hardal, 3 dal dereotu, tuz-karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Somon filetoları tuz, karabiber ve 1 yemek kaşığı zeytinyağı ile ovalayıp kızgın yapışmaz tavada (veya 200°C fırında) her iki yüzü kızarıp içi sulu kalana dek toplam 8-10 dakika pişirin.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Kasede zeytinyağı, taze limon suyu, hardal, ince kıyılmış dereotu, tuz ve karabiberi çırpın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Bebek ıspanak, roka, domates ve salatalığı sosun yarısıyla harmanlayıp tabaklara alın; üzerine avokado dilimleri dizin.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Sıcak veya ılık somon filetolarını (bütün veya iri parçalara ayırarak) salatanın üstüne yerleştirip kalan sosu gezdirerek servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Somonu aşırı pişirip kurutmayın; ortası hafif pembe ve sulu kaldığında en lezzetli ve yumuşak halindedir.',
      'Dereotu ve limon sosu somonun yağlı dokusuyla mükemmel bir ferahlık dengesi kurar.'
    ],
    tags: ['Omega-3', 'Yüksek Protein', 'Fit'],
    imageUrl: '/recipes/s-24.jpg'
  },
  {
    id: 's-25',
    title: 'Avokadolu Salata',
    category: 'salata',
    cuisine: 'world',
    cuisineOrigin: 'Kaliforniya & Fit Mutfak',
    description: 'Kremsi olgun avokado dilimlerinin körpe yeşillikler, çeri domates, salatalık, haşlanmış mısır, kabak çekirdeği ve limonlu zeytinyağı sosuyla buluştuğu sağlıklı yağ deposu salata. Düşük karbonhidratlı beslenenler ve hafif akşam yemekleri için idealdir.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 0,
    servings: 2,
    difficulty: 'Kolay',
    nutrition: { calories: 280, protein: 5, carbs: 14, fat: 24, fiber: 8 },
    ingredients: [
      { name: 'Olgun Avokado', amount: '1 adet büyük (küp veya ince dilimli)' },
      { name: 'Karışık Marul & Roka', amount: '1 büyük kase (kurutulmuş)' },
      { name: 'Çeri Domates & Salatalık', amount: '10 çeri domates, 1 salatalık' },
      { name: 'Kırmızı Soğan & Kavrulmuş Kabak/Ay Çekirdeği', amount: 'Çeyrek soğan, 2 yemek kaşığı kabak çekirdeği' },
      { name: 'Sos: Sızma Zeytinyağı, Taze Lime/Limon Suyu & Kişniş/Maydanoz', amount: '3 yk yağ, 1 limon suyu, 4 dal maydanoz, 1 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Avokadoyu ortadan ikiye kesip çekirdeğini çıkarın, kabuğundan ayırıp küp veya dilim halinde kesin ve kararmaması için hemen 1 yemek kaşığı limon suyu gezdirin.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Kurutulmuş yeşillikleri, ikiye bölünmüş çeri domatesleri, salatalığı ve ince kırmızı soğanı geniş kaseye alın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Zeytinyağı, kalan limon suyu, tuz ve karabiberi çırpıp salatayla karıştırın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'En üste avokado dilimlerini ezmeden yerleştirip kavrulmuş kabak çekirdeği serperek hemen servis edin.', timerMinutes: 1 }
    ],
    tips: [
      'Avokadonun olgun olduğunu sap kısmındaki küçük kahverengi düğmeyi çıkarıp altının yeşil ve hafif yumuşak olmasından anlayabilirsiniz.',
      'Avokado dilimlerini salata karıştırıldıktan sonra en üste koymak ezilip bulanıklaşmasını önler.'
    ],
    tags: ['Vegan', 'Sağlıklı Yağ', '10 Dakika'],
    imageUrl: '/recipes/s-25.jpg'
  },
  {
    id: 's-26',
    title: 'Kuskus Salatası',
    category: 'salata',
    cuisine: 'turkish',
    cuisineOrigin: 'Akdeniz & Kuzey Afrika Mutfağı',
    description: 'Buharda veya sıcak sebze suyunda 5 dakikada şişen ince Akdeniz kuskusunun köz kırmızı biber, salatalık, çeri domates, siyah zeytin, taze nane ve beyaz peynirle buluştuğu pratik salata. Piknik ve gün sofralarının kolay taşınan rengarenk lezzetidir.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 5,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 270, protein: 8, carbs: 38, fat: 10, fiber: 3 },
    ingredients: [
      { name: 'İnce Kuskus (Kuzey Afrika usulü) veya Türk Kuskusu', amount: '1.5 su bardağı' },
      { name: 'Kaynar Su veya Sebze Suyu', amount: '1.5 su bardağı' },
      { name: 'Salatalık, Çeri Domates & Köz Kapya Biber', amount: '2 salatalık, 10 domates, 1 köz biber' },
      { name: 'Beyaz Peynir & Siyah Zeytin', amount: '80g küp beyaz peynir, 8 dilimli zeytin' },
      { name: 'Taze Maydanoz, Nane, Zeytinyağı & Limon', amount: 'Çeyrekşer demet yeşillik, 3 yk yağ, 1 limon suyu, tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kuskusu kaseye alıp üzerine 1.5 su bardağı kaynar su, 1 yemek kaşığı zeytinyağı ve yarım çay kaşığı tuz dökün; üzerini kapatıp 8 dakika şişmeye bırakın ve çatalla tane tane açarak soğutun (iri Türk kuskusu kullanıyorsanız 8 dk haşlayıp süzün).', timerMinutes: 10 },
      { stepNumber: 2, text: 'Salatalık, domates ve köz kapya biberi minik küpler halinde doğrayın; maydanoz ve taze naneyi ince kıyın.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Soğumuş kuskusları doğranmış sebzeler, zeytin ve yeşilliklerle karıştırın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Zeytinyağı ve taze limon suyunu gezdirip karıştırın; üzerine beyaz peynir küpleri yerleştirerek servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Kuskusu ıslatırken içine 1 yemek kaşığı zeytinyağı eklemek tanelerin birbirine yapışmadan ipek gibi açılmasını sağlar.',
      'İçine biraz haşlanmış nohut ve kimyon eklemek daha da besleyici yapar.'
    ],
    tags: ['Akdeniz', 'Pratik', 'Piknik'],
    imageUrl: '/recipes/s-26.jpg'
  },
  {
    id: 's-27',
    title: 'Meksika Fasulye Salatası',
    category: 'salata',
    cuisine: 'world',
    cuisineOrigin: 'Meksika & Tex-Mex Mutfağı',
    description: 'Kırmızı Meksika fasulyesi, tatlı mısır, renkli dolmalık biberler, domates, kırmızı soğan ve avokadonun kimyonlu lime/limon sosuyla harmanlandığı yüksek lif ve proteinli salata. Renkli görünümü ve çıtır cipslerle uyumuyla sofraya neşe katar.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 255, protein: 10, carbs: 35, fat: 9, fiber: 9 },
    ingredients: [
      { name: 'Haşlanmış Kırmızı Meksika Fasulyesi', amount: '2 su bardağı (iyice yıkanıp süzülmüş)' },
      { name: 'Haşlanmış Tatlı Mısır', amount: '1 su bardağı' },
      { name: 'Kırmızı & Sarı Dolmalık Biber', amount: 'Yarımşar adet (minik küp doğranmış)' },
      { name: 'Çeri Domates, Kırmızı Soğan & Avokado', amount: '8 domates, yarım soğan, yarım avokado' },
      { name: 'Sos: Zeytinyağı, Lime/Limon Suyu, Kimyon & Kişniş/Maydanoz', amount: '3 yk yağ, 1 limon suyu, 1 çk kimyon, yarım çk pul biber, 1 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Haşlanmış Meksika fasulyesini soğuk sudan geçirip tamamen süzün ve geniş salata kasesine alın.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Tatlı mısırı, minik küp doğranmış renkli biberleri, domatesleri, ince doğranmış kırmızı soğanı ve kıyılmış maydanozu ekleyin.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Küçük kavanozda zeytinyağı, limon/lime suyu, kimyon, pul biber ve tuzu çalkalayarak baharatlı sosu hazırlayın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Sosu sebzelerle harmanlayın; en üste küp doğranmış avokadoyu ekleyip mısır cipsi eşliğinde servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Konserve Meksika fasulyesi kullanıyorsanız üzerindeki kıvamlı suyu mutlaka bol soğuk suyla durulayıp süzün.',
      'Kimyon ve limon uyumu salataya özgün Meksika aroması verir.'
    ],
    tags: ['Meksika', 'Vegan', 'Yüksek Lif'],
    imageUrl: '/recipes/s-27.jpg'
  },
  {
    id: 's-28',
    title: 'Çıtır Tavuklu Salata',
    category: 'salata',
    cuisine: 'world',
    cuisineOrigin: 'Modern Bistro',
    description: 'Mısır gevreği veya panko kaplamayla fırında/tavada dışı altın çıtır pişirilmiş tavuk bonfile şeritlerinin körpe marul, mısır, çeri domates ve ballı hardallı sosla buluştuğu doyurucu bistro salatası. Hem çıtır atıştırmalık hem ferah salata keyfini aynı tabakta sunar.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 15,
    servings: 2,
    difficulty: 'Kolay',
    nutrition: { calories: 430, protein: 30, carbs: 28, fat: 22, fiber: 3 },
    ingredients: [
      { name: 'Tavuk Göğüs Bonfile', amount: '250g (parmak şerit doğranmış)' },
      { name: 'Kaplama: Yumurta, Un & Panko/Mısır Gevreği Kırığı', amount: '1 yumurta, 3 yk un, 1 su bardağı ezilmiş sade mısır gevreği/panko' },
      { name: 'Karışık Marul, Roka, Domates & Mısır', amount: '1 büyük kase yeşillik, 8 çeri domates, 3 yk mısır' },
      { name: 'Ballı Hardal Sos: Yoğurt, Mayonez, Hardal & Bal', amount: '2 yk yoğurt, 1 yk mayonez, 1 tatlı kaşığı hardal, 1 tatlı kaşığı bal, 1 yk limon' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tavuk şeritlerini tuz, karabiber ve toz kırmızı biberle tatlandırın; sırasıyla una, çırpılmış yumurtaya ve ezilmiş mısır gevreğine/pankoya bulayın.', timerMinutes: 7 },
      { stepNumber: 2, text: 'Yağlı kağıt serili tepsiye dizip üzerlerine çok az yağ gezdirerek 205°C fırında 15-18 dakika (veya tavada 5 dk) altın rengi çıtır olana dek pişirin.', timerMinutes: 16 },
      { stepNumber: 3, text: 'Kasede yoğurt, mayonez, hardal, bal ve limon suyunu karıştırıp ballı hardal sosu hazırlayın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Kurutulmuş yeşillik, domates, salatalık ve mısırı tabağa alıp üzerine sıcak çıtır tavukları dizin; ballı hardal sosu gezdirerek bekletmeden servis yapın.', timerMinutes: 3 }
    ],
    tips: [
      'Mısır gevreğini (şekersiz sade corn flakes) elinizle irice ufalayıp kaplama yaparsanız fırında yağsız bile olağanüstü çıtır olur.',
      'Tavukları mutlaka sıcakken yeşilliklerin üstüne koyup servis edin.'
    ],
    tags: ['Bistro', 'Yüksek Protein', 'Çıtır'],
    imageUrl: '/recipes/s-28.jpg'
  },
  {
    id: 's-29',
    title: 'Coleslaw',
    category: 'salata',
    cuisine: 'world',
    cuisineOrigin: 'Amerikan & Avrupa Mutfağı',
    description: 'İncecik jülyen kıyılmış beyaz lahana ve tatlı rendelenmiş havucun mayonez, süzme yoğurt, elma sirkesi ve hafif şekerli kremamsı sosla harmanlandığı klasik çıtır salata. Burger, ızgara tavuk ve kızarmış yemeklerin yanındaki en ferah dengeleyicidir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 0,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 165, protein: 2.5, carbs: 11, fat: 12, fiber: 2.5 },
    ingredients: [
      { name: 'Küçük Beyaz Lahana', amount: '1/2 adet (çok ince kıyılmış)' },
      { name: 'Tatlı Havuç', amount: '2 adet (iri rendelenmiş)' },
      { name: 'Mayonez & Süzme Yoğurt', amount: '4 yemek kaşığı mayonez, 3 yemek kaşığı süzme yoğurt' },
      { name: 'Elma Sirkesi & Dijon Hardal', amount: '1.5 yemek kaşığı elma sirkesi, 1 çay kaşığı hardal' },
      { name: 'Toz Şeker, Tuz & Karabiber', amount: '1 tatlı kaşığı şeker, 1 çay kaşığı tuz, yarım çk karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Beyaz lahanayı incecik kibrit çöpü gibi kıyıp geniş kaseye alın; üzerine rendelenmiş havuçları ekleyin.', timerMinutes: 7 },
      { stepNumber: 2, text: 'Ayrı bir kapta mayonez, süzme yoğurt, elma sirkesi, hardal, toz şeker, tuz ve karabiberi pürüzsüz çırpın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Sosu lahana ve havuçların üzerine döküp her telin sosla kaplanması için iyice harmanlayın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Üzerini kapatıp buzdolabında en az 1 saat dinlendirerek lezzetlerin oturmasını bekleyin ve soğuk servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Coleslaw dinlendikçe lahananın sertliği yumuşar ve sosla özleşir; 1-2 saat dolapta bekletmek şarttır.',
      'İçine yarım çay bardağı kuru üzüm veya ince yeşil elma eklemek çok hoş bir tatlı dokunuş verir.'
    ],
    tags: ['Burger Yanı', 'Kremalı', 'Pratik'],
    imageUrl: '/recipes/s-29.jpg'
  },
  {
    id: 's-30',
    title: 'Pancar Salatası',
    category: 'salata',
    cuisine: 'turkish',
    cuisineOrigin: 'Modern & Akdeniz Mutfağı',
    description: 'Fırında közlenerek doğal şekeri yoğunlaşmış kırmızı pancar küplerinin bebek roka, keçi/tulum peyniri, kavrulmuş ceviz ve portakallı-balzamik zeytinyağı sosuyla buluştuğu gurme salata. Hem bağışıklık dostu hem de şık davet masalarının en göz alıcı tabağıdır.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 40,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 205, protein: 6, carbs: 16, fat: 14, fiber: 4 },
    ingredients: [
      { name: 'Kırmızı Pancar', amount: '4 adet orta boy' },
      { name: 'Bebek Roka veya Semizotu', amount: '1 demet (kurutulmuş)' },
      { name: 'Keçi Peyniri veya Ezine Beyaz Peynir', amount: '100g (ufalanmış)' },
      { name: 'Ceviz İçi', amount: '1/2 su bardağı (kavrulmuş)' },
      { name: 'Sos: Zeytinyağı, Taze Portakal Suyu, Balzamik Sirke & Bal', amount: '3 yk zeytinyağı, 2 yk portakal suyu, 1 yk balzamik/nar ekşisi, 1 çk bal, tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Pancarları yıkayıp yağlı kağıda sararak 200°C fırında bıçak kolay batana dek 40 dakika közleyin (veya kabuklu haşlayın); ılıyınca kabuklarını soyup elma dilimi veya küp doğrayın.', timerMinutes: 40 },
      { stepNumber: 2, text: 'Kavanozda zeytinyağı, portakal suyu, balzamik sirke, bal, tuz ve karabiberi çalkalayarak sosu hazırlayın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Servis tabağına bebek rokaları yayın, üzerine soğumuş kırmızı pancar dilimlerini yerleştirin.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Peynir parçalarını ve kavrulmuş cevizleri serpiştirip sosu gezdirerek servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Portakal suyu ve ceviz kırmızı pancarın topraksı tadını mükemmel dengeler.',
      'Peynirin pembeleşmemesi için pancarları sosladıktan sonra peyniri en son üzerine ufalayın.'
    ],
    tags: ['Gurme', 'Sağlıklı', 'Antioksidan'],
    imageUrl: '/recipes/s-30.jpg'
  }
];
