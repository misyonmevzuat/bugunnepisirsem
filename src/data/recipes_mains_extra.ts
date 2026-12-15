import { Recipe } from '../types/recipe';

export const MAINS_EXTRA_50: Recipe[] = [
  {
    id: 'm-51',
    title: 'Beyti Kebap',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Sarımsak ve baharatlarla yoğrulmuş köfte harcının fırında pişirilip ince lavaşa sarıldığı, dilimlenerek üzerine sıcak domates sosu ve sarımsaklı yoğurt gezdirilen lokanta usulü kebap. Yanında közlenmiş domates ve biberle sunulduğunda evde profesyonel bir kebap sofrası kurmanızı sağlar.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 25,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 520, protein: 30, carbs: 36, fat: 28, fiber: 3 },
    ingredients: [
      { name: 'Orta Yağlı Dana Kıyma', amount: '500g' },
      { name: 'Lavaş Ekmeği', amount: '4 adet büyük' },
      { name: 'Sarımsak', amount: '4 diş (2 diş köfteye, 2 diş yoğurda)' },
      { name: 'Galeta Unu', amount: '3 yemek kaşığı' },
      { name: 'Domates Sosu veya Rendelenmiş Domates', amount: '1.5 su bardağı' },
      { name: 'Domates Salçası', amount: '1 yemek kaşığı' },
      { name: 'Tereyağı', amount: '2 yemek kaşığı' },
      { name: 'Süzme Yoğurt', amount: '1.5 su bardağı' },
      { name: 'Tuz, Karabiber, Pul Biber & Kekik', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş bir yoğurma kabına kıyma, ezilmiş 2 diş sarımsak, galeta unu, tuz, karabiber, pul biber ve kekiği alın. Harç birbirini iyice tutana kadar yaklaşık 6-7 dakika yoğurun.', timerMinutes: 7 },
      { stepNumber: 2, text: 'Kıymayı 4 eşit parçaya bölüp elinizi hafifçe ıslatarak her birini lavaş boyunda uzun şerit (rulo) haline getirin ve yağlı kağıt serili fırın tepsisine dizin.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Önceden ısıtılmış 200°C fırında köftelerin dışı kızarıp içi pişene kadar yaklaşık 15 dakika pişirin.', timerMinutes: 15 },
      { stepNumber: 4, text: 'Bu sırada küçük bir tavada 1 yemek kaşığı tereyağını eritip salçayı 1 dakika kavurun, ardından rendelenmiş domatesi ve az tuzu ekleyip koyulaşana dek 6 dakika kaynatın.', timerMinutes: 7 },
      { stepNumber: 5, text: 'Fırından çıkan sıcak köfteleri tek tek lavaşın kenarına koyup sıkıca rulo sarın ve verev (çapraz) şekilde 3-4 cm kalınlığında dilimleyerek fırın tepsisine dizin. Üzerlerine kalan eritilmiş tereyağını sürüp 200°C fırında lavaşlar hafifçe çıtırlaşana dek 5 dakika daha tutun.', timerMinutes: 7 },
      { stepNumber: 6, text: 'Dilimleri servis tabağına halka şeklinde dizin; ortasına kalan sarımsaklı süzme yoğurdu koyup kebapların üzerine sıcak domates sosu gezdirerek bekletmeden servis edin.', timerMinutes: 3 }
    ],
    tips: [
      'Köfteleri lavaşa sarmadan önce tepside biriken kendi et suyundan lavaşların içine biraz sürerseniz hem yumuşacık olur hem de lezzeti artar.',
      'Köftenin dağılmaması için kıymanın en az %20 yağlı (döş/kaburga karışımı) olmasına dikkat edin.'
    ],
    tags: ['Kebap', 'Fırın Yemeği', 'Davet'],
    imageUrl: '/recipes/m-51.jpg'
  },
  {
    id: 'm-52',
    title: 'Patlıcan Kebabı',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Gaziantep Mutfağı',
    description: 'İri halka doğranmış kemer patlıcanların arasına baharatlı kuzu-dana karışık köftelerin dizilerek fırınlandığı meşhur Antep kebabı. Patlıcanların kendi suyuyla yumuşacık lokum gibi pişen köftelerle lavaş ekmeği arasında eşsiz bir uyum yakalar.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 45,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 410, protein: 24, carbs: 16, fat: 28, fiber: 6 },
    ingredients: [
      { name: 'Kemer Patlıcan', amount: '4 adet uzun ve düzgün' },
      { name: 'Orta Yağlı Kuzu-Dana Karışık Kıyma', amount: '500g' },
      { name: 'Domates', amount: '3 adet (dörde bölünmüş)' },
      { name: 'Yeşil Sivri Biber', amount: '4 adet' },
      { name: 'Sarımsak', amount: '4 diş (kabuklu)' },
      { name: 'Zeytinyağı', amount: '2 yemek kaşığı' },
      { name: 'Tuz & Karabiber', amount: '1.5 çay kaşığı tuz, 1 çay kaşığı karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kıymanın içine sadece tuz ve karabiber ekleyip 4-5 dakika yoğurun. Patlıcan kebabı köftesinde soğan veya ekmek kullanılmaz; etin kendi tadı öne çıkar.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Patlıcanların saplarını kesip kabuklarını soymadan 3 cm kalınlığında iri halkalar halinde dilimleyin.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Yuvarlak fırın tepsisine veya borcama bir dilim patlıcan, bir parça yassılaştırılmış köfte olacak şekilde sıkıca yan yana dizin.', timerMinutes: 8 },
      { stepNumber: 4, text: 'Tepsinin ortasındaki boşluğa dörde bölünmüş domatesleri, bütün yeşil biberleri ve kabuklu sarımsak dişlerini yerleştirin. Patlıcanların üzerine fırçayla zeytinyağı sürün.', timerMinutes: 4 },
      { stepNumber: 5, text: 'Üzerini ıslatıp buruşturduğunuz yağlı kağıtla kapatın (bu sayede patlıcanlar yanmadan buharda yumuşar). Önceden ısıtılmış 200°C fırında 30 dakika pişirin.', timerMinutes: 30 },
      { stepNumber: 6, text: '30 dakika sonunda üzerindeki yağlı kağıdı alın ve kebapların üstü güzelce kızarana dek 15 dakika daha açık şekilde fırınlayın. Sıcak lavaşla servis edin.', timerMinutes: 15 }
    ],
    tips: [
      'Patlıcanların fırında kurumaması için ilk 30 dakika üzerini mutlaka ıslak yağlı kağıtla örtün.',
      'Kuzu kıyması karışırsa kebabın gerçek Gaziantep lezzeti çok daha belirgin olur.'
    ],
    tags: ['Antep', 'Kebap', 'Fırın Yemeği'],
    imageUrl: '/recipes/m-52.jpg'
  },
  {
    id: 'm-53',
    title: 'Tantuni',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Mersin Mutfağı',
    description: 'Minik doğranmış dana etinin pamuk yağı ve toz kırmızı biberli sıcak suyla saçta harmanlanıp, sumaklı soğan ve domates eşliğinde incecik lavaşa sarıldığı efsane Mersin sokak lezzeti. Yapımı çok pratik, lezzeti ise bağımlılık yaratıcıdır.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 430, protein: 27, carbs: 35, fat: 20, fiber: 3 },
    ingredients: [
      { name: 'Sinirsiz Dana Biftek veya Bonfile', amount: '450g (minik tavla zarı büyüklüğünde doğranmış)' },
      { name: 'İnce Lavaş Ekmeği', amount: '4 adet' },
      { name: 'Kuru Soğan', amount: '2 adet (piyazlık ince doğranmış)' },
      { name: 'Domates', amount: '2 adet (küçük küp doğranmış)' },
      { name: 'Taze Maydanoz', amount: '1/2 demet ince kıyılmış' },
      { name: 'Sıvı Yağ (mümkünse pamuk veya ayçiçek)', amount: '4 yemek kaşığı' },
      { name: 'Tatlı Toz Kırmızı Biber', amount: '1.5 yemek kaşığı' },
      { name: 'Sumak, Kimyon & Tuz', amount: '1 tatlı kaşığı sumak, 1 çay kaşığı tuz, yarım çk kimyon' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Minik doğranmış etleri geniş bir tencereye alıp üzerini geçmeyecek kadar sıcak su ekleyin ve orta ateşte etler tamamen yumuşayıp suyunu çekene kadar yaklaşık 12 dakika ön haşlama yapın.', timerMinutes: 12 },
      { stepNumber: 2, text: 'Etler haşlanırken piyazlık doğradığınız soğanları tuz, sumak ve kıyılmış maydanozla elinizle hafifçe ovup karıştırın; domatesleri de küp doğrayıp kenara alın.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Geniş bir wok tavayı veya düz sacı yüksek ateşte ısıtıp 4 yemek kaşığı yağı ekleyin. Suyu süzülmüş haşlanmış etleri tavaya alıp 2 dakika soteleyin.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Etlerin üzerine toz kırmızı biber, tuz ve kimyonu serpin. Hemen ardından tavaya yarım çay bardağı sıcak su ekleyip etlerin yağı ve baharatlı suyla cızırdayarak soslanmasını sağlayın.', timerMinutes: 2 },
      { stepNumber: 5, text: 'Lavaş ekmeğini tavanın üzerindeki baharatlı ete bastırarak yağlı ve sıcak olmasını sağlayın. İçine etlerden, sumaklı soğandan ve domateslerden koyup dürüm sarın.', timerMinutes: 2 }
    ],
    tips: [
      'Tantuninin sırrı etin tavada kurumaması için ara ara az miktarda sıcak su ekleyerek buharla pişirmektir.',
      'Servis ederken yanına bol limon dilimi ve süs biber turşusu koymayı unutmayın.'
    ],
    tags: ['Mersin', 'Dürüm', 'Pratik'],
    imageUrl: '/recipes/m-53.jpg'
  },
  {
    id: 'm-54',
    title: 'Sac Kavurma',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Anadolu Mutfağı',
    description: 'Kuşbaşı etlerin önce kendi yağı ve suyunda lokum gibi pişirilip ardından soğan, yeşil sivri biber, kapya biber ve taze kekikle yüksek ateşte harmanlandığı geleneksel sac kavurma. Yumuşak dokusu ve mis gibi kekik kokusuyla herkesin favorisidir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 35,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 420, protein: 32, carbs: 10, fat: 28, fiber: 2 },
    ingredients: [
      { name: 'Kuşbaşı Kuzu veya Dana Eti', amount: '600g (minik doğranmış)' },
      { name: 'Kuyruk Yağı veya Tereyağı', amount: '2 yemek kaşığı' },
      { name: 'Kuru Soğan', amount: '2 adet orta boy (yarım ay doğranmış)' },
      { name: 'Yeşil Sivri Biber & Kapya Biber', amount: '3 yeşil biber, 2 kırmızı kapya biber' },
      { name: 'Domates', amount: '2 adet kabuksuz küp doğranmış' },
      { name: 'Sarımsak', amount: '3 diş doğranmış' },
      { name: 'Taze Kekik, Pul Biber & Tuz', amount: '1\'er tatlı kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kalın tabanlı geniş bir tavayı veya sacı ocakta iyice kızdırın. Yağ koymadan minik doğranmış etleri yüksek ateşte mühürleyin, ardından ocağı kısıp kapağı kapalı halde kendi suyunu salıp çekene dek 20 dakika pişirin.', timerMinutes: 20 },
      { stepNumber: 2, text: 'Et suyunu çekince tereyağını veya kuyruk yağını ekleyin ve 3 dakika etleri güzelce kavurun.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Üzerine yarım ay doğranmış soğanları, sarımsakları ve doğranmış yeşil-kırmızı biberleri ekleyip sebzeler hafifçe yumuşayana dek orta ateşte 5 dakika soteleyin.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Son olarak küp doğranmış domatesleri ilave edip domatesler suyunu salıp lezzetini ete verene dek 6 dakika daha pişirin.', timerMinutes: 6 },
      { stepNumber: 5, text: 'Ocağı kapatmaya yakın tuz, kekik ve pul biberi serpip karıştırın; etin sertleşmemesi için tuzu daima en son ekleyin. Sıcak lavaşla servis yapın.', timerMinutes: 1 }
    ],
    tips: [
      'Etin suyunu kaybetmeden lokum gibi olması için tavanın en başta mutlaka çok kızgın olması gerekir.',
      'Tuzu pişmenin en sonunda atmak etlerin sertleşmesini tamamen önler.'
    ],
    tags: ['Et Yemeği', 'Pratik', 'Geleneksel'],
    imageUrl: '/recipes/m-54.jpg'
  },
  {
    id: 'm-55',
    title: 'Çoban Kavurma',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Anadolu Mutfağı',
    description: 'Arpacık soğan, sarımsak, biber, domates ve taze kekikle kendi suyunda ağır ağır pişen yumuşacık kuzu kavurması. Az malzemeyle etin gerçek tadını ortaya çıkaran tam bir Anadolu klasiğidir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 40,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 440, protein: 31, carbs: 11, fat: 30, fiber: 2 },
    ingredients: [
      { name: 'Kuşbaşı Kuzu But Eti', amount: '600g' },
      { name: 'Arpacık Soğan', amount: '12 adet soyulmuş' },
      { name: 'Sarımsak', amount: '4 diş bütün' },
      { name: 'Yeşil Köy Biberi', amount: '3 adet iri doğranmış' },
      { name: 'Domates', amount: '2 adet kabuksuz küp doğranmış' },
      { name: 'Tereyağı & Zeytinyağı', amount: '2 yemek kaşığı tereyağı, 1 yk zeytinyağı' },
      { name: 'Kekik, Karabiber & Tuz', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş bir tencerede tereyağı ve zeytinyağını eritin. Etleri ekleyip yüksek ateşte renkleri dönene dek 5 dakika mühürleyin.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Ocağı kısığa alıp tencerenin kapağını kapatın; etler kendi bıraktığı suyu çekip yumuşayana kadar yaklaşık 25 dakika ara ara karıştırarak pişirin.', timerMinutes: 25 },
      { stepNumber: 3, text: 'Soyulmuş bütün arpacık soğanları ve sarımsak dişlerini tencereye ekleyip soğanların dışı hafifçe karamelize olana dek 6 dakika kavurun.', timerMinutes: 6 },
      { stepNumber: 4, text: 'İri doğranmış köy biberlerini ve domatesleri ekleyin, 6-7 dakika sebzeler özleşene kadar pişirin.', timerMinutes: 7 },
      { stepNumber: 5, text: 'Tuz, kekik ve karabiberi ilave edip 2 dakika daha harmanlayın ve ocaktan alarak pilav eşliğinde sıcak servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Arpacık soğanların kolay soyulması için 10 dakika ılık suda bekletebilirsiniz.',
      'Kuzu eti yerine dana eti kullanacaksanız, 2. adımda yarım su bardağı sıcak su ekleyerek pişirme süresini 15 dakika uzatın.'
    ],
    tags: ['Et Yemeği', 'Anadolu', 'Klasik'],
    imageUrl: '/recipes/m-55.jpg'
  },
  {
    id: 'm-56',
    title: 'Kadınbudu Köfte',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Yarısı kavrulmuş, yarısı çiğ bırakılmış kıymanın haşlanmış pirinçle yoğrulup önce una, sonra çırpılmış yumurtaya bulanarak kızartıldığı meşhur Osmanlı köftesi. Dışı çıtır çıtır, içi yumuşacık dokusuyla patates püresi yanında enfes bir ana yemektir.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 410, protein: 24, carbs: 26, fat: 23, fiber: 2 },
    ingredients: [
      { name: 'Orta Yağlı Dana Kıyma', amount: '500g (250g kavrulacak, 250g çiğ kalacak)' },
      { name: 'Pirinç', amount: '1/2 çay bardağı (haşlanmış)' },
      { name: 'Kuru Soğan', amount: '1 adet ince doğranmış' },
      { name: 'Yumurta', amount: '3 adet (1 adedi harca, 2 adedi bulamak için)' },
      { name: 'Buğday Unu', amount: '1/2 su bardağı (bulamak için)' },
      { name: 'Taze Maydanoz', amount: '1/4 demet ince kıyılmış' },
      { name: 'Kimyon, Karabiber & Tuz', amount: '1\'er çay kaşığı' },
      { name: 'Sıvı Yağ', amount: 'Kızartmak için' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yarım çay bardağı pirinci 1 su bardağı suyla tamamen yumuşayana kadar 12 dakika haşlayın ve süzüp soğutun.', timerMinutes: 12 },
      { stepNumber: 2, text: 'Bir tavada 1 yemek kaşığı yağ ile doğranmış soğanı 3 dakika kavurun. Kıymanın yarısını (250g) ekleyip suyunu çekene dek 5 dakika kavurun ve tamamen soğumaya bırakın.', timerMinutes: 8 },
      { stepNumber: 3, text: 'Geniş kasede soğumuş kavrulmuş kıyma, kalan çiğ kıyma (250g), haşlanmış pirinç, 1 yumurta, maydanoz, kimyon, karabiber ve tuzu pürüzsüz olana kadar 5 dakika yoğurun. Harcı 30 dakika buzdolabında dinlendirin.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Harçtan mandalina büyüklüğünde parçalar koparıp elinizde yassı oval köfteler şekillendirin.', timerMinutes: 6 },
      { stepNumber: 5, text: 'Derin bir tavada sıvı yağı orta ateşte ısıtın. Köfteleri önce tabaktaki una bulayıp fazlasını silkeleyin, ardından çırpılmış yumurtaya batırıp kızgın yağda her iki yüzü altın sarısı olana dek 3\'er dakika kızartın.', timerMinutes: 10 },
      { stepNumber: 6, text: 'Kağıt havlu serili tabağa çıkarıp fazla yağını çektirin; sıcak veya ılık olarak servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Kıymanın yarısını çiğ yarısını kavrulmuş kullanmak köftenin yağda dağılmasını engeller ve o klasik yumuşak iç dokuyu verir.',
      'Harcı en az 30 dakika dolapta dinlendirmek şekil vermeyi çok kolaylaştırır.'
    ],
    tags: ['Köfte', 'Osmanlı', 'Klasik'],
    imageUrl: '/recipes/m-56.jpg'
  },
  {
    id: 'm-57',
    title: 'Hasanpaşa Köfte',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Fırında çanak şeklinde pişirilmiş sulu köftelerin içinin kaşarlı krema gibi patates püresiyle doldurulup salçalı sos eşliğinde tekrar fırınlandığı şık davet yemeği. Görünümü kadar doyuruculuğu ve lezzetiyle de sofraların yıldızıdır.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 35,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 470, protein: 27, carbs: 32, fat: 26, fiber: 4 },
    ingredients: [
      { name: 'Orta Yağlı Dana Kıyma', amount: '500g' },
      { name: 'Kuru Soğan & Sarımsak', amount: '1 soğan rendesi, 2 diş sarımsak' },
      { name: 'Galeta Unu & Yumurta', amount: '3 yemek kaşığı galeta unu, 1 yumurta' },
      { name: 'Patates', amount: '4 adet orta boy (haşlanmış)' },
      { name: 'Süt & Tereyağı', amount: '1/2 su bardağı ılık süt, 2 yemek kaşığı tereyağı' },
      { name: 'Rendelenmiş Kaşar Peyniri', amount: '1 su bardağı' },
      { name: 'Domates Salçası & Sıcak Su', amount: '1.5 yemek kaşığı salça, 1.5 su bardağı su' },
      { name: 'Kimyon, Karabiber & Tuz', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kıyma, soğan rendesi, sarımsak, yumurta, galeta unu ve baharatları 5 dakika yoğurun. Harçtan portakal büyüklüğünde 8 parça alıp elinizle içli köfte ya da derin çanak/kase şekli verin ve fırın tepsisine dizin.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Köfte çanaklarını 190°C fırında yarı pişmiş hale gelene dek 15 dakika ön pişirme yapın.', timerMinutes: 15 },
      { stepNumber: 3, text: 'Bu arada haşlanmış sıcak patatesleri eziciyle pürüzsüzleştirin; tereyağı, ılık süt, tuz ve yarım su bardağı kaşar peynirini ekleyip ipeksi bir püre hazırlayın.', timerMinutes: 8 },
      { stepNumber: 4, text: 'Ön pişmiş köfteleri fırından çıkarın. Çanakların içine sıkma torbası veya kaşıkla tepeleme patates püresi doldurun. Tepsinin tabanına sıcak suda açılmış salçalı sosu dökün.', timerMinutes: 5 },
      { stepNumber: 5, text: 'Pürelerin üzerine kalan kaşar peynirini serpin ve 200°C fırında kaşarlar eriyip kızarana kadar 15 dakika daha pişirerek sıcak servis yapın.', timerMinutes: 15 }
    ],
    tips: [
      'Köftelere çanak şekli verirken kenarlarını biraz yüksek tutun ki püre fırında taşmasın.',
      'Sıcak servis ederken tepsideki salçalı sostan pürelerin yanına kaşıkla gezdirmeyi unutmayın.'
    ],
    tags: ['Köfte', 'Fırın Yemeği', 'Davet'],
    imageUrl: '/recipes/m-57.jpg'
  },
  {
    id: 'm-58',
    title: 'Fellah Köftesi',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Akdeniz & Adana Mutfağı',
    description: 'İnce köftelik bulgur ve irmikle hazırlanan minik düğme köftelerin haşlandıktan sonra bol sarımsaklı, domates salçalı ve nar ekşili nefis bir sosla buluştuğu yöresel Akdeniz yemeği. Üzerindeki taze maydanoz ve yoğurtla hem hafif hem doyurucudur.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 340, protein: 10, carbs: 56, fat: 8, fiber: 7 },
    ingredients: [
      { name: 'İnce Köftelik Bulgur', amount: '2 su bardağı' },
      { name: 'İrmik', amount: '1/2 su bardağı' },
      { name: 'Sıcak Su', amount: '2 su bardağı (bulguru ıslatmak için)' },
      { name: 'Buğday Unu', amount: '3 yemek kaşığı' },
      { name: 'Biber & Domates Salçası', amount: '1 yk köfteye, 2 yk sos için' },
      { name: 'Domates', amount: '3 adet rendelenmiş' },
      { name: 'Sarımsak', amount: '4 diş (ezilmiş)' },
      { name: 'Zeytinyağı, Kimyon & Maydanoz', amount: '4 yk zeytinyağı, 1 tatlı kaşığı kimyon, 1/2 demet maydanoz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Bulgur ve irmiği derin kaba alıp 2 su bardağı kaynar suyla ıslatın; kapağını kapatıp 15 dakika şişmesini bekleyin.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Şişen bulgura un, 1 yemek kaşığı salça, kimyon ve tuzu ekleyip elinizi arada ıslatarak macun kıvamı alana kadar 10 dakika yoğurun.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Harçtan fındık büyüklüğünde parçalar koparıp yuvarlayın ve serçe parmağınızla ortalarına hafifçe bastırarak düğme şekli verin. Un serpilmiş tepsiye dizin.', timerMinutes: 10 },
      { stepNumber: 4, text: 'Büyük bir tencerede tuzlu su kaynatın ve köfteleri suya atıp yüzeye çıkana kadar yaklaşık 8-10 dakika haşlayın, süzgeçle alın.', timerMinutes: 10 },
      { stepNumber: 5, text: 'Geniş tavada zeytinyağını ısıtıp ezilmiş sarımsakları kokusu çıkana dek 1 dakika çevirin; salçayı ve rendelenmiş domatesi ekleyip koyu bir sos olana dek 6 dakika pişirin.', timerMinutes: 7 },
      { stepNumber: 6, text: 'Haşlanmış fellah köftelerini sosun içine alıp nazikçe karıştırın, kıyılmış maydanoz ekleyip sıcak veya ılık servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Köfteleri haşladığınız suya birkaç damla limon suyu veya 1 çay kaşığı limon tuzu eklerseniz dağılmadan diri kalırlar.',
      'İsterseniz servis esnasında üzerine çırpılmış sarımsaklı yoğurt da gezdirebilirsiniz.'
    ],
    tags: ['Bulgur', 'Vejetaryen', 'Akdeniz'],
    imageUrl: '/recipes/m-58.jpg'
  },
  {
    id: 'm-59',
    title: 'İçli Köfte',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Güneydoğu Anadolu',
    description: 'İnce bulgur ve irmikle açılmış zar gibi ince dış kabuğunun içinde cevizli, soğanlı ve baharatlı kavrulmuş kıymalı iç harcın gizlendiği ustalık eseri lezzet. Haşlanarak veya altın rengi kızartılarak limon dilimleriyle sunulur.',
    prepTimeMinutes: 45,
    cookTimeMinutes: 25,
    servings: 6,
    difficulty: 'Zor',
    nutrition: { calories: 385, protein: 16, carbs: 40, fat: 18, fiber: 5 },
    ingredients: [
      { name: 'İnce Esmer Köftelik Bulgur', amount: '2 su bardağı' },
      { name: 'İrmik', amount: '1 çay bardağı' },
      { name: 'Orta Yağlı Dana Kıyma', amount: '400g (iç harç için)' },
      { name: 'Kuru Soğan', amount: '3 adet iri (ince yemeklik doğranmış)' },
      { name: 'Dövülmüş Ceviz İçi', amount: '1 su bardağı' },
      { name: 'Tereyağı & Zeytinyağı', amount: '2 yemek kaşığı tereyağı, 2 yk zeytinyağı' },
      { name: 'Biber Salçası & Un', amount: '1 yk salça (dış harca), 2 yk un' },
      { name: 'Yumurta', amount: '1 adet (dış harcın tutması için)' },
      { name: 'Kimyon, Yenibahar, Pul Biber & Tuz', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Önce iç harcı hazırlayın: Tavada tereyağını eritip soğanları yumuşayana kadar 6 dakika kavurun. Kıymayı ekleyip suyunu çekene dek 8 dakika kavurduktan sonra baharatları, salçayı ve cevizi katıp ocağı kapatın ve harcı tamamen soğutun (hatta dondurucuda 20 dk bekletmek şekil vermeyi kolaylaştırır).', timerMinutes: 15 },
      { stepNumber: 2, text: 'Dış hamur için bulgur ve irmiği 2.5 su bardağı sıcak suyla ıslatıp 15 dakika şişirin. Üzerine 1 yumurta, un, biber salçası, tuz ve kimyonu ekleyip elinizi soğuk suyla ıslatarak sakız gibi macun kıvamı alana kadar 12 dakika yoğurun.', timerMinutes: 25 },
      { stepNumber: 3, text: 'Dış hamurdan yumurta büyüklüğünde parça alıp elinizi ıslatarak yuvarlayın; işaret parmağınızı ortasından sokup diğer elinizle çevirerek duvarlarını olabildiğince ince açın.', timerMinutes: 15 },
      { stepNumber: 4, text: 'İçine soğumuş donmuş kıymalı harçtan 1.5 tatlı kaşığı koyun ve ağzını yukarı doğru toplayıp iki ucunu sivrilterek limon şekli verin.', timerMinutes: 10 },
      { stepNumber: 5, text: 'İsterseniz derin kızgın yağda 4 dakika altın rengi olana dek kızartın, isterseniz limonlu kaynar suda köfteler su yüzüne çıkana dek 7-8 dakika haşlayıp limonla servis yapın.', timerMinutes: 8 }
    ],
    tips: [
      'İç harç mutlaka buz gibi soğuk olmalıdır; sıcak harç dış hamuru çatlatır.',
      'Hamuru yoğururken yanınızda mutlaka bir kase buzlu su bulundurup elinizi ara ara ıslatın.'
    ],
    tags: ['Geleneksel', 'Güneydoğu', 'Özel Davet'],
    imageUrl: '/recipes/m-59.jpg'
  },
  {
    id: 'm-60',
    title: 'Ekşili Köfte',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Pirinçli minik misket köftelerin havuç ve patates küpleriyle kaynayıp yumurta-limon terbiyesiyle ipeksi bir kıvam kazandığı sıcacık tencere yemeği. Limonun verdiği hafif ekşilikle özellikle soğuk günlerde şifa deposudur.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 30,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 330, protein: 20, carbs: 30, fat: 14, fiber: 3 },
    ingredients: [
      { name: 'Az Yağlı Dana Kıyma', amount: '350g' },
      { name: 'Kırık veya Baldo Pirinç', amount: '3 yemek kaşığı (yıkanmış)' },
      { name: 'Patates & Havuç', amount: '2 orta patates, 1 havuç (minik küp doğranmış)' },
      { name: 'Kuru Soğan', amount: '1 adet küçük (rendelenmiş)' },
      { name: 'Buğday Unu', amount: '3 yemek kaşığı (köfteleri bulamak için)' },
      { name: 'Yumurta Sarısı & Taze Limon Suyu', amount: '1 yumurta sarısı, 1 adet limonun suyu (terbiye için)' },
      { name: 'Sıcak Su & Maydanoz', amount: '6 su bardağı su, 5 dal maydanoz' },
      { name: 'Tuz & Karabiber', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kıyma, yıkanmış çiğ pirinç, rendelenmiş soğan, tuz ve karabiberi iyice yoğurun. Harçtan fındıktan biraz büyük misket köfteler yuvarlayıp un serpilmiş tepsiye bırakın ve sallayarak her yanlarının unlanmasını sağlayın.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Tencereye 6 su bardağı sıcak su ve 1 yemek kaşığı sıvı yağ alıp kaynatın. Küp doğranmış havuçları ekleyin ve 5 dakika haşlayın.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Unlanmış misket köfteleri ve küp patatesleri kaynayan suya yavaşça bırakın. Orta-kısık ateşte sebzeler ve pirinçler tamamen yumuşayana kadar 20 dakika pişirin.', timerMinutes: 20 },
      { stepNumber: 4, text: 'Terbiyesi için kasede 1 yumurta sarısı ile taze sıkılmış limon suyunu pürüzsüz çırpın. Yemeğin sıcak suyundan 1 kepçe alıp azar azar terbiyeye ekleyerek ılıştırın (kesilmesini önlemek için).', timerMinutes: 3 },
      { stepNumber: 5, text: 'Ilıyan terbiyeyi tencereye yavaşça döküp karıştırın; kısık ateşte sadece 2 dakika kaynatıp kıyılmış maydanoz serperek sıcak servis yapın.', timerMinutes: 3 }
    ],
    tips: [
      'Köfteleri una bulamak hem dağılmalarını önler hem de yemeğin suyuna hafifçe kıvam verir.',
      'Terbiyenin kesilmemesi için sıcak sudan kepçeyle alıp terbiyeyi mutlaka ılıştırarak tencereye dökün.'
    ],
    tags: ['Tencere Yemeği', 'Terbiyeli', 'Çocuk Dostu'],
    imageUrl: '/recipes/m-60.jpg'
  },
  {
    id: 'm-61',
    title: 'Sulu Köfte',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Pirinci ve baharatıyla tam kıvamında yoğrulmuş misket köftelerin salçalı, patatesli ve havuçlu sıcacık tencere sosu içinde pişirildiği anne yemeği klasiği. Ekmek banmalık nefis suyu ile herkesin çocukluktan bildiği huzurlu bir lezzettir.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 30,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 350, protein: 21, carbs: 34, fat: 14, fiber: 4 },
    ingredients: [
      { name: 'Orta Yağlı Dana Kıyma', amount: '350g' },
      { name: 'Pirinç', amount: '3 yemek kaşığı (yıkanmış)' },
      { name: 'Patates & Havuç', amount: '2 orta patates, 1 havuç (küp doğranmış)' },
      { name: 'Kuru Soğan', amount: '1 adet yemeklik doğranmış' },
      { name: 'Domates Salçası', amount: '1.5 yemek kaşığı' },
      { name: 'Buğday Unu', amount: '2 yemek kaşığı (köfteleri bulamak için)' },
      { name: 'Sıvı Yağ & Sıcak Su', amount: '3 yemek kaşığı yağ, 5 su bardağı sıcak su' },
      { name: 'Tuz, Karabiber & Kuru Nane', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kıyma, yıkanmış pirinç, tuz ve karabiberi yoğurup misket büyüklüğünde yuvarlayın; un serpilmiş tepsiye koyup sallayarak köftelerin dışını ince bir un tabakasıyla kaplayın.', timerMinutes: 12 },
      { stepNumber: 2, text: 'Tencerede sıvı yağı ısıtıp doğranmış soğanı 3 dakika kavurun; salçayı ekleyip 2 dakika daha çevirin.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Küp doğranmış havuç ve patatesleri ekleyip salçayla 2 dakika karıştırın, ardından 5 su bardağı sıcak suyu ilave edip kaynamaya bırakın.', timerMinutes: 6 },
      { stepNumber: 4, text: 'Su fokurdadığında unlanmış köfteleri dağılmamaları için kaşıkla yavaşça tencereye bırakın ve nazikçe karıştırın.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Kapağı yarı açık halde kısık-orta ateşte patatesler yumuşayıp köftelerin pirinçleri şişene dek 22 dakika pişirin. Ocaktan alırken kuru nane serpip sıcak servis yapın.', timerMinutes: 22 }
    ],
    tips: [
      'Köfteleri suya attıktan ilk 5 dakika çok sert karıştırmayın ki şekilleri bozulmasın.',
      'Servis ederken üzerine birkaç damla taze limon sıkmak lezzetini ferahlatır.'
    ],
    tags: ['Ev Yemeği', 'Tencere', 'Doyurucu'],
    imageUrl: '/recipes/m-61.jpg'
  },
  {
    id: 'm-62',
    title: 'Kağıt Kebabı',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Gaziantep & Hatay Mutfağı',
    description: 'Kuşbaşı et, patates, havuç, bezelye ve domatesin yağlı pişirme kağıdı bohçası içinde kendi buharında piştiği pratik ve gösterişli fırın kebabı. Kağıt paket açılırken yükselen kekik ve et kokusu sofrada iştahları kabartır.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 45,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 390, protein: 26, carbs: 24, fat: 21, fiber: 4 },
    ingredients: [
      { name: 'Kuşbaşı Kuzu veya Dana Eti', amount: '500g (küçük doğranmış)' },
      { name: 'Patates & Havuç', amount: '2 patates, 1 havuç (küp doğranmış)' },
      { name: 'Haşlanmış Bezelye', amount: '1 su bardağı' },
      { name: 'Domates & Yeşil Biber', amount: '2 domates, 2 sivri biber' },
      { name: 'Kuru Soğan & Sarımsak', amount: '1 soğan, 3 diş sarımsak' },
      { name: 'Domates Salçası & Tereyağı', amount: '1 yk salça, 2 yk tereyağı' },
      { name: 'Kekik, Pul Biber & Tuz', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tavada 1 yemek kaşığı tereyağını ısıtıp etleri yüksek ateşte mühürleyin, ardından kısık ateşte 15 dakika suyunu çekene kadar ön pişirme yapın.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Geniş bir karıştırma kabında ön pişmiş etleri, küp doğranmış patates, havuç, bezelye, soğan, sarımsak, domates ve biberle harmanlayın.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Yarım çay bardağı sıcak suda açtığınız salça, kalan eritilmiş tereyağı, kekik, pul biber ve tuzu sebzeli etin üzerine döküp iyice karıştırın.', timerMinutes: 3 },
      { stepNumber: 4, text: '4 adet büyük kare yağlı kağıt kesin. Her kağıdın ortasına karışımdan porsiyonluk paylaştırıp hava almayacak şekilde bohça gibi sıkıca katlayın ve fırın tepsisine dizin.', timerMinutes: 6 },
      { stepNumber: 5, text: 'Önceden ısıtılmış 195°C fırında sebzeler ve et tamamen lokum gibi olana kadar 35-40 dakika pişirin. Tabaklara kağıtlarıyla servis edip masada açın.', timerMinutes: 38 }
    ],
    tips: [
      'Etleri mutlaka 15 dakika ön kavurma yapın; aksi halde sebzeler dağılırken et sert kalabilir.',
      'Paketlerin açılmaması için kağıdın kat yerini altta bırakacak şekilde tepsiye dizin.'
    ],
    tags: ['Kebap', 'Buharda Pişen', 'Fırın'],
    imageUrl: '/recipes/m-62.jpg'
  },
  {
    id: 'm-63',
    title: 'Testi Kebabı',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Nevşehir & Yozgat Mutfağı',
    description: 'Et, arpacık soğan, sarımsak, domates ve biberlerin toprak güveç veya testi içinde ağzı hamurla mühürlenerek kendi suyunda ağır ağır pişirildiği Kapadokya efsanesi. Evde kalın tabanlı toprak güveçte aynı muhteşem aromayla kolayca hazırlanır.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 60,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 430, protein: 30, carbs: 14, fat: 28, fiber: 3 },
    ingredients: [
      { name: 'Kuşbaşı Kuzu veya Dana Eti', amount: '600g' },
      { name: 'Arpacık Soğan', amount: '15 adet soyulmuş' },
      { name: 'Sarımsak', amount: '1 baş (soyulmuş dişler)' },
      { name: 'Domates', amount: '3 adet kabuksuz küp doğranmış' },
      { name: 'Yeşil Köy Biberi', amount: '4 adet iri doğranmış' },
      { name: 'Tereyağı', amount: '2 yemek kaşığı' },
      { name: 'Domates Salçası', amount: '1 yemek kaşığı' },
      { name: 'Tuz, Karabiber & Kekik', amount: '1\'er çay kaşığı' },
      { name: 'Kapama Hamuru için', amount: '1 su bardağı un + yarım su bardağı su' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş kasede kuşbaşı et, arpacık soğan, sarımsak, biber, domates, salça, kekik, karabiber ve tuzu elinizle iyice harmanlayın (su koymayın, sebzelerin suyu yetecektir).', timerMinutes: 8 },
      { stepNumber: 2, text: 'Karışımı toprak güvecin veya testi kabının içine doldurun, en üste parça parça tereyağı yerleştirin.', timerMinutes: 4 },
      { stepNumber: 3, text: '1 su bardağı un ve yarım su bardağı su ile sertçe bir kapak hamuru yoğurun. Testinin/güvecin ağzını önce folyo veya yağlı kağıtla kapatıp kenarlarını bu hamurla hava sızdırmayacak şekilde mühürleyin.', timerMinutes: 6 },
      { stepNumber: 4, text: 'Önceden ısıtılmış 190°C fırında kendi buharında ve suyunda yaklaşık 60-70 dakika ağır ağır pişirin.', timerMinutes: 65 },
      { stepNumber: 5, text: 'Fırından çıkarıp 5 dakika dinlendirdikten sonra hamur kapağı bıçakla açarak mis kokulu kebabı sıcak pide ile servis edin.', timerMinutes: 5 }
    ],
    tips: [
      'Testi veya güvecin içine kesinlikle ekstra su eklemeyin; domates ve soğanın suyu etin kendi sosuyla birleşerek çok yoğun lezzet verir.',
      'Evde testi yoksa kalın toprak güveç tenceresi de aynı sonucu verir.'
    ],
    tags: ['Kapadokya', 'Güveç', 'Özel Davet'],
    imageUrl: '/recipes/m-63.jpg'
  },
  {
    id: 'm-64',
    title: 'Kuzu Tandır',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Kuzu kol veya incik etinin soğan, sarımsak ve defne yaprağı ile kısık fırın ısısında kemikten kendi kendine ayrılana kadar saatlerce ağır ağır pişirildiği ziyafet yemeği. İç pilav yatağı üzerinde sunulduğunda unutulmaz bir bayram ve davet sofrası kurar.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 150,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 510, protein: 38, carbs: 4, fat: 37, fiber: 0.5 },
    ingredients: [
      { name: 'Kemikli Kuzu Kol veya İncik', amount: '1.2 kg' },
      { name: 'Sarımsak', amount: '5 diş soyulmuş' },
      { name: 'Kuru Soğan', amount: '2 adet iri (dörde bölünmüş)' },
      { name: 'Defne Yaprağı & Tane Karabiber', amount: '2 defne yaprağı, 8 adet tane karabiber' },
      { name: 'Zeytinyağı & Tereyağı', amount: '2 yk zeytinyağı, 1 yk tereyağı' },
      { name: 'Taze Kekik & Kaya Tuzu', amount: '2 dal kekik, 1.5 çay kaşığı tuz' },
      { name: 'Sıcak Su', amount: '1/2 su bardağı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kuzu etini zeytinyağı, tuz ve karabiberle ovun. Döküm veya kalın tabanlı bir tencerede her yüzeyini yüksek ateşte 3-4 dakika mühürleyip altın rengi alın.', timerMinutes: 8 },
      { stepNumber: 2, text: 'Fırın tepsisine iki kat yağlı kağıt yayın, üzerine mühürlenen eti, dörde bölünmüş soğanları, sarımsak dişlerini, defne yapraklarını, kekiği ve tereyağını koyup yarım su bardağı suyu gezdirin.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Yağlı kağıdı etin etrafına bohça gibi sıkıca kapatıp dışını hava almayacak şekilde bir kat da alüminyum folyoyla sarın (et folyo ile doğrudan temas etmez).', timerMinutes: 4 },
      { stepNumber: 4, text: 'Önceden ısıtılmış 160°C fırında 2 saat 15 dakika boyunca ağır ağır pişirin.', timerMinutes: 135 },
      { stepNumber: 5, text: 'Süre sonunda paketi dikkatlice açın, etin üstü kızarması için fırın ızgarasında 10 dakika daha üzeri açık pişirip sıcak pilavın üzerine yerleştirerek servis edin.', timerMinutes: 10 }
    ],
    tips: [
      'Düşük ısıda (150-160°C) uzun süre pişirmek etin liflerini pamuk gibi yumuşatır.',
      'Paketin içinde biriken kemik suyunu kesinlikle dökmeyin, iç pilav yapımında kullanın.'
    ],
    tags: ['Ziyafet', 'Fırın', 'Kuzu Eti'],
    imageUrl: '/recipes/m-64.jpg'
  },
  {
    id: 'm-65',
    title: 'Tepsi Kebabı',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Hatay & Kilis Mutfağı',
    description: 'Zırh kıyması, kapya biber, sarımsak ve maydanozla yoğrulan harcın tepsiye incecik bastırılarak yayılıp salçalı su ve domates-biber dilimleriyle fırınlandığı meşhur Antakya kebabı. Dilim dilim kesilip sıcak tırnak pideye sarıldığında tadına doyum olmaz.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 30,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 440, protein: 28, carbs: 10, fat: 32, fiber: 2 },
    ingredients: [
      { name: 'Orta Yağlı Dana-Kuzu Karışık Kıyma', amount: '550g' },
      { name: 'Kırmızı Kapya Biber', amount: '2 adet (çok ince kıyılmış)' },
      { name: 'Yeşil Sivri Biber', amount: '2 adet (çok ince kıyılmış)' },
      { name: 'Sarımsak & Maydanoz', amount: '4 diş sarımsak, yarım demet maydanoz (ince kıyılmış)' },
      { name: 'Biber & Domates Salçası', amount: '1 yk biber salçası (sos için)' },
      { name: 'Domates & Süs Biberi', amount: '2 domates (dilimli), 4 yeşil biber (üzeri için)' },
      { name: 'Sıcak Su & Tuz/Karabiber', amount: '1/2 su bardağı su, 1.5 çk tuz, 1 çk pul biber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş kaba kıymayı alın. Çok ince kıyılmış kapya biber, yeşil biber, maydanoz, ezilmiş sarımsak, tuz ve pul biberi ekleyip malzemeler tamamen özleşene kadar 6 dakika yoğurun.', timerMinutes: 6 },
      { stepNumber: 2, text: 'Yuvarlak orta boy fırın tepsisinin tabanına 1 tatlı kaşığı biber salçası sürün (eti alttan lezzetlenir ve yapışmaz).', timerMinutes: 2 },
      { stepNumber: 3, text: 'Kıymalı harcı tepsinin içine elinizi hafifçe ıslatarak her yeri 1.5 cm kalınlığında eşit olacak şekilde bastırıp yayın ve bıçakla pizza gibi 8 üçgen dilime bölün.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Dilimlerin üzerine domates dilimleri ve bütün yeşil biberleri yerleştirin. Yarım su bardağı sıcak suda 1 tatlı kaşığı salçayı ezip tepsinin kenarından dökün.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Önceden ısıtılmış 200°C fırında üzeri kızarıp et suyunu hafifçe çekene kadar 28-30 dakika pişirin ve sıcak lavaşla servis edin.', timerMinutes: 30 }
    ],
    tips: [
      'Biberleri ve maydanozu mutfak robotundan çekerseniz sulanır; keskin bir bıçakla incecik doğramak çok daha lezzetli olur.',
      'Fırında et çekileceği için harcı tepsinin kenarlarına iyice yaymayı unutmayın.'
    ],
    tags: ['Hatay', 'Kebap', 'Fırın'],
    imageUrl: '/recipes/m-65.jpg'
  },
  {
    id: 'm-66',
    title: 'Kıymalı Pide',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Evde kolayca yoğrulan yumuşacık mayalı hamurun kayık şeklinde açılıp, domatesli, biberli, sulu çiğ kıymalı harçla buluştuğu çıtır kenarlı pide. Fırından çıkar çıkmaz kenarlarına sürülen tereyağı ve yanında ayran ile tam bir taş fırın keyfi yaşatır.',
    prepTimeMinutes: 35,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 480, protein: 22, carbs: 58, fat: 17, fiber: 3 },
    ingredients: [
      { name: 'Buğday Unu', amount: '4 su bardağı' },
      { name: 'Ilık Su & Ilık Süt', amount: '1 su bardağı su, yarım su bardağı süt' },
      { name: 'İnstant Kuru Maya & Şeker', amount: '1 paket (10g) maya, 1 tatlı kaşığı toz şeker' },
      { name: 'Sıvı Yağ & Tuz', amount: '3 yk sıvı yağ, 1.5 çay kaşığı tuz' },
      { name: 'Orta Yağlı Dana Kıyma', amount: '350g (iç harç)' },
      { name: 'Kuru Soğan & Domates', amount: '2 soğan, 2 domates (minik küp veya rendelenmiş)' },
      { name: 'Yeşil Sivri Biber & Maydanoz', amount: '3 biber, çeyrek demet maydanoz' },
      { name: 'Biber Salçası & Tereyağı', amount: '1 yk salça (harca), 2 yk tereyağı (kenarlara)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Ilık su, süt, şeker ve mayayı karıştırıp 5 dakika bekletin. Sıvı yağ, tuz ve azar azar un ekleyip ele yapışmayan yumuşak bir hamur yoğurun; üzerini kapatıp 45 dakika mayalanmaya bırakın.', timerMinutes: 45 },
      { stepNumber: 2, text: 'Harç için çiğ kıymanın içine çok ince doğranmış soğan, kabuksuz minik doğranmış domates, ince biber, maydanoz, biber salçası, tuz, karabiber ve yarım çay bardağı su ekleyip sürülebilir sulu bir kıvam alana dek karıştırın (kavurmayın).', timerMinutes: 8 },
      { stepNumber: 3, text: 'Mayalanan hamuru 6 eşit bezeye ayırın. Her bezeyi unlanmış tezgahta merdane ile uzun ince oval (yaklaşık 35 cm) açın ve yağlı kağıt serili tepsiye alın.', timerMinutes: 10 },
      { stepNumber: 4, text: 'Hamurların ortasına kıymalı harçtan ince bir katman yayın, kenarlarından 1.5 cm içeri doğru kıvırıp iki ucunu burarak kayık şekli verin.', timerMinutes: 6 },
      { stepNumber: 5, text: 'Önceden 230°C\'ye (mümkün olan en yüksek alt-üst ayara) ısıtılmış fırında kenarları kızarıp kıyma pişene dek 12-14 dakika pişirin. Fırından çıkınca kenarlarına hemen tereyağı sürüp dilimleyin.', timerMinutes: 14 }
    ],
    tips: [
      'İç harca yarım çay bardağı soğuk su eklemek fırında kıymanın kurumasını önler ve sulu taş fırın kıvamı verir.',
      'Fırının önceden mutlaka en az 230°C kızgın olması pidenin hamur kalmadan çıtır pişmesini sağlar.'
    ],
    tags: ['Hamur İşi', 'Taş Fırın', 'Hafta Sonu'],
    imageUrl: '/recipes/m-66.jpg'
  },
  {
    id: 'm-67',
    title: 'Gözleme',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Anadolu Mutfağı',
    description: 'Sadece un, su ve tuzla yoğrulan el açması incecik hamurun içine beyaz peynir-maydanoz veya patatesli harç konulup sacda ya da döküm tavada tereyağlanarak pişirildiği geleneksel lezzet. Pazar kahvaltılarının ve beş çaylarının baş tacıdır.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 370, protein: 12, carbs: 50, fat: 13, fiber: 3 },
    ingredients: [
      { name: 'Buğday Unu', amount: '3.5 su bardağı' },
      { name: 'Ilık Su', amount: '1.5 su bardağı (kontrollü ekleyin)' },
      { name: 'Tuz & Sıvı Yağ', amount: '1.5 çay kaşığı tuz, 2 yemek kaşığı sıvı yağ' },
      { name: 'Beyaz Peynir & Kaşar Karışımı', amount: '250g (iç harç)' },
      { name: 'Taze Maydanoz', amount: '1/2 demet ince kıyılmış' },
      { name: 'Tereyağı', amount: '3 yemek kaşığı (üzerine sürmek için)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş kasede un ve tuzu karıştırın, ortasını açıp sıvı yağı ve azar azar ılık suyu ekleyerek kulak memesi yumuşaklığında pürüzsüz bir hamur yoğurun. Üzerini nemli bezle örtüp 20 dakika dinlendirin.', timerMinutes: 20 },
      { stepNumber: 2, text: 'Dinlenen hamuru 8 eşit bezeye bölün. Her bezeyi unlu tezgahta oklava veya merdane yardımıyla servis tabağından biraz daha büyük, incecik daire şeklinde açın.', timerMinutes: 12 },
      { stepNumber: 3, text: 'Açılan yufkanın yarısına ufalanmış peynir ve kıyılmış maydanoz karışımını yayın, diğer yarısını üzerine kapatıp kenarlarına parmak ucunuzla bastırarak yapıştırın.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Geniş yanmaz veya döküm tavayı orta ateşte yağsız ısıtın. Gözlemeyi tavaya alıp her iki yüzeyi benek benek kızarana kadar yaklaşık 2-3 dakika çevirerek pişirin.', timerMinutes: 15 },
      { stepNumber: 5, text: 'Tavadan alır almaz sıcak gözlemenin her iki yüzüne fırçayla veya tereyağı kalıbıyla tereyağı sürüp ikiye bölerek çay eşliğinde servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Hamuru yoğurduktan sonra 20 dakika dinlendirmek glüteni gevşetir ve hamurun yırtılmadan çok kolay açılmasını sağlar.',
      'Gözlemeyi pişirirken tavanın ne çok kısık (kurutur) ne de çok harlı (içini ısıtmadan yakar) olmamasına dikkat edin; orta ateş idealdir.'
    ],
    tags: ['Kahvaltı', 'Hamur İşi', 'Pratik'],
    imageUrl: '/recipes/m-67.jpg'
  },
  {
    id: 'm-68',
    title: 'Su Böreği',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Bol yumurtalı el açması yufkaların kaynar suda haşlanıp soğuk sudan geçirilerek aralarına eritilmiş tereyağı ve maydanozlu peynir harcı serpilmesiyle hazırlanan efsanevi börek. Altı üstü nar gibi kızarmış, içi ise ipeksi katmanlardan oluşur.',
    prepTimeMinutes: 50,
    cookTimeMinutes: 40,
    servings: 8,
    difficulty: 'Zor',
    nutrition: { calories: 420, protein: 16, carbs: 42, fat: 21, fiber: 2 },
    ingredients: [
      { name: 'Yumurta', amount: '5 adet oda sıcaklığında' },
      { name: 'Buğday Unu', amount: '4.5 - 5 su bardağı' },
      { name: 'Su & Tuz', amount: '1/2 çay bardağı su, 1.5 tatlı kaşığı tuz' },
      { name: 'Tereyağı & Sıvı Yağ', amount: '200g tereyağı (eritilmiş), yarım çay bardağı sıvı yağ' },
      { name: 'Beyaz Peynir & Dil/Kaşar Peyniri', amount: '350g beyaz peynir, 150g kaşar/dil peyniri' },
      { name: 'Taze Maydanoz', amount: '1/2 demet ince kıyılmış' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yumurtaları, yarım çay bardağı suyu ve tuzu çırpıp azar azar un ilave ederek sertçe pürüzsüz bir hamur yoğurun. 10 eşit bezeye bölüp üzerini örterek 30 dakika dinlendirin.', timerMinutes: 30 },
      { stepNumber: 2, text: 'Her bezeyi unla tepsi büyüklüğünde incecik açıp temiz bir sofra bezinin üzerine serin. Geniş bir tencerede bol tuzlu su kaynatın, yanına da büyük bir kase soğuk su hazırlayın.', timerMinutes: 20 },
      { stepNumber: 3, text: 'Yağlanmış fırın tepsisinin tabanına ilk açtığınız kuru (haşlanmamış) yufkayı serin ve üzerine tereyağı gezdirin.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Diğer 8 yufkayı tek tek kaynar suya atıp 25-30 saniye haşlayın, süzgeçle alıp hemen soğuk suya daldırın, avucunuzla fazla suyunu nazikçe sıkıp tepsiye büzgülü şekilde serin ve her katı tereyağlayın.', timerMinutes: 15 },
      { stepNumber: 5, text: 'Tam orta kata (5. kat) peynirli ve maydanozlu harcı bolca yayın. Kalan 4 haşlanmış katı da aynı şekilde dizip en üste son kuru (haşlanmamış) yufkayı kapatın ve bol tereyağı sürün.', timerMinutes: 8 },
      { stepNumber: 6, text: 'Önceden ısıtılmış 185°C fırında yaklaşık 40-45 dakika altı ve üstü nar gibi kızarana kadar pişirin. 15 dakika dinlendirip kare dilimleyerek servis yapın.', timerMinutes: 42 }
    ],
    tips: [
      'En alt ve en üst katı haşlamadan sermek böreğin tepsiye yapışmamasını ve yüzeyinin pürüzsüz kızarmasını sağlar.',
      'Haşlama suyuna 1 yemek kaşığı sıvı yağ eklemek yufkaların birbirine yapışmasını önler.'
    ],
    tags: ['Börek', 'Bayram', 'Geleneksel'],
    imageUrl: '/recipes/m-68.jpg'
  },
  {
    id: 'm-69',
    title: 'Menemen',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Tereyağında sotelediğimiz sivri biber ve kabuğu soyulmuş olgun domateslerin yumurtayla karıştırılarak sulu ve yumuşacık kıvamda pişirildiği Türk kahvaltılarının vazgeçilmezi. Sıcak taze ekmekle tavadan yenmesi adettendir.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 12,
    servings: 2,
    difficulty: 'Kolay',
    nutrition: { calories: 270, protein: 13, carbs: 10, fat: 20, fiber: 2 },
    ingredients: [
      { name: 'Olgun Domates', amount: '4 adet orta boy (kabukları soyulmuş, küp doğranmış)' },
      { name: 'Yeşil Sivri Biber', amount: '4 adet (ince halka doğranmış)' },
      { name: 'Yumurta', amount: '3 adet' },
      { name: 'Tereyağı & Zeytinyağı', amount: '1.5 yemek kaşığı tereyağı, 1 yk zeytinyağı' },
      { name: 'Kaşar Peyniri (isteğe bağlı)', amount: '50g rendelenmiş' },
      { name: 'Tuz, Karabiber & Pul Biber', amount: 'Yarımşar çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş bir tavada zeytinyağı ve tereyağını ısıtın. İnce doğranmış yeşil biberleri ekleyip orta ateşte biberler diriliğini kaybedene kadar 3 dakika kavurun.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Kabuğu soyulmuş küp domatesleri biberlerin üzerine ekleyin, tuzunu atıp tavanın kapağını kapatın; domatesler yumuşayıp suyunu hafifçe çekene kadar yaklaşık 6-7 dakika pişirin.', timerMinutes: 7 },
      { stepNumber: 3, text: 'Yumurtaları ayrı bir kasede hafifçe çırpın (beyazını fazla köpürtmeden) veya doğrudan domateslerin üzerine kırın.', timerMinutes: 1 },
      { stepNumber: 4, text: 'Kısık ateşte yumurtaları domates sosuyla nazikçe karıştırın; yumurtalar tamamen katılaşmadan hafif sulu ve yumuşak kaldığında ocaktan alın (son ısıda pişmeye devam edecektir).', timerMinutes: 2 },
      { stepNumber: 5, text: 'Üzerine pul biber, karabiber ve isterseniz rendelenmiş kaşar peyniri serperek sıcak tavayla servis yapın.', timerMinutes: 1 }
    ],
    tips: [
      'Domateslerin kabuklarını kolay soymak için tepesine artı çizik atıp 1 dakika kaynar suda bekletebilirsiniz.',
      'Menemeni lezzetli kılan şey yumurtayı kurutmadan sosla birlikte sulu bırakmaktır.'
    ],
    tags: ['Kahvaltı', 'Pratik', 'Ekonomik'],
    imageUrl: '/recipes/m-69.jpg'
  },
  {
    id: 'm-70',
    title: 'Kayseri Yağlaması',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Kayseri Mutfağı',
    description: 'El açması incecik şebit yufkaların arasına salçalı, soğanlı ve baharatlı sulu kıymalı harç döşenerek kat kat dizildiği Kayseri şöleni. Dilimlenip kenarlarına bol sarımsaklı yoğurt eklenerek rulo yapılıp yenir.',
    prepTimeMinutes: 35,
    cookTimeMinutes: 30,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 540, protein: 24, carbs: 56, fat: 24, fiber: 4 },
    ingredients: [
      { name: 'Buğday Unu', amount: '4 su bardağı (şebit hamuru için)' },
      { name: 'Ilık Su & İnstant Maya', amount: '1.5 su bardağı su, 1 tatlı kaşığı kuru maya' },
      { name: 'Orta Yağlı Dana Kıyma', amount: '450g' },
      { name: 'Kuru Soğan & Yeşil Biber', amount: '2 soğan, 2 yeşil biber (ince doğranmış)' },
      { name: 'Domates & Salça', amount: '3 domates rendesi, 1.5 yk domates salçası' },
      { name: 'Sıcak Su & Tereyağı', amount: '1 su bardağı sıcak su, 2 yk tereyağı' },
      { name: 'Sarımsaklı Yoğurt', amount: '1.5 su bardağı (servis için)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Ilık su, maya, 1 tatlı kaşığı tuz ve unu yumuşak ele yapışmayan bir hamur olana dek yoğurun. Üstünü örtüp 30 dakika dinlendirin.', timerMinutes: 30 },
      { stepNumber: 2, text: 'İç harç için geniş tavada tereyağını eritip kıymayı suyunu çekene kadar 6 dakika kavurun. Soğan ve biberleri ekleyip 4 dakika daha soteleyin; salça, domates rendesi, tuz, karabiber ve 1 su bardağı sıcak suyu ekleyip sulu bir kıymalı sos olarak 8 dakika kaynatın.', timerMinutes: 18 },
      { stepNumber: 3, text: 'Hamurdan mandalina büyüklüğünde 10-12 beze yapıp her birini servis tabağı genişliğinde incecik açın.', timerMinutes: 12 },
      { stepNumber: 4, text: 'Yağsız kızgın tavada açtığınız şebitleri her yüzeyi hafif kabarcıklı kızarana kadar 1-1.5 dakika pişirin ve temiz bir beze sararak sıcak tutun.', timerMinutes: 12 },
      { stepNumber: 5, text: 'Servis tabağına bir şebit koyun, her yanına sulu kıymalı harçtan bolca yayın; tüm şebitleri üst üste aynı şekilde kat kat dizin. Dörde bölüp üzerine sarımsaklı yoğurt ekleyerek rulo yapıp servis edin.', timerMinutes: 5 }
    ],
    tips: [
      'Kıymalı harcın kesinlikle biraz sulu kalması gerekir ki şebit yufkaları yumuşatıp lezzetini çeksin.',
      'Şebitlerin kenarlarını kıymanın yağlı suyuna batırmak gerçek Kayseri yağlaması usulüdür.'
    ],
    tags: ['Kayseri', 'Hamur İşi', 'Kıymalı'],
    imageUrl: '/recipes/m-70.jpg'
  },
  {
    id: 'm-71',
    title: 'Tarhana Çorbası',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Güneşte kurutulmuş ev tarhanasının tereyağlı nane ve sarımsakla buluşarak koyu kadife bir kıvamda piştiği geleneksel şifa çorbası. Kış günlerinin soğuk algınlığına birebir, en hızlı ve besleyici başlangıçtır.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 180, protein: 6, carbs: 26, fat: 6, fiber: 2 },
    ingredients: [
      { name: 'Toz Ev Tarhanası', amount: '4 yemek kaşığı tepeleme' },
      { name: 'Oda Sıcaklığında Su veya Et Suyu', amount: '6 su bardağı' },
      { name: 'Tereyağı', amount: '2 yemek kaşığı' },
      { name: 'Domates Salçası', amount: '1 yemek kaşığı' },
      { name: 'Sarımsak', amount: '2 diş (ezilmiş)' },
      { name: 'Kuru Nane, Pul Biber & Tuz', amount: '1 tatlı kaşığı nane, yarım çk pul biber, 1 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tarhananın topaklanmaması için kasede 4 yemek kaşığı tarhanayı 1 su bardağı oda sıcaklığında suyla 5-10 dakika önceden ıslatıp çatalla iyice ezin.', timerMinutes: 8 },
      { stepNumber: 2, text: 'Tencerede tereyağını eritin; ezilmiş sarımsağı 30 saniye kokusu çıkana dek çevirip salça ve kuru naneyi ekleyerek 1 dakika kavurun.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Kalan 5 su bardağı suyu ve ezilmiş sulu tarhana karışımını tencereye dökün.', timerMinutes: 1 },
      { stepNumber: 4, text: 'Çorba kaynamaya başlayana kadar orta ateşte tel çırpıcıyla sürekli karıştırın ki dibine tutmasın.', timerMinutes: 8 },
      { stepNumber: 5, text: 'Kaynadıktan sonra ocağı kısın, tuzunu ve pul biberini ekleyip 5 dakika daha kıvam alana dek kaynatın. Kızarmış ekmek kıtırlarıyla sıcak servis yapın.', timerMinutes: 5 }
    ],
    tips: [
      'Tarhanayı doğrudan kaynar suya atarsanız topaklanır; daima oda sıcaklığındaki suda önceden açın.',
      'Servis ederken üzerine rendelenmiş taze kaşar veya köy peyniri ufalamak çok yakışır.'
    ],
    tags: ['Çorba', 'Geleneksel', 'Pratik'],
    imageUrl: '/recipes/m-71.jpg'
  },
  {
    id: 'm-72',
    title: 'İşkembe Çorbası',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'İyice temizlenip lokum gibi haşlanmış işkembenin, un-yumurta-limon-süt terbiyesiyle beyazlaştırılıp sirke ve sarımsak sosuyla servis edildiği meşhur esnaf lokantası çorbası. Şifası ve yoğun aromasıyla kış gecelerinin klasik tadıdır.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 60,
    servings: 6,
    difficulty: 'Orta',
    nutrition: { calories: 250, protein: 21, carbs: 10, fat: 14, fiber: 0 },
    ingredients: [
      { name: 'Temizlenmiş Dana İşkembe', amount: '750g' },
      { name: 'Su', amount: '8 su bardağı (haşlamak için)' },
      { name: 'Yumurta Sarısı & Un', amount: '1 yumurta sarısı, 2.5 yemek kaşığı un (terbiye)' },
      { name: 'Yoğurt & Limon Suyu', amount: '2 yemek kaşığı yoğurt, yarım limon suyu' },
      { name: 'Sarımsak & Üzüm Sirkesi', amount: '5 diş ezilmiş sarımsak, yarım çay bardağı sirke' },
      { name: 'Tereyağı & Pul Biber', amount: '2 yemek kaşığı tereyağı, 1 tatlı kaşığı toz/pul biber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Temizlenmiş işkembeyi sirkeli ve tuzlu suda 15 dakika bekletip iyice durulayın. Düdüklü tencerede üzerini geçecek kadar suyla yaklaşık 40-45 dakika yumuşayana dek haşlayın (normal tencerede 2 saat).', timerMinutes: 45 },
      { stepNumber: 2, text: 'Haşlanan işkembeyi süzgeçle çıkarıp ılıyınca keskin bıçakla minik küpler halinde doğrayın; haşlama suyunu süzerek temiz bir tencereye aktarın.', timerMinutes: 8 },
      { stepNumber: 3, text: 'Bir kasede un, yumurta sarısı, yoğurt, limon suyu ve yarım su bardağı soğuk suyu topaksız olana dek çırpın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Sıcak işkembe suyundan 1 kepçe alıp terbiyeye yavaşça karıştırarak ılıştırın, ardından tencereye döküp sürekli karıştırarak kaynatın.', timerMinutes: 6 },
      { stepNumber: 5, text: 'Doğranmış işkembeleri ve tuzu çorbaya ekleyip kısık ateşte 8 dakika özleşmesini sağlayın. Üzerine tereyağında kızdırılmış toz biber ve yanında sarımsaklı sirke sosuyla servis edin.', timerMinutes: 8 }
    ],
    tips: [
      'İşkembenin kokusunu almak için haşlama suyuna 1 adet soyulmuş bütün soğan veya 2 defne yaprağı atıp pişme sonunda çıkarabilirsiniz.',
      'Tuzu mutlaka terbiyeyi ekledikten sonra atın ki kesilme olmasın.'
    ],
    tags: ['Çorba', 'Esnaf Lokantası', 'Şifalı'],
    imageUrl: '/recipes/m-72.jpg'
  },
  {
    id: 'm-73',
    title: 'Yuvalama Çorbası',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Gaziantep Mutfağı',
    description: 'Pirinç unu ve yağsız kıymadan nohut büyüklüğünde yuvarlanan minik köftelerin haşlanmış nohut, kuşbaşı et ve süzme yoğurtlu naneli terbiyeyle birleştiği Gaziantep’in baş tacı bayram çorbası. Hem ana yemek kadar doyurucu hem de tek başına bir şölendir.',
    prepTimeMinutes: 45,
    cookTimeMinutes: 40,
    servings: 6,
    difficulty: 'Zor',
    nutrition: { calories: 380, protein: 23, carbs: 35, fat: 16, fiber: 5 },
    ingredients: [
      { name: 'Kuşbaşı Dana/Kuzu Eti', amount: '250g' },
      { name: 'Haşlanmış Nohut', amount: '1 su bardağı' },
      { name: 'Kırık Pirinç & Yağsız Çiğ Kıyma', amount: '1.5 su bardağı pirinç (rondodan çekilmiş un gibi), 150g yağsız kıyma (yuvalama köftesi)' },
      { name: 'İnce Rende Kuru Soğan & İrmik', amount: '1 soğan rendesi, 2 yemek kaşığı irmik' },
      { name: 'Süzme Yoğurt & Yumurta', amount: '2 su bardağı süzme yoğurt, 1 yumurta' },
      { name: 'Tereyağı & Kuru Nane', amount: '2 yemek kaşığı tereyağı, 1.5 tatlı kaşığı nane' },
      { name: 'Tuz & Karabiber', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Pirinçleri 1 gece ıslatıp kuruttuktan sonra rondoda un haline getirin. Pirinç unu, yağsız kıyma, irmik, soğan rendesi, tuz ve karabiberi az su ilavesiyle macun gibi yoğurun; nohuttan biraz küçük misketler yuvarlayın.', timerMinutes: 30 },
      { stepNumber: 2, text: 'Yuvalamaları geniş bir süzgeçte kaynayan suyun buharında (veya kaynar suda 6 dakika) dağılmadan diri kalacak şekilde ön pişirme yapın.', timerMinutes: 8 },
      { stepNumber: 3, text: 'Tencerede kuşbaşı etleri 6 su bardağı su ile 30 dakika lokum gibi haşlayın; ardından haşlanmış nohut ve yuvalama köftelerini ekleyip 10 dakika beraber kaynatın.', timerMinutes: 35 },
      { stepNumber: 4, text: 'Çırpma kabında süzme yoğurdu ve 1 yumurtayı pürüzsüz çırpın. Çorbanın sıcak suyundan 2 kepçe azar azar katarak yoğurdu ılıştırın.', timerMinutes: 4 },
      { stepNumber: 5, text: 'Yoğurtlu terbiyeyi karıştırarak tencereye ilave edin ve tuzunu ekleyin. Kısık ateşte 3 dakika kaynatıp üzerine tereyağında yakılmış kuru nane gezdirerek servis edin.', timerMinutes: 4 }
    ],
    tips: [
      'Yuvalamaları suda direkt haşlamak yerine kevgirde buhar üzerinde haşlamak şekillerini korur.',
      'Yoğurtlu çorba kesilmesin diye yoğurdu ocağa almadan önce mutlaka sıcak suyla ılıtın ve kaynayana dek karıştırın.'
    ],
    tags: ['Antep', 'Çorba', 'Bayram'],
    imageUrl: '/recipes/m-73.jpg'
  },
  {
    id: 'm-74',
    title: 'Düğün Çorbası',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Tel tel didilmiş yumuşacık kuzu veya dana gerdan etinin, un ve yumurta-limon terbiyesiyle koyulaştırılmış kemik suyunda pişirildiği klasik Anadolu düğün çorbası. Üzerine dökülen tereyağlı kırmızı toz biberle tam bir ziyafet başlangıcıdır.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 55,
    servings: 6,
    difficulty: 'Orta',
    nutrition: { calories: 290, protein: 20, carbs: 14, fat: 17, fiber: 0.5 },
    ingredients: [
      { name: 'Kemikli Kuzu veya Dana Gerdan Eti', amount: '500g' },
      { name: 'Su', amount: '8 su bardağı' },
      { name: 'Buğday Unu', amount: '3 yemek kaşığı' },
      { name: 'Tereyağı', amount: '2 yemek kaşığı (1 yk una, 1 yk üzerine)' },
      { name: 'Yoğurt & Yumurta Sarısı', amount: '3 yemek kaşığı yoğurt, 1 yumurta sarısı' },
      { name: 'Taze Limon Suyu & Toz Kırmızı Biber', amount: 'Yarım limon suyu, 1 tatlı kaşığı toz biber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Gerdan etini tencerede 8 su bardağı su ile (düdüklüde 35 dk, normal tencerede 75 dk) kemiklerinden ayrılana kadar iyice haşlayın. Etleri çıkarıp ince ince didin ve haşlama suyunu süzün.', timerMinutes: 40 },
      { stepNumber: 2, text: 'Çorba tenceresinde 1 yemek kaşığı tereyağı ve 1 yemek kaşığı sıvı yağı eritin, unu ekleyip kokusu çıkana kadar 2 dakika kavurun.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Unun üzerine süzdüğünüz sıcak et suyunu çırpıcıyla sürekli karıştırarak yavaşça dökün ve topaksız kıvam alana dek 5 dakika kaynatın.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Kasede yoğurt, yumurta sarısı ve limon suyunu çırpıp çorbadan bir kepçe ekleyerek ılıtın ve tencereye karıştırarak ekleyin.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Didilmiş etleri ve tuzu çorbaya katıp 5 dakika kısık ateşte kaynatın. Küçük tavada 1 yemek kaşığı tereyağı ve toz kırmızı biberi kızdırıp servis kaselerine gezdirin.', timerMinutes: 5 }
    ],
    tips: [
      'Gerdan eti kolajen ve ilik bakımından çok zengin olduğu için çorbaya benzersiz bir lezzet ve kıvam verir.',
      'İçine birkaç damla sirke eklemek de Anadolu usulü düğün çorbasına çok yakışır.'
    ],
    tags: ['Çorba', 'Etli', 'Geleneksel'],
    imageUrl: '/recipes/m-74.jpg'
  },
  {
    id: 'm-75',
    title: 'Brokoli Çorbası',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'Modern & Sağlıklı Mutfak',
    description: 'Taze brokoli çiçekleri, patates, havuç ve soğanın süt ya da krema ile blenderdan geçirilerek ipeksi yeşil kıvamda pişirildiği vitamin dolu çorba. Çocukların bile severek içtiği bu kremalı çorba kruton ekmekle harika bir uyum yakalar.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 165, protein: 6, carbs: 16, fat: 9, fiber: 4 },
    ingredients: [
      { name: 'Taze Brokoli', amount: '500g (çiçeklerine ayrılmış)' },
      { name: 'Patates & Havuç', amount: '1 küçük patates, 1 küçük havuç (küp doğranmış)' },
      { name: 'Kuru Soğan & Sarımsak', amount: '1 soğan, 1 diş sarımsak' },
      { name: 'Tereyağı & Buğday Unu', amount: '1.5 yemek kaşığı tereyağı, 1.5 yemek kaşığı un' },
      { name: 'Süt veya Krema', amount: '1 su bardağı süt (veya yarım kutu krema)' },
      { name: 'Sıcak Su & Tuz/Karabiber', amount: '4 su bardağı su, 1 çk tuz, yarım çk karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tencerede tereyağını eritip doğranmış soğan ve sarımsağı 2 dakika soteleyin; üzerine unu ekleyip kokusu çıkana kadar 2 dakika daha kavurun.', timerMinutes: 4 },
      { stepNumber: 2, text: '4 su bardağı sıcak suyu yavaşça karıştırarak ekleyin, ardından doğranmış brokoli, patates ve havucu ilave edip kapağını kapatın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Orta ateşte tüm sebzeler çatal kolayca batacak kadar yumuşayana dek yaklaşık 15 dakika haşlayın.', timerMinutes: 15 },
      { stepNumber: 4, text: 'Tencereyi ocaktan alıp el blenderıyla tamamen pürüzsüz, kadifemsi bir kıvam alana kadar çekin.', timerMinutes: 2 },
      { stepNumber: 5, text: 'İçine 1 su bardağı oda sıcaklığında sütü, tuz ve karabiberi ekleyip tekrar ocağa alın ve kısık ateşte 3 dakika kaynatıp kıtır ekmeklerle servis edin.', timerMinutes: 3 }
    ],
    tips: [
      'Brokolinin canlı yeşil rengini koruması için haşlama süresini 15 dakikadan fazla uzatmayın.',
      'Üzerine servis esnasında rendelenmiş eski kaşar veya çıtır kruton eklemek lezzetini ikiye katlar.'
    ],
    tags: ['Çorba', 'Sebze', 'Sağlıklı'],
    imageUrl: '/recipes/m-75.jpg'
  },
  {
    id: 'm-76',
    title: 'Mantar Çorbası',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'Avrupa & Türk Mutfağı',
    description: 'Tereyağında ince ince doğranmış taze kültür mantarlarının un ve kremalı süt ile buluşarak kadifemsi dokuda piştiği restoran usulü çorba. Bir tutam taze kekik ve karabiber ile akşam yemeklerinin en şık başlangıcıdır.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 195, protein: 6, carbs: 14, fat: 13, fiber: 2 },
    ingredients: [
      { name: 'Taze Kültür Mantarı', amount: '350g (nemli bezle silinip ince doğranmış)' },
      { name: 'Kuru Soğan & Sarımsak', amount: '1 küçük soğan (çok ince doğranmış), 1 diş sarımsak' },
      { name: 'Tereyağı & Zeytinyağı', amount: '2 yemek kaşığı tereyağı, 1 yk zeytinyağı' },
      { name: 'Buğday Unu', amount: '2 yemek kaşığı' },
      { name: 'Süt veya Sıvı Krema', amount: '1 su bardağı süt (veya 100ml krema + yarım sb süt)' },
      { name: 'Sıcak Su & Dereotu/Karabiber', amount: '4 su bardağı su, 1 çk tuz, yarım çk karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tencerede tereyağı ve zeytinyağını kızdırın. İnce doğranmış soğan ve sarımsağı 2 dakika soteleyin, ardından mantarları ekleyip yüksek ateşte mantarlar suyunu salıp tamamen çekene kadar 7 dakika kavurun.', timerMinutes: 9 },
      { stepNumber: 2, text: 'Kavrulan mantarların üzerine 2 yemek kaşığı unu serpip kısık ateşte 2 dakika kokusu çıkana kadar kavurun.', timerMinutes: 2 },
      { stepNumber: 3, text: '4 su bardağı soğuk veya ılık suyu sürekli çırparak azar azar ekleyin ki un topaklanmasın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Orta ateşte kaynamaya bırakıp 7-8 dakika koyulaşmasını bekleyin (isterseniz mantar parçalarının yarısını blenderdan geçirip yarısını taneli bırakabilirsiniz).', timerMinutes: 8 },
      { stepNumber: 5, text: 'Son olarak sütü, tuz ve karabiberi katıp 2 dakika daha kısık ateşte kaynatın. Üzerine kıyılmış dereotu serperek sıcak servis yapın.', timerMinutes: 3 }
    ],
    tips: [
      'Mantarları suya tutarak yıkarsanız sünger gibi su çekerler; nemli kağıt havluyla silmek veya hızlıca durulayıp kurulamak en doğrusudur.',
      'Yüksek ateşte sotelemek mantarın kendi lezzetini mühürler.'
    ],
    tags: ['Çorba', 'Mantarlı', 'Kremalı'],
    imageUrl: '/recipes/m-76.jpg'
  },
  {
    id: 'm-77',
    title: 'Balkabağı Çorbası',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'Modern & Dünya Mutfağı',
    description: 'Tatlı balkabağı, havuç, patates ve taze zencefilin tereyağında sotelenip krema ile pürüzsüzleştirildiği altın renkli sonbahar-kış çorbası. Üzerine kavrulmuş kabak çekirdeği serpildiğinde hem göze hem damağa hitap eder.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 25,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 175, protein: 3, carbs: 24, fat: 8, fiber: 4 },
    ingredients: [
      { name: 'Soyulmuş Balkabağı', amount: '600g (iri küp doğranmış)' },
      { name: 'Havuç & Patates', amount: '1 havuç, 1 orta patates (küp doğranmış)' },
      { name: 'Kuru Soğan & Sarımsak', amount: '1 soğan, 2 diş sarımsak' },
      { name: 'Taze Zencefil veya Zerdeçal', amount: '1 tatlı kaşığı rendelenmiş taze zencefil (isteğe bağlı)' },
      { name: 'Tereyağı & Zeytinyağı', amount: '1 yk tereyağı, 2 yk zeytinyağı' },
      { name: 'Sıvı Krema veya Süt', amount: '1/2 su bardağı krema (veya süt)' },
      { name: 'Kavrulmuş Kabak Çekirdeği & Tuz', amount: 'Süsleme için 2 yk, 1 çk tuz, yarım çk karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş tencerede tereyağı ve zeytinyağını ısıtıp doğranmış soğan ve sarımsağı 3 dakika yumuşayana dek soteleyin.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Küp doğranmış balkabağı, havuç, patates ve rendelenmiş zencefili ekleyip 3 dakika daha karıştırarak kavurun.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Sebzelerin üzerini geçecek kadar (yaklaşık 4.5 su bardağı) sıcak su ekleyip tencerenin kapağını kapatın ve sebzeler tamamen ezilecek kadar yumuşayana dek 20 dakika pişirin.', timerMinutes: 20 },
      { stepNumber: 4, text: 'El blenderıyla çorbayı hiç pütür kalmayacak şekilde kadifemsi kıvama getirin.', timerMinutes: 2 },
      { stepNumber: 5, text: 'Kremayı, tuz ve karabiberi ekleyip kısık ateşte 2 dakika ısıtın. Kaselere alıp üzerine krema damlaları ve kavrulmuş kabak çekirdeği serperek servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Balkabağının hafif tatlılığını dengelemek için taze zencefil ve taze çekilmiş karabiber mükemmel sonuç verir.',
      'Krema yerine hindistan cevizi sütü kullanarak vegan ve daha egzotik bir versiyon hazırlayabilirsiniz.'
    ],
    tags: ['Çorba', 'Vegan Seçenekli', 'Kış'],
    imageUrl: '/recipes/m-77.jpg'
  },
  {
    id: 'm-78',
    title: 'İmam Bayıldı',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Osmanlı & Ege Mutfağı',
    description: 'Zeytinyağında yumuşatılmış bütün patlıcanların, bol sarımsaklı, soğanlı ve domatesli nefis iç harçla doldurularak hafif şeker dokunuşuyla piştiği klasik zeytinyağlı yemeğimiz. Ilık ya da soğuk servis edildiğinde yaz sofralarının baş tacıdır.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 35,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 230, protein: 4, carbs: 20, fat: 15, fiber: 7 },
    ingredients: [
      { name: 'Kemer Patlıcan', amount: '4 adet orta boy (alacalı soyulmuş)' },
      { name: 'Kuru Soğan', amount: '3 adet büyük (piyazlık yarım ay doğranmış)' },
      { name: 'Domates', amount: '3 adet olgun (kabuksuz küp doğranmış)' },
      { name: 'Sarımsak', amount: '6 diş (ince dilimlenmiş)' },
      { name: 'Yeşil Sivri Biber', amount: '3 adet (2 harca, 1 üzerine)' },
      { name: 'Sızma Zeytinyağı', amount: '6 yemek kaşığı' },
      { name: 'Toz Şeker & Limon Suyu', amount: '1 tatlı kaşığı şeker, 1 yemek kaşığı limon suyu' },
      { name: 'Taze Maydanoz & Tuz', amount: '1/4 demet maydanoz, 1.5 çay kaşığı tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Alacalı soyulmuş patlıcanları acısının çıkması için tuzlu suda 20 dakika bekletip kurulayın. Yağlı fırın tepsisinde hafifçe yağlayıp 200°C fırında 20 dakika çevirerek yumuşatın (veya tavada az yağda kızartın).', timerMinutes: 20 },
      { stepNumber: 2, text: 'Geniş tavada 4 yemek kaşığı zeytinyağını ısıtıp piyazlık soğanları ve ince doğranmış 2 sivri biberi kısık ateşte soğanlar tamamen karamelize olup yumuşayana kadar 10 dakika kavurun.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Dilimlenmiş sarımsakları ekleyip 1 dakika çevirin, ardından küp doğranmış domates, toz şeker ve tuzu ilave edip domatesler suyunu hafifçe çekene kadar 7 dakika pişirin. Ocaktan alırken maydanozu katın.', timerMinutes: 8 },
      { stepNumber: 4, text: 'Patlıcanları yayvan bir tencereye veya fırın kabına dizip ortalarını boydan boya yararak içlerini kaşıkla açın. Bol soğanlı ve sarımsaklı harcı tepeleme doldurun.', timerMinutes: 5 },
      { stepNumber: 5, text: 'Üzerlerine domates dilimleri koyup yarım su bardağı sıcak su, limon suyu ve kalan 2 yemek kaşığı zeytinyağını tencerenin dibine dökün; kısık ateşte kapağı kapalı 20 dakika (veya 180°C fırında 25 dakika) pişirin ve tenceresinde soğutup servis yapın.', timerMinutes: 22 }
    ],
    tips: [
      'Tüm zeytinyağlılar gibi imam bayıldı da oda sıcaklığında veya soğuk olarak dinlendirilince zeytinyağını çekip kat kat lezzet kazanır.',
      'Harca 1 tatlı kaşığı toz şeker eklemek domatesin ve soğanın lezzetini dengeleyen gizli püf noktasıdır.'
    ],
    tags: ['Zeytinyağlı', 'Vegan', 'Soğuk Yemek'],
    imageUrl: '/recipes/m-78.jpg'
  },
  {
    id: 'm-79',
    title: 'Zeytinyağlı Pırasa',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Verev doğranmış tatlı kış pırasalarının havuç ve pirinçle birlikte taze portakal ve limon suyunda ağır ağır pişirildiği hafif zeytinyağlı yemek. Ilık veya soğuk olarak limon sıkarak yendiğinde sindirimi çok kolay ve ferahlatıcıdır.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 30,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 210, protein: 3, carbs: 28, fat: 10, fiber: 5 },
    ingredients: [
      { name: 'Taze Pırasa', amount: '750g (beyaz ve açık yeşil kısımları verev doğranmış)' },
      { name: 'Havuç', amount: '2 adet (halka doğranmış)' },
      { name: 'Baldo Pirinç', amount: '2 yemek kaşığı (yıkanmış)' },
      { name: 'Taze Portakal Suyu & Limon Suyu', amount: '1/2 su bardağı portakal suyu, yarım limon suyu' },
      { name: 'Sızma Zeytinyağı', amount: '5 yemek kaşığı' },
      { name: 'Toz Şeker & Tuz', amount: '1 tatlı kaşığı şeker, 1.5 çay kaşığı tuz' },
      { name: 'Sıcak Su', amount: '1 su bardağı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş yayvan tencerede zeytinyağını ısıtıp halka doğranmış havuçları 3 dakika soteleyin (rengini yağa bıraksın).', timerMinutes: 3 },
      { stepNumber: 2, text: 'İyice yıkanıp süzülmüş verev pırasa dilimlerini tencereye ekleyin ve pırasalar hafifçe diriliğini kaybedene kadar 5 dakika orta ateşte çevirin.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Üzerine yıkanmış 2 yemek kaşığı pirinci serpiştirin; portakal suyu, limon suyu, 1 su bardağı sıcak su, şeker ve tuzu ilave edin.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Tencerenin kapağını kapatıp ocağı en kısık ayara getirin ve hiç karıştırmadan pırasalar ve pirinçler yumuşayana dek yaklaşık 25 dakika pişirin.', timerMinutes: 25 },
      { stepNumber: 5, text: 'Ocaktan aldıktan sonra kapağını açmadan tenceresinde oda sıcaklığına kadar soğutup ekstra limon dilimleriyle servis yapın.', timerMinutes: 5 }
    ],
    tips: [
      'Portakal suyu kullanmak pırasaya hem hafif tatlı bir aroma hem de harika bir parlaklık kazandırır.',
      'Pırasaları dağıtıp lapa etmemek için pirinci ekledikten sonra kaşıkla karıştırmayın.'
    ],
    tags: ['Zeytinyağlı', 'Vegan', 'Kış'],
    imageUrl: '/recipes/m-79.jpg'
  },
  {
    id: 'm-80',
    title: 'Zeytinyağlı Kabak',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege & Türk Mutfağı',
    description: 'Taze sakız kabağının soğan, domates, pirinç ve bol dereotuyla kendi suyunda pişirildiği hafif Ege tencere yemeği. Düşük kalorisiyle diyetlerin ve sıcak yaz akşamlarının vazgeçilmez dostudur; yanında sarımsaklı yoğurtla harika gider.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 25,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 160, protein: 3, carbs: 18, fat: 9, fiber: 3 },
    ingredients: [
      { name: 'Taze Sakız Kabak', amount: '4 adet (küp veya yarım ay doğranmış)' },
      { name: 'Kuru Soğan & Sarımsak', amount: '1 büyük soğan, 2 diş sarımsak' },
      { name: 'Domates', amount: '2 adet kabuksuz küp doğranmış' },
      { name: 'Baldo Pirinç', amount: '2 yemek kaşığı (yıkanmış)' },
      { name: 'Taze Dereotu', amount: '1/2 demet ince kıyılmış' },
      { name: 'Sızma Zeytinyağı', amount: '4 yemek kaşığı' },
      { name: 'Tuz & Toz Şeker', amount: '1 çay kaşığı tuz, yarım çay kaşığı şeker' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yayvan tencerede zeytinyağını ısıtıp doğranmış soğan ve sarımsağı 3 dakika şeffaflaşana dek kavurun.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Kabuksuz doğranmış domatesleri ekleyip 3 dakika yumuşayana kadar soteleyin.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Doğranmış kabakları ve yıkanmış pirinci ekleyip nazikçe 2 dakika çevirin; tuz ve şekeri serpin.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Kabaklar zaten sulu olduğundan sadece yarım çay bardağı sıcak su ilave edin; kapağını kapatıp kısık ateşte kabaklar ve pirinçler pişene kadar 18-20 dakika pişirin.', timerMinutes: 20 },
      { stepNumber: 5, text: 'Ocağı kapatınca ince kıyılmış dereotunu ekleyip kapağını örtün ve ılınmaya bırakın. Yoğurt eşliğinde servis yapın.', timerMinutes: 3 }
    ],
    tips: [
      'Kabak suyunu salan bir sebze olduğu için kesinlikle fazla su eklemeyin.',
      'Dereotunu ocaktan aldıktan sonra eklemek taze yeşil rengini ve kokusunu korumasını sağlar.'
    ],
    tags: ['Zeytinyağlı', 'Düşük Kalori', 'Ege'],
    imageUrl: '/recipes/m-80.jpg'
  },
  {
    id: 'm-81',
    title: 'Bezelye Yemeği',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Taze ya da dondurulmuş bezelyelerin patates, havuç ve kuşbaşı et (veya zeytinyağlı sade) ile salçalı domates sosu içinde lokum gibi piştiği renkli tencere yemeği. Pirinç pilavıyla yan yana geldiğinde pratik ve besleyici bir akşam öğünü oluşturur.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 30,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 280, protein: 16, carbs: 30, fat: 10, fiber: 7 },
    ingredients: [
      { name: 'Ayıklanmış Taze veya Dondurulmuş Bezelye', amount: '500g' },
      { name: 'Kuşbaşı Dana Eti veya Tavuk (isteğe bağlı)', amount: '250g' },
      { name: 'Patates & Havuç', amount: '2 küçük patates, 1 havuç (minik küp doğranmış)' },
      { name: 'Kuru Soğan', amount: '1 adet ince doğranmış' },
      { name: 'Domates Salçası', amount: '1.5 yemek kaşığı' },
      { name: 'Zeytinyağı & Sıcak Su', amount: '3 yemek kaşığı yağ, 3 su bardağı sıcak su' },
      { name: 'Tuz & Karabiber', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tencerede yağı ısıtıp kullanıyorsanız kuşbaşı etleri suyunu çekene dek 10 dakika kavurun (etsiz yapacaksanız doğrudan soğanla başlayın).', timerMinutes: 10 },
      { stepNumber: 2, text: 'Doğranmış soğanı ekleyip 3 dakika soteleyin, ardından salçayı katıp 2 dakika daha kavurun.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Bezelye, küp doğranmış havuç ve patatesleri tencereye alıp 2 dakika sosla harmanlayın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Sebzelerin hizasına gelecek kadar sıcak su ve tuz-karabiberi ekleyin; kapağını kapatıp orta-kısık ateşte havuç ve bezelyeler yumuşayana dek 20-25 dakika pişirin.', timerMinutes: 22 },
      { stepNumber: 5, text: 'Ocaktan alıp 10 dakika dinlendirdikten sonra sıcak servis yapın.', timerMinutes: 5 }
    ],
    tips: [
      'Dondurulmuş bezelye kullanıyorsanız çözdürmeden doğrudan tencereye ekleyebilirsiniz, çok daha hızlı pişer.',
      'Etsiz zeytinyağlı versiyonunda içine 1 küp şeker ve dereotu eklerseniz harika bir soğuk yemek olur.'
    ],
    tags: ['Ev Yemeği', 'Tencere', 'Pratik'],
    imageUrl: '/recipes/m-81.jpg'
  },
  {
    id: 'm-82',
    title: 'Barbunya Yemeği',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege & Türk Mutfağı',
    description: 'Taze veya akşamdan ıslatılmış barbunyanın havuç, patates, sarımsak ve zeytinyağlı domates sosunda ağır ağır piştiği geleneksel barbunya pilaki. Limon ve taze maydanozla soğuk servis edildiğinde yaz-kış lezzetini korur.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 40,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 310, protein: 12, carbs: 42, fat: 11, fiber: 11 },
    ingredients: [
      { name: 'Taze veya Kuru Barbunya', amount: '500g ayıklanmış taze (veya 2 su bardağı ıslatılmış kuru)' },
      { name: 'Kuru Soğan & Sarımsak', amount: '2 soğan (yemeklik), 4 diş sarımsak' },
      { name: 'Havuç & Patates', amount: '1 büyük havuç, 1 orta patates (küp doğranmış)' },
      { name: 'Domates & Salça', amount: '2 domates rendesi, 1 yemek kaşığı domates salçası' },
      { name: 'Sızma Zeytinyağı', amount: '5 yemek kaşığı' },
      { name: 'Toz Şeker & Tuz', amount: '1 tatlı kaşığı şeker, 1.5 çay kaşığı tuz' },
      { name: 'Maydanoz & Limon', amount: 'Servis için' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Barbunyaları tencerede üzerini geçecek kadar su ile kara suyunu salıp hafif yumuşayana kadar 15 dakika ön haşlama yapın ve suyunu süzün.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Yayvan tencerede zeytinyağının yarısını (3 yk) ısıtıp soğan, sarımsak ve havuçları 5 dakika yumuşayana dek soteleyin.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Salça ve rendelenmiş domatesi ekleyip 3 dakika pişirin; ardından süzülen barbunyaları ve küp patatesleri tencereye katın.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Üzerini 1 parmak geçecek kadar sıcak su, şeker ve tuzu ekleyip kapağını kapatın. Kısık ateşte barbunyalar dağılmadan lokum gibi olana dek 30 dakika pişirin.', timerMinutes: 30 },
      { stepNumber: 5, text: 'Ocaktan alıp üzerine kalan 2 yemek kaşığı çiğ sızma zeytinyağını gezdirin; oda sıcaklığında dinlendirip maydanoz ve limon dilimleriyle servis yapın.', timerMinutes: 5 }
    ],
    tips: [
      'Ön haşlama yapıp ilk kara suyunu dökmek barbunyanın rengini berraklaştırır ve lezzetini temizler.',
      'Pişme sonunda eklenen çiğ zeytinyağı pilakiye parlak görünüm ve taze meyvemsi aroma verir.'
    ],
    tags: ['Zeytinyağlı', 'Vegan', 'Baklagil'],
    imageUrl: '/recipes/m-82.jpg'
  },
  {
    id: 'm-83',
    title: 'Yeşil Mercimek Yemeği',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Demir ve bitkisel protein deposu yeşil mercimeğin soğan, havuç, salça ve isteğe bağlı erişteyle koyu kıvamlı piştiği ekonomik tencere yemeği. Yanında yoğurt ve turşu ile hem doyurucu hem son derece sağlıklı bir ana yemektir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 35,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 295, protein: 17, carbs: 42, fat: 7, fiber: 12 },
    ingredients: [
      { name: 'Yeşil Mercimek', amount: '1.5 su bardağı' },
      { name: 'Kuru Soğan & Sarımsak', amount: '1 büyük soğan, 2 diş sarımsak' },
      { name: 'Havuç', amount: '1 adet (minik küp doğranmış)' },
      { name: 'Erişte (isteğe bağlı)', amount: '1/2 çay bardağı' },
      { name: 'Domates & Biber Salçası', amount: '1 yk domates, 1 tatlı kaşığı biber salçası' },
      { name: 'Zeytinyağı', amount: '3 yemek kaşığı' },
      { name: 'Sıcak Su & Tuz/Kimyon', amount: '5 su bardağı su, 1.5 çk tuz, yarım çk kimyon' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yıkanmış yeşil mercimeği tencereye alıp üzerini geçecek kadar suyla 12 dakika ön haşlama yapın ve kara suyunu süzün (bu adım yemeğin kararmasını önler).', timerMinutes: 12 },
      { stepNumber: 2, text: 'Ayrı tencerede zeytinyağını ısıtıp doğranmış soğan, sarımsak ve havuçları 4 dakika kavurun.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Salçaları ekleyip 2 dakika kokusu çıkana kadar kavurun, ardından ön haşlanmış mercimekleri ekleyip 1 dakika çevirin.', timerMinutes: 3 },
      { stepNumber: 4, text: '5 su bardağı sıcak suyu ilave edip orta ateşte kaynamaya bırakın. Kısık ateşte 18 dakika pişirdikten sonra erişte, tuz ve kimyonu ekleyin.', timerMinutes: 18 },
      { stepNumber: 5, text: 'Erişteler de yumuşayıp suyu özleşene kadar 8 dakika daha pişirin ve 10 dakika dinlendirip sıcak servis yapın.', timerMinutes: 8 }
    ],
    tips: [
      'İçine ekleyeceğiniz yarım çay bardağı ev eriştesi hem kıvamı bağlar hem de doyuruculuğunu artırır.',
      'Kimyon mercimeğin gaz yapmasını engeller.'
    ],
    tags: ['Baklagil', 'Vegan', 'Ekonomik'],
    imageUrl: '/recipes/m-83.jpg'
  },
  {
    id: 'm-84',
    title: 'İç Pilav',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Osmanlı Saray Mutfağı',
    description: 'Tereyağında çam fıstığı ve kuş üzümüyle kavrulmuş baldo pirincin tarçın, yenibahar ve karabiber kokularıyla demlendiği, taze dereotuyla süslenen Osmanlı davet pilavı. Kuzu tandır ve fırın tavuk yemeklerinin en asil eşlikçisidir.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 25,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 380, protein: 7, carbs: 58, fat: 13, fiber: 2 },
    ingredients: [
      { name: 'Baldo Pirinç', amount: '2 su bardağı (30 dk ılık tuzlu suda ıslatılmış)' },
      { name: 'Dolmalık Çam Fıstığı', amount: '2 yemek kaşığı' },
      { name: 'Kuş Üzümü', amount: '2 yemek kaşığı (ılık suda bekletilmiş)' },
      { name: 'Kuru Soğan', amount: '1 adet orta boy (çok ince doğranmış)' },
      { name: 'Tereyağı', amount: '3 yemek kaşığı' },
      { name: 'Sıcak Et/Tavuk Suyu', amount: '3 su bardağı' },
      { name: 'Yenibahar, Tarçın, Karabiber & Tuz', amount: '1\'er çay kaşığı yenibahar-tarçın-tuz, yarım çk karabiber' },
      { name: 'Taze Dereotu', amount: '1/4 demet ince kıyılmış' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Islatılmış pirinci nişastası gidene kadar duru su akana dek yıkayıp süzgeçte süzün. Kuş üzümlerini de ılık suda 10 dakika bekletip süzün.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Pilav tenceresinde tereyağını eritin; önce çam fıstıklarını pembeleşene kadar 2 dakika kavurun, ardından ince doğranmış soğanları ekleyip karamelize olmadan yumuşayana dek 4 dakika soteleyin.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Süzülmüş pirinci tencereye alıp orta ateşte pirinçler şeffaflaşıp birbirine yapışmayacak tane tane ses çıkarana kadar 4 dakika kavurun.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Kuş üzümü, yenibahar, tarçın, karabiber, tuz ve 3 su bardağı sıcak et suyunu ekleyip bir kez karıştırın ve kapağını kapatın.', timerMinutes: 2 },
      { stepNumber: 5, text: 'Kaynadıktan sonra en kısık ateşte suyunu tamamen çekene kadar yaklaşık 12-14 dakika pişirin. Ocaktan alıp üzerine kağıt havlu sererek 15 dakika demlendirin; son olarak kıyılmış dereotunu nazikçe harmanlayıp servis yapın.', timerMinutes: 15 }
    ],
    tips: [
      'İç pilavın rengini koyulaştırmak ve tadını derinleştirmek için suyunu et suyuyla hazırlayın; arzu ederseniz 150g minik küp kuzu ciğeri de kavurup katabilirsiniz.',
      'Demlendirme sonunda pilavı metal kaşıkla değil, tahta kaşıkla alttan yukarı havalandırın.'
    ],
    tags: ['Pilav', 'Osmanlı', 'Davet'],
    imageUrl: '/recipes/m-84.jpg'
  },
  {
    id: 'm-85',
    title: 'Bulgur Pilavı',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Anadolu Mutfağı',
    description: 'Köy tereyağında soğan, yeşil biber ve olgun domateslerle kavrulmuş iri pilavlık bulgurun salçalı et suyunda tane tane demlendiği klasik meyhane bulgur pilavı. Yanında kuru soğan, cacık ve ayranla tek başına bile doyurucu bir öğündür.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 290, protein: 7, carbs: 48, fat: 8, fiber: 7 },
    ingredients: [
      { name: 'İri Pilavlık Bulgur', amount: '2 su bardağı' },
      { name: 'Kuru Soğan & Sarımsak', amount: '1 soğan, 1 diş sarımsak (ince doğranmış)' },
      { name: 'Yeşil Sivri Biber & Kapya Biber', amount: '2 yeşil, 1 kırmızı biber (minik doğranmış)' },
      { name: 'Domates & Salça', amount: '2 domates (küp doğranmış), 1 yemek kaşığı domates salçası' },
      { name: 'Tereyağı & Zeytinyağı', amount: '2 yemek kaşığı tereyağı, 1 yk zeytinyağı' },
      { name: 'Sıcak Su veya Et Suyu', amount: '3.5 su bardağı' },
      { name: 'Tuz & Pul Biber', amount: '1.5 çay kaşığı tuz, yarım çk pul biber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Pilav tenceresinde tereyağı ve zeytinyağını eritin; ince doğranmış soğan, sarımsak ve biberleri 4 dakika soteleyin.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Domates salçasını ekleyip kokusu çıkana kadar 2 dakika kavurun, ardından doğranmış domatesleri ilave edip 3 dakika pişirin.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Yıkanıp süzülmüş iri bulguru tencereye döküp sosla beraber 2 dakika kavurun.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Üzerine 3.5 su bardağı sıcak suyu, tuz ve pul biberi ekleyip bir kez karıştırın ve kaynamaya bırakın.', timerMinutes: 2 },
      { stepNumber: 5, text: 'Ocağı kısıp kapağını kapatın; bulgurlar suyunu çekip göz göz olana dek yaklaşık 12-14 dakika pişirin. Kapağın altına havlu kağıt koyup 10 dakika demlendirdikten sonra servis yapın.', timerMinutes: 14 }
    ],
    tips: [
      'Domates sulu olduğu için bulgurun ölçüsüne bire iki yerine 2 bardak bulgura 3.5 bardak sıcak su eklemek pilavın lapa olmasını önler.',
      'Demlenirken içine 1 çay kaşığı kuru nane atmak lezzetini şahlandırır.'
    ],
    tags: ['Pilav', 'Anadolu', 'Ekonomik'],
    imageUrl: '/recipes/m-85.jpg'
  },
  {
    id: 'm-86',
    title: 'Perde Pilavı',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Siirt Mutfağı',
    description: 'Bademlerle süslenmiş tereyağlı kalıp hamurunun içine didilmiş tavuk eti, fıstık, kuş üzümü ve baharatlı iç pilav doldurularak fırında nar gibi kızartıldığı meşhur Siirt şölen yemeği. Kesildiğinde içinden çıkan mis kokulu pilavıyla tam bir görsel şölen sunar.',
    prepTimeMinutes: 40,
    cookTimeMinutes: 45,
    servings: 6,
    difficulty: 'Zor',
    nutrition: { calories: 520, protein: 22, carbs: 56, fat: 23, fiber: 3 },
    ingredients: [
      { name: 'Haşlanmış Didilmiş Tavuk Kalça', amount: '400g' },
      { name: 'Baldo Pirinç', amount: '2 su bardağı' },
      { name: 'Soyulmuş Çiğ Badem & Çam Fıstığı', amount: '1/2 su bardağı badem (kalıp için), 2 yk fıstık' },
      { name: 'Kuş Üzümü', amount: '2 yemek kaşığı' },
      { name: 'Tavuk Suyu', amount: '2.5 su bardağı' },
      { name: 'Hamur için: Yumurta, Yoğurt, Tereyağı, Un', amount: '2 yumurta, 3 yk yoğurt, 50g eritilmiş tereyağı, 2.5 sb un' },
      { name: 'Yenibahar, Tarçın, Karabiber & Tuz', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Önce tavuğu haşlayıp etlerini didin ve suyunu ayırın. İç pilav için 2 yemek kaşığı tereyağında fıstığı kavurun, pirinci ekleyip 3 dakika çevirin; tavuk suyu, kuş üzümü, baharatlar ve didilmiş tavuğun yarısını katıp diri kalacak şekilde 10 dakika pişirin (tam demlenmeden ocaktan alın).', timerMinutes: 15 },
      { stepNumber: 2, text: 'Hamur için yumurta, yoğurt, eritilmiş tereyağı, tuz ve azar azar unu yoğurup kulak memesi kıvamında hamur hazırlayın ve 10 dakika dinlendirin.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Derin yuvarlak bir fırın kalıbının (veya kek kalıbının) içini oda sıcaklığında tereyağı ile kalın yağlayın; kabuksuz bademleri desenli şekilde kalıbın tabanına ve yanlarına yapıştırın.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Hamurun üçte ikisini kalıptan taşacak kadar büyük açıp kalıbın içine bademleri kaydırmadan dikkatlice yerleştirin.', timerMinutes: 5 },
      { stepNumber: 5, text: 'İçine pilavı ve kalan didilmiş tavukları kat kat sıkıca doldurun; sarkan hamurları üzerine kapatıp kalan küçük hamuru da açarak kapak yapın.', timerMinutes: 5 },
      { stepNumber: 6, text: 'Önceden ısıtılmış 190°C fırında hamur tamamen altın sarısı kızarana kadar 40-45 dakika pişirin. 10 dakika dinlendirip servis tabağına ters çevirerek dilimleyin.', timerMinutes: 42 }
    ],
    tips: [
      'Bademlerin kalıba yapışıp düşmemesi için kalıbı bolca soğuk/yumuşak tereyağı ile yağlayın.',
      'Pilavı hamurun içine koyarken çok pişirmeyin; fırında da buharıyla pişmeye devam edecektir.'
    ],
    tags: ['Siirt', 'Ziyafet', 'Özel Davet'],
    imageUrl: '/recipes/m-86.jpg'
  },
  {
    id: 'm-87',
    title: 'Hamsili Pilav',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Karadeniz Mutfağı',
    description: 'Kılçıkları temizlenmiş taze Karadeniz hamsilerinin fırın kabının tabanına ve kenarlarına dizilip içinin kuş üzümlü, fıstıklı, bol maydanozlu iç pilavla doldurularak fırınlandığı eşsiz yöresel lezzet. Nar gibi kızarmış hamsi kabuğuyla balık sevmeyenlere bile sevdirir.',
    prepTimeMinutes: 35,
    cookTimeMinutes: 35,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 460, protein: 24, carbs: 49, fat: 18, fiber: 3 },
    ingredients: [
      { name: 'Kılçıksız Fileto Taze Hamsi', amount: '800g (temizlenmiş)' },
      { name: 'Baldo Pirinç', amount: '2 su bardağı' },
      { name: 'Kuru Soğan', amount: '2 adet ince doğranmış' },
      { name: 'Dolmalık Çam Fıstığı & Kuş Üzümü', amount: '2 yk fıstık, 2 yk üzüm' },
      { name: 'Mısır Unu', amount: '3 yemek kaşığı (kalıp tabanı için)' },
      { name: 'Taze Dereotu & Maydanoz', amount: 'Çeyrekşer demet ince kıyılmış' },
      { name: 'Tereyağı & Zeytinyağı', amount: '2 yk tereyağı, 3 yk zeytinyağı' },
      { name: 'Yenibahar, Karabiber & Tuz', amount: 'Yarımşar çay kaşığı baharat, 1.5 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Hamsileri yıkayıp kılçıklarını çıkarın ve süzgece alıp tuzlayın. İç pilav için tencerede zeytinyağında soğan ve fıstıkları 4 dakika kavurun, pirinci ekleyip 3 dakika çevirin.', timerMinutes: 8 },
      { stepNumber: 2, text: 'Pirince kuş üzümü, yenibahar, karabiber, tuz ve 2.5 su bardağı sıcak su ekleyip diri kalacak şekilde 10 dakika pişirin; ocaktan alınca kıyılmış dereotu ve maydanozu katın.', timerMinutes: 12 },
      { stepNumber: 3, text: 'Yuvarlak fırın kabını veya tavayı tereyağıyla yağlayıp tabanına mısır unu serpin. Hamsilerin derili kısımları dışa (kalıba) bakacak şekilde sırt sırta aralıksız kabın tabanına ve yanlarına dizin (kuyrukları dışarı taşsın).', timerMinutes: 8 },
      { stepNumber: 4, text: 'Hazırladığınız ılık iç pilavı boşluk kalmayacak şekilde kabın içine bastırıp yayın. Dışarı sarkan hamsileri pilavın üzerine doğru kapatın ve kalan hamsilerle üstünü tamamen örtün.', timerMinutes: 5 },
      { stepNumber: 5, text: 'Üzerine tereyağı parçaları koyup önceden ısıtılmış 195°C fırında hamsiler çıtır çıtır kızarana kadar 35 dakika pişirin ve ters çevirip servis yapın.', timerMinutes: 35 }
    ],
    tips: [
      'Hamsileri boşluk bırakmadan hafif üst üste binen kiremit gibi dizerseniz pilav dışarı taşmaz.',
      'Fırın yerine ocakta kısık ateşte bir tavanın iki yüzünü çevirerek de pişirebilirsiniz.'
    ],
    tags: ['Karadeniz', 'Balık', 'Pilav'],
    imageUrl: '/recipes/m-87.jpg'
  },
  {
    id: 'm-88',
    title: 'Palamut Tava',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Karadeniz & Marmara Mutfağı',
    description: 'Halka doğranmış taze sonbahar palamutlarının tuzlanıp mısır ununa bulandıktan sonra kızgın tavada dışı çıtır çıtır, içi sulu ve yumuşak kızartıldığı balık klasiği. Yanında ince doğranmış kırmızı soğan ve roka salatasıyla servis edilir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 380, protein: 35, carbs: 14, fat: 20, fiber: 1 },
    ingredients: [
      { name: 'Taze Palamut Balığı', amount: '2 adet büyük (2 cm kalınlığında halka dilimlenmiş)' },
      { name: 'Mısır Unu', amount: '1 su bardağı' },
      { name: 'Buğday Unu', amount: '2 yemek kaşığı (mısır ununa karıştırmak için)' },
      { name: 'Sıvı Yağ', amount: '1/2 su bardağı (kızartmak için)' },
      { name: 'Tuz & Karabiber', amount: '1.5 çay kaşığı tuz, yarım çk karabiber' },
      { name: 'Limon & Roka', amount: 'Servis için' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Halka dilimlenmiş palamutları yıkayıp kağıt havluyla iyice kurulayın; her iki yüzeyine tuz ve karabiber serpip 10 dakika dinlendirin.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Geniş tabakta mısır unu ve buğday ununu karıştırın. Palamut dilimlerini bu karışıma her yanı kaplanacak şekilde bulayıp fazla ununu silkeleyin.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Geniş bir tavada sıvı yağı orta-yüksek ateşte iyice kızdırın (yağ soğuk olursa balık yağı çeker).', timerMinutes: 2 },
      { stepNumber: 4, text: 'Palamutları tavaya dizin ve her iki yüzeyini çevirerek altın kahverengi çıtır kabuk olana kadar yaklaşık 4-5\'er dakika kızartın.', timerMinutes: 10 },
      { stepNumber: 5, text: 'Kağıt havlu üzerine alıp fazla yağını süzdürün ve taze roka, kırmızı soğan halkaları ve bol limonla hemen sıcak servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Balığın sıçratmaması ve çıtır olması için kızartmadan önce mutlaka kağıt havluyla tamamen kurulayın.',
      'Mısır ununun içine çok az buğday unu karıştırmak unun yanmasını önler ve altın renk verir.'
    ],
    tags: ['Balık', 'Deniz Ürünü', 'Pratik'],
    imageUrl: '/recipes/m-88.jpg'
  },
  {
    id: 'm-89',
    title: 'Çupra Izgara',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege & Akdeniz Mutfağı',
    description: 'Yanlarına çizikler atılmış bütün taze çupaların zeytinyağı, sarımsak, defne yaprağı ve limon dilimleriyle marine edilip fırın ızgarasında dışı çıtır, içi sulu lokum gibi pişirildiği hafif Akdeniz klasiği. Sağlıklı ve pratik bir akşam yemeğidir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 25,
    servings: 2,
    difficulty: 'Kolay',
    nutrition: { calories: 310, protein: 36, carbs: 2, fat: 17, fiber: 0 },
    ingredients: [
      { name: 'Temizlenmiş Bütün Çupra', amount: '2 adet (yaklaşık 400g\'lık)' },
      { name: 'Sızma Zeytinyağı', amount: '3 yemek kaşığı' },
      { name: 'Limon', amount: '1 adet (yarısı suyu, yarısı ince dilim)' },
      { name: 'Sarımsak & Defne Yaprağı', amount: '2 diş sarımsak, 2 defne yaprağı' },
      { name: 'Taze Kekik veya Biberiye', amount: '2 dal' },
      { name: 'Deniz Tuzu & Karabiber', amount: '1 çay kaşığı tuz, yarım çk karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Temizlenmiş çupaları kurulayın ve etlerinin daha eşit pişip sosu çekmesi için her iki yanına bıçakla 3\'er verev çizik atın.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Küçük kasede zeytinyağı, yarım limonun suyu, tuz ve karabiberi çırpıp bu karışımı balıkların içine, dışına ve çiziklerine iyice sürün.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Balıkların karın boşluğuna ince limon dilimleri, ezilmiş sarımsak, defne yaprağı ve taze kekik yerleştirin.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Yağlı kağıt serili ızgara teline veya fırın tepsisine dizin; önceden ısıtılmış 210°C fırının orta-üst rafında derisi kızarıp çıtırlaşana dek 22-25 dakika pişirin.', timerMinutes: 25 },
      { stepNumber: 5, text: 'Fırından alıp yanında bol yeşillikli mevsim salata veya haşlanmış patatesle sıcak servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Çuprayı ızgarada veya döküm tavada pişirirseniz yapışmaması için ızgara telini önceden kızdırıp yağlayın.',
      'Balığın gözleri tamamen beyazlaşıp et sırt kılçığından kolayca ayrılıyorsa tam kıvamında pişmiş demektir.'
    ],
    tags: ['Balık', 'Yüksek Protein', 'Düşük Karbonhidrat'],
    imageUrl: '/recipes/m-89.jpg'
  },
  {
    id: 'm-90',
    title: 'Risotto',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'İtalyan Mutfağı',
    description: 'İtalyan mutfağının kremamsı nişastasını salan Arborio pirinci, tereyağında sotelenmiş kültür mantarı, sıcak sebze suyu ve parmesan peyniriyle ağır ağır karıştırılarak hazırlanan klasik mantarlı risotto. İpeksi dokusuyla restoran kalitesinde bir ana yemektir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 25,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 420, protein: 13, carbs: 54, fat: 16, fiber: 2 },
    ingredients: [
      { name: 'Arborio Pirinci (veya Osmancık)', amount: '1.5 su bardağı (kesinlikle yıkamayın)' },
      { name: 'Kültür veya İstiridye Mantarı', amount: '250g (dilimlenmiş)' },
      { name: 'Kuru Soğan & Sarımsak', amount: '1 küçük soğan (minik küp), 2 diş sarımsak' },
      { name: 'Sıcak Tavuk veya Sebze Suyu', amount: '5 su bardağı (ocakta sıcak beklemeli)' },
      { name: 'Tereyağı & Zeytinyağı', amount: '3 yemek kaşığı tereyağı, 2 yk zeytinyağı' },
      { name: 'Rendelenmiş Parmesan Peyniri', amount: '1/2 su bardağı' },
      { name: 'Tuz & Karabiber', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş tavada 1 yemek kaşığı tereyağı ve 1 yemek kaşığı zeytinyağında dilimlenmiş mantarları yüksek ateşte suyunu çekip kızarana dek 6 dakika soteleyin ve ayrı tabağa alın.', timerMinutes: 6 },
      { stepNumber: 2, text: 'Aynı tencerede kalan zeytinyağında minik doğranmış soğan ve sarımsağı kısık ateşte yakmadan 4 dakika yumuşatın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Yıkanmamış pirinci tencereye ekleyip kenarları şeffaflaşana kadar 2 dakika kavurun.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Ocakta sıcak bekleyen tavuk/sebze suyundan 1 kepçe ekleyip pirinç suyunu çekene dek sürekli karıştırın. Su azaldıkça kepçe kepçe ekleyerek orta-kısık ateşte pirinçler dışı kremamsı içi hafif diri (al dente) olana kadar yaklaşık 18 dakika pişirin.', timerMinutes: 18 },
      { stepNumber: 5, text: 'Ocağı kapatın; sotelenmiş mantarları, kalan 2 yemek kaşığı soğuk tereyağını, rendelenmiş parmesanı, tuz ve karabiberi ekleyip hızlıca karıştırarak bağlayın ve hemen sıcak servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Risotto pirincini asla yıkamayın; dışındaki doğal nişasta o meşhur kremamsı sosu oluşturur.',
      'Suyu tek seferde değil kepçe kepçe ekleyip karıştırmak kremalı dokunun tek sırrıdır.'
    ],
    tags: ['İtalyan', 'Vejetaryen', 'Özel Davet'],
    imageUrl: '/recipes/m-90.jpg'
  },
  {
    id: 'm-91',
    title: 'Fettuccine Alfredo',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'İtalyan Mutfağı',
    description: 'Geniş şerit fettuccine makarnanın tereyağı, sarımsak, sıvı krema, ızgara tavuk dilimleri ve bol parmesan peynirli sosla buluştuğu dünya çapında ünlü kremalı makarna. 20 dakikada hazırlanan restoran lezzetinde bir akşam yemeğidir.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 560, protein: 28, carbs: 50, fat: 28, fiber: 2 },
    ingredients: [
      { name: 'Fettuccine Makarna', amount: '400g' },
      { name: 'Tavuk Göğsü', amount: '350g (ince şerit doğranmış)' },
      { name: 'Sıvı Krema', amount: '1 kutu (200ml)' },
      { name: 'Tereyağı & Zeytinyağı', amount: '2 yemek kaşığı tereyağı, 1 yk zeytinyağı' },
      { name: 'Sarımsak', amount: '2 diş (ezilmiş)' },
      { name: 'Rendelenmiş Parmesan Peyniri', amount: '3/4 su bardağı' },
      { name: 'Tuz, Karabiber & Muskat/Maydanoz', amount: '1\'er çay kaşığı tuz-karabiber, 1 tutam muskat' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Büyük tencerede bol tuzlu su kaynatıp fettuccine makarnayı paket süresinden 1 dakika eksik (al dente) olacak şekilde yaklaşık 8-9 dakika haşlayın; suyundan yarım su bardağı ayırıp süzün.', timerMinutes: 9 },
      { stepNumber: 2, text: 'Geniş tavada 1 yemek kaşığı zeytinyağını ısıtıp tuz ve karabiber serptiğiniz tavuk şeritlerini her yüzü altın kızarana kadar 6 dakika soteleyin ve tabağa alın.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Aynı tavada tereyağını eritin, ezilmiş sarımsağı yakmadan 30 saniye çevirin ve kremayı ekleyip kısık ateşte 2 dakika ısıtın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Kremaya rendelenmiş parmesanı, muskatı ve karabiberi ekleyip peynir eriyene dek karıştırın. Sos çok koyuysa ayırdığınız makarna haşlama suyundan 3-4 yemek kaşığı katın.', timerMinutes: 2 },
      { stepNumber: 5, text: 'Süzülen sıcak makarnayı ve tavukları soslu tavaya alıp iyice harmanlayın; üzerine kıyılmış maydanoz ve ekstra parmesan serperek bekletmeden servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Nişastalı makarna haşlama suyundan birkaç kaşık sosa eklemek sosun makarnaya ipeksi şekilde yapışmasını sağlar.',
      'Bekledikçe krema koyulaşacağı için hazırladığınız anda sıcak servis edin.'
    ],
    tags: ['Makarna', 'İtalyan', 'Pratik'],
    imageUrl: '/recipes/m-91.jpg'
  },
  {
    id: 'm-92',
    title: 'Penne Arrabbiata',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'İtalyan Mutfağı',
    description: 'Kalem makarna penne ile bol sarımsaklı, zeytinyağlı, acı pul biberli taze domates sosunun ve fesleğenin bir araya geldiği hafif İtalyan klasiği. "Kızgın sos" anlamına gelen adıyla acı sevenler için 20 dakikada harika bir akşam öğünüdür.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 18,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 380, protein: 12, carbs: 64, fat: 9, fiber: 4 },
    ingredients: [
      { name: 'Penne Makarna', amount: '400g' },
      { name: 'Olgun Domates veya Domates Püresi', amount: '4 adet rendelenmiş domates (veya 400g doğranmış domates konservesi)' },
      { name: 'Sarımsak', amount: '4 diş (ince dilimlenmiş)' },
      { name: 'Acı Kırmızı Pul Biber veya Chili', amount: '1.5 çay kaşığı' },
      { name: 'Sızma Zeytinyağı', amount: '4 yemek kaşığı' },
      { name: 'Taze Fesleğen & Maydanoz', amount: '6-8 yaprak fesleğen, 4 dal maydanoz' },
      { name: 'Tuz & Parmesan (isteğe bağlı)', amount: '1.5 çay kaşığı tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Derin tencerede bol tuzlu su kaynatıp penne makarnayı diri kalacak (al dente) şekilde yaklaşık 9-10 dakika haşlayın ve suyundan yarım bardak ayırarak süzün.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Geniş tavada zeytinyağını orta-kısık ateşte ısıtıp ince dilimlenmiş sarımsak ve acı pul biberi sarımsaklar kızarmadan aroması yağa geçene dek 2 dakika soteleyin.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Rendelenmiş domatesleri ve tuzu tavaya ekleyip orta ateşte sos hafifçe koyulaşıp parlaklaşana dek 10 dakika pişirin.', timerMinutes: 10 },
      { stepNumber: 4, text: 'Süzülen penne makarnayı ve ayırdığınız makarna suyundan 3 yemek kaşığını domates sosunun içine alıp 2 dakika sosu makarnaya çektirerek harmanlayın.', timerMinutes: 2 },
      { stepNumber: 5, text: 'Ocağı kapatıp taze fesleğen yaprakları ve kıyılmış maydanozu ekleyin; dilerseniz siyah zeytin veya parmesan ile sıcak servis yapın.', timerMinutes: 1 }
    ],
    tips: [
      'Sarımsağı kesinlikle yüksek ateşte yakmayın; yanık sarımsak domates sosuna acımtırak tat verir.',
      'Acı seviyesini damak tadınıza göre azaltıp artırabilirsiniz.'
    ],
    tags: ['Makarna', 'Vegan', 'Acılı'],
    imageUrl: '/recipes/m-92.jpg'
  },
  {
    id: 'm-93',
    title: 'Bolonez Spagetti',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'İtalyan Mutfağı',
    description: 'Soğan, havuç ve kereviz sapıyla kavrulmuş dana kıymanın domates püresi ve süt dokunuşuyla ağır ağır pişirilip spagettiyle harmanlandığı dünyaca ünlü kıymalı makarna. Uzun pişen zengin sosuyla tüm ailenin favorisidir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 35,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 510, protein: 26, carbs: 60, fat: 18, fiber: 4 },
    ingredients: [
      { name: 'Spagetti Makarna', amount: '400g' },
      { name: 'Orta Yağlı Dana Kıyma', amount: '350g' },
      { name: 'Kuru Soğan, Havuç & Sarımsak', amount: '1 soğan, 1 küçük havuç (ince rendelenmiş), 2 diş sarımsak' },
      { name: 'Domates Püresi & Salça', amount: '1.5 su bardağı domates püresi, 1 yemek kaşığı salça' },
      { name: 'Süt', amount: '1/2 çay bardağı (sosun asidini yumuşatmak için)' },
      { name: 'Zeytinyağı & Tereyağı', amount: '2 yk zeytinyağı, 1 yk tereyağı' },
      { name: 'Kekik, Fesleğen, Tuz & Karabiber', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş tavada zeytinyağı ve tereyağını ısıtıp ince doğranmış soğan, sarımsak ve ince rendelenmiş havucu 5 dakika yumuşayana kadar soteleyin.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Dana kıymayı ekleyip orta-yüksek ateşte tane tane olup suyunu çekene dek 7 dakika kavurun.', timerMinutes: 7 },
      { stepNumber: 3, text: 'Salçayı ekleyip 2 dakika kavurun; ardından domates püresi, yarım çay bardağı süt, tuz, karabiber ve kekiği katıp ocağı kısarak sos özleşene kadar 20 dakika ağır ağır pişirin.', timerMinutes: 20 },
      { stepNumber: 4, text: 'Sos pişerken bol tuzlu suda spagetti makarnayı 9 dakika haşlayın ve suyundan yarım bardak ayırıp süzün.', timerMinutes: 9 },
      { stepNumber: 5, text: 'Spagettiyi tavadaki bolonez sosla ve birkaç kaşık makarna suyuyla karıştırıp tabaklara alın; üzerine parmesan ve taze fesleğen serperek servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Rendelenmiş havuç ve yarım çay bardağı süt eklemek gerçek İtalyan ragu sosundaki domates asidini mükemmel dengeler.',
      'Makarnayı soğuk sudan geçirmeden sıcak sosla buluşturun.'
    ],
    tags: ['Makarna', 'İtalyan', 'Kıymalı'],
    imageUrl: '/recipes/m-93.jpg'
  },
  {
    id: 'm-94',
    title: 'Tavuklu Krep',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'Fransız & Türk Mutfağı',
    description: 'İncecik pişirilmiş yumuşacık krep hamurlarının içine sotelenmiş mantarlı ve kremalı tavuk harcı sarılıp beşamel sos ve kaşar peyniriyle fırınlandığı nefis bohça yemek. Misafir davetlerinde tabaklara çok yakışan şık bir ana yemektir.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 25,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 490, protein: 28, carbs: 36, fat: 26, fiber: 2 },
    ingredients: [
      { name: 'Krep için: Süt, Un, Yumurta', amount: '2 su bardağı süt, 1.5 su bardağı un, 2 yumurta, 1 çk tuz' },
      { name: 'Tavuk Göğsü', amount: '400g (minik küp doğranmış)' },
      { name: 'Kültür Mantarı & Yeşil Biber', amount: '200g mantar, 2 yeşil biber (doğranmış)' },
      { name: 'Kuru Soğan & Sıvı Krema', amount: '1 soğan, yarım kutu krema (100ml)' },
      { name: 'Beşamel Sos: Tereyağı, Un, Süt', amount: '1.5 yk tereyağı, 1.5 yk un, 1.5 su bardağı süt' },
      { name: 'Rendelenmiş Kaşar Peyniri', amount: '1 su bardağı' },
      { name: 'Tuz, Karabiber & Kekik', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Krep için süt, yumurta, un, tuz ve 2 yemek kaşığı sıvı yağı pürüzsüz çırpın. Az yağlanmış yapışmaz tavada orta ateşte 6-8 adet incecik krep pişirip kenara alın.', timerMinutes: 12 },
      { stepNumber: 2, text: 'Tavuk harcı için tavada soğan ve biberi 3 dakika soteleyin; tavukları ekleyip suyunu çekene dek 6 dakika pişirin. Mantarları da katıp 4 dakika daha soteleyin, kremayı, tuz, karabiber ve kekiği ekleyip 2 dakika kaynatıp ocaktan alın.', timerMinutes: 15 },
      { stepNumber: 3, text: 'Beşamel için ayrı sos tenceresinde tereyağında unu 2 dakika kavurun; sütü azar azar çırparak ekleyip koyulaşana dek 4 dakika pişirin, az tuz-karabiber katın.', timerMinutes: 6 },
      { stepNumber: 4, text: 'Kreplerin ortasına tavuklu harçtan koyup zarf veya rulo şeklinde sarın ve yağlanmış fırın kabına dizin.', timerMinutes: 5 },
      { stepNumber: 5, text: 'Kreplerin üzerine beşamel sosu yayın, rendelenmiş kaşar peyniri serpip 195°C fırında üzeri altın sarısı kızarana kadar 15-18 dakika fırınlayıp sıcak servis edin.', timerMinutes: 18 }
    ],
    tips: [
      'Krep hamurunu pişirmeden önce 15 dakika dinlendirirseniz tavaya yapışmaz ve çok daha esnek olur.',
      'Beşamel sos yerine domates sosu gezdirerek daha hafif bir versiyon da yapabilirsiniz.'
    ],
    tags: ['Tavuk', 'Fırın', 'Davet'],
    imageUrl: '/recipes/m-94.jpg'
  },
  {
    id: 'm-95',
    title: 'Beef Stroganoff',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'Rus & Dünya Mutfağı',
    description: 'Jülyen doğranmış yumuşacık dana bonfilenin kültür mantarı, soğan, hardal ve ekşi krema sosuyla kısa sürede sotelenerek hazırlandığı dünyaca ünlü klasik. Yanında kibrit patates veya tereyağlı pilavla restoran kalitesinde servis edilir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 440, protein: 30, carbs: 10, fat: 31, fiber: 1.5 },
    ingredients: [
      { name: 'Dana Bonfile veya Antrikot', amount: '500g (ince jülyen şerit doğranmış)' },
      { name: 'Kültür Mantarı', amount: '250g (ince dilimlenmiş)' },
      { name: 'Kuru Soğan & Sarımsak', amount: '1 orta soğan (piyazlık), 2 diş sarımsak' },
      { name: 'Sıvı Krema & Yoğurt (Ekşi Krema yerine)', amount: '1 kutu krema (200ml) + 1 yk süzme yoğurt + 1 tatlı kaşığı limon suyu' },
      { name: 'Dijon Hardal & Et Suyu', amount: '1 yemek kaşığı hardal, 1/2 su bardağı et suyu' },
      { name: 'Tereyağı & Zeytinyağı', amount: '2 yk tereyağı, 1 yk zeytinyağı' },
      { name: 'Tuz & Taze Çekilmiş Karabiber', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş tavayı çok yüksek ateşte kızdırın. Tuz-karabiber serptiğiniz ince et şeritlerini 1 yemek kaşığı yağda tek seferde üst üste bindirmeden sadece 2-3 dakika mühürleyip tabağa alın (sertleşmemesi için et tam pişmeden alınır).', timerMinutes: 4 },
      { stepNumber: 2, text: 'Aynı tavaya tereyağını koyup soğan, sarımsak ve dilimlenmiş mantarları yüksek ateşte 5 dakika altın rengi alana dek soteleyin.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Tavaya et suyunu ve Dijon hardalı ekleyip tahta kaşıkla tavanın dibindeki lezzetli et izlerini kazıyarak 2 dakika kaynatın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Ocağı kısıp krema, süzme yoğurt ve limon suyu karışımını tavaya ekleyin; sos hafifçe koyulaşana dek 2 dakika karıştırın.', timerMinutes: 2 },
      { stepNumber: 5, text: 'Mühürlediğiniz etleri suyunun tamamıyla birlikte sosa geri koyun, sadece 1 dakika ısıtıp ocağı kapatın ve kıyılmış maydanoz serperek pilav veya erişteyle servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Bonfileyi 3 dakikadan fazla tavada tutarsanız sertleşir; hızlı mühürleyip kenara almak etin lokum gibi kalmasını sağlar.',
      'İçine 2 adet minik küp doğranmış kornişon turşu eklerseniz orijinal Rus usulü ekşili dokuyu yakalarsınız.'
    ],
    tags: ['Dünya Mutfağı', 'Et Yemeği', 'Hızlı'],
    imageUrl: '/recipes/m-95.jpg'
  },
  {
    id: 'm-96',
    title: 'Paella',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'İspanyol Mutfağı',
    description: 'Safran veya zerdeçalla altın sarısına boyanmış pirincin karides, kalamar, midye ve renkli biberlerle yayvan tavada ağır ağır pişirildiği meşhur İspanyol deniz mahsulü şöleni. Dibindeki hafif çıtır katmanı ve taze limon aromasıyla eşsiz bir paylaşımlık yemektir.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 30,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 430, protein: 26, carbs: 54, fat: 12, fiber: 3 },
    ingredients: [
      { name: 'Kısa Taneli Pirinç (Bomba veya Baldo)', amount: '2 su bardağı' },
      { name: 'Ayıklanmış Çiğ Karides & Kalamar', amount: '250g karides, 200g halka kalamar' },
      { name: 'Haşlanmış Bezelye', amount: '1/2 su bardağı' },
      { name: 'Kırmızı Kapya Biber & Domates', amount: '1 kapya biber (şerit), 2 domates (rendelenmiş)' },
      { name: 'Kuru Soğan & Sarımsak', amount: '1 soğan, 3 diş sarımsak' },
      { name: 'Safran veya Zerdeçal & Tatlı Toz Biber', amount: '1 çimdik safran (veya 1 çk zerdeçal), 1 çk toz biber' },
      { name: 'Sıcak Balık/Sebze Suyu & Zeytinyağı', amount: '4.5 su bardağı su, 4 yk zeytinyağı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş yayvan paella tavasında zeytinyağını ısıtıp tuzlanmış karidesleri her yüzü 1 dakika pembeleşene dek soteleyip tabağa ayırın.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Aynı tavada doğranmış soğan, sarımsak ve şerit kapya biberleri 4 dakika soteleyin; ardından kalamar halkalarını ekleyip 2 dakika çevirin.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Rendelenmiş domates, toz kırmızı biber ve safran/zerdeçalı ekleyip domates suyunu çekene dek 4 dakika pişirin.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Yıkanmamış pirinci serpip 2 dakika karıştırın; üzerine 4.5 su bardağı sıcak suyu ve tuzu dökün. Pirinci tavaya eşit yayın ve bundan sonra kesinlikle karıştırmayın.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Orta-kısık ateşte 15 dakika pişirdikten sonra bezelyeleri ve ayırdığınız karidesleri pirincin üzerine dizin; suyu tamamen çekilene dek 5 dakika daha pişirip 5 dakika dinlendirerek limon dilimleriyle servis edin.', timerMinutes: 20 }
    ],
    tips: [
      'Paella yaparken pirinci suyu ekledikten sonra karıştırmamak dibinin "socarrat" denen hafif çıtır ve karamelize kabuk bağlamasını sağlar.',
      'Deniz mahsulleri yerine tavuk ve sebzelerle de aynı teknikle harika bir paella hazırlayabilirsiniz.'
    ],
    tags: ['İspanyol', 'Deniz Ürünü', 'Pilav'],
    imageUrl: '/recipes/m-96.jpg'
  },
  {
    id: 'm-97',
    title: 'Ramen',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'Japon Mutfağı',
    description: 'Zencefil, sarımsak ve soya sosuyla tatlandırılmış zengin et/tavuk suyunda pişmiş esnek ramen eriştelerinin; karamelize tavuk dilimleri, kayısı kıvamında yumurta ve taze soğanla sunulduğu Japon kase yemeği. Soğuk günlerde sıcacık ve doyurucu bir öğündür.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 20,
    servings: 2,
    difficulty: 'Orta',
    nutrition: { calories: 490, protein: 28, carbs: 56, fat: 17, fiber: 3 },
    ingredients: [
      { name: 'Ramen veya İnce Noodle Erişte', amount: '200g' },
      { name: 'Tavuk veya Et Suyu', amount: '4.5 su bardağı' },
      { name: 'Tavuk But veya Göğüs Fileto', amount: '250g' },
      { name: 'Yumurta', amount: '2 adet (kayısı kıvamı için)' },
      { name: 'Soya Sosu & Susam Yağı', amount: '3 yk soya sosu, 1 tatlı kaşığı susam yağı' },
      { name: 'Taze Zencefil & Sarımsak', amount: '1 yk rendelenmiş zencefil, 3 diş sarımsak' },
      { name: 'Taze Soğan, Mantar & Mısır', amount: '2 dal taze soğan, 4 dilim mantar, 2 yk mısır' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kayısı kıvamında yumurta için küçük tencerede su kaynatıp oda sıcaklığındaki yumurtaları tam 6.5 dakika haşlayın, hemen buzlu soğuk suya alıp soyun.', timerMinutes: 7 },
      { stepNumber: 2, text: 'Tavukları 1 yemek kaşığı yağ ve 1 yemek kaşığı soya sosuyla tavada her iki yüzü kızarana dek 6 dakika pişirip ince dilimleyin.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Derin tencerede susam yağını ısıtıp ezilmiş sarımsak ve zencefili 1 dakika kokusu çıkana dek çevirin; tavuk suyunu ve kalan 2 yemek kaşığı soya sosunu ekleyip 10 dakika kısık ateşte demlendirin.', timerMinutes: 11 },
      { stepNumber: 4, text: 'Dilimlenmiş mantarları çorbanın içine atıp 3 dakika haşlayın. Başka bir tencerede ramen eriştelerini 3-4 dakika haşlayıp süzün.', timerMinutes: 4 },
      { stepNumber: 5, text: 'İki büyük kaseye sıcak erişteleri koyun, üzerine süzülmüş mis kokulu suyu dökün; üstünü dilimlenmiş tavuk, ikiye bölünmüş kayısı yumurta, mısır, taze soğan ve susamla süsleyerek hemen servis edin.', timerMinutes: 2 }
    ],
    tips: [
      '6.5 dakikalık haşlama süresi akışkan sarılı, beyazı tam pişmiş mükemmel ramen yumurtası verir.',
      'Acı seviyorsanız kasenin üzerine birkaç damla acı chili yağı gezdirebilirsiniz.'
    ],
    tags: ['Japon', 'Çorba & Noodle', 'Sıcak Kase'],
    imageUrl: '/recipes/m-97.jpg'
  },
  {
    id: 'm-98',
    title: 'Taco',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'Meksika Mutfağı',
    description: 'Kimyon, kişniş ve acı biberle tatlandırılmış kavrulmuş kıymalı harcın sıcak tortilla ekmekleri içine doldurulup marul, küp domates, avokado ve yoğurt sosla tamamlandığı renkli Meksika klasiği. Masada herkesin kendi tacolarını hazırladığı eğlenceli bir akşam yemeğidir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 420, protein: 22, carbs: 38, fat: 20, fiber: 5 },
    ingredients: [
      { name: 'Küçük Mısır veya Buğday Tortilla', amount: '8 adet' },
      { name: 'Orta Yağlı Dana Kıyma', amount: '400g' },
      { name: 'Kuru Soğan & Sarımsak', amount: '1 soğan, 2 diş sarımsak' },
      { name: 'Haşlanmış Meksika Fasulyesi veya Mısır', amount: '1/2 su bardağı' },
      { name: 'Domates Salçası & Sıcak Su', amount: '1 yk salça, yarım çay bardağı su' },
      { name: 'Kimyon, Toz Kırmızı Biber & Kekik', amount: '1 tatlı kaşığı kimyon, 1 tatlı kaşığı toz biber, 1 çk kekik' },
      { name: 'Marul, Domates, Kaşar & Süzme Yoğurt', amount: 'Üst garnitürler için' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tavada 1 yemek kaşığı sıvı yağ ile doğranmış soğan ve sarımsağı 3 dakika kavurun; kıymayı ekleyip suyunu çekene dek 6 dakika kavurun.', timerMinutes: 9 },
      { stepNumber: 2, text: 'Salça, kimyon, toz kırmızı biber, kekik, tuz ve yarım çay bardağı suyu ekleyip sos kıvamı alana dek 3 dakika pişirin. İsterseniz Meksika fasulyesini katıp 1 dakika ısıtın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Küçük tortilla ekmeklerini yağsız kızgın tavada 20\'şer saniye ısıtarak yumuşatın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Her tortillanın ortasına önce ince kıyılmış marul, üzerine sıcak baharatlı kıymalı harç, küp domates, rendelenmiş peynir ve bir kaşık yoğurt koyup yarım ay katlayarak lime/limonla servis yapın.', timerMinutes: 4 }
    ],
    tips: [
      'Çıtır taco kabuğu isterseniz fırın ızgara tellerinin arasına tortillaları ters U şeklinde asıp 180°C\'de 6 dakika fırınlayabilirsiniz.',
      'Yanında ezilmiş limonlu avokado (guacamole) ile mükemmel uyum sağlar.'
    ],
    tags: ['Meksika', 'Pratik', 'Atıştırmalık'],
    imageUrl: '/recipes/m-98.jpg'
  },
  {
    id: 'm-99',
    title: 'Pizza Margherita',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'İtalyan Mutfağı',
    description: 'İncecik açılmış mayalı hamurun üzerinde pişmemiş ferah domates sosu, taze mozzarella peyniri, sızma zeytinyağı ve taze fesleğen yapraklarının buluştuğu Napoli klasiği. Az malzemenin kalitesiyle ortaya çıkan en sade ve lezzetli pizzadır.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 12,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 470, protein: 19, carbs: 58, fat: 18, fiber: 3 },
    ingredients: [
      { name: 'Buğday Unu', amount: '3.5 su bardağı' },
      { name: 'Ilık Su & İnstant Maya', amount: '1.2 su bardağı ılık su, 1 tatlı kaşığı kuru maya' },
      { name: 'Zeytinyağı, Şeker & Tuz', amount: '2 yk zeytinyağı, 1 tatlı kaşığı şeker, 1.5 çay kaşığı tuz' },
      { name: 'Domates Püresi (pişmemiş sos)', amount: '1 su bardağı (içine 1 çk tuz, 1 yk zeytinyağı ve 1 çk kekik karıştırılmış)' },
      { name: 'Taze Mozzarella Peyniri', amount: '250g (suyu süzülüp dilimlenmiş)' },
      { name: 'Taze Fesleğen Yaprakları', amount: '10-12 yaprak' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Ilık su, şeker ve mayayı karıştırıp 5 dakika bekletin. Un, tuz ve zeytinyağını ekleyip 8 dakika pürüzsüz, elastik bir hamur yoğurun. Üstünü örtüp 1 saat iki katına çıkana kadar mayalandırın.', timerMinutes: 60 },
      { stepNumber: 2, text: 'Hamuru 2 bezeye bölün; yağlı kağıt üzerinde elinizle ortadan kenarlara doğru bastırarak ince (kenarları hafif kalın) 2 yuvarlak pizza tabanı açın.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Fırını en yüksek dereceye (240-250°C alt-üst) ayarlayıp boş fırın tepsisini içerde iyice ısıtın.', timerMinutes: 10 },
      { stepNumber: 4, text: 'Açılan hamurun üzerine çiğ baharatlı domates sosunu kenarlara taşmayacak şekilde ince bir katman sürün. Dilimlenmiş mozzarella peynirini serpiştirin.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Yağlı kağıtla birlikte sıcak tepsinin üzerine kaydırıp 240-250°C fırının en alt rafında kenarları kabarıp peynir eriyene dek 10-12 dakika pişirin. Fırından çıkınca taze fesleğen ve sızma zeytinyağı gezdirip dilimleyin.', timerMinutes: 12 }
    ],
    tips: [
      'Domates sosunu önceden pişirmeden kullanmak pizzaya taptaze İtalyan aroması verir.',
      'Taze mozzarella çok sulu olduğu için kullanmadan 30 dakika önce kağıt havluda suyunu süzdürmek pizzanın hamurlaşmasını önler.'
    ],
    tags: ['İtalyan', 'Pizza', 'Vejetaryen'],
    imageUrl: '/recipes/m-99.jpg'
  },
  {
    id: 'm-100',
    title: 'Etli Fajita',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'Meksika & Tex-Mex Mutfağı',
    description: 'Limon, kimyon ve soya sosuyla marine edilmiş şerit bifteğin renkli kırmızı-sarı-yeşil biberler ve karamelize soğanla döküm tavada yüksek ateşte mühürlenerek cızırdayarak sunulduğu Meksika lezzeti. Sıcak lavaş ve yoğurtla dürüm yapılarak yenir.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 12,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 430, protein: 28, carbs: 32, fat: 21, fiber: 4 },
    ingredients: [
      { name: 'Dana Antrikot veya Bonfile', amount: '500g (uzun jülyen şerit doğranmış)' },
      { name: 'Renkli Dolmalık Biberler', amount: '1 kırmızı, 1 sarı, 1 yeşil biber (jülyen doğranmış)' },
      { name: 'Kuru Soğan', amount: '2 adet (kalın piyazlık doğranmış)' },
      { name: 'Marinasyon: Zeytinyağı, Limon Suyu, Soya Sosu', amount: '3 yk zeytinyağı, 1 limon suyu, 2 yk soya sosu' },
      { name: 'Kimyon, Sarımsak Tozu, Toz Biber & Karabiber', amount: '1\'er çay kaşığı' },
      { name: 'Lavaş veya Tortilla Ekmeği', amount: '6 adet (servis için)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Şerit doğranmış etleri zeytinyağı, limon suyu, soya sosu, kimyon, sarımsak, toz kırmızı biber ve karabiberle karıştırıp en az 20 dakika (vaktiniz varsa 1 saat) marine edin.', timerMinutes: 20 },
      { stepNumber: 2, text: 'Döküm veya geniş tavayı yüksek ateşte iyice kızdırın. Jülyen biber ve soğanları 1 yemek kaşığı yağda diriliklerini kaybetmeden hafif köz izi alana dek 4 dakika soteleyip kenara alın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Aynı kızgın tavaya marine edilmiş etleri fazla sosunu süzdürerek yayın ve yüksek ateşte mühürlenip suyunu salmadan hızlıca pişene kadar 4-5 dakika çevirin.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Kenara aldığınız renkli biber ve soğanları tekrar etlerin üzerine ekleyip 1 dakika yüksek ateşte beraber harmanlayın.', timerMinutes: 1 },
      { stepNumber: 5, text: 'Cızırdayan sıcak etli sebzeleri ısıtılmış lavaş ekmekleri, süzme yoğurt ve limon dilimleriyle hemen servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Tavayı mutlaka çok iyi kızdırın ki etler haşlanmadan doğrudan mühürlensin.',
      'Sebzelerin çıtırlığını korumak için etten ayrı soteleyip en son birleştirmek en doğru tekniktir.'
    ],
    tags: ['Meksika', 'Et Yemeği', 'Pratik'],
    imageUrl: '/recipes/m-100.jpg'
  }
];
