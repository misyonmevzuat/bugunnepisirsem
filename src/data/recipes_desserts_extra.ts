import { Recipe } from '../types/recipe';

export const DESSERTS_EXTRA_50: Recipe[] = [
  {
    id: 'd-51',
    title: 'Aşure',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Aşurelik buğday, nohut, kuru fasulye, kuru kayısı, incir ve kuru üzümün gül suyu ve portakal kabuğu aromasıyla özleştiği bereket ve paylaşma tatlımız. Üzerindeki nar taneleri, ceviz ve tarçın süslemesiyle tam bir geleneksel lezzet şölenidir.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 60,
    servings: 12,
    difficulty: 'Orta',
    nutrition: { calories: 320, protein: 7, carbs: 64, fat: 5, fiber: 6 },
    ingredients: [
      { name: 'Aşurelik Dövme Buğday', amount: '2 su bardağı (bir gece önceden ıslatılmış)' },
      { name: 'Haşlanmış Nohut & Kuru Fasulye', amount: '1\'er su bardağı (yumuşak haşlanmış)' },
      { name: 'Kuru Kayısı & Kuru İncir', amount: '12\'şer adet (minik küp doğranmış)' },
      { name: 'Sarı Kuru Üzüm', amount: '1 su bardağı (yıkanmış)' },
      { name: 'Toz Şeker', amount: '3 su bardağı (damak tadına göre ayarlanabilir)' },
      { name: 'Portakal Kabuğu Rendesi & Karanfil', amount: '1 portakal kabuğu, 6 adet karanfil (kaynatılıp suyu süzülmüş)' },
      { name: 'Üzeri için: Nar, Ceviz, Fındık & Tarçın', amount: '1\'er çay bardağı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Bir gece önceden ıslattığınız buğdayı yıkayıp derin tencereye alın; üzerini 4-5 parmak geçecek kadar su (yaklaşık 2.5 litre) koyup buğdaylar iyice açılıp nişastasını salana dek 40 dakika kısık-orta ateşte haşlayın.', timerMinutes: 40 },
      { stepNumber: 2, text: 'Haşlanmış nohut, kuru fasulye, kuru üzüm ve doğranmış kuru kayısıları tencereye ekleyin; gerekirse sıcak su ilave edip 15 dakika daha karıştırarak kaynatın.', timerMinutes: 15 },
      { stepNumber: 3, text: 'Karanfilleri yarım çay bardağı suda 5 dakika kaynatıp karanfil suyunu, portakal kabuğu rendesini ve toz şekeri tencereye katın.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Şeker eriyip aşure koyu boza kıvamına gelene kadar 10 dakika sık sık dibini karıştırarak pişirin. En son kuru incirleri ekleyip 3 dakika sonra ocağı kapatın (inciri başta eklerseniz aşureyi karartır).', timerMinutes: 13 },
      { stepNumber: 5, text: 'Kaselere paylaştırıp ılındıktan sonra nar taneleri, kırılmış ceviz, kavrulmuş fındık ve tarçınla süsleyerek servis edin.', timerMinutes: 5 }
    ],
    tips: [
      'Kuru incirleri ayrı sıcak suda 10 dakika bekletip en son aşamada katmak aşurenin bembeyaz rengini korur.',
      'Aşure bekledikçe nişastasından dolayı koyulaşır; ocaktan alırken hafif akışkan bırakmak idealdir.'
    ],
    tags: ['Geleneksel', 'Paylaşım', 'Vegan'],
    imageUrl: '/recipes/d-51.jpg'
  },
  {
    id: 'd-52',
    title: 'Sütlü Nuriye',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Diyarbakır & Türk Mutfağı',
    description: 'İncecik baklava yufkalarının fındık içi ve tereyağıyla katlanıp fırınlandıktan sonra ağır şerbet yerine sıcak sütlü şeker şerbetiyle ıslatıldığı hafif Diyarbakır klasiği. Şerbetli tatlılar arasında sütlü aromasıyla en hafif ve zarif seçenektir.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 40,
    servings: 12,
    difficulty: 'Orta',
    nutrition: { calories: 340, protein: 7, carbs: 45, fat: 15, fiber: 2 },
    ingredients: [
      { name: 'Hazır Baklavalık Yufka', amount: '1 paket (yaklaşık 40 yaprak)' },
      { name: 'Çekilmiş Kavrulmuş Fındık İçi', amount: '2.5 su bardağı (veya fıstık)' },
      { name: 'Tereyağı', amount: '250g (eritilip üzerindeki köpüğü ve altındaki sütü ayrılmış)' },
      { name: 'Sıvı Yağ', amount: '1/2 çay bardağı' },
      { name: 'Şerbet için: Toz Şeker & Su', amount: '2.5 su bardağı şeker, 1.5 su bardağı su' },
      { name: 'Süt', amount: '2 su bardağı (şerbete eklenecek)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Şerbet için su ve şekeri 10 dakika kaynatın; ocaktan alıp içine 2 su bardağı oda sıcaklığında sütü ekleyin ve tamamen soğumaya bırakın.', timerMinutes: 12 },
      { stepNumber: 2, text: 'Tereyağını kısık ateşte eritip üzerinde biriken beyaz köpüğü kaşıkla alın ve dibine çöken tortuyu süzdürerek sıvı yağla karıştırın (bu işlem fırında yanmayı önler).', timerMinutes: 5 },
      { stepNumber: 3, text: 'Tepsiyi yağlayın. Yufkaların yarısını (20 yaprak) her katın arasına fırçayla tereyağı sürerek tepsiye dizin.', timerMinutes: 10 },
      { stepNumber: 4, text: 'Orta kata ince çekilmiş fındık içini eşit yayın. Kalan 20 yufkayı da aralarını yağlayarak üzerine kapatın, kare dilimleyin ve kalan yağı en üste gezdirin.', timerMinutes: 10 },
      { stepNumber: 5, text: 'Önceden ısıtılmış 170°C fırında içi de çıtırlaşması için yavaş yavaş altın sarısı olana dek 40 dakika pişirin. Fırından çıkınca 5 dakika ilk sıcağının çıkmasını bekleyip soğuk sütlü şerbeti gezdirin; 3 saat dinlendirip servis edin.', timerMinutes: 40 }
    ],
    tips: [
      'Tereyağının beyaz süt tortusunu ve köpüğünü süzmezseniz baklavanın üzerinde siyah yanık noktalar oluşur.',
      'Tatlı ılık, sütlü şerbet ise mutlaka soğuk olmalıdır ki yufkalar hamurlaşmasın.'
    ],
    tags: ['Diyarbakır', 'Sütlü Şerbet', 'Bayram'],
    imageUrl: '/recipes/d-52.jpg'
  },
  {
    id: 'd-53',
    title: 'Soğuk Baklava',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Gaziantep & Modern Türk',
    description: 'Çıtır yufka katmanları arasında bol Antep fıstığı barındıran, soğuk sütlü kremalı şerbetle ıslatılıp üzerine elenmiş kakao ve rendelenmiş sütlü çikolata serpilen modern efsane. Buzdolabında soğuk yenilen hafif dokusuyla yaz-kış favoridir.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 40,
    servings: 12,
    difficulty: 'Orta',
    nutrition: { calories: 365, protein: 7, carbs: 44, fat: 18, fiber: 2 },
    ingredients: [
      { name: 'Baklavalık Yufka', amount: '1 paket (40 yaprak)' },
      { name: 'Antep Fıstığı İçi (pirinç çekilmiş)', amount: '2 su bardağı' },
      { name: 'Tereyağı & Sıvı Yağ', amount: '200g sade tereyağı, yarım çay bardağı sıvı yağ' },
      { name: 'Şerbet için: Süt & Krema', amount: '3 su bardağı süt, yarım kutu krema (100ml)' },
      { name: 'Toz Şeker & Vanilya', amount: '2 su bardağı şeker, 1 paket vanilya' },
      { name: 'Üzeri için: Kakao & Sütlü Çikolata', amount: '2 yemek kaşığı kakao, 60g rendelenmiş sütlü çikolata' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tencerede süt, krema ve toz şekeri şeker tamamen eriyene kadar ısıtın (kaynatmayın, ılıması yeterlidir), vanilyayı ekleyip buzdolabında tamamen soğutun.', timerMinutes: 8 },
      { stepNumber: 2, text: 'Eritilip köpüğü alınmış tereyağını sıvı yağla karıştırın. Tepsiyi yağlayıp 20 yaprak yufkayı her katı tek tek yağlayarak dizin.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Ortasına bolca Antep fıstığı serpin, kalan 20 yufkayı da aralarını yağlayarak üstüne serin ve iri kareler halinde dilimleyin.', timerMinutes: 10 },
      { stepNumber: 4, text: 'Önceden ısıtılmış 170°C fırında katları güzelce kabarıp altın sarısı kızarana dek 40 dakika pişirin.', timerMinutes: 40 },
      { stepNumber: 5, text: 'Fırından çıkan tatlıyı 10 dakika ılınmaya bırakın, ardından buz gibi soğuk sütlü şerbeti her yanına dökün. Tatlı şerbeti çekip soğuduğunda üzerine süzgeçle kakao eleyip rendelenmiş çikolatayla süsleyerek buzdolabından soğuk servis edin.', timerMinutes: 10 }
    ],
    tips: [
      'Kakaoyu tatlı sıcakken serperseniz nemden erir; mutlaka tatlı şerbetini çekip buzdolabında soğuduktan sonra eleyin.',
      'Şerbete yarım kutu sıvı krema katmak pastane usulü ipeksi soğuk baklava tadını verir.'
    ],
    tags: ['Modern Tatlı', 'Çikolatalı', 'Soğuk'],
    imageUrl: '/recipes/d-53.jpg'
  },
  {
    id: 'd-54',
    title: 'Halka Tatlısı',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Sokak Lezzeti',
    description: 'Tulumba kıvamındaki hamurun yıldız uçlu sıkma torbasından kızgın yağa halka şeklinde sıkılıp çıtır çıtır kızartıldıktan sonra soğuk şerbete batırıldığı meşhur sokak tatlısı. Dışı cam gibi çıtır, içi ise şerbet dolu dokusuyla tadına doyum olmaz.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 25,
    servings: 8,
    difficulty: 'Orta',
    nutrition: { calories: 350, protein: 5, carbs: 56, fat: 12, fiber: 1 },
    ingredients: [
      { name: 'Şerbet için: Şeker & Su', amount: '3 su bardağı toz şeker, 2.5 su bardağı su, yarım limon suyu' },
      { name: 'Su & Tereyağı (Hamura)', amount: '2 su bardağı su, 2 yemek kaşığı tereyağı' },
      { name: 'Buğday Unu', amount: '2.5 su bardağı' },
      { name: 'İrmik & Mısır Nişastası', amount: '2 yemek kaşığı irmik, 2 yemek kaşığı nişasta' },
      { name: 'Yumurta', amount: '3 adet (oda sıcaklığında)' },
      { name: 'Sıvı Yağ', amount: 'Derin kızartma için' }
    ],
    instructions: [
      { stepNumber: 1, text: 'İlk olarak şerbeti hazırlayın: Şeker ve suyu 15 dakika koyu şerbet kıvamı alana dek kaynatın, limon suyunu ekleyip 2 dakika daha kaynattıktan sonra tamamen soğumaya bırakın.', timerMinutes: 17 },
      { stepNumber: 2, text: 'Hamur için tencerede su, tereyağı ve 1 çimdik tuzu kaynatın. Unu tek seferde ekleyip tahta kaşıkla hızlıca ezerek topak kalmayacak şekilde kısık ateşte 4 dakika pişirin ve hamuru ılınmaya bırakın.', timerMinutes: 8 },
      { stepNumber: 3, text: 'Ilıyan hamura yumurtaları tek tek (her biri tamamen yedirildikten sonra diğerini) kırıp mikserle veya elinizle karıştırın; ardından irmik ve nişastayı ekleyip parlak, yapışkan bir hamur elde edin.', timerMinutes: 6 },
      { stepNumber: 4, text: 'Hamuru kalın yıldız uçlu sıkma torbasına doldurun. Geniş tavadaki soğuk veya hafif ılık yağın içine halka şeklinde sıkıp makasla kesin (yağ soğukken sıkmak şekli korur).', timerMinutes: 5 },
      { stepNumber: 5, text: 'Ocağı orta ateşe açıp halkalar yağda kabarıp koyu altın rengi çıtırlaşana kadar 12 dakika çevirerek kızartın; kevgirle doğrudan buz gibi soğuk şerbete atıp 2 dakika bekletip çıkarın.', timerMinutes: 12 }
    ],
    tips: [
      'Şerbet mutlaka koyu kıvamlı ve buz gibi soğuk olmalıdır; aksi halde hamur hemen yumuşar.',
      'Her yeni parti hamuru yağa sıkmadan önce yağı biraz ılıtmak içi hamur kalmadan çıtır kabarmasını sağlar.'
    ],
    tags: ['Şerbetli', 'Sokak Lezzeti', 'Çıtır'],
    imageUrl: '/recipes/d-54.jpg'
  },
  {
    id: 'd-55',
    title: 'Vezir Parmağı',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Osmanlı & Türk Mutfağı',
    description: 'İrmiğe bulanarak parmak şeklinde fırınlanan tereyağlı yumuşacık kurabiye hamurlarının sıcakken soğuk şerbetle buluştuğu klasik Osmanlı tatlısı. Yapımı el oyalamayan, ağza atıldığında irmik dokusuyla dağılan pratik bir bayram tatlısıdır.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 25,
    servings: 8,
    difficulty: 'Kolay',
    nutrition: { calories: 330, protein: 5, carbs: 53, fat: 11, fiber: 1 },
    ingredients: [
      { name: 'Oda Sıcaklığında Tereyağı', amount: '125g' },
      { name: 'Sıvı Yağ & Yoğurt', amount: '1/2 çay bardağı sıvı yağ, 2 yemek kaşığı yoğurt' },
      { name: 'Yumurta', amount: '1 adet' },
      { name: 'Buğday Unu', amount: '3 su bardağı' },
      { name: 'Kabartma Tozu & Vanilya', amount: '1\'er paket' },
      { name: 'İrmik (dışını bulamak için)', amount: '1 su bardağı' },
      { name: 'Şerbet için: Şeker & Su', amount: '2.5 su bardağı şeker, 3 su bardağı su, 4 damla limon' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Önce şerbet için su ve şekeri 12 dakika kaynatın; limon suyunu ekleyip 2 dakika daha kaynatarak soğumaya bırakın.', timerMinutes: 14 },
      { stepNumber: 2, text: 'Geniş kapta yumuşak tereyağı, sıvı yağ, yoğurt ve yumurtayı elinizle karıştırın. Vanilya, kabartma tozu ve azar azar un ekleyerek ele yapışmayan yumuşak bir hamur yoğurun.', timerMinutes: 7 },
      { stepNumber: 3, text: 'Hamurdan ceviz büyüklüğünde parçalar koparıp parmak şeklinde uzun silindirler yuvarlayın.', timerMinutes: 8 },
      { stepNumber: 4, text: 'Hazırladığınız parmak hamurları tabaktaki irmiğe her yanı kaplanacak şekilde bulayıp yağlanmış fırın tepsisine aralıklı dizin.', timerMinutes: 5 },
      { stepNumber: 5, text: 'Önceden ısıtılmış 180°C fırında üzerleri altın rengi kızarana kadar yaklaşık 25 dakika pişirin. Fırından çıkınca 2 dakika bekletip soğuk şerbeti üzerlerine dökün; 2 saat çekmesini bekleyip hindistan ceviziyle servis edin.', timerMinutes: 25 }
    ],
    tips: [
      'Şerbeti döktükten sonra tepsinin üzerine başka bir tepsi kapatırsanız üst kısımları da şerbeti eşit ve hızlı çeker.',
      'Dilerseniz hamurun içine yarım çay bardağı ince çekilmiş ceviz ekleyebilirsiniz.'
    ],
    tags: ['Şerbetli', 'Pratik', 'Osmanlı'],
    imageUrl: '/recipes/d-55.jpg'
  },
  {
    id: 'd-56',
    title: 'Dilber Dudağı',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Bursa & Türk Mutfağı',
    description: 'İncecik açılan baklava hamurundan su bardağıyla yuvarlak kesilip arasına ceviz konarak yarım ay şeklinde kapatılan, tereyağı dökülüp çıtır kızartılan şerbetli hamur tatlısı. Kat kat açılan yarım ay görünümüyle bayramların gözdesidir.',
    prepTimeMinutes: 45,
    cookTimeMinutes: 35,
    servings: 10,
    difficulty: 'Orta',
    nutrition: { calories: 380, protein: 6, carbs: 52, fat: 17, fiber: 2 },
    ingredients: [
      { name: 'Buğday Unu', amount: '3.5 - 4 su bardağı' },
      { name: 'Yoğurt, Süt & Sıvı Yağ', amount: '1/2 su bardağı yoğurt, yarım sb süt, yarım sb sıvı yağ' },
      { name: 'Yumurta & Sirke', amount: '1 yumurta, 1 yemek kaşığı üzüm sirkesi (kıyır olması için)' },
      { name: 'Nişasta (açmak için)', amount: '1.5 su bardağı buğday/mısır nişastası' },
      { name: 'İri Çekilmiş Ceviz İçi', amount: '1.5 su bardağı' },
      { name: 'Tereyağı (üzerine)', amount: '150g eritilmiş' },
      { name: 'Şerbet: Şeker & Su', amount: '3 su bardağı şeker, 3 su bardağı su, yarım limon' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Şerbet için şeker ve suyu 15 dakika kaynatıp limon ekleyin ve tamamen soğumaya alın.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Hamur için yoğurt, süt, sıvı yağ, yumurta, sirke, 1 çimdik tuz ve unu pürüzsüz bir hamur olana dek yoğurun. 16 eşit bezeye bölüp 20 dakika dinlendirin.', timerMinutes: 25 },
      { stepNumber: 3, text: 'Bezeleri nişasta serperek tatlı tabağı büyüklüğünde açın; 8 tanesini aralarına bol nişasta serperek üst üste koyup merdane ile büyük tek bir yufka halinde açın (diğer 8 bezeyi de aynı şekilde yapın).', timerMinutes: 15 },
      { stepNumber: 4, text: 'Açılan kalın katmanlı yufkadan su bardağı ağzıyla yuvarlaklar kesin. Ortasına iri ceviz koyup D şeklinde yarım ay katlayın (kenarlarını sıkı bastırmayın ki katları kabarsın).', timerMinutes: 10 },
      { stepNumber: 5, text: 'Tepsiye dizip üzerlerine köpüğü alınmış eritilmiş tereyağı gezdirin; 180°C fırında katları açılıp altın kızarana kadar 35 dakika pişirin ve ılıyınca soğuk şerbeti dökün.', timerMinutes: 35 }
    ],
    tips: [
      'Sirke ve nişasta ile açmak tatlının bayatlamadan günlerce çıtır kalmasını sağlar.',
      'Yarım ay kapatırken uçlarına çok bastırmayın; katların fırında yelpaze gibi kabarmasına izin verin.'
    ],
    tags: ['El Açması', 'Şerbetli', 'Bayram'],
    imageUrl: '/recipes/d-56.jpg'
  },
  {
    id: 'd-57',
    title: 'Bülbül Yuvası',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Baklava yufkalarının ince oklavaya sarılıp büzülerek küçük yuvalar haline getirildiği ve pişip şerbetlendikten sonra ortasının Antep fıstığıyla doldurulduğu çıtır baklava çeşidi. Zarif görüntüsü ve hafif çıtırtısıyla ikramlıkların şahıdır.',
    prepTimeMinutes: 35,
    cookTimeMinutes: 35,
    servings: 10,
    difficulty: 'Orta',
    nutrition: { calories: 370, protein: 6, carbs: 49, fat: 17, fiber: 2 },
    ingredients: [
      { name: 'Baklavalık Hazır Yufka', amount: '1 paket (veya el açması 20 yufka)' },
      { name: 'Tereyağı & Sıvı Yağ', amount: '150g eritilmiş tereyağı, yarım çay bardağı sıvı yağ' },
      { name: 'Ceviz veya Fındık İçi', amount: '1 su bardağı (yufka içine serpmek için)' },
      { name: 'Antep Fıstığı İçi', amount: '1 su bardağı (piştikten sonra ortalarına koymak için)' },
      { name: 'Şerbet için: Şeker & Su', amount: '2.5 su bardağı şeker, 2.5 su bardağı su, 4 damla limon' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Şerbet için şeker ve suyu 15 dakika kaynatın; limon suyunu ekleyip 2 dakika daha kaynatarak soğutun.', timerMinutes: 17 },
      { stepNumber: 2, text: 'Bir baklava yufkasını tezgaha serip yağlayın ve üzerine ince ceviz serpin; diğer yufkayı üstüne kapatıp ikiye bölün.', timerMinutes: 5 },
      { stepNumber: 3, text: 'İnce oklavayı yufkanın uzun kenarına koyup hafif gevşek sarın; iki ucundan merkeze doğru büzüştürün ve oklavadan çıkarıp uçlarını birleştirerek yuvarlak halka/yuva şekli verin.', timerMinutes: 20 },
      { stepNumber: 4, text: 'Yuvaları tepsiye sıkıca dizip üzerlerine kalan tereyağını sürün ve 175°C fırında altın rengi kızarana dek 35 dakika pişirin.', timerMinutes: 35 },
      { stepNumber: 5, text: 'Fırından çıkan tatlıya 5 dakika sonra soğuk şerbeti gezdirin. Şerbeti tamamen çekince her yuvanın ortasına bol Antep fıstığı doldurup servis yapın.', timerMinutes: 5 }
    ],
    tips: [
      'Oklavaya sararken çok sıkı sarmayın ki ortasından kolayca çıkarıp büzebilesiniz.',
      'Fıstığı şerbetten sonra koymak renginin canlı yeşil kalmasını sağlar.'
    ],
    tags: ['Baklava', 'Fıstıklı', 'Çıtır'],
    imageUrl: '/recipes/d-57.jpg'
  },
  {
    id: 'd-58',
    title: 'Kemalpaşa Tatlısı',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Bursa (Mustafakemalpaşa)',
    description: 'Tuzsuz taze lor veya beyaz peynirle yoğrulan hamurun fırınlandıktan sonra kaynayan şerbet içinde iki katına kadar şişip yumuşadığı meşhur Bursa tatlısı. Kaymak ve öğütülmüş ceviz eşliğinde sunulduğunda lezzeti ikiye katlanır.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 35,
    servings: 8,
    difficulty: 'Kolay',
    nutrition: { calories: 310, protein: 8, carbs: 50, fat: 9, fiber: 1 },
    ingredients: [
      { name: 'Tuzsuz Lor Peyniri veya Taze Beyaz Peynir', amount: '250g (iyice ezilmiş)' },
      { name: 'Yumurta', amount: '2 adet' },
      { name: 'İrmik', amount: '1/2 su bardağı' },
      { name: 'Buğday Unu', amount: '1.5 su bardağı' },
      { name: 'Sıvı Yağ & Kabartma Tozu/Karbonat', amount: '2 yk sıvı yağ, 1 paket kabartma tozu' },
      { name: 'Şerbet için: Şeker & Su', amount: '3 su bardağı şeker, 3.5 su bardağı su, yarım limon' },
      { name: 'Kaymak & Ceviz İçi', amount: 'Servis için' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tuzsuz peyniri çatalla pürüzsüz ezerek yumurta ve sıvı yağla çırpın. İrmik, kabartma tozu ve unu ekleyip hafif ele yapışmayan yumuşak bir hamur yoğurun.', timerMinutes: 8 },
      { stepNumber: 2, text: 'Hamurdan ceviz büyüklüğünde toplar yuvarlayıp yağlı kağıt serili tepsiye aralıklı dizin ve 180°C fırında içi pişip dışı altın kızarana kadar 25 dakika pişirin, ardından soğumaya bırakın.', timerMinutes: 25 },
      { stepNumber: 3, text: 'Geniş yayvan tencerede şeker, su ve limon suyunu 10 dakika kaynatın.', timerMinutes: 10 },
      { stepNumber: 4, text: 'Pişip soğuyan kurabiyeleri kaynayan şerbetin içine atın; kısık ateşte ara ara nazikçe çevirerek yaklaşık 10-12 dakika hamurlar sünger gibi şerbeti çekip şişene kadar kaynatın.', timerMinutes: 12 },
      { stepNumber: 5, text: 'Kevgirle servis tabağına alın, soğuyunca üzerlerine birer parça kaymak ve ceviz koyup servis edin.', timerMinutes: 3 }
    ],
    tips: [
      'Peynirin kesinlikle tuzsuz olması gerekir; tuzlu lor kullanırsanız tatlı acımtırak olur.',
      'Kaynayan şerbette çok uzun tutarsanız dağılabilir; çatalla yumuşadığını hissettiğiniz an şerbetten alın.'
    ],
    tags: ['Bursa', 'Peynirli Tatlı', 'Kaymaklı'],
    imageUrl: '/recipes/d-58.jpg'
  },
  {
    id: 'd-59',
    title: 'Höşmerim',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Balıkesir Mutfağı',
    description: 'Tuzsuz taze peynirin süt, irmik, yumurta sarısı ve toz şekerle kısık ateşte sabırla pişirilip altın sarısı sakızımsı bir kıvama getirildiği meşhur Balıkesir peynir helvası. Sıcakken dondurma veya kaymakla yenildiğinde tadına doyum olmaz.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 25,
    servings: 6,
    difficulty: 'Orta',
    nutrition: { calories: 345, protein: 11, carbs: 46, fat: 13, fiber: 1 },
    ingredients: [
      { name: 'Tuzsuz Taze Peynir (veya Dil/Mozzarella karışımı tuzsuz peynir)', amount: '500g (ufalanmış)' },
      { name: 'Tam Yağlı Süt', amount: '1 su bardağı' },
      { name: 'İnce İrmik', amount: '1 çay bardağı' },
      { name: 'Toz Şeker', amount: '1.5 su bardağı' },
      { name: 'Yumurta Sarısı', amount: '1 adet (altın rengi için)' },
      { name: 'Tereyağı', amount: '1 yemek kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tencerede 1 su bardağı süt ile ufalanmış tuzsuz peyniri ve yumurta sarısını kısık ateşte peynir tamamen eriyip sütün içinde pürüzsüzleşene kadar sürekli karıştırarak ısıtın.', timerMinutes: 8 },
      { stepNumber: 2, text: 'Peynir eriyince irmiği yavaşça ekleyip tahta kaşıkla hiç topak bırakmadan sürekli karıştırarak irmik şişene kadar 5 dakika pişirin.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Toz şekeri ilave edin (şeker eriyince karışım önce hafif sulanacaktır). Kısık ateşte şeker tekrar koyulaşıp helva tencerenin kenarlarından ayrılana kadar yaklaşık 10-12 dakika karıştırmaya devam edin.', timerMinutes: 12 },
      { stepNumber: 4, text: 'En son 1 yemek kaşığı tereyağını ekleyip parlaklık kazandırın ve ocaktan alarak kaselere paylaştırıp ılık veya dondurma eşliğinde servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Gerçek Balıkesir höşmerimi için günlük tuzsuz taze koyun/inek peyniri kullanılır.',
      'Kısık ateşte sabırla karıştırmak dibinin tutmasını önler ve uzayan kıvamı oluşturur.'
    ],
    tags: ['Balıkesir', 'Peynir Tatlısı', 'Geleneksel'],
    imageUrl: '/recipes/d-59.jpg'
  },
  {
    id: 'd-60',
    title: 'Laz Böreği',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Karadeniz (Rize & Artvin)',
    description: 'Adı börek olsa da içi karabiber aromalı nefis muhallebiyle dolu, dışı ise tereyağlı çıtır çıtır yufka ve şerbetle taçlanan eşsiz Karadeniz tatlısı. Karabiber dokunuşu muhallebiye bambaşka bir derinlik katarak hafiflik kazandırır.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 35,
    servings: 12,
    difficulty: 'Orta',
    nutrition: { calories: 390, protein: 7, carbs: 50, fat: 18, fiber: 1 },
    ingredients: [
      { name: 'Hazır Baklavalık Yufka', amount: '1 paket (36-40 yaprak)' },
      { name: 'Tereyağı', amount: '200g (eritilmiş)' },
      { name: 'Muhallebi için: Süt, Un & Nişasta', amount: '1 litre süt, 3 yk un, 3 yk mısır nişastası' },
      { name: 'Toz Şeker & Yumurta (Muhallebiye)', amount: '1 su bardağı şeker, 2 yumurta (1 sarısı + 1 tam), 1 vanilya' },
      { name: 'Taze Çekilmiş Karabiber (gizli malzeme)', amount: '1/2 çay kaşığı' },
      { name: 'Şerbet için: Şeker & Su', amount: '2 su bardağı şeker, 2 su bardağı su, 4 damla limon' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Şerbet için şeker ve suyu 12 dakika kaynatıp limon damlatın ve soğumaya bırakın.', timerMinutes: 12 },
      { stepNumber: 2, text: 'Muhallebi için süt, un, nişasta, şeker ve yumurtaları tencereye alıp çırparak koyu kıvam alana dek orta ateşte sürekli karıştırarak pişirin. Ocaktan alınca vanilya, 1 yemek kaşığı tereyağı ve yarım çay kaşığı karabiberi katıp mikserle 2 dakika çırpın ve ılınmaya bırakın.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Tepsiyi yağlayın; 18 yaprak baklava yufkasını aralarına eritilmiş tereyağı sürerek tepsiye üst üste dizin.', timerMinutes: 8 },
      { stepNumber: 4, text: 'Ilıyan karabiberli muhallebiyi yufkaların üzerine döküp spatula ile düzleyin. Üzerine kalan 18 yufkayı da aralarını yağlayarak yerleştirin, kare dilimleyin ve kalan tereyağını sürün.', timerMinutes: 10 },
      { stepNumber: 5, text: 'Önceden ısıtılmış 180°C fırında üzeri nar gibi kızarana dek 35 dakika pişirin. Fırından çıkınca 5 dakika bekleyip soğuk şerbeti gezdirin; soğuduktan sonra servis yapın.', timerMinutes: 35 }
    ],
    tips: [
      'Laz böreğinin alameti farikası muhallebideki yarım çay kaşığı karabiberdir; kesinlikle acılık vermez, süt tadını dengeler.',
      'Muhallebiyi tamamen soğutmadan ılık halde dökerseniz üst kat yufkaları ezmeden pürüzsüz yayılır.'
    ],
    tags: ['Karadeniz', 'Muhallebili', 'Şerbetli'],
    imageUrl: '/recipes/d-60.jpg'
  },
  {
    id: 'd-61',
    title: 'Fırında Helva',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Sade tahin helvasının süt, limon suyu ve tereyağı ile pürüzsüzleştirilip küçük toprak güveçlerde üzeri kabuk bağlayıp kızarana kadar fırınlandığı restoranların meşhur sıcak balık sonrası tatlısı. Sıcakken kaşık kaşık yenildiğinde ağızda erir.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 360, protein: 8, carbs: 36, fat: 21, fiber: 2 },
    ingredients: [
      { name: 'Sade Tahin Helvası', amount: '350g' },
      { name: 'Tam Yağlı Süt', amount: '1/2 su bardağı (100ml)' },
      { name: 'Taze Limon Suyu', amount: '1.5 yemek kaşığı' },
      { name: 'Tereyağı', amount: '1 tatlı kaşığı (üzeri için)' },
      { name: 'Ceviz İçi veya Antep Fıstığı', amount: '2 yemek kaşığı (üzeri için)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tahin helvasını derin bir kaba alıp çatalla iyice ufalayın.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Üzerine süt ve limon suyunu ekleyip mikserle veya çırpma teliyle pürüzsüz, akışkan krema kıvamı alana kadar 2 dakika çırpın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Karışımı ısıya dayanıklı küçük toprak güveç kaplarına paylaştırın ve üzerlerine ince birer parça tereyağı bırakın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Önceden 220°C üst ızgara ayarına ısıtılmış fırının üst rafında üzeri fokurdayıp güzelce kızarana kadar 12-15 dakika pişirin.', timerMinutes: 14 },
      { stepNumber: 5, text: 'Fırından çıkar çıkmaz üzerine iri kıyılmış ceviz veya fıstık serperek bekletmeden sıcak servis yapın.', timerMinutes: 1 }
    ],
    tips: [
      'Limon suyu tahin helvasının şekerli yoğunluğunu kırarak harika bir denge sağlar.',
      'Balık yemeklerinden sonra 10 dakikada hazırlanabilen en pratik sıcak tatlıdır.'
    ],
    tags: ['Sıcak Tatlı', 'Pratik', 'Tahinli'],
    imageUrl: '/recipes/d-61.jpg'
  },
  {
    id: 'd-62',
    title: 'Cezerye',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Mersin & Adana Mutfağı',
    description: 'Taze havuçların şeker ve tarçınla suyunu çekene kadar pişirilip bol ceviz ve hindistan ceviziyle buluşturulduğu enerji deposu Mersin şekerlemesi. Evde katkı maddesiz hazırlanan lokum kıvamında nefis kahve yanı ikramlığıdır.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 30,
    servings: 12,
    difficulty: 'Kolay',
    nutrition: { calories: 165, protein: 2, carbs: 28, fat: 5, fiber: 2 },
    ingredients: [
      { name: 'Tatlı Havuç', amount: '600g (ince rendelenmiş)' },
      { name: 'Toz Şeker', amount: '1 su bardağı' },
      { name: 'Mısır Nişastası & Su', amount: '2 yemek kaşığı nişasta, 1/2 çay bardağı su' },
      { name: 'Dövülmüş Ceviz İçi', amount: '1 su bardağı' },
      { name: 'Tarçın & Zencefil/Karanfil', amount: '1 tatlı kaşığı tarçın, yarım çk zencefil' },
      { name: 'Hindistan Cevizi', amount: '1 su bardağı (kaplamak için)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'İnce rendelenmiş havuçları ve toz şekeri geniş bir tavaya alın; orta-kısık ateşte havuçlar kendi suyunu salıp yumuşayana dek ara ara karıştırarak 15 dakika pişirin.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Yarım çay bardağı soğuk suda açtığınız nişastayı, tarçını ve zencefili tavaya ekleyip karışım koyu bir macun kıvamı alana kadar 8-10 dakika sürekli karıştırarak pişirin.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Ocaktan almadan hemen önce iri kırılmış ceviz içini ekleyip karıştırın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Küçük kare borcamın tabanına bolca hindistan cevizi serpin; sıcak cezerye harcını üzerine döküp ıslatılmış spatula ile 1.5 cm kalınlığında bastırarak düzleyin.', timerMinutes: 4 },
      { stepNumber: 5, text: 'Üstüne de bol hindistan cevizi serpip buzdolabında 3 saat iyice sertleşmesi için dinlendirin; ardından küçük kareler halinde kesip Türk kahvesi yanında servis edin.', timerMinutes: 5 }
    ],
    tips: [
      'Ceviz yerine kavrulmuş fındık veya Antep fıstığı kullanarak da aynı tarifi yapabilirsiniz.',
      'Spatulayı çok hafif ıslatmak sıcak harcın yapışmadan dümdüz yayılmasını kolaylaştırır.'
    ],
    tags: ['Mersin', 'Lokum', 'Kahve Yanı'],
    imageUrl: '/recipes/d-62.jpg'
  },
  {
    id: 'd-63',
    title: 'Elmalı Kurabiye',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Tarçınlı ve cevizli karamelize elma harcıyla doldurulmuş, ağza alındığında kum gibi dağılan kıyır kıyır tereyağlı kurabiyeler. Üzerindeki kar beyazı pudra şekeri ve ertesi gün bile taze kalan dokusuyla çay saatlerinin bir numaralı yıldızıdır.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 20,
    servings: 12,
    difficulty: 'Kolay',
    nutrition: { calories: 210, protein: 3, carbs: 28, fat: 10, fiber: 1.5 },
    ingredients: [
      { name: 'Kırmızı veya Yeşil Elma', amount: '3 adet büyük (rendelenmiş)' },
      { name: 'Toz Şeker & Tarçın (Elma harcına)', amount: '4 yemek kaşığı şeker, 1.5 tatlı kaşığı tarçın' },
      { name: 'Kırılmış Ceviz İçi', amount: '1 çay bardağı' },
      { name: 'Oda Sıcaklığında Tereyağı', amount: '150g' },
      { name: 'Yoğurt & Pudra Şekeri (Hamura)', amount: '2 yemek kaşığı yoğurt, yarım su bardağı pudra şekeri' },
      { name: 'Buğday Unu, Kabartma Tozu & Vanilya', amount: '3 su bardağı un, 1 çay kaşığı kabartma tozu, 1 paket vanilya' }
    ],
    instructions: [
      { stepNumber: 1, text: 'İç harç için rendelenmiş elmaları ve toz şekeri tavaya alın; elmalar suyunu tamamen çekene dek orta ateşte 8 dakika pişirin. Ocaktan alınca tarçın ve cevizi ekleyip tamamen soğumaya bırakın.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Hamur için yumuşak tereyağı, yoğurt, pudra şekeri ve vanilyayı karıştırın; kabartma tozu ve azar azar unu ekleyerek kulak memesi kıvamında pürüzsüz bir hamur yoğurun.', timerMinutes: 7 },
      { stepNumber: 3, text: 'Hamuru 3 bezeye bölün; her bezeyi merdane ile yuvarlak açıp pizza gibi 8 üçgen dilime kesin.', timerMinutes: 6 },
      { stepNumber: 4, text: 'Üçgenlerin geniş kenarına soğumuş elmalı harçtan bir tatlı kaşığı koyup rulo şeklinde sararak yağlı kağıt serili tepsiye dizin.', timerMinutes: 6 },
      { stepNumber: 5, text: 'Önceden ısıtılmış 175°C fırında kurabiyeler beyaz kalacak şekilde altları hafif pembeleşene dek 18-20 dakika pişirin; tamamen soğuyunca üzerlerine pudra şekeri eleyin.', timerMinutes: 20 }
    ],
    tips: [
      'Elmalı harç mutlaka buz gibi soğuk olmalı ki hamuru yumuşatıp ıslatmasın.',
      'Pudra şekerini kurabiyeler tamamen soğuduktan sonra serperseniz şeker eriyip ıslanmaz.'
    ],
    tags: ['Kurabiye', 'Çay Saati', 'Elmalı'],
    imageUrl: '/recipes/d-63.jpg'
  },
  {
    id: 'd-64',
    title: 'Kavala Kurabiyesi',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Edirne & Balkan Mutfağı',
    description: 'Kavrulmuş unu ve file/kırık bademleriyle kendine has fındıksı bir aroma kazanan, hilal şeklinde kesilip pudra şekeri banyosuna yatırılan meşhur Edirne kurabiyesi. Kıyır kıyır un kurabiyesi dokusuyla haftalarca tazeliğini korur.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 20,
    servings: 12,
    difficulty: 'Kolay',
    nutrition: { calories: 235, protein: 4, carbs: 26, fat: 13, fiber: 1.5 },
    ingredients: [
      { name: 'Çiğ Badem', amount: '1 su bardağı (yarısı un gibi çekilmiş, yarısı iri kırılmış)' },
      { name: 'Buğday Unu', amount: '3 su bardağı (1 su bardağı kavrulacak)' },
      { name: 'Oda Sıcaklığında Tereyağı', amount: '200g' },
      { name: 'Pudra Şekeri', amount: '1 su bardağı (hamura) + yarım sb (üzerine)' },
      { name: 'Kabartma Tozu & Vanilya', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş kuru tavada 1 su bardağı unu ve bademleri kısık ateşte kokusu çıkıp hafifçe krem rengi dönene kadar 6-7 dakika sürekli karıştırarak kavurun ve tamamen soğutun.', timerMinutes: 8 },
      { stepNumber: 2, text: 'Derin kasede yumuşak tereyağı, 1 su bardağı pudra şekeri ve vanilyayı mikserle veya elinizle krema kıvamına getirin.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Soğumuş kavrulmuş unlu bademi, kabartma tozunu ve kalan 2 su bardağı çiğ unu yavaşça ekleyerek dağılmayan pürüzsüz bir kurabiye hamuru yoğurun.', timerMinutes: 6 },
      { stepNumber: 4, text: 'Hamuru iki yağlı kağıt arasında 1.5 cm kalınlığında açın; yuvarlak kalıp veya su bardağıyla hilal (yarım ay) şeklinde kesin.', timerMinutes: 6 },
      { stepNumber: 5, text: '170°C fırında beyazlığını koruyarak altları hafif pembeleşene dek 18 dakika pişirin; ılıyınca her yanını bol pudra şekerine bulayıp servis edin.', timerMinutes: 18 }
    ],
    tips: [
      'Unun bir kısmını kavurmak Kavala kurabiyesinin o meşhur pastane kokusunu veren temel sırdır.',
      'Kavrulmuş un sıcakken hamura konursa tereyağını eritir; mutlaka oda sıcaklığına inmesini bekleyin.'
    ],
    tags: ['Edirne', 'Bademli', 'Kurabiye'],
    imageUrl: '/recipes/d-64.jpg'
  },
  {
    id: 'd-65',
    title: 'Tahinli Kurabiye',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Yumurtasız ve sütsüz sadece tahin, sıvı yağ, pudra şekeri ve cevizle hazırlanan, yerken ağızda helva gibi dağılan nefis kurabiye. Çatlak yüzeyi ve mis gibi susam kokusuyla çay ve kahve yanının en pratik eşlikçisidir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 18,
    servings: 12,
    difficulty: 'Kolay',
    nutrition: { calories: 220, protein: 4, carbs: 22, fat: 13, fiber: 1.5 },
    ingredients: [
      { name: 'Halis Tahin', amount: '1 su bardağı' },
      { name: 'Sıvı Yağ', amount: '1 su bardağı' },
      { name: 'Pudra Şekeri', amount: '1 su bardağı' },
      { name: 'İri Kırılmış Ceviz İçi', amount: '1 çay bardağı' },
      { name: 'Buğday Unu', amount: '3 - 3.5 su bardağı' },
      { name: 'Kabartma Tozu & Vanilya', amount: '1\'er paket' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Derin kasede tahin, sıvı yağ ve pudra şekerini pürüzsüz olana kadar çırpma teliyle karıştırın.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Kabartma tozu, vanilya, ceviz içi ve kontrollü şekilde unu ekleyerek toparlanan (un kurabiyesi kıvamında) bir hamur yoğurun.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Hamurdan ceviz büyüklüğünde parçalar alıp avucunuzun içinde sıkarak toparladıktan sonra yuvarlayın ve yağlı kağıt serili tepsiye dizin.', timerMinutes: 6 },
      { stepNumber: 4, text: 'Önceden ısıtılmış 175°C fırında üzerleri hafif çatlayıp altın sarısı olana dek 16-18 dakika pişirin. Fırından çıkınca dağılmamaları için tepside tamamen soğumasını bekleyin.', timerMinutes: 18 }
    ],
    tips: [
      'Tahinli kurabiye fırından çıktığında çok yumuşaktır; sakın sıcakken ellemeyin, soğudukça kıyırlaşır.',
      'Kapalı cam kavanozda tazeliğini 2 haftaya kadar korur.'
    ],
    tags: ['Kurabiye', 'Tahinli', 'Vegan'],
    imageUrl: '/recipes/d-65.jpg'
  },
  {
    id: 'd-66',
    title: 'Anne Kurabiyesi',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Yoğurtlu, portakal kabuğu rendeli, üstü iri toz şeker veya fındık kırıklı pofuduk klasik ev kurabiyesi. Fırında pişerken tüm evi saran mis gibi çocukluk kokusuyla çay ve süt eşliğinde en sevilen ev klasiğidir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 22,
    servings: 14,
    difficulty: 'Kolay',
    nutrition: { calories: 205, protein: 4, carbs: 29, fat: 8, fiber: 1 },
    ingredients: [
      { name: 'Yumurta', amount: '2 adet (birinin sarısı üzerine)' },
      { name: 'Yoğurt', amount: '1/2 su bardağı' },
      { name: 'Tereyağı (eritilmiş ılık) & Sıvı Yağ', amount: '1/2 çay bardağı eritilmiş tereyağı, yarım sb sıvı yağ' },
      { name: 'Toz Şeker', amount: '1 su bardağı + 2 yemek kaşığı (üzerine serpmek için)' },
      { name: 'Portakal veya Limon Kabuğu Rendesi', amount: '1 adet' },
      { name: 'Karbonat & Kabartma Tozu', amount: '1/2 çay kaşığı karbonat (2 damla limonla), 1 paket kabartma tozu' },
      { name: 'Buğday Unu', amount: '4 - 4.5 su bardağı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yumurtaları (1 sarısını ayırıp) toz şekerle köpürene dek çırpın; yoğurt, sıvı yağ, ılık tereyağı ve portakal kabuğu rendesini ekleyip karıştırın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Karbonat, kabartma tozu ve azar azar un ekleyerek hafifçe ele yapışan yumuşacık bir hamur yoğurun (un miktarını fazla kaçırmayın ki sertleşmesin).', timerMinutes: 6 },
      { stepNumber: 3, text: 'Elinizi hafifçe yağlayıp hamurdan mandalina büyüklüğünde yuvarlaklar yapın ve aralıklı şekilde yağlı kağıtlı tepsiye dizin.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Üzerlerine ayırdığınız yumurta sarısını sürüp bıçakla artı çizik atın ve bolca iri toz şeker veya kırılmış fındık serpin.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Önceden ısıtılmış 180°C fırında üzerleri nar gibi kızarıp çatlayana dek 20-22 dakika pişirerek servis edin.', timerMinutes: 22 }
    ],
    tips: [
      'Karbonat kullanmak kurabiyelerin çatlamasını ve pamuk gibi kabarmasını sağlar.',
      'Hamurun sertleşmemesi için unu mutlaka bardak bardak ölçerek kontrollü ekleyin.'
    ],
    tags: ['Kurabiye', 'Ev Yapımı', 'Çay Saati'],
    imageUrl: '/recipes/d-66.jpg'
  },
  {
    id: 'd-67',
    title: 'Portakallı Kek',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Ev Mutfağı',
    description: 'Taze sıkılmış portakal suyu ve rendelenmiş portakal kabuğuyla hazırlanan, sünger gibi yumuşacık ve mis kokulu klasik kek. Üzerindeki portakallı pudra şekeri sosuyla her dilimde taptaze narenciye ferahlığı sunar.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 40,
    servings: 10,
    difficulty: 'Kolay',
    nutrition: { calories: 255, protein: 5, carbs: 39, fat: 9, fiber: 1 },
    ingredients: [
      { name: 'Oda Sıcaklığında Yumurta', amount: '3 adet' },
      { name: 'Toz Şeker', amount: '1 su bardağı' },
      { name: 'Taze Sıkılmış Portakal Suyu', amount: '1 su bardağı' },
      { name: 'Portakal Kabuğu Rendesi', amount: '1 yemek kaşığı (sadece turuncu kısmı)' },
      { name: 'Sıvı Yağ', amount: '1/2 su bardağı' },
      { name: 'Buğday Unu', amount: '2.5 su bardağı (elenmiş)' },
      { name: 'Kabartma Tozu & Vanilya', amount: '1\'er paket' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yumurta ve toz şekeri mikserle rengi açılıp krema kıvamı alana dek yaklaşık 4-5 dakika yüksek devirde çırpın.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Sıvı yağ, taze portakal suyu ve portakal kabuğu rendesini ekleyip düşük devirde kısa süre karıştırın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Elenmiş un, kabartma tozu ve vanilyayı katıp spatula veya düşük mikserle sadece pürüzsüz olana dek karıştırın (fazla çırpmayın ki kabarması sönmesin).', timerMinutes: 2 },
      { stepNumber: 4, text: 'Tereyağı ile yağlayıp unladığınız kek kalıbına harcı dökün. Önceden ısıtılmış 175°C alt-üst ayarlı fırında ilk 30 dakika kapağı açmadan toplam 40 dakika kürdan temiz çıkana dek pişirin.', timerMinutes: 40 },
      { stepNumber: 5, text: 'Ilındıktan sonra kalıptan çıkarıp üzerine pudra şekeri serperek veya 3 yemek kaşığı pudra şekeri + 1 yemek kaşığı portakal suyu glazürü gezdirerek dilimleyin.', timerMinutes: 5 }
    ],
    tips: [
      'Portakalın beyaz kısmını rendelememeye özen gösterin; aksi halde kekte acılık oluşabilir.',
      'Tüm malzemelerin oda sıcaklığında olması kekin iki katına kabarmasını garantiler.'
    ],
    tags: ['Kek', 'Çay Saati', 'Narenciye'],
    imageUrl: '/recipes/d-67.jpg'
  },
  {
    id: 'd-68',
    title: 'Havuçlu Tarçınlı Kek',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Ev & Dünya Mutfağı',
    description: 'İnce rendelenmiş taze havuç, iri ceviz kırıkları ve mis kokulu tarçınla hazırlanan nemli dokulu favori kek. Soğuk kış akşamlarında sıcak çayla birleştiğinde mutfağı fırın kokusuna boğar.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 42,
    servings: 10,
    difficulty: 'Kolay',
    nutrition: { calories: 280, protein: 5, carbs: 36, fat: 13, fiber: 2 },
    ingredients: [
      { name: 'Oda Sıcaklığında Yumurta', amount: '3 adet' },
      { name: 'Toz Şeker', amount: '1 su bardağı' },
      { name: 'Süt & Sıvı Yağ', amount: '1/2 su bardağı süt, 1 çay bardağı sıvı yağ' },
      { name: 'Havuç', amount: '2 adet orta boy (ince rendelenmiş, suyu sıkılmamış)' },
      { name: 'Ceviz İçi & Tarçın', amount: '1 su bardağı kırılmış ceviz, 1.5 tatlı kaşığı tarçın' },
      { name: 'Buğday Unu, Kabartma Tozu & Vanilya', amount: '2.5 su bardağı un, 1\'er paket' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yumurtaları ve toz şekeri mikserle köpük köpük beyazlaşana dek 4 dakika çırpın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Süt ve sıvı yağı ekleyip karıştırın; ardından elenmiş un, kabartma tozu, vanilya ve tarçını ilave edip düşük devirde çırpın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'İnce rendelenmiş havuçları ve kırılmış ceviz içini ekleyip mikser kullanmadan spatula ile alttan üste doğru karıştırın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Yağlanmış kek kalıbına döküp önceden ısıtılmış 175°C fırında yaklaşık 40-45 dakika (kürdan temiz çıkana kadar) pişirin ve soğuyunca dilimleyin.', timerMinutes: 42 }
    ],
    tips: [
      'Cevizleri çok az una bulayıp harca katarsanız pişerken kalıbın dibine çökmezler.',
      'Havuçların suyunu sıkmayın; kendi nemi kekin günlerce yumuşak kalmasını sağlar.'
    ],
    tags: ['Kek', 'Havuçlu', 'Cevizli'],
    imageUrl: '/recipes/d-68.jpg'
  },
  {
    id: 'd-69',
    title: 'Limonlu Kek',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Avrupa & Türk Mutfağı',
    description: 'Limon kabuğu rendesi ve taze limon suyuyla pişirilip fırından çıkar çıkmaz üzerine şekerli limon şurubu gezdirilen nemli ve ferah baton kek. Mayhoş ve tatlı dengesiyle çay saatlerinin en hafif alternatifidir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 40,
    servings: 8,
    difficulty: 'Kolay',
    nutrition: { calories: 270, protein: 5, carbs: 40, fat: 10, fiber: 1 },
    ingredients: [
      { name: 'Oda Sıcaklığında Yumurta', amount: '3 adet' },
      { name: 'Toz Şeker', amount: '1 su bardağı' },
      { name: 'Yoğurt & Sıvı Yağ', amount: '1/2 su bardağı yoğurt, yarım su bardağı sıvı yağ' },
      { name: 'Limon', amount: '2 adet (kabukları rendelenmiş, suları sıkılmış)' },
      { name: 'Buğday Unu, Kabartma Tozu & Vanilya', amount: '2 su bardağı un, 1\'er paket' },
      { name: 'Üst Glazür: Pudra Şekeri & Limon Suyu', amount: '1 su bardağı pudra şekeri, 2-3 yk limon suyu' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Limon kabuğu rendesini toz şekerle elinizle ovun (bu işlem limon esansını şekere geçirir). Yumurtaları ekleyip 4 dakika beyazlaşana dek çırpın.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Yoğurt, sıvı yağ ve 1 adet limonun suyunu ekleyip karıştırın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Elenmiş un, kabartma tozu ve vanilyayı ekleyip spatula ile pürüzsüzleştirin; yağlı kağıt serili baton kalıba dökün.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Önceden ısıtılmış 175°C fırında 40 dakika kürdan temiz çıkana kadar pişirin ve 10 dakika soğutun.', timerMinutes: 40 },
      { stepNumber: 5, text: 'Pudra şekeri ve kalan limon suyunu pürüzsüz krema kıvamına gelene dek çırpıp ılık kekin üzerine akıtarak servis yapın.', timerMinutes: 3 }
    ],
    tips: [
      'Şekeri limon kabuğuyla önceden ovmak pastane şeflerinin kullandığı en güçlü aroma tekniğidir.',
      'İsterseniz harcın içine 1 yemek kaşığı mavi haşhaş tohumu da ekleyebilirsiniz.'
    ],
    tags: ['Kek', 'Limonlu', 'Ferah'],
    imageUrl: '/recipes/d-69.jpg'
  },
  {
    id: 'd-70',
    title: 'Mermer Kek',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Klasik Ev Mutfağı',
    description: 'Vanilyalı ve kakaolu iki ayrı kek hamurunun kalıpta birbirine kürdanla desen verilerek pişirildiği, her diliminde ebruli mermer görüntüsü sunan çocukluk klasiğimiz. Pamuk gibi dokusuyla sütle harika gider.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 40,
    servings: 10,
    difficulty: 'Kolay',
    nutrition: { calories: 285, protein: 5, carbs: 42, fat: 11, fiber: 1.5 },
    ingredients: [
      { name: 'Oda Sıcaklığında Yumurta', amount: '3 adet' },
      { name: 'Toz Şeker', amount: '1.5 su bardağı' },
      { name: 'Süt & Sıvı Yağ', amount: '1 su bardağı süt, 1 çay bardağı sıvı yağ' },
      { name: 'Buğday Unu', amount: '2.5 su bardağı (elenmiş)' },
      { name: 'Kakao', amount: '2 yemek kaşığı (+ 2 yk süt)' },
      { name: 'Kabartma Tozu & Vanilya', amount: '1\'er paket' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yumurtaları ve toz şekeri krema gibi köpürene kadar 4 dakika çırpın. Süt ve sıvı yağı ekleyip karıştırın.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Elenmiş un, kabartma tozu ve vanilyayı katıp topaksız akışkan bir sade hamur elde edin.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Hamurun yaklaşık üçte birini başka bir kaseye ayırın; üzerine 2 yemek kaşığı kakao ve hamurun katılaşmaması için 2 yemek kaşığı süt ekleyip karıştırın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Yağlanmış kek kalıbına önce sade hamurun yarısını, üzerine kakaolu hamuru ve en üste kalan sade hamuru dökün; çöp şiş veya bıçakla zikzak çizerek mermer deseni verin.', timerMinutes: 3 },
      { stepNumber: 5, text: '175°C fırında yaklaşık 40 dakika kürdan temiz çıkana dek pişirin; ılındıktan sonra kalıptan çıkarıp dilimleyin.', timerMinutes: 40 }
    ],
    tips: [
      'Kakaolu kısma 2 yemek kaşığı ekstra süt eklemezseniz kakao hamuru katılaştırıp fırında dibe çökmesine sebep olur.',
      'Mermer deseni yaparken bıçağı sadece bir-iki tur gezdirin; fazla karıştırırsanız tüm kek kahverengi olur.'
    ],
    tags: ['Kek', 'Kakaolu', 'Klasik'],
    imageUrl: '/recipes/d-70.jpg'
  },
  {
    id: 'd-71',
    title: 'Limonlu Cheesecake',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Modern Pastane',
    description: 'Tereyağlı yulaflı bisküvi tabanı üzerinde ipeksi labneli dolgu ve üstünde taze sıkılmış limon sosuyla parlayan soğuk pasta. Çatlamayan pürüzsüz dokusu ve ekşi-tatlı uyumuyla yaz sofralarının en ferah pastasıdır.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 45,
    servings: 10,
    difficulty: 'Orta',
    nutrition: { calories: 365, protein: 7, carbs: 36, fat: 22, fiber: 1 },
    ingredients: [
      { name: 'Taban: Burçak Bisküvi & Tereyağı', amount: '2 paket (260g) bisküvi, 100g eritilmiş tereyağı' },
      { name: 'Krema: Süzülmüş Labne Peyniri', amount: '600g (oda sıcaklığında)' },
      { name: 'Sıvı Krema & Toz Şeker', amount: '1 kutu (200ml) krema, 1 su bardağı toz şeker' },
      { name: 'Yumurta', amount: '3 adet (oda sıcaklığında)' },
      { name: 'Mısır Nişastası & Vanilya', amount: '2 yemek kaşığı nişasta, 1 paket vanilya' },
      { name: 'Limon Sosu: Limon Suyu, Su, Nişasta & Şeker', amount: 'Yarım sb limon suyu, 1 sb su, 1.5 yk nişasta, 4 yk şeker, limon kabuğu rendesi' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Bisküvileri rondoda un gibi çekip eritilmiş tereyağıyla karıştırın. 24 cm kelepçeli kalıbın tabanına kaşıkla sıkıca bastırıp 15 dakika buzlukta dondurun; kalıbın dışını su girmemesi için 2 kat alüminyum folyoyla sarın.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Labne ve şekeri mikserin en düşük ayarında sadece pürüzsüz olana dek karıştırın (köpürtürseniz cheesecake çatlar). Krema, nişasta, vanilya ve yumurtaları tek tek ekleyip düşük ayarda karıştırın.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Kremayı soğuk tabana dökün. Kalıbı derin bir fırın tepsisine koyup tepsiye yarısına kadar sıcak su doldurun; 160°C fırında ortası hafifçe jöle gibi sallanır kalana dek 45-50 dakika pişirin. Fırını kapatıp kapağını yarım aralayarak içerde 1 saat soğutun.', timerMinutes: 50 },
      { stepNumber: 4, text: 'Limon sosu için sos tenceresinde limon suyu, su, nişasta, şeker ve limon kabuğunu koyulaşana dek 4 dakika karıştırarak pişirin; ılındıktan sonra soğuk cheesecake üzerine yayın.', timerMinutes: 5 },
      { stepNumber: 5, text: 'En az 6 saat (tercihen 1 gece) buzdolabında dinlendirdikten sonra kalıptan çıkarıp ince dilimleyerek servis edin.', timerMinutes: 10 }
    ],
    tips: [
      'Su banyosu (bain-marie) içinde pişirmek ve fırın içinde soğutmak cheesecake\'in üstünün asla çatlamamasını sağlar.',
      'Labnenin fazla suyunu süzgeçte 15 dakika süzdürmek kıvamı mükemmelleştirir.'
    ],
    tags: ['Cheesecake', 'Limonlu', 'Pastane'],
    imageUrl: '/recipes/d-71.jpg'
  },
  {
    id: 'd-72',
    title: 'Çikolatalı Ekler',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Fransız Mutfağı',
    description: 'İçi boş kabaran şu hamurunun kadife gibi vanilyalı pastacı kremasıyla doldurulup üzerinin parlak bitter çikolatalı ganajla kaplandığı klasik Fransız ekleri. Evde adım adım kolayca hazırlanan gerçek pastane lezzetidir.',
    prepTimeMinutes: 35,
    cookTimeMinutes: 30,
    servings: 12,
    difficulty: 'Orta',
    nutrition: { calories: 295, protein: 6, carbs: 30, fat: 17, fiber: 1.5 },
    ingredients: [
      { name: 'Hamur: Su, Tereyağı & Un', amount: '1 su bardağı su, 100g tereyağı, 1 su bardağı un' },
      { name: 'Yumurta (Hamura)', amount: '3-4 adet (hamur kıvamına göre)' },
      { name: 'Krema: Süt, Şeker, Yumurta Sarısı', amount: '2.5 su bardağı süt, yarım sb şeker, 2 yumurta sarısı' },
      { name: 'Un & Mısır Nişastası (Kremaya)', amount: '2 yk un, 2 yk nişasta, 1 vanilya, 1 yk tereyağı' },
      { name: 'Ganaj: Bitter Çikolata & Sıvı Krema', amount: '120g bitter çikolata, 100ml sıcak sıvı krema' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Önce kremayı hazırlayın: Süt, şeker, yumurta sarısı, un ve nişastayı çırpıp koyulaşana dek sürekli karıştırarak pişirin. Vanilya ve 1 yk tereyağı ekleyip üzerini değecek şekilde streçleyerek soğutun.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Şu hamuru için su, tereyağı ve 1 çimdik tuz-şekeri kaynatın; unu ekleyip kısık ateşte 3 dakika ezerek pişirin ve tamamen ılınmaya bırakın.', timerMinutes: 8 },
      { stepNumber: 3, text: 'Ilıyan hamura yumurtaları tek tek kırıp yedirerek parlak, kaşıktan V şeklinde uzayan hamur hazırlayın. Sıkma torbasıyla yağlı kağıda 10 cm şeritler sıkın.', timerMinutes: 8 },
      { stepNumber: 4, text: '185°C fırında ilk 25 dakika kapağı hiç açmadan altın kahverengi kabarana dek 30-35 dakika pişirin ve soğumaya bırakın.', timerMinutes: 32 },
      { stepNumber: 5, text: 'Eklerin yanından kesip soğuk pastacı kremasını doldurun; sıcak kremada erittiğiniz bitter çikolatalı ganaja üst yüzeylerini batırıp 1 saat buzdolabında dinlendirin.', timerMinutes: 10 }
    ],
    tips: [
      'Pişme sırasında fırın kapağını asla açmayın; aksi halde kabaran hamurlar anında söner.',
      'Pastacı kremasını kullanmadan önce mikserle 1 dakika çırparsanız çok daha ipeksi olur.'
    ],
    tags: ['Fransız', 'Çikolatalı', 'Pastane'],
    imageUrl: '/recipes/d-72.jpg'
  },
  {
    id: 'd-73',
    title: 'Milföy Pasta',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Fransız & Pastane Mutfağı',
    description: 'Çıtır çıtır pişirilmiş pudra şekerli milföy yapraklarının arasına vanilyalı krema ve taze çileklerin kat kat dizildiği pratik Napolyon pastası. Fırından sofraya 30 dakikada hazırlanan en hızlı ve şık pasta alternatifidir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 18,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 340, protein: 6, carbs: 38, fat: 18, fiber: 1.5 },
    ingredients: [
      { name: 'Milföy Hamuru Yaprağı', amount: '6 adet kare (oda sıcaklığında yumuşamış)' },
      { name: 'Süt & Toz Şeker', amount: '2.5 su bardağı süt, yarım su bardağı şeker' },
      { name: 'Buğday Unu & Nişasta', amount: '2 yemek kaşığı un, 2 yemek kaşığı mısır nişastası' },
      { name: 'Yumurta Sarısı & Vanilya', amount: '1 yumurta sarısı, 1 paket vanilya, 100ml çırpılmış soğuk krema' },
      { name: 'Taze Çilek & Pudra Şekeri', amount: '200g dilimlenmiş çilek, 2 yemek kaşığı pudra şekeri' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Krema için süt, şeker, yumurta sarısı, un ve nişastayı koyulaşana dek pişirin; vanilyayı katıp soğutun. Soğuyunca içine çırpılmış sıvı kremayı ekleyip pürüzsüzleştirin.', timerMinutes: 12 },
      { stepNumber: 2, text: 'Milföy yapraklarını ikiye bölüp dikdörtgen yapın ve yağlı kağıtlı tepsiye dizin; çatalla birkaç yerinden delin (veya eşit kabarması için üstüne hafif bir yağlı kağıt + boş tepsi koyabilirsiniz).', timerMinutes: 4 },
      { stepNumber: 3, text: '190°C fırında 18 dakika altın rengi çıtır olana dek pişirin ve tamamen soğutun.', timerMinutes: 18 },
      { stepNumber: 4, text: 'Pişen her milföyün arasına sıkma torbasıyla krema sıkıp çilek dilimleri yerleştirin ve ikişer veya üçer kat üst üste kapatın; üzerine pudra şekeri eleyerek hemen servis edin.', timerMinutes: 5 }
    ],
    tips: [
      'Milföylerin çıtırlığını koruması için kremayı servisten hemen önce sıkmanız önerilir.',
      'Çilek yerine muz veya ahududu da kullanabilirsiniz.'
    ],
    tags: ['Pasta', 'Çıtır', 'Pratik'],
    imageUrl: '/recipes/d-73.jpg'
  },
  {
    id: 'd-74',
    title: 'Krep Suzette',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Fransız Mutfağı',
    description: 'İncecik pişirilmiş yumuşacık Fransız kreplerinin tereyağlı karamelize taze portakal suyu sosunda üçgen katlanarak pişirildiği zarif sıcak tatlı. Vanilyalı dondurma topuyla sunulduğunda restoran deneyimi yaşatır.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 330, protein: 7, carbs: 42, fat: 15, fiber: 1 },
    ingredients: [
      { name: 'Krep için: Süt, Un & Yumurta', amount: '1.5 su bardağı süt, 1 su bardağı un, 2 yumurta' },
      { name: 'Toz Şeker & Tereyağı (Hamura)', amount: '1 yk şeker, 1 yk eritilmiş tereyağı' },
      { name: 'Sos için: Taze Portakal Suyu & Kabuğu', amount: '1.5 su bardağı portakal suyu, 1 portakal kabuğu rendesi' },
      { name: 'Tereyağı & Toz Şeker (Sosa)', amount: '50g tereyağı, 3 yemek kaşığı toz şeker' },
      { name: 'Limon Suyu', amount: '1 yemek kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yumurta, süt, un, 1 yk şeker ve 1 yk eritilmiş tereyağını çırpıp 15 dakika dinlendirin. Az yağlanmış tavada 8 adet incecik krep pişirip her birini dörde (mendil/üçgen) katlayın.', timerMinutes: 12 },
      { stepNumber: 2, text: 'Geniş tavada 3 yemek kaşığı toz şekeri orta ateşte karamel rengi alana dek eritin; ardından tereyağını ekleyip karıştırın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Taze portakal suyunu, limon suyunu ve portakal kabuğu rendesini yavaşça karamele ekleyin ve sos şurup kıvamı alana kadar 3 dakika kaynatın.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Katlanmış krepleri soslu tavaya yerleştirip her iki yüzünü portakal sosuna bulayarak 2 dakika kısık ateşte sosu çektirin; tabaklara alıp sosu gezdirerek sıcak servis yapın.', timerMinutes: 3 }
    ],
    tips: [
      'Karamel üzerine soğuk portakal suyunu dökerken hafifçe sertleşebilir; 1-2 dakika kaynadıkça tamamen eriyip soslaşacaktır.',
      'Yanına 1 top vanilyalı dondurma çok yakışır.'
    ],
    tags: ['Fransız', 'Sıcak Tatlı', 'Portakallı'],
    imageUrl: '/recipes/d-74.jpg'
  },
  {
    id: 'd-75',
    title: 'Churros',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'İspanyol Mutfağı',
    description: 'Yıldız uçla kızgın yağa sıkılıp altın sarısı çıtır çıtır kızartılan, sıcakken tarçınlı şekere bulanan İspanyol şerit tatlısı. Yanındaki yoğun bitter çikolata sosuna batırılarak sıcak yenir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 380, protein: 5, carbs: 46, fat: 19, fiber: 2 },
    ingredients: [
      { name: 'Su & Tereyağı', amount: '1 su bardağı su, 50g tereyağı' },
      { name: 'Buğday Unu & Şeker', amount: '1 su bardağı un, 1 yemek kaşığı şeker, 1 çimdik tuz' },
      { name: 'Yumurta', amount: '2 adet (oda sıcaklığında)' },
      { name: 'Dışı için: Toz Şeker & Tarçın', amount: '1/2 su bardağı toz şeker, 1 tatlı kaşığı tarçın' },
      { name: 'Dip Sos: Bitter Çikolata & Krema', amount: '100g bitter çikolata, 100ml sıcak krema' },
      { name: 'Sıvı Yağ', amount: 'Kızartmak için' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Sos tenceresinde su, tereyağı, 1 yk şeker ve tuzu kaynatın. Unu ekleyip hızlıca karıştırarak pürüzsüz top halinde 2 dakika pişirin ve ılınmaya alın.', timerMinutes: 6 },
      { stepNumber: 2, text: 'Ilıyan hamura yumurtaları tek tek yedirerek sıkılabilir krema kıvamı elde edin ve yıldız uçlu sıkma torbasına doldurun.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Derin tavada yağı orta-yüksek ateşte ısıtın; hamuru yağa 10-12 cm uzunluğunda sıkıp makasla kesin ve her yanı altın kahverengi olana dek 4 dakika kızartın.', timerMinutes: 8 },
      { stepNumber: 4, text: 'Kağıt havluda fazla yağını alıp henüz sıcakken tarçınlı şekere bulayın; sıcak kremada erittiğiniz çikolata sosuyla hemen servis edin.', timerMinutes: 3 }
    ],
    tips: [
      'Yağın çok aşırı kızgın olmaması gerekir (yaklaşık 180°C); aksi halde dışı yanar içi hamur kalır.',
      'Churros sıcakken çıtırdır, beklemeden tüketmek en doğrusudur.'
    ],
    tags: ['İspanyol', 'Çikolatalı', 'Atıştırmalık'],
    imageUrl: '/recipes/d-75.jpg'
  },
  {
    id: 'd-76',
    title: 'Cannoli',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'İtalyan (Sicilya) Mutfağı',
    description: 'Silindir kalıplarda çıtır çıtır kızartılmış tarçınlı hamur rulolarının, damla çikolatalı ve portakal aromalı tatlı ricotta/lor peyniri kremasıyla doldurulduğu meşhur Sicilya tatlısı. İki ucuna batırılmış Antep fıstığı ile tam bir görsel şölen sunar.',
    prepTimeMinutes: 35,
    cookTimeMinutes: 15,
    servings: 8,
    difficulty: 'Zor',
    nutrition: { calories: 330, protein: 8, carbs: 36, fat: 17, fiber: 1.5 },
    ingredients: [
      { name: 'Hamur: Un, Tereyağı & Pudra Şekeri', amount: '1.5 su bardağı un, 25g soğuk tereyağı, 2 yk pudra şekeri' },
      { name: 'Yumurta, Sirke & Kakao', amount: '1 yumurta, 1 yemek kaşığı üzüm sirkesi, 1 tatlı kaşığı kakao' },
      { name: 'İç Dolgu: Süzülmüş Ricotta veya Tuzsuz Lor/Labne', amount: '350g (suyu tamamen süzülmüş)' },
      { name: 'Pudra Şekeri, Vanilya & Damla Çikolata', amount: '1/2 su bardağı pudra şekeri, 1 vanilya, 3 yk damla çikolata' },
      { name: 'Antep Fıstığı İçi & Sıvı Yağ', amount: '3 yk toz fıstık (uçlara), kızartma yağı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Un, kakao, pudra şekeri ve soğuk tereyağını kum gibi ufalayın; yumurta, sirke ve gerekirse 1-2 yemek kaşığı soğuk suyla sertçe pürüzsüz bir hamur yoğurup 30 dakika dinlendirin.', timerMinutes: 35 },
      { stepNumber: 2, text: 'Süzülmüş peyniri pudra şekeri ve vanilyayla mikserle pürüzsüz çırpıp damla çikolataları katın ve dolapta bekletin.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Hamuru makarna inceliğinde açıp 9 cm yuvarlaklar kesin; metal cannoli tüplerinin (veya yağlanmış kalın folyo rulolarının) etrafına sarıp uçlarını yumurta akıyla yapıştırın.', timerMinutes: 12 },
      { stepNumber: 4, text: 'Kızgın yağda tüpleriyle birlikte 2 dakika kabarcıklı çıtır olana dek kızartıp soğutun; kalıptan çıkarıp servisten hemen önce sıkma torbasıyla kremayı doldurun ve uçlarını Antep fıstığına batırın.', timerMinutes: 8 }
    ],
    tips: [
      'Kremayı kabukların içine mutlaka servisten hemen önce sıkın ki çıtır kabuklar yumuşamasın.',
      'Evde metal kalıp yoksa kalın rulo yapılmış alüminyum folyoyu yağlayarak kalıp olarak kullanabilirsiniz.'
    ],
    tags: ['İtalyan', 'Peynirli Krema', 'Çıtır'],
    imageUrl: '/recipes/d-76.jpg'
  },
  {
    id: 'd-77',
    title: 'Baklava Cheesecake',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Modern Türk Füzyon',
    description: 'Tereyağlı çıtır baklava yufkası çanağının içinde fıstıklı kadifemsi cheesecake dolgusu ve üzerinde hafif gül/limon aromalı bal şerbetiyle birleşen efsane füzyon tatlı. Baklava çıtırtısıyla cheesecake kremasının kusursuz buluşmasıdır.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 45,
    servings: 10,
    difficulty: 'Orta',
    nutrition: { calories: 420, protein: 9, carbs: 42, fat: 24, fiber: 2 },
    ingredients: [
      { name: 'Baklavalık Yufka', amount: '12 yaprak' },
      { name: 'Tereyağı', amount: '100g (eritilmiş)' },
      { name: 'Pirinç Antep Fıstığı', amount: '1.5 su bardağı (tabana ve üzerine)' },
      { name: 'Labne Peyniri & Krema', amount: '500g süzülmüş labne, 1 kutu (200ml) krema' },
      { name: 'Toz Şeker, Yumurta & Nişasta', amount: '3/4 su bardağı şeker, 3 yumurta, 2 yk mısır nişastası' },
      { name: 'Şerbet: Bal veya Şeker, Su & Limon', amount: '1/2 su bardağı bal (veya şeker şerbeti), yarım çay bardağı su, 3 damla limon' }
    ],
    instructions: [
      { stepNumber: 1, text: '22-24 cm kelepçeli kalıbın tabanına ve yan duvarlarına 12 adet baklava yufkasını aralarını tereyağlayıp yıldız şeklinde kenarları yukarı taşacak biçimde yerleştirin; tabana yarım su bardağı fıstık serpin.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Labne, şeker, krema, nişasta ve yumurtaları düşük devirde köpürtmeden pürüzsüz karıştırıp yufka çanağının içine dökün.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Kenarlardan taşan yufkaları kalıbın içine doğru büzüştürerek kapatın ve 165°C fırında cheesecake ortası hafif sallanır kalıp yufkalar altın kızarana dek 45-50 dakika pişirin.', timerMinutes: 48 },
      { stepNumber: 4, text: 'Fırını kapatıp içerde 45 dakika soğuttuktan sonra çıkarın; üzerine ılınmış limonlu bal/şeker şerbetini gezdirip bol fıstık serperek buzdolabında 4 saat dinlendirin.', timerMinutes: 10 }
    ],
    tips: [
      'Yufka katmanlarının çıtır kalması için şerbeti çok az (yarım çay bardağı kadar) sadece yüzeyine gezdirmek yeterlidir.',
      'Fıstık yerine ceviz ve tarçınla da harika sonuç verir.'
    ],
    tags: ['Füzyon', 'Fıstıklı', 'Cheesecake'],
    imageUrl: '/recipes/d-77.jpg'
  },
  {
    id: 'd-78',
    title: 'İrmikli Sütlü Tatlı',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Süt, irmik, şeker ve tereyağının vanilya kokusuyla muhallebi kıvamında pişirilip borcama döküldüğü, üzerine tarçın ya da çikolata sos gezdirilen hafif sütlü tatlı. Sadece 15 dakikada hazırlanan en ekonomik ve sevilen ev tatlısıdır.',
    prepTimeMinutes: 5,
    cookTimeMinutes: 12,
    servings: 8,
    difficulty: 'Kolay',
    nutrition: { calories: 215, protein: 6, carbs: 38, fat: 4, fiber: 1 },
    ingredients: [
      { name: 'Tam Yağlı Süt', amount: '1 litre' },
      { name: 'İrmik', amount: '9 yemek kaşığı' },
      { name: 'Toz Şeker', amount: '1 su bardağı' },
      { name: 'Tereyağı', amount: '1 yemek kaşığı' },
      { name: 'Vanilya & Tarçın', amount: '1 paket vanilya, 1 tatlı kaşığı tarçın (üzeri için)' },
      { name: 'Hindistan Cevizi', amount: '2 yemek kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Derin tencereye süt, irmik ve toz şekeri alıp ocağı açmadan önce tel çırpıcıyla karıştırın.', timerMinutes: 2 },
      { stepNumber: 2, text: 'Orta ateşte hiç bırakmadan sürekli karıştırarak göz göz olup koyulaşana kadar 10-12 dakika pişirin.', timerMinutes: 11 },
      { stepNumber: 3, text: 'Ocaktan alıp içine tereyağı ve vanilyayı ekleyip yağ eriyene dek çırpın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Soğuk suyla çalkalanmış (yapışmaması için) ıslak dikdörtgen borcama döküp düzleyin; oda sıcaklığına gelince buzdolabında 2 saat soğutup hindistan cevizi ve tarçınla süsleyerek dilimleyin.', timerMinutes: 3 }
    ],
    tips: [
      'Borcamı dökmeden önce soğuk suyla çalkalayıp suyunu süzmek tatlıyı dilimlerken kalıptan kusursuz ayrılmasını sağlar.',
      'Pişme aşamasında içine 1 portakal kabuğu rendesi eklerseniz aroması harika olur.'
    ],
    tags: ['Sütlü Tatlı', 'Ekonomik', 'Pratik'],
    imageUrl: '/recipes/d-78.jpg'
  },
  {
    id: 'd-79',
    title: 'Vişneli Crumble',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'İngiliz Mutfağı',
    description: 'Mayhoş vişnelerin nişasta ve şekerle tatlandırılarak fırın kabına yayılıp üzerine tereyağlı, yulaflı ve tarçınlı kıtır kırıntı hamuru serpilerek fırınlandığı sıcak meyveli tatlı. Bir top vanilyalı dondurmayla sıcak-soğuk uyumuyla mest eder.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 30,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 295, protein: 4, carbs: 42, fat: 13, fiber: 3 },
    ingredients: [
      { name: 'Çekirdeksiz Vişne (taze veya dondurulmuş)', amount: '500g' },
      { name: 'Toz Şeker & Mısır Nişastası (Vişneye)', amount: '1/2 su bardağı şeker, 1.5 yemek kaşığı nişasta' },
      { name: 'Soğuk Tereyağı', amount: '100g (küp doğranmış)' },
      { name: 'Buğday Unu & Yulaf Ezmesi', amount: '1 su bardağı un, yarım su bardağı yulaf ezmesi' },
      { name: 'Esmer veya Beyaz Şeker & Tarçın', amount: '1/2 su bardağı şeker, 1 çay kaşığı tarçın' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Vişneleri fırın kabında şeker ve mısır nişastasıyla harmanlayıp tabana eşit yayın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Ayrı kasede un, yulaf, esmer şeker, tarçın ve küp soğuk tereyağını parmak uçlarınızla yoğurmadan sadece ufalayarak bezelye iriliğinde kumlu kırıntılar haline getirin.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Kırıntı hamurunu vişnelerin üzerine bastırmadan gevşekçe yayın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Önceden ısıtılmış 185°C fırında vişne suyu kenarlardan fokurdayıp üstü altın kahverengi kıtırlaşana dek 30 dakika pişirin; 10 dakika ılıtıp vanilyalı dondurmayla servis yapın.', timerMinutes: 30 }
    ],
    tips: [
      'Kırıntı hamuru yaparken tereyağının mutlaka buzdolabından çıkmış soğuk olması hamurun birleşmeden kıtır kalmasını sağlar.',
      'Vişne yerine elma, armut veya şeftaliyle de mükemmel olur.'
    ],
    tags: ['Meyveli', 'Sıcak Tatlı', 'Pratik'],
    imageUrl: '/recipes/d-79.jpg'
  },
  {
    id: 'd-80',
    title: 'Muzlu Puding',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Modern & Amerikan Mutfağı',
    description: 'Vanilyalı ipeksi ev yapımı pudingin taze muz dilimleri ve petibör/kedi dili bisküvilerle kat kat kup bardaklara dizildiği magnolia tarzı hafif tatlı. Birkaç saat dinlendiğinde bisküvilerin kek gibi yumuşadığı nefis sütlü lezzet sunar.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 12,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 290, protein: 6, carbs: 42, fat: 11, fiber: 2 },
    ingredients: [
      { name: 'Tam Yağlı Süt', amount: '1 litre' },
      { name: 'Toz Şeker', amount: '3/4 su bardağı' },
      { name: 'Mısır Nişastası & Un', amount: '2 yemek kaşığı nişasta, 2 yemek kaşığı un' },
      { name: 'Yumurta Sarısı & Vanilya', amount: '1 yumurta sarısı, 1 paket vanilya' },
      { name: 'Sıvı Krema', amount: '1/2 kutu (100ml)' },
      { name: 'Olgun Muz & Bebe/Yulaflı Bisküvi', amount: '3 adet muz (dilimlenmiş), 1 paket ufalanmış bisküvi' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tencereye süt, şeker, nişasta, un ve yumurta sarısını alıp çırpın; orta ateşte sürekli karıştırarak muhallebi kıvamı alana kadar 10 dakika pişirin.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Ocaktan alınca vanilyayı ekleyip ılınmaya bırakın; ılıyınca yarım kutu kremayı ekleyip mikserle 2 dakika pürüzsüz çırpın.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Servis kuplarının tabanına ufalanmış bisküvi koyun, kenarlarına muz dilimleri dizip üzerine puding dökün; bir kat daha bisküvi, muz ve puding ekleyerek katlayın.', timerMinutes: 6 },
      { stepNumber: 4, text: 'Buzdolabında 3 saat soğutup üzerini ekstra bisküvi kırıntısı ve taze muzla süsleyerek servis edin.', timerMinutes: 3 }
    ],
    tips: [
      'Muz dilimlerinin kararmaması için kremayla tamamen temas etmesini sağlayın ve servis öncesi üste taze dilim koyun.',
      'Krema eklemek pudingi çok daha hafif ve pastane usulü ipeksi yapar.'
    ],
    tags: ['Sütlü Tatlı', 'Muzlu', 'Kup'],
    imageUrl: '/recipes/d-80.jpg'
  },
  {
    id: 'd-81',
    title: 'Çikolatalı Tart',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Fransız Mutfağı',
    description: 'Kakaolu kıyır tart hamurunun (pâte sucrée) içine bitter çikolatalı yoğun ipeksi ganaj dökülerek soğutulduğu Fransız pastanesi klasiği. Çikolata tutkunları için ince bir dilimi bile mutluluk veren zengin bir tatlıdır.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 22,
    servings: 8,
    difficulty: 'Orta',
    nutrition: { calories: 410, protein: 6, carbs: 36, fat: 28, fiber: 3 },
    ingredients: [
      { name: 'Taban: Un, Soğuk Tereyağı & Pudra Şekeri', amount: '1.5 su bardağı un, 100g soğuk tereyağı, yarım sb pudra şekeri' },
      { name: 'Kakao & Yumurta (Tabana)', amount: '2 yemek kaşığı kakao, 1 adet yumurta' },
      { name: 'Ganaj: Bitter Çikolata (%60-70 kakao)', amount: '250g (ince doğranmış)' },
      { name: 'Sıvı Krema & Tereyağı (Ganaja)', amount: '1 kutu krema (200ml), 1 yemek kaşığı tereyağı' },
      { name: 'Üzeri için: Fındık, Çilek veya Deniz Tuzu', amount: 'İsteğe bağlı süsleme' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Un, kakao, pudra şekeri ve küp doğranmış soğuk tereyağını parmak uçlarıyla kum haline getirin; yumurtayı ekleyip yoğurmadan sadece toparlayın ve streçleyip 25 dakika buzdolabında dinlendirin.', timerMinutes: 25 },
      { stepNumber: 2, text: 'Hamuru 24 cm tart kalıbına bastırarak veya açarak yerleştirip tabanını çatalla delin; üzerine yağlı kağıt ve ağırlık (kuru fasulye) koyup 180°C fırında 12 dakika, ağırlığı alıp 8 dakika daha pişirerek soğutun.', timerMinutes: 22 },
      { stepNumber: 3, text: 'Ganaj için sıvı kremayı küçük tencerede kaynama noktasına getirip ocaktan alın; doğranmış bitter çikolata ve tereyağını içine atıp 2 dakika bekledikten sonra pürüzsüz parlayana dek karıştırın.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Soğumuş tart tabanının içine sıcak ganajı döküp düzleyin; oda sıcaklığına gelince buzdolabında 3 saat donmaya bırakın ve taze meyveyle servis yapın.', timerMinutes: 5 }
    ],
    tips: [
      'Tart hamurunu pişirirken kuru bakliyat ağırlığı koymak tabanın fırında kabarıp şişmesini önler.',
      'Dilimlerken bıçağı sıcak suya batırıp kurulamak cam gibi düzgün dilimler kesmenizi sağlar.'
    ],
    tags: ['Çikolatalı', 'Fransız', 'Pasta'],
    imageUrl: '/recipes/d-81.jpg'
  },
  {
    id: 'd-82',
    title: 'Limonlu Tart',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Fransız Mutfağı (Tarte au Citron)',
    description: 'Kıyır tereyağlı tart çanağının içinde parlak, kadife kıvamlı taze limon kreması (lemon curd) ve isteğe bağlı hafif yakılmış mereng tepesiyle hazırlanan göz alıcı Fransız tartı. Keskin ferah limon tadıyla yemek sonrası ağırlık yapmaz.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 25,
    servings: 8,
    difficulty: 'Orta',
    nutrition: { calories: 335, protein: 6, carbs: 39, fat: 18, fiber: 1 },
    ingredients: [
      { name: 'Taban: Un, Tereyağı & Pudra Şekeri', amount: '1.5 su bardağı un, 100g soğuk tereyağı, yarım sb pudra şekeri, 1 yumurta sarısı' },
      { name: 'Limon Kreması: Taze Limon Suyu & Kabuğu', amount: '1/2 su bardağı taze limon suyu, 2 limon kabuğu rendesi' },
      { name: 'Yumurta & Toz Şeker (Kremaya)', amount: '3 tam yumurta, 3/4 su bardağı toz şeker' },
      { name: 'Tereyağı (Kremaya)', amount: '80g (küçük küpler halinde soğuk)' },
      { name: 'Mısır Nişastası', amount: '1 yemek kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Taban malzemelerini hızlıca toparlayıp buzdolabında 20 dakika dinlendirin, tart kalıbına yayıp çatalla deldikten sonra 180°C fırında altın rengi olana dek 20 dakika pişirin ve soğutun.', timerMinutes: 40 },
      { stepNumber: 2, text: 'Sos tenceresinde yumurta, şeker, nişasta, limon suyu ve limon kabuğu rendesini çırpın; kısık ateşte sürekli karıştırarak koyu krema kıvamı alana dek 6 dakika pişirin.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Ocaktan alıp ılıyınca soğuk tereyağı küplerini içine atın ve pürüzsüz parlayana dek karıştırın (gerekirse ince süzgeçten geçirin).', timerMinutes: 3 },
      { stepNumber: 4, text: 'Pişmiş soğuk tart kabuğunun içine limon kremasını döküp buzdolabında en az 3 saat kıvam almasını bekleyin; pudra şekeri veya nane yaprağıyla süsleyip servis yapın.', timerMinutes: 3 }
    ],
    tips: [
      'Limon kremasını yüksek ateşte pişirirseniz yumurta kesilir; mutlaka kısık ateşte sürekli çırparak pişirin.',
      'Pişme sonunda ince tel süzgeçten geçirmek limon kabuklarını ayırıp cam gibi parlak krema sağlar.'
    ],
    tags: ['Limonlu', 'Fransız', 'Tart'],
    imageUrl: '/recipes/d-82.jpg'
  },
  {
    id: 'd-83',
    title: 'Red Velvet Pasta',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Amerikan Pastane',
    description: 'Hafif kakaolu ve ayranlı yumuşacık kadife dokulu kırmızı pandispanya katlarının, labne ve tereyağlı kar beyazı krem peynir frosting ile buluştuğu dünyaca ünlü pasta. Görkemli kırmızı-beyaz kontrastıyla doğum günü ve kutlamaların yıldızıdır.',
    prepTimeMinutes: 35,
    cookTimeMinutes: 30,
    servings: 10,
    difficulty: 'Orta',
    nutrition: { calories: 440, protein: 6, carbs: 48, fat: 25, fiber: 1 },
    ingredients: [
      { name: 'Kek: Un, Şeker & Kakao', amount: '2.5 su bardağı un, 1.5 su bardağı şeker, 1.5 yemek kaşığı kakao' },
      { name: 'Süt + Limon (Buttermilk yerine) & Sıvı Yağ', amount: '1 sb süt + 1 yk limon suyu, 1 sb sıvı yağ' },
      { name: 'Yumurta, Vanilya & Karbonat+Sirke', amount: '2 yumurta, 1 vanilya, 1 çk karbonat + 1 tatlı kaşığı elma sirkesi' },
      { name: 'Kırmızı Gıda Boyası', amount: '1.5 tatlı kaşığı jel kırmızı boya (veya pancar özü)' },
      { name: 'Krema: Süzülmüş Labne, Tereyağı & Pudra Şekeri', amount: '400g soğuk labne, 100g yumuşak tereyağı, 1.5 sb pudra şekeri, 100ml çırpılmış krema' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Süt ve limon suyunu karıştırıp 10 dakika bekletin (kesik süt/buttermilk elde edilir). Yumurtaları şekerle çırpıp sıvı yağı, kesik sütü ve kırmızı gıda boyasını ekleyin.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Kuru malzemeleri (un, kakao, vanilya) eleyip ekleyin; en son küçük kapta sirkeyle köpürttüğünüz karbonatı katıp karıştırın ve iki 20 cm kalıba paylaştırarak 175°C fırında 25-28 dakika pişirin.', timerMinutes: 28 },
      { stepNumber: 3, text: 'Krema için tereyağı ve pudra şekerini 3 dakika beyazlaşana dek çırpın; suyunu süzdüğünüz soğuk labneyi ve çırpılmış kremayı katıp pürüzsüz frosting yapın.', timerMinutes: 6 },
      { stepNumber: 4, text: 'Soğuyan keklerin üst bombelerini tıraşlayıp ufalayın (süsleme için); kek katlarının arasına ve dışına beyaz kremayı sürüp kırmızı kek kırıntılarıyla süsleyerek 3 saat soğutup servis edin.', timerMinutes: 10 }
    ],
    tips: [
      'Kakao miktarını 1.5 yemek kaşığından fazla koymayın ki kırmızıyı bastırıp kahverengiye çevirmesin.',
      'Sirke ve karbonat tepkimesi red velvet kekine o benzersiz ıslak kadifemsi dokuyu verir.'
    ],
    tags: ['Pasta', 'Kutlama', 'Kremalı'],
    imageUrl: '/recipes/d-83.jpg'
  },
  {
    id: 'd-84',
    title: 'Havuçlu Pasta',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Modern Pastane',
    description: 'Tarçınlı, cevizli ve zencefilli nemli havuçlu kek katlarının arasında hafif ekşi labneli krem peynir dolgusuyla hazırlanan efsanevi pastane usulü havuçlu pasta. Dışı ceviz kırıntılarıyla kaplı bu pasta kahve eşliğinde benzersizdir.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 35,
    servings: 10,
    difficulty: 'Orta',
    nutrition: { calories: 395, protein: 6, carbs: 42, fat: 23, fiber: 2.5 },
    ingredients: [
      { name: 'Kek: İnce Rendelenmiş Havuç & Ceviz', amount: '2.5 su bardağı havuç, 1 su bardağı kırılmış ceviz' },
      { name: 'Yumurta, Esmer/Beyaz Şeker & Sıvı Yağ', amount: '3 yumurta, 1.2 su bardağı şeker, 3/4 su bardağı sıvı yağ' },
      { name: 'Un, Tarçın, Zencefil & Kabartma Tozu', amount: '2 su bardağı un, 2 çay kaşığı tarçın, yarım çk zencefil, 1 paket kabartma tozu' },
      { name: 'Krema: Süzülmüş Labne, Krema & Pudra Şekeri', amount: '400g labne, 150ml soğuk krema, 1 su bardağı pudra şekeri, 1 vanilya' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yumurtaları ve şekeri 4 dakika köpürene dek çırpın; sıvı yağı ekleyip karıştırın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Un, kabartma tozu, tarçın ve zencefili eleyerek karışıma katın; ardından rendelenmiş havuç ve cevizi spatula ile harmanlayın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Yağlı kağıtlı 22 cm kalıpta 175°C fırında 35 dakika pişirin ve tamamen soğuduktan sonra enlemesine iki eşit kata bölün.', timerMinutes: 35 },
      { stepNumber: 4, text: 'Soğuk sıvı kremayı pudra şekeriyle koyulaşana dek çırpıp suyunu süzdüğünüz labneyi ve vanilyayı katın; iki katın arasına ve üstüne sürüp ceviz kırıklarıyla süsleyerek 2 saat soğutun.', timerMinutes: 10 }
    ],
    tips: [
      'Kekin tamamen soğumadan kesilmesi ufalanmasına sebep olur; 1 saat soğutmak temiz dilim verir.',
      'Bir tutam muskat ve toz zencefil pastane usulü havuçlu pastanın sırrıdır.'
    ],
    tags: ['Pasta', 'Havuçlu', 'Cevizli'],
    imageUrl: '/recipes/d-84.jpg'
  },
  {
    id: 'd-85',
    title: 'Orman Meyveli Cheesecake',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Modern Pastane',
    description: 'Bisküvi tabanı, kadife gibi pişmiş peynir kreması ve üzerinde frambuaz, böğürtlen, yaban mersininden oluşan parlak yakut renkli orman meyveli sosla taçlanan şık cheesecake. Ferah ekşimsi meyve sosuyla her davet sofrasının favorisidir.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 45,
    servings: 10,
    difficulty: 'Orta',
    nutrition: { calories: 360, protein: 7, carbs: 37, fat: 21, fiber: 2 },
    ingredients: [
      { name: 'Taban: Yulaflı Bisküvi & Tereyağı', amount: '2 paket (260g) bisküvi, 100g eritilmiş tereyağı' },
      { name: 'Krema: Labne, Krema & Yumurta', amount: '600g süzülmüş labne, 200ml krema, 3 yumurta' },
      { name: 'Şeker, Nişasta & Vanilya', amount: '1 su bardağı toz şeker, 2 yk mısır nişastası, 1 vanilya' },
      { name: 'Sos: Karışık Orman Meyvesi (Frambuaz, Böğürtlen, Yaban Mersini)', amount: '300g taze veya dondurulmuş' },
      { name: 'Şeker & Nişasta (Sosa)', amount: '4 yemek kaşığı şeker, 1.5 yemek kaşığı nişasta, yarım çay bardağı su' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Bisküvileri çekip eritilmiş tereyağıyla karıştırın ve 24 cm kelepçeli kalıbın tabanına sıkıca bastırıp buzdolabında bekletin; kalıbın dışını folyoyla sarın.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Labne ve şekeri düşük hızda karıştırın; krema, nişasta, vanilya ve tek tek yumurtaları ekleyip sadece pürüzsüz olana dek karıştırarak kalıba dökün.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Su dolu tepsi içinde 160°C fırında 45-50 dakika kenarları sabit ortası hafif titrek olana dek pişirin; fırın kapalı halde kapağı aralık 1 saat soğutun.', timerMinutes: 50 },
      { stepNumber: 4, text: 'Sos için orman meyvelerini şeker ve suda açtığınız nişastayla kısık ateşte 6 dakika meyveleri tamamen ezmeden sos kıvamına getirin; soğuk cheesecake üzerine döküp 1 gece dolapta dinlendirin.', timerMinutes: 8 }
    ],
    tips: [
      'Orman meyveleri donuksa çözdürmeden doğrudan tencereye alıp kısık ateşte kendi suyunu salmasını bekleyebilirsiniz.',
      'Kalıptan çıkarmadan önce keskin bir bıçağı kenardan nazikçe gezdirmek düz kenarlar elde etmenizi sağlar.'
    ],
    tags: ['Cheesecake', 'Meyveli', 'Pastane'],
    imageUrl: '/recipes/d-85.jpg'
  },
  {
    id: 'd-86',
    title: 'Crème Brûlée',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Fransız Mutfağı',
    description: 'Taze vanilya aromalı zengin süt kreması ve yumurta sarısının su banyosunda ipeksi şekilde pişirilip üzerinde çıtır karamelize şeker kabuğu yakıldığı Fransız mutfağının baş tacı tatlısı. Kaşığın çıtır şekeri kırdığı anki o ses ve altındaki soğuk krema büyüler.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 35,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 390, protein: 5, carbs: 26, fat: 30, fiber: 0 },
    ingredients: [
      { name: 'Sıvı Krema', amount: '2 su bardağı (400ml, %35 yağlı)' },
      { name: 'Süt', amount: '1/2 su bardağı (100ml)' },
      { name: 'Yumurta Sarısı', amount: '5 adet (oda sıcaklığında)' },
      { name: 'Toz Şeker', amount: '1/3 su bardağı + 4 yemek kaşığı (üzerini yakmak için)' },
      { name: 'Vanilya Özütü veya Çubuğu', amount: '1 tatlı kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Küçük tencerede krema, süt ve vanilyayı kaynatmadan sadece kenarlarından minik kabarcıklar çıkana dek ısıtıp ocaktan alın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Kasede yumurta sarılarını ve 1/3 su bardağı şekeri köpürtmeden karıştırın; sıcak kremayı incecik ip gibi akıtarak sürekli çırpıp yumurtalara yedirin ve ince tel süzgeçten geçirin.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Karışımı 4 adet yayvan ramekin fırın kabına paylaştırın; kapları derin tepsiye dizip yarısına kadar sıcak su dökün ve 150°C fırında ortası hafif sallanır kalana dek 35 dakika pişirin.', timerMinutes: 35 },
      { stepNumber: 4, text: 'Kapları sudan çıkarıp oda sıcaklığına getirerek buzdolabında en az 4 saat soğutun. Servis öncesi her birinin üstüne 1\'er yemek kaşığı şeker serpip mutfak pürmüzü (veya 250°C fırının en üst ızgara rafında 2-3 dakika) ile cam gibi karamelize edip servis yapın.', timerMinutes: 5 }
    ],
    tips: [
      'Kremayı yumurtalara mutlaka yavaşça akıtarak katın ki yumurta sarıları pişip kesilmesin.',
      'Pürmüz yoksa esmer/beyaz şekeri döküp kapları buz dolu bir tepside fırının üst ızgara tellerinin en yakınına tutarak da karamel kabuğu yapabilirsiniz.'
    ],
    tags: ['Fransız', 'Kremalı', 'Özel Davet'],
    imageUrl: '/recipes/d-86.jpg'
  },
  {
    id: 'd-87',
    title: 'Pancake',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Amerikan Kahvaltısı',
    description: 'Üst üste dizilmiş pamuk gibi kabarık mini Amerikan kreplerinin üzerinde eriyen tereyağı, akçaağaç şurubu veya bal ve taze orman meyveleriyle sunulduğu hafta sonu kahvaltısı klasiği. Sadece 15 dakikada çocukların yüzünü güldüren yumuşacık bir lezzettir.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 10,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 280, protein: 7, carbs: 42, fat: 9, fiber: 1.5 },
    ingredients: [
      { name: 'Yumurta & Toz Şeker', amount: '2 yumurta, 3 yemek kaşığı şeker' },
      { name: 'Tam Yağlı Süt', amount: '1 su bardağı' },
      { name: 'Sıvı Yağ veya Eritilmiş Tereyağı', amount: '2 yemek kaşığı' },
      { name: 'Buğday Unu', amount: '1.5 su bardağı' },
      { name: 'Kabartma Tozu & Vanilya', amount: '1\'er paket, 1 çimdik tuz' },
      { name: 'Servis: Bal/Reçel, Muz & Çilek', amount: 'İsteğe göre' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yumurta ve toz şekeri çırpma teliyle 1 dakika çırpın; süt ve sıvı yağı ekleyip karıştırın.', timerMinutes: 2 },
      { stepNumber: 2, text: 'Elenmiş un, kabartma tozu, vanilya ve bir çimdik tuzu ekleyip kek hamurundan biraz daha koyu akışkan pürüzsüz bir hamur hazırlayın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Yapışmaz tavayı kısık-orta ateşte yağsız (veya kağıt havluyla çok hafif silerek) ısıtın. Yarım kepçe hamuru tavaya tam ortadan yuvarlak olacak şekilde dökün.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Üzerinde minik hava kabarcıkları çıkıp kenarları sabitlendiğinde (yaklaşık 1.5 dakika) spatula ile ters çevirin ve diğer yüzünü de 1 dakika altın rengi olana dek pişirin; bal ve meyveyle sıcak servis yapın.', timerMinutes: 10 }
    ],
    tips: [
      'Tavayı kesinlikle bol yağlamayın ve ocağı çok açmayın; kısık-orta ateş pankeklerin eşit kehribar renginde pişmesini sağlar.',
      'Üzerindeki gözenekler patlamaya başladığı an tam çevirme vaktidir.'
    ],
    tags: ['Kahvaltı', 'Pratik', 'Çocuk Dostu'],
    imageUrl: '/recipes/d-87.jpg'
  },
  {
    id: 'd-88',
    title: 'Tarçınlı Çörek',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'İsveç & Amerikan (Cinnamon Roll)',
    description: 'Pamuk gibi yumuşacık mayalı hamurun arasına tereyağı, esmer şeker ve bol tarçın sürülüp rulo kesildikten sonra fırınlandığı ve üstüne labneli beyaz sos gezdirilen efsane çörek. Kahve dükkanlarının en sevilen sıcak çöreğini evde yapmak çok kolaydır.',
    prepTimeMinutes: 35,
    cookTimeMinutes: 22,
    servings: 10,
    difficulty: 'Orta',
    nutrition: { calories: 370, protein: 7, carbs: 54, fat: 14, fiber: 2 },
    ingredients: [
      { name: 'Hamur: Süt, Maya & Şeker', amount: '1 su bardağı ılık süt, 1 paket instant maya, 3 yk şeker' },
      { name: 'Yumurta, Tereyağı & Un', amount: '1 yumurta, 60g yumuşak tereyağı, 3.5 - 4 su bardağı un' },
      { name: 'İç Dolgu: Tereyağı, Esmer Şeker & Tarçın', amount: '70g yumuşak tereyağı, yarım su bardağı esmer şeker, 1.5 yemek kaşığı tarçın' },
      { name: 'Üst Sos: Labne, Pudra Şekeri & Süt', amount: '2 yk labne, yarım sb pudra şekeri, 2 yk süt, 1 vanilya' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Ilık süt, şeker ve mayayı karıştırıp 5 dakika bekletin. Yumurta, tereyağı, 1 çimdik tuz ve unu ekleyip yumuşak, esnek bir hamur yoğurun; üzerini kapatıp 1 saat iki katına çıkana dek mayalandırın.', timerMinutes: 60 },
      { stepNumber: 2, text: 'Mayalanan hamuru merdane ile dikdörtgen (yaklaşık 30x45 cm) açın. Üzerine yumuşak tereyağını her yerine sürüp tarçın ve esmer şeker karışımını eşit serpin.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Hamuru uzun kenarından başlayarak sıkıca rulo sarın ve 3 cm kalınlığında 10 dilim keserek yağlı kağıtlı tepsiye hafif aralıklı dizin; 25 dakika tepsi mayası için bekletin.', timerMinutes: 25 },
      { stepNumber: 4, text: '180°C fırında üzeri altın kahverengi olana dek 20-22 dakika pişirin. Fırından çıkınca 5 dakika bekletip labneli beyaz sosu sıcak çöreklerin üstüne gezdirerek servis yapın.', timerMinutes: 22 }
    ],
    tips: [
      'Çörekleri temiz bir diş ipi veya keskin bıçakla keserseniz şekilleri ezilmeden yuvarlak kalır.',
      'Pişmeden önce tepsiye çöreklerin kenarlarına 3-4 yemek kaşığı ılık süt veya krema gezdirirseniz çörekler fırından lokum gibi çıkar.'
    ],
    tags: ['Hamur İşi', 'Tarçınlı', 'Kahve Yanı'],
    imageUrl: '/recipes/d-88.jpg'
  },
  {
    id: 'd-89',
    title: 'Çikolata Parçalı Cookie',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Amerikan Mutfağı',
    description: 'Kenarları çıtır karamelize, ortası ise sakızımsı yumuşak dokulu, içinde bol iri parça sütlü ve bitter çikolata barındıran gerçek Amerikan kurabiyesi. Esmer şeker ve soğuk dinlendirme tekniğiyle kahve dükkanı kalitesindedir.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 12,
    servings: 12,
    difficulty: 'Kolay',
    nutrition: { calories: 295, protein: 4, carbs: 36, fat: 15, fiber: 1.5 },
    ingredients: [
      { name: 'Oda Sıcaklığında Tereyağı', amount: '125g' },
      { name: 'Esmer Şeker & Beyaz Toz Şeker', amount: '1/2 su bardağı esmer şeker, yarım su bardağı beyaz şeker' },
      { name: 'Yumurta & Vanilya', amount: '1 yumurta (oda sıcaklığında), 1 paket vanilya' },
      { name: 'Buğday Unu & Karbonat', amount: '1.5 - 2 su bardağı un, yarım çay kaşığı karbonat, 1 çimdik tuz' },
      { name: 'İri Kıyılmış Bitter & Sütlü Çikolata', amount: '1.5 su bardağı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tereyağı, esmer şeker ve beyaz şekeri mikserle krema gibi olana dek 2 dakika çırpın; yumurta ve vanilyayı katıp karıştırın.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Un, karbonat ve tuzu ekleyip spatula ile sadece un kaybolana dek karıştırın, ardından doğranmış çikolata parçalarını katın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Harcı dondurma kaşığıyla veya elinizle cevizden iri toplar halinde yağlı kağıt serili tepsiye çok aralıklı (yayılacakları için) dizin ve mümkünse buzdolabında 30 dakika soğutun.', timerMinutes: 30 },
      { stepNumber: 4, text: '180°C fırında sadece kenarları kızarıp ortası hala yumuşak görünürken tam 11-12 dakika pişirin. Fırından çıkınca dağılmaması için 10 dakika tepside soğutup servis edin.', timerMinutes: 12 }
    ],
    tips: [
      'Kurabiyeler fırından çıktığında hala yumuşak olmalıdır; tepside soğurken kenarları çıtırlaşır, ortası ise efsane yumuşak kalır.',
      'Damla çikolata yerine tablet çikolatayı bıçakla irice doğramak erimiş çikolata gölcükleri oluşturur.'
    ],
    tags: ['Cookie', 'Çikolatalı', 'Kahve Yanı'],
    imageUrl: '/recipes/d-89.jpg'
  },
  {
    id: 'd-90',
    title: 'Madeleine Kek',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Fransız Mutfağı',
    description: 'Deniz kabuğu şeklindeki kalıplarda pişirilen, hafif limon kabuğu ve tereyağı aromalı, arka kısmında karakteristik tümseğiyle ünlü klasik Fransız mini keki. Çay ve kahve saatlerine zarif bir Paris pastanesi havası katar.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 12,
    servings: 12,
    difficulty: 'Orta',
    nutrition: { calories: 165, protein: 3, carbs: 19, fat: 9, fiber: 0.5 },
    ingredients: [
      { name: 'Tereyağı (eritilmiş ılıtılmış)', amount: '100g' },
      { name: 'Yumurta & Toz Şeker', amount: '2 büyük yumurta, yarım su bardağı toz şeker' },
      { name: 'Bal & Limon Kabuğu Rendesi', amount: '1 yemek kaşığı bal, 1 limon kabuğu rendesi' },
      { name: 'Buğday Unu & Kabartma Tozu', amount: '1 su bardağı un, 1 çay kaşığı kabartma tozu, 1 çimdik tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yumurtaları, şekeri ve balı mikserle 4-5 dakika rengi açılıp yoğunlaşana dek çırpın.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Elenmiş un, kabartma tozu, tuz ve limon kabuğunu katıp spatula ile söndürmeden karıştırın; ılımış eritilmiş tereyağını da yavaşça yedirin.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Harcın üzerini örtüp en az 1 saat buzdolabında iyice soğutun (meşhur kabartının sırrı soğuk harç ve sıcak fırın şokudur).', timerMinutes: 60 },
      { stepNumber: 4, text: 'Yağlanıp hafifçe unlanmış deniz kabuğu kalıplarına harcı kaşıkla paylaştırın ve önceden ısıtılmış 200°C fırında kenarları kızarıp ortaları kabuk gibi şişene dek 10-12 dakika pişirin.', timerMinutes: 12 }
    ],
    tips: [
      'Soğuk hamuru sıcak 200°C fırına vermek madeleine keklerin ortasında o klasik tümseği oluşturur.',
      'Pişen keklerin yarısını eritilmiş bitter çikolataya batırarak da süsleyebilirsiniz.'
    ],
    tags: ['Fransız', 'Mini Kek', 'Çay Saati'],
    imageUrl: '/recipes/d-90.jpg'
  },
  {
    id: 'd-91',
    title: 'Beze',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Fransız & İsviçre (Mereng)',
    description: 'Sadece yumurta akı ve toz şekerin sert kar haline gelene kadar çırpılıp düşük ısıda kurutulmasıyla hazırlanan bembeyaz, ağızda eriyen çıtır köpük tatlısı. Sadece 3 malzemeyle pasta süslemeleri ve kahve ikramlıkları için harikadır.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 75,
    servings: 12,
    difficulty: 'Orta',
    nutrition: { calories: 75, protein: 1.5, carbs: 17, fat: 0, fiber: 0 },
    ingredients: [
      { name: 'Oda Sıcaklığında Yumurta Akı', amount: '3 adet (kesinlikle sarısı karışmamış)' },
      { name: 'Toz Şeker', amount: '1 su bardağı (200g)' },
      { name: 'Tuz & Limon Suyu', amount: '1 fiske tuz, 4 damla limon suyu' },
      { name: 'Vanilya', amount: '1/2 paket' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tamamen kuru ve yağsız cam/metal bir kapta yumurta aklarını bir fiske tuz ve limon suyuyla köpürene dek çırpın.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Toz şekeri birer yemek kaşığı azar azar eklerken yüksek devirde çırpmaya devam edin; tüm şeker tamamen eriyip kaseyi ters çevirdiğinizde düşmeyecek sert, parlak kar kıvamına gelene dek yaklaşık 7-8 dakika çırpın.', timerMinutes: 8 },
      { stepNumber: 3, text: 'Vanilyayı katıp yıldız uçlu sıkma torbasına alın ve yağlı kağıt serili tepsiye gül şeklinde sıkın.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Önceden ısıtılmış 100°C (çok düşük ısı) fırında renk değiştirmeden tamamen kuruyup kağıttan kolayca ayrılana dek 75 dakika pişirin ve fırını kapatıp kapağını açmadan içerde soğutun.', timerMinutes: 75 }
    ],
    tips: [
      'Çırpma kabı ve mikser uçlarında en ufak bir yağ veya su damlası bile olursa yumurta akları kabarmaz.',
      'Parmağınızla beze karışımını ezdiğinizde hiç şeker kristali hissetmiyorsanız mükemmel olmuş demektir.'
    ],
    tags: ['Glutensiz', 'Yağsız', 'Hafif'],
    imageUrl: '/recipes/d-91.jpg'
  },
  {
    id: 'd-92',
    title: 'İspanyol Keki',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Latin & Akdeniz Mutfağı (Tres Leches)',
    description: 'Balkanlar’da ve ülkemizde Trileçe adıyla da sevilen, üç ayrı sütlü karışımla ıslatılmış sünger pandispanya üzerinde altın renkli karamel sos katmanıyla sunulan hafif sütlü pasta. Çatalla kesildiğinde sütünü salan yumuşacık dokusuyla efsanedir.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 30,
    servings: 12,
    difficulty: 'Orta',
    nutrition: { calories: 335, protein: 7, carbs: 46, fat: 14, fiber: 0.5 },
    ingredients: [
      { name: 'Kek: Yumurta & Toz Şeker', amount: '5 yumurta (akı ve sarısı ayrılmış), 1 su bardağı şeker' },
      { name: 'Un, Kabartma Tozu & Vanilya', amount: '1.5 su bardağı un, 1\'er paket' },
      { name: 'Sütlü Sos: Süt, Krema & Şeker', amount: '3.5 su bardağı soğuk süt, 1 kutu krema (200ml), 3 yk şeker' },
      { name: 'Karamel Sos: Şeker, Tereyağı & Krema', amount: '1 çay bardağı şeker, 1 yk tereyağı, 100ml krema' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yumurta aklarını bir fiske tuzla kar gibi olana dek çırpın; sarılarını şekerle ayrı kapta beyazlaşıp krema olana dek çırpın. Sarılara un, kabartma tozu ve vanilyayı eleyip ekledikten sonra akları spatula ile söndürmeden 3 seferde yedirin.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Yağlı kağıtlı dikdörtgen borcama döküp 170°C fırında 30 dakika pişirin ve 10 dakika ılıtıp kürdanla her yerine delikler açın.', timerMinutes: 30 },
      { stepNumber: 3, text: 'Soğuk süt, krema ve 3 yemek kaşığı şekeri çırpıp ılık kekin üzerine dökün ve sütü çekmesi için 1 saat dolaba kaldırın.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Karamel için 1 çay bardağı şekeri tavada orta-kısık ateşte eritip kehribar rengi alın; tereyağı ve kremayı katıp pürüzsüz olana dek karıştırarak soğutun ve tatlının üstüne yayarak dilimleyin.', timerMinutes: 10 }
    ],
    tips: [
      'Karamel yakarken şekeri kaşıkla karıştırmayın; sadece tavayı sallayarak eritin ki şeker kristalleşmesin.',
      'Keki yağlı kağıtla pişirip süt dökmeden önce ters çevirmek süt şerbetini çok daha hızlı emmesini sağlar.'
    ],
    tags: ['Sütlü Tatlı', 'Karamelli', 'Pasta'],
    imageUrl: '/recipes/d-92.jpg'
  },
  {
    id: 'd-93',
    title: 'Kestane Şekeri',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Bursa Mutfağı',
    description: 'Bursa’nın irice seçilmiş kestanelerinin zarları soyulduktan sonra vanilya çubuklu şerbet içinde dağılmadan ağır ağır şerbetini çekerek şeffaflaştırıldığı asil Bursa tatlısı. İsterseniz ucunu bitter çikolataya batırıp kahve yanında sunabilirsiniz.',
    prepTimeMinutes: 35,
    cookTimeMinutes: 45,
    servings: 8,
    difficulty: 'Zor',
    nutrition: { calories: 230, protein: 2, carbs: 52, fat: 1, fiber: 3 },
    ingredients: [
      { name: 'İri Sağlam Kestane', amount: '500g (kırılmadan soyulmuş)' },
      { name: 'Toz Şeker', amount: '2 su bardağı' },
      { name: 'Su', amount: '2 su bardağı' },
      { name: 'Vanilya & Limon Suyu', amount: '1/2 paket vanilya (veya çubuk vanilya), 3 damla limon suyu' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kestanelerin dış kabuklarına bıçakla çizik atıp kaynar suda 15 dakika dağılmayacak şekilde haşlayın; sıcakken hem dış kabuğunu hem de içindeki tüylü zarını bütünlüğünü bozmadan soyun.', timerMinutes: 30 },
      { stepNumber: 2, text: 'Geniş tencerede toz şeker, su ve vanilyayı 5 dakika kaynatıp şerbeti hazırlayın.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Soyulmuş kestaneleri şerbetin içine yan yana tek sıra halinde dikkatlice dizin (üst üste binmesinler).', timerMinutes: 3 },
      { stepNumber: 4, text: 'En kısık ateşte karıştırmadan (tencereyi hafif sallayarak) kestaneler şerbeti içine çekip parlayana kadar yaklaşık 30 dakika pişirin ve şerbetin içinde 1 gece bekletip ertesi gün süzerek servis edin.', timerMinutes: 30 }
    ],
    tips: [
      'Kestanelerin dağılmaması için ilk haşlama sırasında tamamen yumuşatmayın, yarı diri kalsın.',
      'Soyarken sıcak suya koyup ikişer üçer çıkarıp soyarsanız iç zarı çok daha kolay ayrılır.'
    ],
    tags: ['Bursa', 'Geleneksel', 'Şekerleme'],
    imageUrl: '/recipes/d-93.jpg'
  },
  {
    id: 'd-94',
    title: 'Kaymaklı Ekmek Kadayıfı',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Afyonkarahisar Mutfağı',
    description: 'Özel fırınlanmış ekmek kadayıfının karamelize edilmiş esmer şeker şerbetiyle tepside ağır ağır pişirilip soğutulduktan sonra kalın Afyon manda kaymağıyla servis edildiği eşsiz bayram tatlısı. İkiye bölünüp arasına yerleştirilen kaymağıyla hafızalara kazınır.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 30,
    servings: 10,
    difficulty: 'Orta',
    nutrition: { calories: 440, protein: 7, carbs: 68, fat: 16, fiber: 1 },
    ingredients: [
      { name: 'Hazır Kuru Ekmek Kadayıfı (Küçük Boy)', amount: '1 adet' },
      { name: 'Toz Şeker', amount: '3.5 su bardağı (1 bardağı karamel için)' },
      { name: 'Su', amount: '4 su bardağı (şerbet için) + ıslatmak için ılık su' },
      { name: 'Limon Suyu', amount: '1 tatlı kaşığı' },
      { name: 'Afyon Kaymağı & Antep Fıstığı', amount: '250g kaymak, 3 yk toz fıstık' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Ekmek kadayıfını geniş bir tepsiye alıp üzerine oda sıcaklığında su gezdirerek 15 dakika tamamen yumuşayıp şişmesini bekleyin; ardından avuç içi ve temiz bezle bastırarak fazla suyunu süzdürün.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Tencerede 1 su bardağı toz şekeri kısık ateşte yakmadan kehribar rengi karamel olana dek eritin. Üzerine dikkatlice 4 su bardağı sıcak su ve kalan 2.5 su bardağı şeker ile limon suyunu ekleyip 10 dakika kaynatın.', timerMinutes: 14 },
      { stepNumber: 3, text: 'Kadayıf tepsisini ocağın en geniş gözüne (veya iki gözün ortasına) koyun ve sıcak karamelli şerbeti azar azar kepçeyle kadayıfın her yanına gezdirin.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Kısık ateşte tepsiyi arada bir çevirerek şerbet tamamen çekilip kadayıfın altı koyu karamel kıvam alana dek 20 dakika pişirin. Soğuyunca dilimleyip ortadan keserek arasına bol kaymak koyup servis edin.', timerMinutes: 20 }
    ],
    tips: [
      'Şekeri karamelize etmek ekmek kadayıfına o meşhur vişne-kahve rengini ve karamel tadını verir.',
      'Kısık ateşte tepsiyi çevirerek pişirmek her noktasının eşit şerbet çekmesini sağlar.'
    ],
    tags: ['Afyon', 'Kaymaklı', 'Şerbetli'],
    imageUrl: '/recipes/d-94.jpg'
  },
  {
    id: 'd-95',
    title: 'Fincan Tatlısı',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Türk kahvesi fincanlarında soğutulup ters çevrilen vanilyalı yoğun sütlü muhallebinin hindistan cevizine bulanıp fındık ya da çikolatayla süslendiği pratik sütlü tatlı. Kalıpsız, fırın gerektirmeyen ve ikramı çok sevimli bir tatlıdır.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 12,
    servings: 8,
    difficulty: 'Kolay',
    nutrition: { calories: 210, protein: 5, carbs: 33, fat: 7, fiber: 1 },
    ingredients: [
      { name: 'Tam Yağlı Süt', amount: '1 litre' },
      { name: 'Toz Şeker', amount: '1 su bardağı' },
      { name: 'Buğday Unu', amount: '1 su bardağı' },
      { name: 'Tereyağı & Vanilya', amount: '1 yemek kaşığı tereyağı, 1 paket vanilya' },
      { name: 'Hindistan Cevizi', amount: '1 su bardağı (dışını kaplamak için)' },
      { name: 'Bütün Fındık veya Ceviz', amount: 'Üzeri için' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tencerede süt, toz şeker ve unu topak kalmayacak şekilde çırpın; orta ateşte sürekli karıştırarak koyu muhallebi kıvamı alana dek 10-12 dakika pişirin.', timerMinutes: 12 },
      { stepNumber: 2, text: 'Ocaktan alıp tereyağı ve vanilyayı katın; pürüzsüz olana dek 2 dakika çırpın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Türk kahvesi fincanlarının içini soğuk suyla ıslatıp fazla suyunu süzün ve sıcak muhallebiyi fincanlara paylaştırın; oda sıcaklığına gelince buzdolabında 3 saat soğutun.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Soğuyan fincanları elinizle kenarlarından hafifçe havalandırıp ters çevirerek çıkarın; her birini bol hindistan cevizine bulayıp üzerine fındık yerleştirerek servis edin.', timerMinutes: 5 }
    ],
    tips: [
      'Fincanları önceden mutlaka soğuk suyla ıslatın; bu sayede muhallebi hiç yapışmadan pıt diye çıkar.',
      'İsterseniz ortasına bir kare bitter çikolata gizleyip üzerine sıcak muhallebi dökebilirsiniz.'
    ],
    tags: ['Sütlü Tatlı', 'Fırınsız', 'Pratik'],
    imageUrl: '/recipes/d-95.jpg'
  },
  {
    id: 'd-96',
    title: 'Bisküvili Pasta',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Klasik Ev Mutfağı',
    description: 'Ev yapımı kakao puding ve iki kat petibör bisküviyle hazırlanan, fırın ve mikser gerektirmeyen unutulmaz çocukluk klasiğimiz. Buzdolabında dinlendikçe puding bisküvileri pamuk gibi yumuşatarak gerçek bir pasta dokusuna dönüşür.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 10,
    servings: 10,
    difficulty: 'Kolay',
    nutrition: { calories: 280, protein: 6, carbs: 43, fat: 9, fiber: 1.5 },
    ingredients: [
      { name: 'Kakaolu veya Sade Petibör Bisküvi', amount: '2 paket (yaklaşık 350g)' },
      { name: 'Tam Yağlı Süt', amount: '1 litre' },
      { name: 'Toz Şeker', amount: '3/4 su bardağı' },
      { name: 'Buğday Unu & Nişasta', amount: '3 yk un, 2 yk mısır nişastası' },
      { name: 'Kakao', amount: '3 yemek kaşığı' },
      { name: 'Tereyağı & Bitter Çikolata', amount: '1 yk tereyağı, 60g bitter çikolata, hindistan cevizi/fındık' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tencereye süt, şeker, un, nişasta ve kakaoyu alıp çırpın; orta ateşte sürekli karıştırarak koyulaşana dek 10 dakika pişirin.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Ocaktan alıp içine tereyağı ve bitter çikolatayı ekleyin; çikolata eriyip parlak bir puding olana dek karıştırın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Orta boy dikdörtgen borcama bir sıra petibör bisküvi dizin; üzerine sıcak pudingden ince bir katman yayın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Bu işlemi 4 kat olacak şekilde tekrarlayıp en üstü kalan bol pudingle kapatın; oda sıcaklığına gelince buzdolabında en az 4 saat soğutup hindistan cevizi serperek dilimleyin.', timerMinutes: 8 }
    ],
    tips: [
      'Puding sıcakken bisküvilerin üzerine döküldüğünde bisküvileri ayrıca süte batırmanıza gerek kalmaz, kendiliğinden yumuşar.',
      'Aralara dilimlenmiş muz veya çilek eklemek pastayı çok daha şık yapar.'
    ],
    tags: ['Pratik', 'Çikolatalı', 'Fırınsız'],
    imageUrl: '/recipes/d-96.jpg'
  },
  {
    id: 'd-97',
    title: 'Muzlu Rulo Pasta',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Avrupa & Pastane Mutfağı',
    description: 'Esnek, kırılmadan rulo yapılan yumuşacık pandispanya kekinin içine pastacı kreması ve bütün muz yerleştirilerek sarıldığı klasik rulo pasta. Üzerindeki çikolata çizgileri veya pudra şekeriyle pastane vitrinlerini aratmaz.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 12,
    servings: 8,
    difficulty: 'Orta',
    nutrition: { calories: 330, protein: 7, carbs: 44, fat: 14, fiber: 2 },
    ingredients: [
      { name: 'Kek: Yumurta & Toz Şeker', amount: '4 yumurta (oda sıcaklığında), 1 çay bardağı toz şeker' },
      { name: 'Un, Nişasta, Kabartma Tozu & Vanilya', amount: '1 su bardağı un, 2 yk nişasta, yarım paket kabartma tozu, 1 vanilya' },
      { name: 'Krema: Süt, Şeker, Un, Nişasta & Krema', amount: '2.5 sb süt, yarım sb şeker, 2 yk un, 2 yk nişasta, 100ml çırpılmış krema' },
      { name: 'Bütün Muz', amount: '2 adet düz ve olgun muz' },
      { name: 'Üzeri için: Pudra Şekeri veya Çikolata Sos', amount: 'İsteğe bağlı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Önce süt, şeker, un ve nişastayı koyu muhallebi olana dek pişirip soğutun; içine çırpılmış kremayı ekleyip pürüzsüzleştirin.', timerMinutes: 12 },
      { stepNumber: 2, text: 'Pandispanya için yumurta ve şekeri en az 6 dakika beyazlaşıp üç katına çıkana dek çırpın. Elenmiş un, nişasta, vanilya ve kabartma tozunu spatula ile söndürmeden yedirin.', timerMinutes: 8 },
      { stepNumber: 3, text: 'Yağlı kağıt serili büyük fırın tepsisine ince ve eşit yayın; 180°C fırında kurutmadan hafif altın sarısı olana dek tam 10-12 dakika pişirin.', timerMinutes: 11 },
      { stepNumber: 4, text: 'Fırından çıkar çıkmaz sıcakken temiz bir yağlı kağıtla birlikte gevşekçe rulo sarıp soğumasını bekleyin (kırılmasını önler). Soğuyunca açıp kremayı sürün, kenarına bütün muzları koyup sıkı rulo sarın ve 2 saat dolapta dinlendirin.', timerMinutes: 10 }
    ],
    tips: [
      'Pandispanyayı 12 dakikadan fazla pişirirseniz kurur ve sararken çatlar.',
      'Sıcakken rulo sarıp soğutmak keke hafıza kazandırır; krema sürerken asla kırılmaz.'
    ],
    tags: ['Pasta', 'Muzlu', 'Pastane'],
    imageUrl: '/recipes/d-97.jpg'
  },
  {
    id: 'd-98',
    title: 'Kakaolu Puding',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Ev Mutfağı',
    description: 'Bitter çikolata parçaları ve gerçek kakao ile evde 10 dakikada hazırlanan, hazır paketlere taş çıkaran ipeksi kıvamlı kakaolu puding. Sıcakken kaşık kaşık veya soğuyup üzerinde fındık kırığıyla servis edilebilen tatlı krizlerinin en doğal çözümüdür.',
    prepTimeMinutes: 5,
    cookTimeMinutes: 10,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 250, protein: 7, carbs: 35, fat: 9, fiber: 2.5 },
    ingredients: [
      { name: 'Tam Yağlı Süt', amount: '3.5 su bardağı (700ml)' },
      { name: 'Kakao', amount: '3 yemek kaşığı tepeleme' },
      { name: 'Toz Şeker', amount: '1/2 su bardağı' },
      { name: 'Mısır Nişastası', amount: '3 yemek kaşığı' },
      { name: 'Bitter Çikolata & Tereyağı', amount: '60g bitter çikolata, 1 tatlı kaşığı tereyağı' },
      { name: 'Vanilya', amount: '1 paket' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tencereye soğuk süt, kakao, şeker ve mısır nişastasını alıp ocağı açmadan önce hiç topak kalmayana kadar tel çırpıcıyla karıştırın.', timerMinutes: 2 },
      { stepNumber: 2, text: 'Orta ateşte sürekli karıştırarak göz göz kaynayıp koyulaşana dek yaklaşık 8-10 dakika pişirin.', timerMinutes: 9 },
      { stepNumber: 3, text: 'Ocağı kapatıp sıcak pudingin içine bitter çikolatayı, tereyağını ve vanilyayı ekleyin; çikolata tamamen eriyip parlak ipeksi kıvam alana kadar 1 dakika karıştırın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Kaselere paylaştırın; üstünün kabuk bağlamasını istemiyorsanız ılıyana dek ara ara karıştırın, buzdolabında soğutup fındıkla servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Nişasta yerine un eklerseniz kıvamı mat olur; sadece mısır nişastası kullanmak cam gibi parlak ve hafif bir puding verir.',
      'İçine 1 tutam tuz eklemek çikolata tadını belirginleştirir.'
    ],
    tags: ['Sütlü Tatlı', 'Çikolatalı', 'Pratik'],
    imageUrl: '/recipes/d-98.jpg'
  },
  {
    id: 'd-99',
    title: 'Çilekli Parfe',
    category: 'tatli',
    cuisine: 'world',
    cuisineOrigin: 'Modern & Fransız Mutfağı',
    description: 'Çırpılmış krem şanti ve soğuk kremanın içinde taze çilek küpleri, bisküvi parçaları ve damla çikolatanın harmanlanarak dondurulmasıyla hazırlanan ferah yaz pastası. Dilimlenerek servis edilen hafif dondurma tadında bir tatlıdır.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 0,
    servings: 8,
    difficulty: 'Kolay',
    nutrition: { calories: 310, protein: 4, carbs: 32, fat: 18, fiber: 1.5 },
    ingredients: [
      { name: 'Soğuk Sıvı Krema & Krem Şanti', amount: '1 kutu krema (200ml), 1 paket toz krem şanti' },
      { name: 'Soğuk Süt', amount: '1/2 su bardağı' },
      { name: 'Taze Çilek', amount: '300g (minik küp doğranmış)' },
      { name: 'Petibör veya Yulaflı Bisküvi', amount: '15 adet (iri kırılmış)' },
      { name: 'Damla Çikolata & Pudra Şekeri', amount: '3 yk damla çikolata, 2 yk pudra şekeri' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş karıştırma kabında soğuk sıvı kremayı, yarım su bardağı soğuk sütü, pudra şekerini ve krem şantiyi mikserle koyu tepecikler oluşana dek 4 dakika çırpın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'İçine iri kırılmış bisküvileri, küp doğranmış çileklerin çoğunu ve damla çikolatayı ekleyip spatula ile nazikçe karıştırın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Baton kek kalıbının içini streç filmle tamamen kaplayın (kolay çıkması için) ve karışımı bastırarak doldurun.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Üstünü de streçleyip derin dondurucuda en az 5-6 saat dondurun. Servisten 10 dakika önce çıkarıp kalıptan ters çevirin, taze çileklerle süsleyip dilimleyerek servis yapın.', timerMinutes: 5 }
    ],
    tips: [
      'Çilekleri doğradıktan sonra kağıt havluyla hafifçe kurularsanız parfenin içinde buz kristali oluşmaz.',
      'Dilimlerken keskin bir bıçağı ılık suya batırıp kullanın.'
    ],
    tags: ['Soğuk Tatlı', 'Çilekli', 'Pişirmesiz'],
    imageUrl: '/recipes/d-99.jpg'
  },
  {
    id: 'd-100',
    title: 'Armut Tatlısı',
    category: 'tatli',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel & Modern Türk',
    description: 'Soyulmuş bütün armutların tarçın çubuğu, karanfil, nar suyu (veya hibiskus) ve şeker şerbetinde rengini alıp yumuşayana dek ağır ağır pişirildiği zarif meyve tatlısı. Yanında kaymak veya vanilyalı dondurma ve cevizle hafif ama çok şık bir sunum sağlar.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 30,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 225, protein: 1, carbs: 55, fat: 0.5, fiber: 5 },
    ingredients: [
      { name: 'Sert Deveci veya Ankara Armudu', amount: '4 adet (sapları üzerinde soyulmuş)' },
      { name: 'Toz Şeker', amount: '1 su bardağı' },
      { name: 'Nar Suyu veya Vişne Suyu', amount: '1 su bardağı (yakut rengi için)' },
      { name: 'Su', amount: '1 su bardağı' },
      { name: 'Çubuk Tarçın, Karanfil & Limon', amount: '1 çubuk tarçın, 4 karanfil, yarım limon suyu' },
      { name: 'Kaymak veya Dondurma & Ceviz', amount: 'Servis için' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Armutları saplarını koparmadan incecik soyun ve tencerede dik durabilmeleri için alt kısımlarından ince birer dilim kesin; kararmamaları için üzerlerine limon suyu sürün.', timerMinutes: 6 },
      { stepNumber: 2, text: 'Yayvan tencereye armutları dik şekilde dizin; üzerine şeker, nar/vişne suyu, su, çubuk tarçın ve karanfilleri ekleyin.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Kaynadıktan sonra ocağı kısın, kapağı kapalı halde ara ara tenceredeki renkli şerbetten kaşıkla armutların üzerine gezdirerek bıçak kolayca batana kadar yaklaşık 25-30 dakika pişirin.', timerMinutes: 28 },
      { stepNumber: 4, text: 'Armutları servis tabağına alın; tencerede kalan şerbeti yüksek ateşte 5 dakika daha kaynatıp koyulaştırarak armutların üstüne dökün ve kaymak/cevizle servis yapın.', timerMinutes: 5 }
    ],
    tips: [
      'Çok yumuşak armut seçerseniz pişerken dağılır; hafif diri ve sert armutlar mükemmel şeklini korur.',
      'Nar suyu kullanmak armutlara gıda boyası kullanmadan göz alıcı doğal bordo rengi verir.'
    ],
    tags: ['Meyveli', 'Hafif', 'Davet'],
    imageUrl: '/recipes/d-100.jpg'
  }
];
