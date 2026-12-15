import { Recipe } from '../types/recipe';

export const APPETIZERS_50: Recipe[] = [
  {
    id: 'a-1',
    title: 'Haydari',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Koyu kıvamlı susuz süzme yoğurt, ezilmiş beyaz peynir, tereyağında yakılmış kuru nane ve sarımsağın enfes uyumuyla hazırlanan meyhane sofralarının baş tacı. Sıcak pide ve ızgara etlerin yanında ferahlatıcı ve iştah açıcı bir eşlikçidir.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 2,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 145, protein: 8, carbs: 6, fat: 10, fiber: 0.5 },
    ingredients: [
      { name: 'Susuz Süzme Yoğurt', amount: '500g (koyu kıvamlı)' },
      { name: 'Tam Yağlı Sert Beyaz Peynir', amount: '100g' },
      { name: 'Tereyağı', amount: '1 yemek kaşığı' },
      { name: 'Sızma Zeytinyağı', amount: '2 yemek kaşığı' },
      { name: 'Kuru Nane', amount: '1.5 tatlı kaşığı' },
      { name: 'Sarımsak', amount: '2 diş (ezilmiş)' },
      { name: 'Taze Dereotu', amount: '4 dal (ince kıyılmış)' },
      { name: 'Tuz & Ceviz İçi', amount: 'Yarım çay kaşığı tuz, 2 yk kırılmış ceviz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Küçük bir sos tavasında tereyağını ve 1 yemek kaşığı zeytinyağını eritin. Yağ kızdığında kuru naneyi ekleyip kokusu çıkana kadar yaklaşık 30-45 saniye yakmadan soteleyin ve tamamen soğuması için kenara alın.', timerMinutes: 2 },
      { stepNumber: 2, text: 'Derin bir karıştırma kasesine tam yağlı beyaz peyniri alıp çatalla pürüzsüz macun kıvamına gelene kadar iyice ezin.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Ezilmiş peynirin üzerine süzme yoğurdu, ezilmiş sarımsağı, ince kıyılmış dereotunu ve az miktarda tuzu ilave edip tahta kaşıkla homojen bir krema olana kadar çırpın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Oda sıcaklığına gelen naneli tereyağını yoğurtlu karışıma dökün ve nanenin aroması her yere geçecek şekilde nazikçe karıştırın.', timerMinutes: 2 },
      { stepNumber: 5, text: 'Haydariyi yayvan bir meze tabağına kaşığın tersiyle spiral şekil vererek yayın. Üzerine kalan sızma zeytinyağını gezdirip kırılmış cevizle süsleyerek soğuk servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Geleneksel katı kıvam için süzme yoğurdun suyunu temiz bir tülbentle 1 saat daha süzdürebilirsiniz.',
      'Naneli yağı sıcakken yoğurda eklerseniz yoğurt kesilir; mutlaka ılımasını bekleyin.',
      'Beyaz peyniriniz çok tuzluysa tarife ekstra tuz eklemeden önce tadına bakın.'
    ],
    tags: ['Soğuk Meze', 'Yoğurtlu', 'Meyhane Klasiği'],
    imageUrl: '/recipes/a-1.jpg'
  },
  {
    id: 'a-2',
    title: 'Şakşuka',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Akdeniz Mutfağı',
    description: 'Altın rengi kızartılmış küp patlıcan, kabak ve biberlerin, sirke ve sarımsakla tatlandırılmış yoğun domates sosuyla buluştuğu rengarenk Akdeniz mezesi. Dinlendikçe sosunu içine çeken sebzelerle soğuk veya ılık olarak ekmeğe banılarak yenir.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 165, protein: 3, carbs: 14, fat: 11, fiber: 4 },
    ingredients: [
      { name: 'Kemer Patlıcan', amount: '2 adet (orta boy)' },
      { name: 'Yeşil Kabak', amount: '1 adet' },
      { name: 'Yeşil Sivri Biber', amount: '2 adet' },
      { name: 'Kırmızı Kapya Biber', amount: '1 adet' },
      { name: 'Olgun Domates', amount: '4 adet (kabuksuz rendelenmiş)' },
      { name: 'Sarımsak', amount: '4 diş (ince doğranmış)' },
      { name: 'Domates Salçası', amount: '1 tatlı kaşığı' },
      { name: 'Elma Sirkesi & Toz Şeker', amount: '1 tatlı kaşığı sirke, yarım çay kaşığı şeker' },
      { name: 'Zeytinyağı & Kızartma Yağı', amount: '3 yk sosa zeytinyağı, kızartmak için sıvı yağ' },
      { name: 'Tuz & Taze Maydanoz', amount: '1 çk tuz, 4 dal kıyılmış maydanoz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Patlıcanları alacalı soyup küp doğrayın ve 15 dakika tuzlu suda bekletin. Kabak ve biberleri de patlıcanlarla aynı ebatta küp küp doğrayın.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Patlıcanları süzüp kağıt havluyla iyice kurulayın. Kızgın yağda sırasıyla patlıcanları, kabakları ve biberleri altın rengi alana kadar kızartıp havlu kağıt serili tabağa çıkarın.', timerMinutes: 12 },
      { stepNumber: 3, text: 'Ayrı bir tavada 3 yemek kaşığı zeytinyağını ısıtıp sarımsakları yakmadan 1 dakika soteleyin. Domates salçasını ekleyip kokusu çıkana kadar çevirin.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Rendelenmiş domatesleri, tuzu ve şekeri tavaya ilave edin. Orta ateşte domatesler suyunu çekip koyu ve parlak bir sos kıvamına gelene kadar 10 dakika kaynatın.', timerMinutes: 10 },
      { stepNumber: 5, text: 'Sosu ocaktan almadan hemen önce elma sirkesini ekleyip 1 dakika daha fokurdatın. Kızarmış sebzeleri servis tabağına yayın ve sıcak domates sosunu üzerine gezdirip maydanozla süsleyin.', timerMinutes: 2 }
    ],
    tips: [
      'Sosa eklenen 1 tatlı kaşığı sirke hem meyhane usulü parlaklık hem de dengeli bir mayhoşluk verir.',
      'Patlıcanları yağda kızartmak yerine 200°C fırında az yağla közleyerek daha hafif bir şakşuka elde edebilirsiniz.',
      'Buzdolabında 2-3 saat dinlendirildiğinde sos sebzelere çok daha iyi işler.'
    ],
    tags: ['Soğuk Meze', 'Vegan', 'Zeytinyağlı'],
    imageUrl: '/recipes/a-2.jpg'
  },
  {
    id: 'a-3',
    title: 'Humus',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Antakya Mutfağı',
    description: 'Kabukları tek tek ayıklanmış haşlanmış nohutların çifte kavrulmuş halis tahin, limon suyu ve sarımsakla ipeksi bir püreye dönüştüğü Antakya klasiği. Toprak güveçte ısıtılıp üzerine cızırdayan tereyağlı pul biber dökülerek servis edilir.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 8,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 235, protein: 9, carbs: 22, fat: 13, fiber: 6 },
    ingredients: [
      { name: 'Haşlanmış Nohut', amount: '2 su bardağı (yumuşak haşlanmış)' },
      { name: 'Halis Tahin', amount: '4 yemek kaşığı' },
      { name: 'Taze Limon Suyu', amount: '1 adet büyük limonun suyu' },
      { name: 'Sarımsak', amount: '2 diş (ezilmiş)' },
      { name: 'Kimyon', amount: '1.5 çay kaşığı' },
      { name: 'Buzlu Soğuk Su', amount: '3-4 yemek kaşığı (kıvam açmak için)' },
      { name: 'Köy Tereyağı', amount: '2 yemek kaşığı (üzerine)' },
      { name: 'Tatlı Kırmızı Pul Biber & Sumak', amount: '1 tatlı kaşığı pul biber, 1 çk sumak' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yumuşacık haşlanmış nohutların dış zar kabuklarını elinizle ovalayarak çıkarın. Bu işlem humusun pürüzsüz ve kadife gibi olmasını sağlar.', timerMinutes: 8 },
      { stepNumber: 2, text: 'Mutfak robotuna tahini, taze limon suyunu ve sarımsağı alıp 1 dakika çırpın; tahin limonla birleşip beyaz kremamsı bir doku alacaktır.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Kabuksuz nohutları, kimyonu ve tuzu robota ekleyin. Çekerken azar azar buzlu suyu ekleyerek ipeksi, parlak ve akışkan bir püre elde edene kadar 4 dakika çalıştırın.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Hazırladığınız humusu toprak güveç kabına yayın ve 180°C fırında ya da kısık ocakta kenarları ısınana kadar 5 dakika ısıtın.', timerMinutes: 5 },
      { stepNumber: 5, text: 'Küçük tavada tereyağını köpürtüp pul biberi ekleyin. Sıcak humusun ortasına kaşıkla hafif çukur açıp cızırdayan yağı dökün, sumak ve bütün nohut taneleriyle süsleyerek sıcak sunun.', timerMinutes: 3 }
    ],
    tips: [
      'Nohutları haşlarken suyuna yarım çay kaşığı karbonat eklerseniz hem daha çabuk dağılır hem de kabukları kendiliğinden ayrılır.',
      'Robota eklenen 3 kaşık buzlu su humusun rengini açar ve köpük gibi hafif olmasını sağlar.',
      'Antakya usulü için üzerine isteğe göre kavrulmuş çam fıstığı da serpebilirsiniz.'
    ],
    tags: ['Sıcak Meze', 'Antakya', 'Protein Zengini'],
    imageUrl: '/recipes/a-3.jpg'
  },
  {
    id: 'a-4',
    title: 'Atom',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege Mutfağı',
    description: 'Buz gibi süzme yoğurt yatağı üzerinde tereyağında çıtırdatılmış acı kuru Arnavut biberleri ve cevizlerin cızırtılı kontrastıyla öne çıkan meşhur Ege mezesi. Sıcak acı yağ ve soğuk yoğun yoğurdun damakta bıraktığı denge bağımlılık yaratır.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 5,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 175, protein: 7, carbs: 6, fat: 14, fiber: 1 },
    ingredients: [
      { name: 'Susuz Süzme Yoğurt', amount: '450g (soğuk)' },
      { name: 'Kuru Acı Arnavut Biberi', amount: '7-8 adet (iri doğranmış)' },
      { name: 'Köy Tereyağı', amount: '2 yemek kaşığı' },
      { name: 'Sızma Zeytinyağı', amount: '1.5 yemek kaşığı' },
      { name: 'Ceviz İçi', amount: '1/3 su bardağı (iri kırılmış)' },
      { name: 'Sarımsak', amount: '2 diş (rendelenmiş)' },
      { name: 'Toz Kırmızı Biber & Tuz', amount: 'Yarım çay kaşığı toz biber, yarım çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kuru Arnavut biberlerinin saplarını koparıp çekirdeklerinin yarısını dökün ve makasla iri halkalar halinde kesin.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Soğuk süzme yoğurdu rendelenmiş sarımsak ve tuzla pürüzsüz olana dek çırpın, geniş bir meze tabağına kaşığın arkasıyla dalgalı biçimde yayın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Küçük tavada tereyağı ve zeytinyağını orta-kısık ateşte eritin. Yağ köpürmeye başlayınca doğranmış kuru biberleri ve cevizleri ekleyin.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Biberler yanıp kararmadan, yağ parlak kırmızı rengini alana kadar 1.5-2 dakika sürekli çevirerek çıtırdatın; ocaktan alırken toz kırmızı biberi serpin.', timerMinutes: 2 },
      { stepNumber: 5, text: 'Kızgın biberli ve cevizli tereyağını yoğurdun ortasına cızırdayarak dökün ve sıcaklığı soğumadan hemen servis edin.', timerMinutes: 1 }
    ],
    tips: [
      'Arnavut biberleri çok hızlı yanar ve acılaşır; yağı mutlaka orta-kısık ateşte tutun.',
      'Daha yoğun acı sevenler biber çekirdeklerini içinde bırakabilir, hafif acı isteyenler çekirdekleri ayıklayabilir.',
      'Yoğurdun buzdolabından yeni çıkmış olması sıcak yağla tezat oluşturup lezzeti ikiye katlar.'
    ],
    tags: ['Acılı', 'Yoğurtlu', 'Ege Klasiği'],
    imageUrl: '/recipes/a-4.jpg'
  },
  {
    id: 'a-5',
    title: 'Fava',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege Mutfağı',
    description: 'Kuru iç baklanın kuru soğan, kesme şeker ve sızma zeytinyağıyla ağır ağır pişirilip kalıpta dinlendirildiği klasik Ege zeytinyağlısı. Dilimlenip üzerine bol taze dereotu, kırmızı soğan halkaları ve limon gezdirilerek servis edilir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 35,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 180, protein: 9, carbs: 24, fat: 6, fiber: 7 },
    ingredients: [
      { name: 'Kuru İç Bakla', amount: '2 su bardağı (yıkanmış)' },
      { name: 'Kuru Soğan', amount: '1 adet büyük (iri doğranmış)' },
      { name: 'Sızma Zeytinyağı', amount: '1/2 su bardağı (100ml)' },
      { name: 'Sıcak Su', amount: '4 su bardağı (800ml)' },
      { name: 'Toz Şeker', amount: '1.5 tatlı kaşığı' },
      { name: 'Tuz', amount: '1 tatlı kaşığı' },
      { name: 'Taze Dereotu', amount: '1/2 demet (ince kıyılmış)' },
      { name: 'Kırmızı Soğan & Limon', amount: '1 küçük piyazlık soğan, yarım limon suyu' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yıkanmış kuru iç baklayı, iri doğranmış kuru soğanı, tuzu, şekeri ve 2 yemek kaşığı zeytinyağını derin bir tencereye alın. Üzerine sıcak suyu ekleyip orta ateşte kaynatın.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Kaynamaya başlayınca üzerinde biriken beyaz köpüğü kevgirle alın. Kapağı yarım aralık bırakarak kısık ateşte baklalar tamamen yumuşayıp dağılana dek yaklaşık 30 dakika pişirin.', timerMinutes: 30 },
      { stepNumber: 3, text: 'Baklalar suyunu çekip koyu lapa kıvamına gelince tencereyi ocaktan alın. Kalan sızma zeytinyağını ve kıyılmış dereotunun yarısını ekleyip el blenderıyla ipeksi bir püre olana kadar 3 dakika çekin.', timerMinutes: 4 },
      { stepNumber: 4, text: 'İçi soğuk suyla çalkalanmış kare bir borcama fava püresini döküp üzerini spatulayla düzeltin. Oda sıcaklığına geldikten sonra buzdolabında en az 3 saat tamamen sertleşene kadar dinlendirin.', timerMinutes: 60 },
      { stepNumber: 5, text: 'Donan favayı baklava dilimi veya kareler halinde kesin. Servis tabağına alıp üzerine sızma zeytinyağı, limon suyu, kalan dereotu ve kırmızı soğan halkaları yerleştirin.', timerMinutes: 5 }
    ],
    tips: [
      'Kuru iç baklayı akşamdan ıslatmanıza gerek yoktur, ancak 1 saat ılık suda bekletmek pişme süresini kısaltır.',
      'Blenderdan çekerken çok koyuysa 2-3 kaşık sıcak su ekleyebilirsiniz; soğudukça oldukça sertleşecektir.',
      'Kaliteli soğuk sıkım Ege zeytinyağı favanın gerçek aromasını ortaya çıkarır.'
    ],
    tags: ['Ege', 'Zeytinyağlı', 'Vegan'],
    imageUrl: '/recipes/a-5.jpg'
  },
  {
    id: 'a-6',
    title: 'Muhammara',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Gaziantep Mutfağı',
    description: 'Gaziantep mutfağının güneşte kurutulmuş tatlı ve acı biber salçalarının, iri çekilmiş ceviz içi, ekmek kırıntısı, hakiki nar ekşisi ve kimyonla buluştuğu yoğun lezzetli meze. Hem kahvaltıda hem de kebap sofralarında ekmeğe sürülerek tüketilir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 0,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 210, protein: 5, carbs: 14, fat: 16, fiber: 3 },
    ingredients: [
      { name: 'Tatlı Biber Salçası', amount: '3 yemek kaşığı (Gaziantep usulü)' },
      { name: 'Acı Biber Salçası', amount: '1 yemek kaşığı' },
      { name: 'Domates Salçası', amount: '1 yemek kaşığı' },
      { name: 'Ceviz İçi', amount: '1.5 su bardağı (iri çekilmiş)' },
      { name: 'Bayat Ekmek İçi veya Galeta Unu', amount: '1/2 su bardağı' },
      { name: 'Hakiki Nar Ekşisi', amount: '2.5 yemek kaşığı' },
      { name: 'Sızma Zeytinyağı', amount: '1/2 çay bardağı' },
      { name: 'Sarımsak, Kimyon & Kişniş', amount: '2 diş sarımsak, 1 tatlı kaşığı kimyon, yarım çk kişniş' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Sarımsakları bir tutam tuzla havanda dövün. Geniş bir kasede tatlı biber, acı biber ve domates salçalarını ezilmiş sarımsak, kimyon ve toz kişnişle birlikte karıştırın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Karışıma hakiki nar ekşisini ve sızma zeytinyağının üçte ikisini azar azar ekleyip salça parlak ve sürülebilir bir kıvam alana kadar çırpın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Ekmek kırıntısını veya galeta ununu ilave edip harcın fazla nemini dengeleyin.', timerMinutes: 2 },
      { stepNumber: 4, text: 'İri kırılmış ceviz içlerinin büyük kısmını karışıma katıp çatalla ezerek tüm malzemeyi bütünleştirin; kıvam çok katıysa 1-2 yemek kaşığı zeytinyağı ekleyin.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Servis tabağına yayıp kaşığın sırtıyla oluklar açın, kalan zeytinyağını gezdirip bütün ceviz parçalarıyla süsleyerek servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Cevizleri un haline getirmeyin; dişe gelecek irilikte bırakmak muhammara dokusunun sırrıdır.',
      'Ekşi dengesi için mutlaka şeker ilavesiz gerçek Antep nar ekşisi tercih edin.',
      'Kapaklı cam kavanozda buzdolabında 1 haftaya kadar tazeliğini korur.'
    ],
    tags: ['Gaziantep', 'Cevizli', 'Kahvaltılık'],
    imageUrl: '/recipes/a-6.jpg'
  },
  {
    id: 'a-7',
    title: 'Babagannuş',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Hatay / Antakya',
    description: 'Odun ateşinde is kokusu sinene dek közlenmiş bostan patlıcanı ve kapya biberlerin, ince kıyılmış domates, yeşil biber, sarımsak ve bol nar ekşisiyle harmanlandığı Hatay usulü tahinsiz salata meze. Ferah ve dumanlı aromasıyla ızgara yemeklerin vazgeçilmezidir.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 120, protein: 3, carbs: 12, fat: 7, fiber: 5 },
    ingredients: [
      { name: 'Bostan Patlıcanı', amount: '3 adet iri boy' },
      { name: 'Kırmızı Kapya Biber', amount: '2 adet' },
      { name: 'Olgun Domates', amount: '1 adet (kabuksuz minik küp)' },
      { name: 'Yeşil Sivri Biber', amount: '2 adet (çok ince kıyılmış)' },
      { name: 'Sarımsak', amount: '3 diş (ezilmiş)' },
      { name: 'Hakiki Nar Ekşisi', amount: '2.5 yemek kaşığı' },
      { name: 'Sızma Zeytinyağı', amount: '3 yemek kaşığı' },
      { name: 'Taze Maydanoz & Nar Taneleri', amount: '5 dal maydanoz, 2 yk nar tanesi' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Patlıcanları ve kapya biberleri birkaç yerinden bıçakla delip ocak alevinde veya 230°C ızgara ayarlı fırında kabukları yanıp içleri yumuşayana kadar közleyin.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Közlenen sebzeleri sıcakken bir poşete koyup 10 dakika terletin, ardından kabuklarını ve biberlerin çekirdeklerini temizleyip süzgeçte fazla kara suyunu akıtın.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Köz patlıcan ve kapya biberleri kesme tahtasında bıçakla ezmeden incecik doğrayıp geniş bir karıştırma kasesine alın.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Üzerine minik küp doğranmış domatesi, ince kıyılmış yeşil biberi, ezilmiş sarımsağı, tuzu, nar ekşisini ve zeytinyağını ilave edip nazikçe harmanlayın.', timerMinutes: 4 },
      { stepNumber: 5, text: 'Meze tabağına alıp ince kıyılmış maydanoz ve taze nar taneleriyle süsleyerek oda sıcaklığında servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Hatay usulü gerçek babagannuş tahinli değil domatesli ve nar ekşili yapılır; tahinli versiyonu Mütebbel olarak bilinir.',
      'Patlıcanların acı suyunun çıkmaması için közledikten sonra süzgeçte 5 dakika bekletin.',
      'İs kokusunu artırmak için patlıcanları mutlaka doğrudan ateş üzerinde közleyin.'
    ],
    tags: ['Köz Patlıcan', 'Hatay', 'Hafif & Vegan'],
    imageUrl: '/recipes/a-7.jpg'
  },
  {
    id: 'a-8',
    title: 'Deniz Börülcesi',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege Mutfağı',
    description: 'Zümrüt yeşili rengini koruyacak şekilde haşlanıp buzlu suda şoklanan ve kılçıklarından tek tek sıyrılan Ege usulü deniz börülcesi. Bol sarımsaklı sızma zeytinyağı ve taze limon suyu sosuyla balık sofralarının değişmez eşlikçisidir.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 12,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 95, protein: 3, carbs: 6, fat: 7, fiber: 3 },
    ingredients: [
      { name: 'Taze Deniz Börülcesi', amount: '2 demet (kalın sapları kesilmiş)' },
      { name: 'Sarımsak', amount: '4 diş (havanda dövülmüş)' },
      { name: 'Sızma Zeytinyağı', amount: '4 yemek kaşığı' },
      { name: 'Taze Limon Suyu', amount: '1 adet sulu limon' },
      { name: 'Kırmızı Pul Biber', amount: '1/2 çay kaşığı (isteğe bağlı)' },
      { name: 'Buzlu Soğuk Su', amount: '1 büyük kase (şoklama için)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Deniz börülcelerini bol soğuk suda kumundan arınana dek birkaç kez yıkayın ve diplerindeki sert odunsu kısımları kesin.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Büyük bir tencerede tuzsuz suyu kaynatın. Börülceleri kaynar suya atıp sapları yumuşayana ancak diriliğini kaybetmeyene kadar tam 10-12 dakika haşlayın.', timerMinutes: 12 },
      { stepNumber: 3, text: 'Haşlanan börülceleri kevgirle doğrudan buzlu su dolu kaseye aktarıp 3 dakika şoklayın; bu işlem zümrüt yeşili rengini sabitler.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Börülcelerin ucundan tutarak parmaklarınızla aşağı doğru sıyırın ve içindeki sert kılçık dallarını tek tek ayıklayın.', timerMinutes: 12 },
      { stepNumber: 5, text: 'Küçük bir kavanozda dövülmüş sarımsak, sızma zeytinyağı ve taze limon suyunu iyice çalkalayıp börülcelerin üzerine dökün. Doğal olarak tuzlu olduğu için ekstra tuz eklemeden servis edin.', timerMinutes: 3 }
    ],
    tips: [
      'Deniz börülcesi deniz suyuyla beslendiği için haşlama suyuna ve sosuna asla tuz eklemeyin.',
      'Eğer tadı beklediğinizden tuzluysa haşladıktan sonra 10 dakika içme suyunda bekletebilirsiniz.',
      'Kılçıklarının kolay sıyrılması için ne az ne çok, tam 11-12 dakika haşlamak önemlidir.'
    ],
    tags: ['Ege', 'Deniz Mezesi', 'Sağlıklı'],
    imageUrl: '/recipes/a-8.jpg'
  },
  {
    id: 'a-9',
    title: 'Girit Ezmesi',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Girit / Ege Mutfağı',
    description: 'Ezine beyaz peyniri ve tatlı lor peynirinin taze fesleğen, sarımsak, ceviz, yeşil Antep fıstığı ve halis sızma zeytinyağıyla harmanlandığı aromatik Ege ezmesi. Kıvamı ve fıstık çıtırtısıyla kızarmış ekşi maya ekmek dilimleri üzerinde şölen yaşatır.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 220, protein: 11, carbs: 5, fat: 18, fiber: 1.5 },
    ingredients: [
      { name: 'Ezine Sert Beyaz Peynir', amount: '200g' },
      { name: 'Tatlı Lor Peyniri', amount: '100g' },
      { name: 'Yeşil Antep Fıstığı İçi', amount: '1 çay bardağı (iri dövülmüş)' },
      { name: 'Ceviz İçi', amount: '2 yemek kaşığı (kırılmış)' },
      { name: 'Taze Fesleğen', amount: '8 yaprak (ince kıyılmış)' },
      { name: 'Kuru Kekik veya Dağ Zahteri', amount: '1 tatlı kaşığı' },
      { name: 'Sarımsak', amount: '1 diş (rendelenmiş)' },
      { name: 'Sızma Zeytinyağı', amount: '4 yemek kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Ezine beyaz peynirini ve tatlı loru geniş bir kaseye alıp çatalla tamamen pürüzsüz olana kadar ezin.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Karışıma sızma zeytinyağını, rendelenmiş sarımsağı, kuru kekiği ve ince kıyılmış taze fesleğen yapraklarını ekleyip krema kıvamına gelene kadar karıştırın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'İri dövülmüş yeşil Antep fıstığının ve cevizin büyük kısmını peynirli harca katıp homojen dağıtın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Dondurma kaşığıyla toplar çıkararak ya da yayvan tabağa ortasını hafif çukur açarak yerleştirin. Üzerine sızma zeytinyağı ve kalan fıstıkları serpip soğuk servis edin.', timerMinutes: 3 }
    ],
    tips: [
      'Fesleğen yapraklarını bıçakla doğramak yerine elinizle koparırsanız kararmaz ve kokusu daha taze kalır.',
      'Peynir karışımını 30 dakika buzdolabında dinlendirirseniz aromalar çok daha iyi bütünleşir.',
      'Üzerine birkaç damla limon kabuğu rendesi eklerseniz ferah bir Akdeniz dokunuşu elde edersiniz.'
    ],
    tags: ['Girit', 'Peynirli', 'Fıstıklı'],
    imageUrl: '/recipes/a-9.jpg'
  },
  {
    id: 'a-10',
    title: 'Cevizli Biber',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Antakya Mutfağı',
    description: 'Güneşte kurutulmuş Antakya acı biberlerinin ıslatılmış ekmek içi, bol ceviz, kimyon ve halis zeytinyağıyla harmanlandığı yöresel meze. Hem kahvaltılarda sıcak lavaşla hem de akşam mezesi olarak sofraların yıldızıdır.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 195, protein: 4, carbs: 16, fat: 14, fiber: 3 },
    ingredients: [
      { name: 'Kuru Kırmızı Biber', amount: '4 adet (ılık suda yumuşatılmış)' },
      { name: 'Tatlı Biber Salçası', amount: '2 yemek kaşığı' },
      { name: 'Ceviz İçi', amount: '1 su bardağı (iri çekilmiş)' },
      { name: 'Bayat Ekmek İçi', amount: '1 dilim (ıslatılıp sıkılmış)' },
      { name: 'Sarımsak', amount: '2 diş' },
      { name: 'Kimyon & Çörek Otu', amount: '1 çk kimyon, 1 çk çörek otu' },
      { name: 'Sızma Zeytinyağı', amount: '4 yemek kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kuru biberleri ılık suda 10 dakika bekletip yumuşatın, sap ve çekirdeklerini temizleyip sarımsakla birlikte havanda dövün.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Suda ıslatılıp suyu sıkılmış bayat ekmek içini, biber salçasını ve kimyonu derin bir kaseye alıp ezilmiş biberlerle yoğurun.', timerMinutes: 4 },
      { stepNumber: 3, text: 'İri çekilmiş cevizi ve zeytinyağının yarısını ekleyip macun kıvamında pütürlü bir ezme elde edin.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Servis tabağına yayıp çatalla şekil verin, üzerine kalan sızma zeytinyağını gezdirip çörek otu serperek servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Antakya usulü gerçek lezzet için tandır veya somun ekmeğinin içi tercih edilmelidir.',
      'İsteğe göre içine yarım çay kaşığı toz kişniş ve rezene eklerseniz otantik baharat kokusunu yakalarsınız.',
      'Acı seviyesini kuru biberlerin çekirdeklerini azaltarak kontrol edebilirsiniz.'
    ],
    tags: ['Antakya', 'Acılı', 'Cevizli'],
    imageUrl: '/recipes/a-10.jpg'
  },
  {
    id: 'a-11',
    title: 'Semizotu Salatası',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Kütür kütür taze semizotu yapraklarının sarımsaklı susuz süzme yoğurt, ceviz ve kırmızı pul biberli zeytinyağıyla buluştuğu en ferah meze. Omega-3 deposu yapraklarıyla yaz sofralarının hafifletici kurtarıcısıdır.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 110, protein: 5, carbs: 7, fat: 7, fiber: 2 },
    ingredients: [
      { name: 'Taze Semizotu', amount: '1 büyük demet (yaprakları ayıklanmış)' },
      { name: 'Susuz Süzme Yoğurt', amount: '1.5 su bardağı' },
      { name: 'Sarımsak', amount: '2 diş (ezilmiş)' },
      { name: 'Ceviz İçi', amount: '1/3 su bardağı (iri kırılmış)' },
      { name: 'Sızma Zeytinyağı', amount: '2 yemek kaşığı' },
      { name: 'Pul Biber & Tuz', amount: 'Yarım çay kaşığı pul biber, yarım çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Semizotunun kalın gövde saplarını ayırıp körpe yaprak ve ince dallarını sirkeli suda 5 dakika bekletin, bol suyla yıkayıp salata kurutucusunda tamamen kurulayın.', timerMinutes: 7 },
      { stepNumber: 2, text: 'Geniş bir kasede süzme yoğurdu ezilmiş sarımsak ve tuzla pürüzsüz olana kadar çırpın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Tamamen kuru semizotu yapraklarını yoğurda ekleyip yaprakları ezmeden alttan üste doğru nazikçe harmanlayın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Servis tabağına alıp üzerine sızma zeytinyağı gezdirin, kırılmış ceviz ve kırmızı pul biber serperek bekletmeden servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Semizotu yaprakları ıslak kalırsa yoğurdu hemen sular; kurutma aşamasını mutlaka özenle yapın.',
      'Servis edeceğiniz ana kadar yoğurtla karıştırmazsanız yapraklar diri ve çıtır kalır.',
      'İçine 2-3 adet taze çilek veya nar tanesi ekleyerek modern bir dokunuş katabilirsiniz.'
    ],
    tags: ['Yoğurtlu', 'Omega 3', 'Ferah'],
    imageUrl: '/recipes/a-11.jpg'
  },
  {
    id: 'a-12',
    title: 'Çerkez Tavuğu',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Kafkas / Türk Mutfağı',
    description: 'Haşlanmış tavuk göğsünün bol ceviz içi, tavuk suyunda ıslatılmış ekmek içi ve sarımsakla harmanlanıp üzerine ceviz yağıyla kızdırılmış toz kırmızı biber gezdirilen asil meze. Dolgun dokusuyla davet masalarının baş köşesinde yer alır.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 20,
    servings: 6,
    difficulty: 'Orta',
    nutrition: { calories: 260, protein: 21, carbs: 12, fat: 16, fiber: 2 },
    ingredients: [
      { name: 'Tavuk Göğsü (veya Kalça)', amount: '450g (kemiksiz)' },
      { name: 'Ceviz İçi', amount: '1.5 su bardağı' },
      { name: 'Bayat Ekmek İçi', amount: '3 dilim (kabuksuz)' },
      { name: 'Sıcak Tavuk Suyu', amount: '1 su bardağı (haşlama suyundan)' },
      { name: 'Sarımsak', amount: '3 diş (ezilmiş)' },
      { name: 'Kişniş & Karabiber', amount: '1/2 çay kaşığı kişniş, yarım çk karabiber' },
      { name: 'Tereyağı & Zeytinyağı', amount: '1 yk tereyağı, 2 yk zeytinyağı' },
      { name: 'Tatlı Toz Kırmızı Biber', amount: '1.5 çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tavuk etini 1 küçük soğan ve tuz eklediğiniz suda iyice yumuşayana dek yaklaşık 20 dakika haşlayın. Etleri sudan alıp soğutun, suyunu süzüp kenara ayırın.', timerMinutes: 20 },
      { stepNumber: 2, text: 'Soğuyan tavuk etini tel tel incecik didikleyin; etin dokusunu korumak için bıçak veya robot yerine elinizle didikleyin.', timerMinutes: 8 },
      { stepNumber: 3, text: 'Ceviz içini, ufalanmış ekmek içini, sarımsağı, kişnişi, karabiberi ve tuzu mutfak robotuna alıp ılık tavuk suyunu azar azar ekleyerek krema kıvamında macun olana dek çekin.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Hazırladığınız cevizli ekmek sosunu didiklenmiş tavuk etleriyle derin bir kapta iyice karıştırıp kıvamını kalan tavuk suyuyla ayarlayın.', timerMinutes: 4 },
      { stepNumber: 5, text: 'Mezeyi servis tabağına yayın. Küçük tavada tereyağı ve zeytinyağını ısıtıp toz kırmızı biberi yakmadan kızdırın; üzerine gezdirip bütün cevizlerle süsleyin.', timerMinutes: 3 }
    ],
    tips: [
      'Geleneksel lezzeti artırmak için sadece tavuk göğsü değil, yarı yarıya tavuk but eti de kullanabilirsiniz.',
      'Tavuğu robottan geçirirseniz hamur gibi olur; mutlaka elle lif lif didiklenmelidir.',
      'Üzerine döktüğünüz kırmızı biberli yağı cevizlerin yağıyla sıkarak hazırlamak orijinal Kafkas tekniğidir.'
    ],
    tags: ['Tavuklu', 'Cevizli', 'Klasik Meze'],
    imageUrl: '/recipes/a-12.jpg'
  },
  {
    id: 'a-13',
    title: 'Mercimek Köftesi',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Gaziantep / Anadolu Mutfağı',
    description: 'Kırmızı mercimek ve ince köftelik bulgurun kavrulmuş soğanlı salçalı sos, bol taze soğan, maydanoz ve kimyonla yoğrularak sıkım yapıldığı altın günlerinin ve meze sofralarının yıldızı. Kıvırcık marul yaprağı ve taze sıkılmış limonla tüketilir.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 20,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 195, protein: 9, carbs: 32, fat: 4, fiber: 7 },
    ingredients: [
      { name: 'Kırmızı Mercimek', amount: '1 su bardağı (yıkanmış)' },
      { name: 'İnce Köftelik Bulgur', amount: '1.5 su bardağı' },
      { name: 'Kuru Soğan', amount: '2 adet orta boy (ince yemeklik)' },
      { name: 'Domates & Biber Salçası', amount: '1.5 yk domates, 1.5 yk biber salçası' },
      { name: 'Zeytinyağı', amount: '1/2 çay bardağı' },
      { name: 'Taze Soğan', amount: '6-7 sap (ince doğranmış)' },
      { name: 'Taze Maydanoz', amount: '1/2 demet (ince kıyılmış)' },
      { name: 'Kimyon, Pul Biber & Karabiber', amount: '1.5 çk kimyon, 1 çk pul biber, yarım çk karabiber' },
      { name: 'Marul & Limon', amount: 'Servis için taze yapraklar ve limon dilimleri' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yıkanmış kırmızı mercimeği 3 su bardağı su ile tencereye alıp mercimekler tamamen dağılıp suyunu hafifçe çekene kadar 15 dakika haşlayın.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Ocaktan almaya yakın tenceredeki sıcak mercimeğin üzerine ince bulguru ekleyip karıştırın, kapağını sıkıca kapatıp bulgurun şişmesi için 20 dakika demlenmeye bırakın.', timerMinutes: 20 },
      { stepNumber: 3, text: 'Geniş bir tavada zeytinyağını ısıtıp ince doğranmış kuru soğanları altın sarısı olana dek 6 dakika kavurun. Ardından domates ve biber salçalarını ekleyip kokusu çıkana kadar 3 dakika daha kavurun.', timerMinutes: 9 },
      { stepNumber: 4, text: 'Demlenen ılık mercimek-bulgur karışımını geniş bir yoğurma kabına alın. Salçalı soğanı, tuzu, kimyonu, pul biberi ve karabiberi ekleyip pürüzsüz bir macun olana kadar 5 dakika yoğurun.', timerMinutes: 5 },
      { stepNumber: 5, text: 'Harcın içine ince kıyılmış taze soğan ve maydanozu katıp yeşillikleri ezmeden tekrar yoğurun. Avucunuzla sıkarak şekil verip marul yaprakları üzerine dizin ve limonla servis edin.', timerMinutes: 6 }
    ],
    tips: [
      'Mercimek haşlandığında içinde hafif sulu bir lapa kalmalı ki bulgur tüm suyu çekip yumuşacık şişsin.',
      'Salçalı soğanı sıcakken ekleyip yoğurursanız renk çok daha homojen dağılır; yeşillikleri ise mutlaka harç ılındıktan sonra ekleyin.',
      'Kimyon mercimek köftesinin hem imza aromasını verir hem de hazmını kolaylaştırır.'
    ],
    tags: ['Vegan', 'Anadolu', 'Klasik Meze'],
    imageUrl: '/recipes/a-13.jpg'
  },
  {
    id: 'a-14',
    title: 'Zahter Salatası',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Hatay Mutfağı',
    description: 'Dağlardan toplanan taze zahter kekiğinin taze soğan, maydanoz, domates, kırma yeşil zeytin ve yoğun Antakya nar ekşisiyle harmanlandığı şifa dolu salata. Ferah ve keskin aromasıyla et yemeklerinin yanına mükemmel bir denge getirir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 140, protein: 3, carbs: 9, fat: 11, fiber: 4 },
    ingredients: [
      { name: 'Taze veya Salamura Dağ Zahteri', amount: '1 büyük kase (ayıklanmış)' },
      { name: 'Taze Soğan', amount: '4 sap (ince doğranmış)' },
      { name: 'Taze Maydanoz', amount: '1/2 demet (kıyılmış)' },
      { name: 'Sulu Domates', amount: '1 adet (çekirdeksiz minik küp)' },
      { name: 'Kırma Yeşil Zeytin', amount: '1/2 çay bardağı (çekirdeksiz)' },
      { name: 'Hakiki Nar Ekşisi', amount: '2 yemek kaşığı' },
      { name: 'Sızma Zeytinyağı', amount: '3 yemek kaşığı' },
      { name: 'Pul Biber & Ceviz', amount: '1 çk pul biber, 2 yk kırılmış ceviz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Salamura zahter kullanıyorsanız tuzunun gitmesi için ılık suda 10 dakika bekletip elinizle suyunu sıkın; taze zahter ise sadece yapraklarını saplarından ayıklayıp yıkayın.', timerMinutes: 8 },
      { stepNumber: 2, text: 'Taze soğanları, maydanozu ve çekirdekleri çıkarılmış domatesi küçük parçalar halinde doğrayıp geniş bir kaseye alın.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Zahteri ve iri doğranmış çekirdeksiz yeşil zeytinleri yeşilliklerle buluşturun.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Üzerine hakiki nar ekşisi, pul biber ve bol sızma zeytinyağı ekleyip harmanlayın; ceviz serpip bekletmeden servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Taze zahterin acılığı varsa bir tutam tuzla hafifçe ovup yıkamak aromasını yumuşatır.',
      'Hakiki yoğun Hatay nar ekşisi zahterin kekremsi yapraklarıyla mükemmel uyum sağlar.',
      'Kahvaltıda taze köy peyniri yanında da tüketilebilen çok yönlü bir lezzettir.'
    ],
    tags: ['Hatay', 'Zahter', 'Şifalı'],
    imageUrl: '/recipes/a-14.jpg'
  },
  {
    id: 'a-15',
    title: 'Barbunya Pilaki',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'İstanbul / Osmanlı',
    description: 'Havuç, patates, soğan ve sarımsakla ağır ağır zeytinyağında pişmiş, hafif şekerli ve bol limonlu klasik İstanbul usulü barbunya pilaki. Bir gece buzdolabında dinlendikten sonra zeytinyağının parlaklığı ve maydanozla soğuk servis edilir.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 35,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 210, protein: 9, carbs: 32, fat: 6, fiber: 9 },
    ingredients: [
      { name: 'Taze İç veya Haşlanmış Barbunya', amount: '2.5 su bardağı' },
      { name: 'Havuç', amount: '1 adet büyük (küp veya halka doğranmış)' },
      { name: 'Patates', amount: '1 adet orta boy (küp doğranmış)' },
      { name: 'Kuru Soğan', amount: '1 adet büyük (yemeklik doğranmış)' },
      { name: 'Sarımsak', amount: '4 diş (bütün veya ikiye bölünmüş)' },
      { name: 'Olgun Domates & Domates Salçası', amount: '2 adet domates rendesi, 1 tatlı kaşığı salça' },
      { name: 'Sızma Zeytinyağı', amount: '1/2 çay bardağı (50ml)' },
      { name: 'Kesme Şeker & Tuz', amount: '2 adet kesme şeker, 1 tatlı kaşığı tuz' },
      { name: 'Limon & Taze Maydanoz', amount: 'Servis için limon dilimleri ve kıyılmış maydanoz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş bir tencerede zeytinyağının yarısını ısıtıp yemeklik doğranmış soğan ve sarımsakları 4 dakika şeffaflaşana kadar kavurun.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Havuç ve patates küplerini ekleyip 3 dakika daha soteleyin, ardından salça ve rendelenmiş domatesi ilave edip 3 dakika çevirin.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Ön haşlaması yapılmış barbunyaları tencereye aktarın. Üzerini hafifçe geçecek kadar sıcak su, kesme şeker ve tuzu ekleyip karıştırın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Tencerenin kapağını kapatıp kısık ateşte barbunyalar dağılmadan lokum gibi yumuşayana ve sosu hafifçe özleşene kadar 25 dakika pişirin.', timerMinutes: 25 },
      { stepNumber: 5, text: 'Ocaktan aldıktan sonra üzerine kalan çiğ sızma zeytinyağını gezdirip kapağı kapalı halde oda sıcaklığına soğumaya bırakın. Bol kıyılmış maydanoz ve limon dilimleriyle soğuk servis edin.', timerMinutes: 10 }
    ],
    tips: [
      'Kuru barbunya kullanıyorsanız ilk siyah haşlama suyunu mutlaka süzüp dökün ki pilakinin rengi kırmızı kalsın.',
      'Pişme bittikten sonra eklenen çiğ sızma zeytinyağı yemeğe parlak meyhane cilası kazandırır.',
      'Bir gün dolapta bekletildiğinde zeytinyağlı pilakinin tadı iki kat daha oturur.'
    ],
    tags: ['Zeytinyağlı', 'Pilaki', 'İstanbul Klasiği'],
    imageUrl: '/recipes/a-15.jpg'
  },
  {
    id: 'a-16',
    title: 'Mücver',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Suyu iyice sıkılmış rendelenmiş taze kabakların beyaz peynir, taze soğan, dereotu, maydanoz ve yumurtayla harmanlanıp altın sarısı kızartıldığı çıtır lezzet. Yanında sarımsaklı süzme yoğurtla sıcak ya da ılık olarak servis edilir.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 215, protein: 9, carbs: 18, fat: 12, fiber: 2.5 },
    ingredients: [
      { name: 'Yeşil Kabak', amount: '3 adet orta boy' },
      { name: 'Yumurta', amount: '2 adet' },
      { name: 'Tam Yağlı Beyaz Peynir', amount: '100g (ufalanmış)' },
      { name: 'Buğday Unu', amount: '4 yemek kaşığı tepeleme' },
      { name: 'Taze Soğan', amount: '4 sap (ince kıyılmış)' },
      { name: 'Taze Dereotu & Maydanoz', amount: '1/2 demet dereotu, 1/4 demet maydanoz' },
      { name: 'Kabartma Tozu', amount: '1 çay kaşığı' },
      { name: 'Tuz, Karabiber & Kuru Nane', amount: '1 çk tuz, yarım çk karabiber, 1 çk nane' },
      { name: 'Sıvı Yağ & Süzme Yoğurt', amount: 'Kızartmak için sıvı yağ, yanında süzme yoğurt' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kabakları yıkayıp kabuklarını soymadan rendenin iri tarafıyla rendeleyin. Kabakların fazla suyunu ellerinizle veya temiz bir bez içinde sıkıca sıkarak süzün.', timerMinutes: 6 },
      { stepNumber: 2, text: 'Derin kasede yumurtaları çırpın. Suyu sıkılmış kabakları, ufalanmış beyaz peyniri, ince kıyılmış taze soğanı, dereotunu ve maydanozu ekleyip karıştırın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Unu, kabartma tozunu, tuzu, karabiberi ve kuru naneyi ilave ederek kek hamurundan biraz daha koyu, kaşıktan kolay düşmeyen bir harç elde edin.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Geniş bir tavada yarım santim yüksekliğinde sıvı yağı orta-yüksek ateşte kızdırın. Harçtan yemek kaşığıyla alıp tavaya aralıklı bırakın ve üzerini hafifçe yassılaştırın.', timerMinutes: 4 },
      { stepNumber: 5, text: 'Her iki yüzünü altın sarısı çıtır olana kadar 3\'er dakika kızartıp kağıt havlu üzerine çıkarın. Yanında sarımsaklı süzme yoğurtla sıcak veya ılık servis edin.', timerMinutes: 8 }
    ],
    tips: [
      'Kabakların suyunu yeterince sıkmazsanız harç cıvıklaşır ve fazla un eklemek zorunda kalırsınız; bu da mücverin sertleşmesine yol açar.',
      'Yağ yeterince kızmadan harcı tavaya koyarsanız mücver yağı içine çeker.',
      'Dilerseniz yağlı kağıt serili tepside 190°C fırında 25 dakika pişirerek fırın mücver de hazırlayabilirsiniz.'
    ],
    tags: ['Kabaklı', 'Sıcak Meze', 'Klasik'],
    imageUrl: '/recipes/a-16.jpg'
  },
  {
    id: 'a-17',
    title: 'Havuç Tarator',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Zeytinyağında tatlılaşana dek sotelenmiş rendelenmiş taze havuçların sarımsaklı susuz süzme yoğurt ve çıtır ceviz içiyle buluştuğu en sevilen yoğurtlu meze. Turuncu rengi ve kadifemsi yapısıyla her sofrayı renklendirir.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 8,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 160, protein: 6, carbs: 12, fat: 11, fiber: 3 },
    ingredients: [
      { name: 'Taze Havuç', amount: '4 adet orta boy (ince rendelenmiş)' },
      { name: 'Susuz Süzme Yoğurt', amount: '1.5 su bardağı' },
      { name: 'Sarımsak', amount: '2 diş (ezilmiş)' },
      { name: 'Ceviz İçi', amount: '1/2 su bardağı (iri kıyılmış)' },
      { name: 'Sızma Zeytinyağı', amount: '3 yemek kaşığı' },
      { name: 'Tuz & Taze Dereotu', amount: 'Yarım çay kaşığı tuz, süslemek için dereotu' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Havuçların kabuklarını soyup rendenin ince tarafıyla rendeleyin.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Geniş bir tavada 3 yemek kaşığı zeytinyağını ısıtıp rendelenmiş havuçları ekleyin. Orta ateşte havuçlar diriliğini kaybedip tatlımsı turuncu rengini yağa bırakana kadar 7-8 dakika sürekli karıştırarak soteleyin.', timerMinutes: 8 },
      { stepNumber: 3, text: 'Sotelenen havuçları ayrı bir tabağa alıp tamamen oda sıcaklığına soğumasını bekleyin.', timerMinutes: 10 },
      { stepNumber: 4, text: 'Bir kasede süzme yoğurdu ezilmiş sarımsak ve tuzla pürüzsüz olana kadar çırpın. Soğumuş havuçları ve cevizin yarısını ekleyip homojen karıştırın.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Servis tabağına yayıp kalan cevizleri, bir tutam dereotunu ve az zeytinyağı gezdirerek soğuk servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Havuçlar sıcakken yoğurtla karıştırırsanız yoğurt kesilir ve sulanır; mutlaka tamamen soğutun.',
      'İçine 1 yemek kaşığı mayonez eklerseniz lokanta usulü daha kremamsı bir kıvam elde edersiniz.',
      'Havuçları kavururken 1 çimdik tuz eklemek suyunu daha çabuk salıp yumuşamasını sağlar.'
    ],
    tags: ['Yoğurtlu', 'Havuç', 'Pratik'],
    imageUrl: '/recipes/a-17.jpg'
  },
  {
    id: 'a-18',
    title: 'Gavurdağı Salatası',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Gaziantep Mutfağı',
    description: 'Zar küçüklüğünde minik doğranmış sulu tarla domatesleri, salatalık, biber ve soğanın hakiki nar ekşisi, sumak ve bol cevizle buluştuğu Gaziantep şaheseri. Dibinde biriken ekşili domates suyuna ekmek banmadan sofradan kalkılmaz.',
    prepTimeMinutes: 18,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 180, protein: 4, carbs: 11, fat: 14, fiber: 3 },
    ingredients: [
      { name: 'Sulu Tarla Domatesi', amount: '4 adet (minik küp)' },
      { name: 'Çengelköy Salatalık', amount: '2 adet (kabuklu minik küp)' },
      { name: 'Yeşil Sivri Biber', amount: '2 adet (ince doğranmış)' },
      { name: 'Kuru veya Mor Soğan', amount: '1 adet küçük (çok ince kıyılmış)' },
      { name: 'Taze Maydanoz', amount: '1/2 demet (ince kıyılmış)' },
      { name: 'Ceviz İçi', amount: '1 su bardağı (iri kırılmış)' },
      { name: 'Hakiki Nar Ekşisi', amount: '3 yemek kaşığı' },
      { name: 'Sızma Zeytinyağı & Sumak', amount: '1/2 çay bardağı zeytinyağı, 1 tatlı kaşığı sumak' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Domatesleri, salatalıkları, yeşil biberleri ve soğanı bıçakla tavla zarı büyüklüğünde olabildiğince eşit ve küçük doğrayın.', timerMinutes: 10 },
      { stepNumber: 2, text: 'İnce doğranmış soğanları hafifçe bir tutam sumak ve tuzla elinizle ovarak acılığını alın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Tüm sebzeleri ve ince kıyılmış maydanozu geniş bir salata kasesinde birleştirin.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Küçük bir kasede zeytinyağı, nar ekşisi, kalan sumak ve tuzu çırpıp sos hazırlayın ve salatanın üzerine döküp nazikçe harmanlayın.', timerMinutes: 2 },
      { stepNumber: 5, text: 'Salatayı derin kenarlı tabağa alın, üzerine bol iri ceviz içi serperek sulanmış sosuyla beraber hemen servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Gavurdağı salatasının sırrı tüm sebzelerin olabildiğince küçük ve aynı boyutta doğranmasıdır.',
      'Kuru veya mor soğanı sumakla ovmak soğan kokusunu alır ve harika bir renk katar.',
      'Cevizlerin çıtır kalması için karıştırma sırasında değil en son servis anında üzerine serpin.'
    ],
    tags: ['Gaziantep', 'Cevizli', 'Kebap Yanı'],
    imageUrl: '/recipes/a-18.jpg'
  },
  {
    id: 'a-19',
    title: 'Kısır',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Gaziantep / Akdeniz Mutfağı',
    description: 'Sıcak suyla demlenmiş ince köftelik bulgurun biber ve domates salçası, hakiki nar ekşisi, limon suyu, bol taze yeşillik ve baharatlarla buluştuğu en sevilen geleneksel salata mezemiz. Marul yaprakları ve turşu eşliğinde günün her saati yenir.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 5,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 220, protein: 6, carbs: 34, fat: 7, fiber: 6 },
    ingredients: [
      { name: 'İnce Kısırlık Bulgur', amount: '2 su bardağı' },
      { name: 'Kaynar Su', amount: '1.5 su bardağı' },
      { name: 'Domates & Biber Salçası', amount: '1.5 yk domates, 1.5 yk biber salçası' },
      { name: 'Kuru Soğan', amount: '1 adet küçük (ince kıyılmış)' },
      { name: 'Taze Soğan & Maydanoz', amount: '5 sap taze soğan, 1/2 demet maydanoz' },
      { name: 'Taze Nane & Dereotu', amount: '1/4 demet taze nane, 5 dal dereotu' },
      { name: 'Domates & Salatalık', amount: '2 adet küçük domates, 2 adet salatalık (küp)' },
      { name: 'Hakiki Nar Ekşisi & Limon Suyu', amount: '3 yk nar ekşisi, 1 adet limon suyu' },
      { name: 'Sızma Zeytinyağı & Baharatlar', amount: '1/2 çay bardağı zeytinyağı, 1 çk kimyon, 1 çk pul biber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'İnce bulguru derin ve kapaklı bir kaba alın. Üzerine 1.5 su bardağı kaynar suyu ve 1 çay kaşığı tuzu döküp karıştırın, kapağını kapatarak bulgurun şişmesi için 15 dakika demlenmeye bırakın.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Küçük bir tavada zeytinyağının yarısında ince kıyılmış kuru soğanı 4 dakika kavurun. Domates ve biber salçalarını ekleyip 2 dakika daha kavurduktan sonra ılımaya bırakın.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Demlenen bulguru çatalla havalandırıp topaklarını açın. Salçalı soğanı, kimyonu ve pul biberi bulgura ekleyip elinizle veya kaşıkla bulgurlar kıpkırmızı ve tane tane olana kadar iyice yedirin.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Harç tamamen oda sıcaklığına geldiğinde hakiki nar ekşisini, limon suyunu, kalan zeytinyağını, ince kıyılmış tüm yeşillikleri ve minik doğranmış domates-salatalığı ilave edip harmanlayın.', timerMinutes: 4 },
      { stepNumber: 5, text: 'Kısırı servis kasesine alıp taze marul yaprakları, turşu ve limon dilimleri eşliğinde servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Bulguru asla çok fazla suyla ıslatmayın; 2 bardak bulgura 1.5 bardak sıcak su eklemek tane tane kıvam verir.',
      'Yeşillikleri ve domatesi eklemeden önce bulgurun tamamen soğumasını beklerseniz yeşillikler diriliğini korur.',
      'Güneydoğu usulü için kuru soğanı salçayla kavurmadan çiğden de ekleyebilirsiniz; kavrulmuş soğan ise yumuşak bir tatlılık katar.'
    ],
    tags: ['Geleneksel', 'Salata Meze', 'Vegan'],
    imageUrl: '/recipes/a-19.jpg'
  },
  {
    id: 'a-20',
    title: 'Paçanga Böreği',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'İstanbul / Sıcak Meze',
    description: 'Çıtır yufka içinde çemenli Kayseri pastırması, uzayan kaşar peyniri, domates ve yeşil biberin buluştuğu efsane İstanbul sıcak mezesi. Dışı galeta unuyla altın rengi çıtırlaşırken içi sıcacık ve akışkan kalır.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 8,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 290, protein: 16, carbs: 22, fat: 16, fiber: 1.5 },
    ingredients: [
      { name: 'Günlük Yufka', amount: '2 adet (8 üçgen parça)' },
      { name: 'Kayseri Pastırması', amount: '120g (doğranmış)' },
      { name: 'Kaşar Peyniri', amount: '1.5 su bardağı (rendelenmiş)' },
      { name: 'Olgun Domates', amount: '1 adet (kabuksuz ve çekirdeksiz minik küp)' },
      { name: 'Yeşil Sivri Biber', amount: '2 adet (ince halka)' },
      { name: 'Yumurta', amount: '1 adet (çırpılmış)' },
      { name: 'Galeta Unu', amount: '1 su bardağı (panelemek için)' },
      { name: 'Kızartma Sıvı Yağı', amount: 'Kızartmak için' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Pastırmayı küçük şeritler halinde doğrayın. Domateslerin kabuğunu soyup çekirdekli sulu orta kısmını çıkarın ve sadece etli kısmını minik küp doğrayın.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Geniş bir kapta pastırma, rendelenmiş kaşar peyniri, küp domates ve ince doğranmış yeşil biberleri harmanlayın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Her yufkayı dörde bölüp büyük üçgenler elde edin. Üçgenin geniş kısmına 2 dolu yemek kaşığı harç koyup yan kenarlarını içeri katlayarak kalın rulo şeklinde sarın ve ucunu suyla yapıştırın.', timerMinutes: 7 },
      { stepNumber: 4, text: 'Sarılan börekleri önce çırpılmış yumurtaya, ardından her tarafı kapanacak şekilde galeta ununa bulayın.', timerMinutes: 4 },
      { stepNumber: 5, text: 'Orta-yüksek ateşte kızdırılmış sıvı yağda her iki yüzünü altın sarısı çıtır olana kadar 3-4 dakika kızartıp kağıt havluya alın; verev keserek sıcak servis edin.', timerMinutes: 5 }
    ],
    tips: [
      'Domatesin çekirdekli sulu kısmını çıkarmazsanız kızgın yağda börek patlayabilir ve dışı yumuşar.',
      'Galeta unu kaplaması böreğin yağ çekmesini önler ve lokanta usulü çıtır kabuk verir.',
      'İç harcının akışkanlığını artırmak için kaşar peynirine biraz taze dil peyniri de karıştırabilirsiniz.'
    ],
    tags: ['Sıcak Meze', 'Pastırmalı', 'Çıtır'],
    imageUrl: '/recipes/a-20.jpg'
  },
  {
    id: 'a-21',
    title: 'Mütebbel',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Hatay & Lübnan',
    description: 'Odun ateşinde isli közlenmiş patlıcanların halis tahin, susuz süzme yoğurt, sarımsak ve taze limon suyuyla krema kıvamına getirildiği Ortadoğu mezesi. Üzerine gezdirilen zeytinyağı ve yakut rengi nar taneleriyle göz doldurur.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 150, protein: 5, carbs: 10, fat: 11, fiber: 4 },
    ingredients: [
      { name: 'Bostan Patlıcanı', amount: '3 adet iri boy' },
      { name: 'Çifte Kavrulmuş Tahin', amount: '3.5 yemek kaşığı' },
      { name: 'Susuz Süzme Yoğurt', amount: '2.5 yemek kaşığı' },
      { name: 'Sarımsak', amount: '2 diş (ezilmiş)' },
      { name: 'Taze Limon Suyu', amount: '2 yemek kaşığı' },
      { name: 'Sızma Zeytinyağı', amount: '2 yemek kaşığı' },
      { name: 'Nar Taneleri & Maydanoz', amount: '2 yk nar tanesi, 3 dal maydanoz' },
      { name: 'Tuz & Kimyon', amount: 'Yarım çay kaşığı tuz, bir çimdik kimyon' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Patlıcanları birkaç yerinden bıçakla delip ocak ateşinde veya 220°C fırında kabukları yanıp içleri lokum gibi olana kadar közleyin.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Kabuklarını soyup 5 dakika süzgeçte kara suyunun süzülmesini bekledikten sonra bıçakla incecik kıyın.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Ayrı kasede tahin, süzme yoğurt, taze limon suyu, ezilmiş sarımsak, tuz ve kimyonu pürüzsüz beyaz bir sos olana dek çırpın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Közlenmiş patlıcanları tahinli karışıma ekleyip çatalla karıştırarak bütünleştirin; dokusunu korumak için mikser kullanmayın.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Yayvan tabağa yayıp kaşığın sırtıyla oluk açın; üzerine sızma zeytinyağı gezdirip nar taneleri ve maydanozla süsleyerek servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Patlıcanları blenderdan geçirmek yerine çatalla ezmek mütebbelin ipeksi ama dokulu yapısını korur.',
      'Tahin ile limon suyunu önceden çırpmak tahinin rengini açıp süt beyazı yapar.',
      'İsli tadın daha belirgin olması için közleme işlemini doğrudan ocak alevinde yapın.'
    ],
    tags: ['Ortadoğu', 'Köz Patlıcan', 'Tahinli'],
    imageUrl: '/recipes/a-21.jpg'
  },
  {
    id: 'a-22',
    title: 'Kabak Tarator',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege Mutfağı',
    description: 'Zeytinyağında hafifçe sotelenmiş taze yeşil kabakların sarımsaklı süzme yoğurt, bol ince kıyılmış dereotu ve çıtır cevizlerle buluştuğu hafif Ege mezesi. Yaz aylarında et ve balıkların yanında serinletici bir eşlikçidir.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 7,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 135, protein: 5, carbs: 8, fat: 10, fiber: 2.5 },
    ingredients: [
      { name: 'Taze Yeşil Kabak', amount: '3 adet orta boy' },
      { name: 'Susuz Süzme Yoğurt', amount: '1.5 su bardağı' },
      { name: 'Taze Dereotu', amount: '1/2 demet (ince kıyılmış)' },
      { name: 'Ceviz İçi', amount: '1/2 su bardağı (iri kırılmış)' },
      { name: 'Sarımsak', amount: '2 diş (ezilmiş)' },
      { name: 'Sızma Zeytinyağı', amount: '3 yemek kaşığı' },
      { name: 'Tuz & Kuru Nane', amount: 'Yarım çay kaşığı tuz, yarım çk kuru nane' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kabakları yıkayıp kabuklarını soymadan rendeleyin. Rendelenmiş kabakların suyunu avucunuzla iyice sıkarak süzün.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Geniş bir tavada 2 yemek kaşığı zeytinyağını ısıtıp kabakları yüksek-orta ateşte hiç su bırakmayana ve hafifçe diriliğini kaybedene dek 6-7 dakika soteleyin.', timerMinutes: 7 },
      { stepNumber: 3, text: 'Sotelenen kabakları bir tabağa alıp tamamen oda sıcaklığına soğumasını bekleyin.', timerMinutes: 10 },
      { stepNumber: 4, text: 'Kasede süzme yoğurdu ezilmiş sarımsak ve tuzla çırpın. Soğumuş kabakları, dereotunu ve cevizin yarısını ekleyip nazikçe karıştırın.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Servis tabağına yayın, üzerine kalan zeytinyağını, kırılmış cevizleri ve bir tutam kuru naneyi serperek soğuk servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Kabakları rendeledikten sonra suyunu iyice sıkmak ve yüksek ateşte hızlı sotelemek yoğurdun sulanmasını tamamen önler.',
      'Kabaklar ılıkken bile yoğurda katılmamalıdır; tamamen soğuması şarttır.',
      'Dereotu kabakla en uyumlu ottur; mümkünse taze ve bol kullanın.'
    ],
    tags: ['Kabak', 'Hafif Meze', 'Dereotlu'],
    imageUrl: '/recipes/a-22.jpg'
  },
  {
    id: 'a-23',
    title: 'Tereyağlı Karides',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Akdeniz & Ege',
    description: 'Toprak güveçte köpüren köy tereyağı, bol sarımsak, arpacık soğan, yeşil biber ve tatlı domatesle sadece birkaç dakikada pişen cızırtılı deniz mezesi. Sıcak ekmeği tereyağlı sarımsaklı sosuna banarak yemek ayrı bir keyiftir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 10,
    servings: 2,
    difficulty: 'Kolay',
    nutrition: { calories: 240, protein: 26, carbs: 5, fat: 14, fiber: 1 },
    ingredients: [
      { name: 'Ayıklanmış Çimçim Karides', amount: '350g (sırt damarı alınmış)' },
      { name: 'Köy Tereyağı', amount: '3 yemek kaşığı' },
      { name: 'Sarımsak', amount: '4 diş (ince dilimlenmiş)' },
      { name: 'Arpacık Soğan', amount: '5 adet (ikiye bölünmüş)' },
      { name: 'Yeşil Sivri Biber', amount: '2 adet (halka doğranmış)' },
      { name: 'Olgun Domates', amount: '1 adet büyük (kabuksuz küp)' },
      { name: 'Pul Biber & Taze Kekik', amount: '1 çk pul biber, 2 dal taze kekik' },
      { name: 'Limon Suyu & Tuz', amount: '1 tatlı kaşığı limon suyu, yarım çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Karidesleri yıkayıp sırtlarındaki siyah damarı kürdanla çıkarın ve kağıt havluyla fazla suyunu kurulayın.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Toprak güveç kabını veya kalın tabanlı bir tavayı ocağa alıp tereyağının üçte ikisini eritin. Arpacık soğanları ve yeşil biberleri 3 dakika yumuşayana dek soteleyin.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Dilimlenmiş sarımsakları ve küp domatesleri ekleyip domates hafifçe suyunu salana kadar 3 dakika daha pişirin.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Ateşi yükseltip kurulanmış karidesleri, kalan tereyağını, tuzu, pul biberi ve taze kekiği güvece ekleyin. Karidesler pembeleşip kıvrılana kadar yalnızca 4-5 dakika çevirerek pişirin.', timerMinutes: 4 },
      { stepNumber: 5, text: 'Ocaktan alırken taze limon suyunu gezdirip fokurdayan tereyağıyla güveçte sıcak olarak hemen servis edin.', timerMinutes: 1 }
    ],
    tips: [
      'Karidesi 5 dakikadan uzun süre pişirirseniz proteinleri sıkışır ve lastik gibi sertleşir.',
      'Üzerine rendelenmiş kaşar peyniri ekleyip 200°C fırının üst ızgarasında 4 dakika kızartarak kaşarlı güveç yapabilirsiniz.',
      'Karidesleri tavaya almadan önce mutlaka kurulayın ki tereyağında sulanmadan mühürlensinler.'
    ],
    tags: ['Sıcak Meze', 'Deniz Ürünü', 'Güveç'],
    imageUrl: '/recipes/a-23.jpg'
  },
  {
    id: 'a-24',
    title: 'Midye Tava',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'İstanbul / Boğaz Klasiği',
    description: 'Çöp şişlere dizilip önce una, sonra maden sulu köpüklü çıtır bulamaca batırılarak kızgın yağda altın sarısı kızartılan Boğaz klasiği midye tava. Sarımsaklı ve cevizli yoğun ekmekli tarator sosuyla tadına doyum olmaz.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 8,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 310, protein: 18, carbs: 28, fat: 15, fiber: 2 },
    ingredients: [
      { name: 'Temizlenmiş Taze Midye İçi', amount: '400g' },
      { name: 'Buğday Unu', amount: '1.5 su bardağı (yarısı bulamaya, yarısı harca)' },
      { name: 'Soğuk Maden Suyu', amount: '1 çay bardağı (100ml)' },
      { name: 'Karbonat & Limon Suyu', amount: '1/2 çay kaşığı karbonat, 1 tatlı kaşığı limon suyu' },
      { name: 'Bayat Ekmek İçi (Tarator İçin)', amount: '3 dilim (ıslatılıp sıkılmış)' },
      { name: 'Ceviz İçi & Süzme Yoğurt (Tarator İçin)', amount: '1/2 su bardağı ceviz, 2 yk yoğurt' },
      { name: 'Sarımsak & Zeytinyağı (Tarator İçin)', amount: '3 diş dövülmüş sarımsak, 3 yk zeytinyağı' },
      { name: 'Kızartma Sıvı Yağı & Çöp Şiş', amount: 'Derin kızartma yağı, 8 adet kısa çöp şiş' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tarator sosu için ıslatılıp sıkılmış ekmek içini, dövülmüş sarımsağı, cevizi, yoğurdu, 1 yemek kaşığı limon suyunu ve zeytinyağını mutfak robotunda krema kıvamına gelene kadar çekip soğumaya alın.', timerMinutes: 6 },
      { stepNumber: 2, text: 'Midyeleri yıkayıp sakallarını temizleyin, kağıt havluyla iyice kurulayıp her çöp şişe 4-5 adet olacak şekilde dizin.', timerMinutes: 8 },
      { stepNumber: 3, text: 'Sos kabında 3/4 su bardağı un, soğuk maden suyu, karbonat, tuz ve birkaç damla limon suyunu boza kıvamında pürüzsüz bir harç olana kadar çırpın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Midye şişlerini önce tabaktaki kuru una bulayıp fazlasını silkeleyin, ardından maden sulu köpüklü harca tamamen batırın.', timerMinutes: 5 },
      { stepNumber: 5, text: 'Derin ve kızgın sıvı yağda altın kahverengi çıtır olana kadar 3 dakika kızartıp kağıt havluda süzdürün; cevizli tarator sos ve limonla sıcak servis edin.', timerMinutes: 5 }
    ],
    tips: [
      'Harçta kullandığınız maden suyunun buz gibi soğuk olması kızgın yağla buluştuğunda ekstra çıtırlık yaratır.',
      'Midyeleri fazla kızartırsanız içi kurur; 2.5-3 dakika tam kararında pişirme süresidir.',
      'Tarator sosunu servis öncesi dolapta 1 saat dinlendirirseniz kıvamı oturur ve yoğunlaşır.'
    ],
    tags: ['İstanbul Klasiği', 'Çıtır', 'Deniz Ürünü'],
    imageUrl: '/recipes/a-24.jpg'
  },
  {
    id: 'a-25',
    title: 'Kuru Patlıcan Dolması',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Gaziantep Mutfağı',
    description: 'Gaziantep güneşinde ipe dizilerek kurutulmuş patlıcanların bol soğan, sarımsak, biber salçası, sumak, kuru nane ve hakiki nar ekşisiyle lezzetlendirilmiş pirinç harcıyla doldurulduğu zeytinyağlı meze. Ekşi ve baharatlı tadıyla soğuk ya da ılık servis edilir.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 45,
    servings: 6,
    difficulty: 'Orta',
    nutrition: { calories: 210, protein: 4, carbs: 36, fat: 7, fiber: 5 },
    ingredients: [
      { name: 'Kurutulmuş Antep Patlıcanı', amount: '16 adet' },
      { name: 'Baldo Pirinç', amount: '1.5 su bardağı (yıkanmış)' },
      { name: 'Kuru Soğan', amount: '3 adet büyük (ince yemeklik)' },
      { name: 'Sarımsak', amount: '4 diş (ince kıyılmış)' },
      { name: 'Domates & Biber Salçası', amount: '1 yk domates, 2 yk Antep biber salçası' },
      { name: 'Hakiki Nar Ekşisi', amount: '3 yemek kaşığı' },
      { name: 'Kuru Nane, Sumak & İsot', amount: '2 yk nane, 1 yk sumak, 1 tatlı kaşığı isot' },
      { name: 'Sızma Zeytinyağı', amount: '1/2 su bardağı (100ml)' },
      { name: 'Sıcak Su & Limon Tuzu', amount: '2 su bardağı su, 1 tatlı kaşığı sumak suyu veya limon' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kuru patlıcanları kaynar suda 8-10 dakika parmak ucuyla hafifçe bastırınca esneyecek kadar haşlayın ve hemen soğuk sudan geçirip süzün.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Geniş bir kasede yıkanmış pirinç, ince kıyılmış bol soğan, sarımsak, salçalar, nar ekşisi, kuru nane, sumak, isot, tuz ve zeytinyağının yarısını çiğden veya soğanı hafifçe öldürerek karıştırın.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Patlıcanların yarısını biraz geçecek kadar harçla doldurun (pirincin şişmesi için ağız kısmında 2 parmak boşluk bırakın) ve ağızlarını başparmağınızla bastırıp kapatın.', timerMinutes: 12 },
      { stepNumber: 4, text: 'Dolmaları ağızları birbirine yaslanacak veya alta bakacak şekilde tencereye sıkıca dizin. Üzerine kalan zeytinyağını, ekşili 2 su bardağı sıcak suyu ve ağır bir dolma taşını (veya düz tabak) yerleştirin.', timerMinutes: 5 },
      { stepNumber: 5, text: 'Kısık ateşte pirinçler ve kuru patlıcanlar yumuşayana kadar 40-45 dakika pişirin, kendi tenceresinde dinlendirdikten sonra servis yapın.', timerMinutes: 45 }
    ],
    tips: [
      'Kuru patlıcanları fazla haşlarsanız doldururken yırtılır; 8-10 dakika hafif diri bırakmak idealdir.',
      'İç harcının yarım doldurulması pirinçlerin patlıcanı patlatmadan rahatça şişmesini sağlar.',
      'Üzerine koyacağınız dolma taşı veya porselen tabak dolmaların pişerken açılmasını engeller.'
    ],
    tags: ['Gaziantep', 'Zeytinyağlı', 'Ekşili'],
    imageUrl: '/recipes/a-25.jpg'
  },
  {
    id: 'a-26',
    title: 'Mantar Dolması',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'İri şapkalı kültür mantarlarının içine koyulan köy tereyağı, sarımsak, taze kekik ve tepeleme rendelenmiş eski kaşar peyniriyle fırında nar gibi kızartıldığı nefis sıcak meze. Mantar çanağında biriken tereyağlı öz suyu başlı başına bir ziyafettir.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 155, protein: 9, carbs: 4, fat: 12, fiber: 2 },
    ingredients: [
      { name: 'İri Kültür Mantarı', amount: '12 adet (eşit büyük boy)' },
      { name: 'Tereyağı', amount: '50g (12 küçük küp)' },
      { name: 'Eski Kaşar veya Kaşar Peyniri', amount: '1.5 su bardağı (rendelenmiş)' },
      { name: 'Sarımsak', amount: '2 diş (çok ince kıyılmış)' },
      { name: 'Taze Kekik', amount: '4 dal' },
      { name: 'Tuz & Taze Çekilmiş Karabiber', amount: 'Yarım çay kaşığı tuz, yarım çk karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Mantarları yıkamadan nemli bir bezle silerek temizleyin ve saplarını elinizle nazikçe çevirerek çanak kısmından ayırın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Yağlanmış küçük fırın kabına veya döküm tavaya mantar şapkalarını çanakları yukarı bakacak şekilde yan yana dizin.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Her mantar çanağının içine bir tutam tuz, karabiber, ince kıyılmış sarımsak, taze kekik yaprakları ve birer küp tereyağı yerleştirin.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Üzerlerine tepeleme rendelenmiş kaşar peyniri koyup önceden ısıtılmış 200°C fırında peynirler eriyip altın sarısı kızarana kadar 14-15 dakika pişirin.', timerMinutes: 15 },
      { stepNumber: 5, text: 'Fırından çıkarır çıkmaz sıcakken, içindeki sıcak tereyağını dökmeden servis tabağına alarak sunun.', timerMinutes: 1 }
    ],
    tips: [
      'Mantarları suya tutarsanız sünger gibi su çeker ve fırında fazla sulanır; nemli bezle silmek yeterlidir.',
      'Mantar saplarını atmayın; ince doğrayıp tereyağında soteleyerek peynirin altına harç yapabilirsiniz.',
      'Peynir karışımına az miktarda rokfor veya tulum eklerseniz daha gurme bir lezzet yakalarsınız.'
    ],
    tags: ['Sıcak Meze', 'Peynirli', 'Pratik'],
    imageUrl: '/recipes/a-26.jpg'
  },
  {
    id: 'a-27',
    title: 'Sigara Böreği',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'İncecik günlük yufkaya sarılmış beyaz peynir, tatlı lor ve taze maydanoz harcıyla kızgın yağda dışı çıtır çıtır, içi sıcacık kızartılmış vazgeçilmez Türk böreği. Çay saatinden akşam meze tabaklarına kadar her sofrada ilk tükenen lezzettir.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 8,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 230, protein: 8, carbs: 24, fat: 12, fiber: 1 },
    ingredients: [
      { name: 'Hazır Üçgen Yufka', amount: '24 yaprak (1 paket)' },
      { name: 'Tam Yağlı Beyaz Peynir', amount: '200g (çatalla ezilmiş)' },
      { name: 'Tatlı Lor Peyniri', amount: '100g' },
      { name: 'Taze Maydanoz', amount: '1/2 demet (ince kıyılmış)' },
      { name: 'Pul Biber & Karabiber', amount: '1/2 çay kaşığı pul biber, 1/4 çk karabiber' },
      { name: 'Su', amount: '1/2 çay bardağı (uçlarını yapıştırmak için)' },
      { name: 'Kızartma Sıvı Yağı', amount: 'Tavada kızartmak için' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Derin bir kasede beyaz peynir, lor peyniri, ince kıyılmış maydanoz, pul biber ve karabiberi homojen bir harç olana kadar karıştırın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Üçgen yufkanın geniş kenarına 1 tatlı kaşığı peynirli harç koyun. Sağ ve sol yan kenarlarını harcın üzerine 2 cm içeri katlayın.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Yufkayı ne çok sıkı (yırtılmaması için) ne çok gevşek (yağ çekmemesi için) rulo şeklinde sarın; sivri ucunu suya batırıp yapıştırın.', timerMinutes: 10 },
      { stepNumber: 4, text: 'Geniş bir tavada sıvı yağı orta-yüksek ateşte kızdırın. Börekleri tavaya dizip her yüzünü altın sarısı çıtır olana kadar yaklaşık 3-4 dakika çevirerek kızartın.', timerMinutes: 7 },
      { stepNumber: 5, text: 'Kızaran börekleri kağıt havlu serili tabağa alıp fazla yağını süzdürdükten sonra sıcak olarak servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Beyaz peynir ve loru karıştırmak böreğin kızarırken peynir akıtmasını önler.',
      'Sardığınız börekleri buzdolabı poşetinde dondurucuda saklayıp ihtiyacınız olduğunda çözdürmeden kızartabilirsiniz.',
      'Yağın yeterince kızgın olması böreklerin yağ çekmeden çıtır kalmasını sağlar.'
    ],
    tags: ['Çıtır', 'Börek', 'Her Sofraya'],
    imageUrl: '/recipes/a-27.jpg'
  },
  {
    id: 'a-28',
    title: 'Falafel',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / Ortadoğu',
    description: 'Haşlanmamış çiğ nohudun geceden ıslatılarak taze kişniş, maydanoz, sarımsak, kimyon ve susamla çekilmesiyle hazırlanan dışı çıtır içi zümrüt yeşili Ortadoğu köfteleri. Limonlu akışkan tahin sosuyla sıcak servis edildiğinde benzersizdir.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 12,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 260, protein: 11, carbs: 32, fat: 11, fiber: 7 },
    ingredients: [
      { name: 'Çiğ Kuru Nohut', amount: '2 su bardağı (24 saat suda ıslatılmış, haşlanmamış)' },
      { name: 'Taze Kişniş', amount: '1 demet (ince saplarıyla)' },
      { name: 'Taze Maydanoz', amount: '1/2 demet' },
      { name: 'Kuru Soğan & Sarımsak', amount: '1 küçük soğan, 4 diş sarımsak' },
      { name: 'Kimyon & Toz Kişniş', amount: '1 yk kimyon, 1 tatlı kaşığı toz kişniş' },
      { name: 'Karbonat & Un', amount: '1 çk karbonat, 2 yk nohut veya buğday unu' },
      { name: 'Susam & Tuz', amount: '2 yk kavrulmuş susam, 1.5 çk tuz' },
      { name: 'Tahin Sosu İçin', amount: '3 yk tahin, 1 limon suyu, 3 yk soğuk su, 1 diş sarımsak' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Bir gün önceden suda bekleyip şişmiş çiğ nohutları iyice süzün ve havluyla kurulayın. Kesinlikle haşlamayın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Mutfak robotuna süzülmüş çiğ nohutları, dörde bölünmüş soğanı, sarımsağı, taze kişnişi ve maydanozu alın. Nohutlar iri bulgur/kum kıvamına gelip püre olmamasına dikkat ederek aralıklı çalıştırın.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Harcı kaseye alıp kimyon, toz kişniş, tuz, karbonat, un ve susamı ekleyin. İyice yoğurup üzerini streçleyerek buzdolabında 30 dakika dinlendirin.', timerMinutes: 30 },
      { stepNumber: 4, text: 'Dinlenen harçtan ceviz büyüklüğünde parçalar koparıp elinizle hafif yassı köfteler yapın ve derin kızgın yağda 4 dakika dışı koyu altın kahverengi olana dek kızartın.', timerMinutes: 10 },
      { stepNumber: 5, text: 'Tahin, limon suyu, ezilmiş sarımsak ve suyu çırpıp sos hazırlayın; sıcak falafelleri tahin sosuna batırarak servis yapın.', timerMinutes: 3 }
    ],
    tips: [
      'Konserve veya haşlanmış nohut kullanırsanız falafel yağda dağılır; mutlaka çiğ ıslatılmış nohut kullanın.',
      'Harcı macun kıvamına gelene dek değil, hafif taneli ıslak kum dokusunda bırakmak içinin pişip kabarık kalmasını sağlar.',
      'Fırınlamak isterseniz fırça ile zeytinyağı sürüp 200°C fırında 25 dakika çevirerek pişirebilirsiniz.'
    ],
    tags: ['Dünya Mutfağı', 'Vegan', 'Çıtır Meze'],
    imageUrl: '/recipes/a-28.jpg'
  },
  {
    id: 'a-29',
    title: 'Salsa',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / Meksika',
    description: 'Küp doğranmış sulu domates, olgun avokado, kırmızı soğan, jalapeno biberi, taze kişniş ve misket limonu suyunun taptaze Meksika uyumu (Pico de Gallo & Avokado Salsa). Tortilla cipsleri veya ızgara etlerin yanında ferahlatıcı bir patlama yaratır.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 140, protein: 2, carbs: 9, fat: 12, fiber: 5 },
    ingredients: [
      { name: 'Olgun Domates', amount: '3 adet (çekirdekleri alınmış minik küp)' },
      { name: 'Olgun Avokado', amount: '1.5 adet (küp doğranmış)' },
      { name: 'Kırmızı Soğan', amount: '1/2 adet (çok ince kıyılmış)' },
      { name: 'Jalapeno Biberi', amount: '1 adet (ince kıyılmış)' },
      { name: 'Taze Kişniş (veya Maydanoz)', amount: '1/2 demet (ince kıyılmış)' },
      { name: 'Misket Limonu (Lime) Suyu', amount: '1.5 adet taze sıkılmış' },
      { name: 'Sızma Zeytinyağı & Deniz Tuzu', amount: '2 yk zeytinyağı, 1/2 çay kaşığı deniz tuzu' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Domatesleri ikiye kesip sulu çekirdeklerini kaşıkla çıkarın, sadece etli kısımlarını küçük küpler halinde doğrayın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Küp doğranmış avokadoları derin kaseye alıp kararmamaları için hemen misket limonu suyunun yarısıyla nazikçe harmanlayın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Doğranmış domatesleri, ince kıyılmış kırmızı soğanı, jalapeno biberini ve taze kişnişi kaseye ilave edin.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Kalan lime suyunu, sızma zeytinyağını ve deniz tuzunu ekleyip avokadoyu ezmeden karıştırın; mısır tortilla cipsi yanında hemen servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Domateslerin çekirdek kısmını ayırmak salsanın kısa sürede sulanmasını önler.',
      'Kırmızı soğanı doğradıktan sonra 5 dakika soğuk suda bekletip süzerseniz çiğ soğan sertliği yumuşar.',
      'Servis etmeden hemen önce hazırlanması avokado ve yeşilliklerin rengini diri tutar.'
    ],
    tags: ['Dünya Mutfağı', 'Meksika', 'Vegan'],
    imageUrl: '/recipes/a-29.jpg'
  },
  {
    id: 'a-30',
    title: 'Bruschetta',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / İtalyan',
    description: 'Zeytinyağında kızartılmış çıtır baget veya ekşi maya ekmek dilimlerinin üzerine sarımsak sürtülerek hazırlanan ve taze fesleğenli domates harcıyla taçlandırılan İtalyan başlangıcı. Balzamik sos dokunuşuyla davetlerin şık ve pratik gözdesidir.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 6,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 170, protein: 4, carbs: 22, fat: 8, fiber: 2 },
    ingredients: [
      { name: 'Çıtır Baget veya Ekşi Maya Ekmek', amount: '8 dilim (verev kesilmiş)' },
      { name: 'Çeri veya Olgun Domates', amount: '250g (çekirdeksiz minik küp)' },
      { name: 'Taze Fesleğen Yaprakları', amount: '10-12 yaprak (ince kıyılmış)' },
      { name: 'Sarımsak', amount: '2 diş (1 adedi ortadan kesilmiş ekmek için, 1 adedi sosa)' },
      { name: 'Sızma Zeytinyağı', amount: '4 yemek kaşığı' },
      { name: 'Balzamik Glaze veya Sirke', amount: '1 yemek kaşığı' },
      { name: 'Deniz Tuzu & Karabiber', amount: '1/2 çay kaşığı deniz tuzu, taze karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Domatesleri küçük küpler halinde doğrayıp süzgeçte 5 dakika fazla suyunu akıtmaya bırakın, ardından kaseye alıp kıyılmış fesleğen, ezilmiş 1 diş sarımsak, 2 yemek kaşığı zeytinyağı, tuz ve karabiberle harmanlayın.', timerMinutes: 6 },
      { stepNumber: 2, text: 'Ekmek dilimlerinin iki yüzüne fırçayla kalan zeytinyağını sürün ve ızgara tavasında ya da 200°C fırında çıtır altın rengi olana dek 5 dakika kızartın.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Fırından çıkan sıcak ekmeklerin üst yüzeyine ikiye kesilmiş çiğ sarımsak dişini sürterek yoğun aromasını ekmeğe geçirin.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Domatesli fesleğen harcını kaşıkla ekmeklerin üzerine tepeleme paylaştırın, balzamik glaze gezdirip ekmek yumuşamadan hemen servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Domates harcını ekmeklerin üzerine mutlaka servis edeceğiniz anda koyun ki ekmek çıtırlığını kaybetmesin.',
      'Sarımsağı rendelemek yerine sıcak, pürüzlü kızarmış ekmeğe sürtmek İtalyanların otantik tekniğidir.',
      'İsteğe bağlı olarak üzerine ince rendelenmiş parmesan veya taze mozzarella parçaları da ekleyebilirsiniz.'
    ],
    tags: ['Dünya Mutfağı', 'İtalyan', 'Çıtır Ekmek'],
    imageUrl: '/recipes/a-30.jpg'
  },
  {
    id: 'a-31',
    title: 'Kereviz Salatası',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'İnce rendelenmiş taze kök kereviz, ekşi yeşil elma, susuz süzme yoğurt, sarımsak ve bol ceviz içinin kusursuz kış uyumu. Yeşil elmanın meyvemsi çıtırtısı kereviz sevmeyenlere bile bu mezeyi hayranlıkla yedirir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 150, protein: 5, carbs: 14, fat: 9, fiber: 3.5 },
    ingredients: [
      { name: 'Kök Kereviz', amount: '1 adet orta boy' },
      { name: 'Ekşi Yeşil Elma (Granny Smith)', amount: '1/2 adet' },
      { name: 'Susuz Süzme Yoğurt', amount: '1.5 su bardağı' },
      { name: 'Mayonez', amount: '1.5 yemek kaşığı' },
      { name: 'Ceviz İçi', amount: '1 çay bardağı (iri kırılmış)' },
      { name: 'Sarımsak & Limon Suyu', amount: '1 diş ezilmiş sarımsak, 1 tatlı kaşığı limon suyu' },
      { name: 'Taze Dereotu & Zeytinyağı', amount: '4 dal dereotu, 1 yk zeytinyağı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş bir karıştırma kasesinde süzme yoğurdu, mayonezi, ezilmiş sarımsağı, limon suyunu ve tuzu pürüzsüz olana kadar önceden çırpın.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Kerevizin kabuğunu soyup rendenin iri tarafıyla doğrudan hazırladığınız yoğurt sosunun içine rendeleyin ve kararmaması için hemen karıştırın.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Yeşil elmanın kabuğunu soyup aynı şekilde rendeleyin ve iri kırılmış cevizin büyük kısmıyla birlikte kerevizli karışıma ilave edip harmanlayın.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Servis tabağına yayıp üzerine kalan cevizleri, dereotunu ve az zeytinyağı gezdirerek soğuk servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Kereviz hava ile temas ettiğinde hızla kararır; bu yüzden yoğurdu önceden çırpıp kerevizi içine rendelemek rengini bembeyaz tutar.',
      'Mayonez kullanmak istemiyorsanız sadece süzme yoğurt ve 1 yemek kaşığı sızma zeytinyağı ile de yapabilirsiniz.',
      'Ekşi yeşil elma tatlımsı elmalara göre çok daha dengeli ve ferah bir tat verir.'
    ],
    tags: ['Kereviz', 'Yoğurtlu', 'Cevizli'],
    imageUrl: '/recipes/a-31.jpg'
  },
  {
    id: 'a-32',
    title: 'Çiğ Köfte',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Şanlıurfa Mutfağı',
    description: 'Esmer köftelik bulgur, hakiki yağlı Urfa isotu, domates-biber salçası ve 7 türlü baharatın buz parçalarıyla sabırla yoğrularak sakız kıvamına getirildiği Anadolu mirası. Nar ekşisi, taze marul, nane ve limonla dürüm yapılarak yenir.',
    prepTimeMinutes: 35,
    cookTimeMinutes: 0,
    servings: 6,
    difficulty: 'Orta',
    nutrition: { calories: 210, protein: 6, carbs: 38, fat: 5, fiber: 6 },
    ingredients: [
      { name: 'Esmer Çiğ Köftelik Bulgur', amount: '2 su bardağı' },
      { name: 'Yağlı Urfa İsotu', amount: '1/2 su bardağı' },
      { name: 'Domates & Biber Salçası', amount: '1 yk domates, 2 yk biber salçası' },
      { name: 'Kuru Soğan & Sarımsak', amount: '1 adet soğan (rendelenip suyu sıkılmış), 4 diş sarımsak' },
      { name: 'Olgun Domates', amount: '2 adet (kabuksuz rendelenmiş)' },
      { name: 'Hakiki Nar Ekşisi & Zeytinyağı', amount: '3 yk nar ekşisi, 4 yk zeytinyağı' },
      { name: 'Kimyon, Sumak, Karabiber & Yenibahar', amount: '1\'er çay kaşığı' },
      { name: 'Buz Küpleri & Yeşillikler', amount: '5-6 adet buz, yarım demet maydanoz, taze nane ve marul' }
    ],
    instructions: [
      { stepNumber: 1, text: 'İsotu 3 yemek kaşığı ılık su ve 2 yemek kaşığı zeytinyağıyla küçük bir kasede karıştırıp şişmesi ve rengini salması için 10 dakika bekletin.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Çiğ köfte tepsisine esmer bulguru, salçaları, suyu sıkılmış soğan posasını, ezilmiş sarımsağı ve baharatları alın; rendelenmiş domatesi yavaş yavaş ekleyerek 10 dakika kuvvetlice yoğurun.', timerMinutes: 10 },
      { stepNumber: 3, text: 'İçine 5-6 adet buz küpü (veya az soğuk su) ekleyip buzlar eriyene ve bulgur tamamen yumuşayıp birbirini tutana kadar 15 dakika daha yoğurmaya devam edin.', timerMinutes: 15 },
      { stepNumber: 4, text: 'Yağda beklemiş isotu, nar ekşisini ve kalan zeytinyağını ekleyip 5 dakika daha yoğurun; son olarak ince kıyılmış maydanozu katıp harmanlayın.', timerMinutes: 5 },
      { stepNumber: 5, text: 'Harcınızdan ceviz büyüklüğünde parçalar koparıp elinizde parmak izleri çıkararak sıkımlar yapın, marul yaprakları ve limonla servis edin.', timerMinutes: 5 }
    ],
    tips: [
      'Rendelenmiş soğanın suyunu mutlaka elinizle sıkıp dökün; soğan suyu çiğ köftenin tadını acılaştırır.',
      'Buz küpleri yoğurma sırasında oluşan ısıyı dengeler ve bulgurun ezilmeden sakız gibi bağlanmasını sağlar.',
      'İsotu tepsinin başında değil orta aşamadan sonra eklerseniz bulgurun sertleşmeden yumuşamasına izin verirsiniz.'
    ],
    tags: ['Şanlıurfa', 'İsotlu', 'Geleneksel'],
    imageUrl: '/recipes/a-32.jpg'
  },
  {
    id: 'a-33',
    title: 'Patlıcan Söğürme',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Şanlıurfa Mutfağı',
    description: 'Odun ateşinde is kokusuyla közlenmiş patlıcanların, köy tereyağında hafifçe yakılmış sarımsak ve Urfa isotuyla tavada çevrilerek sıcak veya ılık servis edildiği Urfa yöresinin meşhur meze ve kebap eşlikçisi.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 12,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 130, protein: 3, carbs: 9, fat: 10, fiber: 5 },
    ingredients: [
      { name: 'Kemer veya Bostan Patlıcan', amount: '4 adet iri' },
      { name: 'Köy Tereyağı', amount: '2 yemek kaşığı' },
      { name: 'Sızma Zeytinyağı', amount: '1 yemek kaşığı' },
      { name: 'Sarımsak', amount: '4 diş (ince dilimlenmiş)' },
      { name: 'Urfa İsotu veya Pul Biber', amount: '1 tatlı kaşığı' },
      { name: 'Tuz & Taze Maydanoz', amount: 'Yarım çay kaşığı tuz, 4 dal maydanoz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Patlıcanları doğrudan ocak ateşinde veya ızgara fırında kabukları siyahlaşıp içi yumuşayana kadar közleyin.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Közlenen patlıcanların kabuklarını soyun, süzgeçte 5 dakika acı suyunu süzdürün ve kesme tahtasında bıçakla zırhlar gibi incecik kıyın.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Geniş bir tavada tereyağı ve zeytinyağını eritin. İnce dilimlenmiş sarımsakları ekleyip kokusu çıkana ve rengi hafifçe sararana kadar 1-2 dakika soteleyin.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Urfa isotunu ve kıyılmış köz patlıcanları tavaya alıp tuzu serpin. Kısık ateşte patlıcanlar tereyağıyla özleşip hafifçe kızarana dek 6-7 dakika karıştırarak pişirin.', timerMinutes: 7 },
      { stepNumber: 5, text: 'Sıcak servis tabağına alın, kıyılmış maydanoz serpip sıcak tırnak pide eşliğinde ılık olarak sunun.', timerMinutes: 1 }
    ],
    tips: [
      'Şanlıurfa mutfağında söğürme yoğurtsuz ve sıcak olarak ikram edilir; tereyağı ve sarımsak kokusu öne çıkmalıdır.',
      'Patlıcanların kabuğunu soyarken su altına tutarsanız is kokusunu yıkamış olursunuz; elinizi ıslatarak soyun.',
      'Yanına 2 adet közlenmiş yeşil sivri biber doğrayıp eklerseniz aroması daha da zenginleşir.'
    ],
    tags: ['Şanlıurfa', 'Köz Patlıcan', 'Sıcak Meze'],
    imageUrl: '/recipes/a-33.jpg'
  },
  {
    id: 'a-34',
    title: 'Pastırmalı Humus',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Kayseri & Antakya',
    description: 'Toprak güveçte fırınlanarak kenarları fokurdayan ipeksi tahinli humusun üzerine, tereyağında çam fıstığıyla çıtırdatılmış Kayseri pastırmalarının cızırdayarak döküldüğü en gösterişli sıcak meze.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 12,
    servings: 2,
    difficulty: 'Kolay',
    nutrition: { calories: 290, protein: 16, carbs: 22, fat: 16, fiber: 6 },
    ingredients: [
      { name: 'Haşlanmış Kabuksuz Nohut', amount: '1.5 su bardağı' },
      { name: 'Halis Tahin & Limon Suyu', amount: '3 yk tahin, 2 yk limon suyu' },
      { name: 'Sarımsak & Kimyon', amount: '1 diş sarımsak, 1 çay kaşığı kimyon' },
      { name: 'Kayseri Pastırması', amount: '70g (6-7 dilim şerit doğranmış)' },
      { name: 'Köy Tereyağı', amount: '2 yemek kaşığı' },
      { name: 'Dolmalık Çam Fıstığı', amount: '1 yemek kaşığı' },
      { name: 'Tatlı Toz Kırmızı Biber', amount: '1/2 çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kabuksuz nohut, tahin, limon suyu, sarımsak, kimyon, tuz ve 2-3 yemek kaşığı buzlu suyu mutfak robotunda pürüzsüz krema olana kadar çekin.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Hazırladığınız humusu toprak fırın güvecine yayın ve kaşığın tersiyle ortasında hafif bir havuz açın. 190°C fırında 8 dakika ısınmaya bırakın.', timerMinutes: 8 },
      { stepNumber: 3, text: 'Küçük tavada tereyağını eritip çam fıstıklarını altın sarısı olana dek 1.5 dakika kavurun.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Şerit doğranmış pastırmaları ve toz kırmızı biberi tavaya ekleyip pastırmalar kuruyup sertleşmeden yalnızca 1 dakika tereyağında çevirin.', timerMinutes: 1 },
      { stepNumber: 5, text: 'Fırından çıkan fokurdayan sıcak humusun ortasına cızırdayan pastırmalı ve fıstıklı yağı döküp hemen servis yapın.', timerMinutes: 1 }
    ],
    tips: [
      'Pastırmayı yüksek ateşte uzun süre pişirirseniz aşırı tuzlu ve sert olur; 1 dakika tereyağında gezdirmek yeterlidir.',
      'Pastırmanın çemenli ya da çemensiz olması tamamen tercihinize bağlıdır; çemenli pastırma daha yoğun meze aroması verir.',
      'Humus fazla koyu olursa güvece koymadan önce 1 kaşık sıcak suyla kıvamını yumuşatabilirsiniz.'
    ],
    tags: ['Sıcak Meze', 'Pastırmalı', 'Zengin'],
    imageUrl: '/recipes/a-34.jpg'
  },
  {
    id: 'a-35',
    title: 'Pembe Sultan',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Modern Türk',
    description: 'Fırında tatlılaşmış kırmızı pancarların koyu süzme yoğurt, labne, sarımsak ve cevizle buluşarak göz alıcı fuşya rengine dönüştüğü hafif ve şık Türk mezesi. Hem göze hem damağa hitap eden modern davet sofralarının vazgeçilmezidir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 35,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 140, protein: 5, carbs: 12, fat: 8, fiber: 3 },
    ingredients: [
      { name: 'Kırmızı Pancar', amount: '2 adet orta boy' },
      { name: 'Susuz Süzme Yoğurt', amount: '1 su bardağı' },
      { name: 'Labne Peyniri', amount: '2 yemek kaşığı' },
      { name: 'Sarımsak', amount: '2 diş (ezilmiş)' },
      { name: 'Ceviz İçi', amount: '1/3 su bardağı (iri kırılmış)' },
      { name: 'Sızma Zeytinyağı', amount: '2 yemek kaşığı' },
      { name: 'Tuz & Taze Nane', amount: 'Yarım çay kaşığı tuz, süslemek için nane' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Pancarları yıkayıp kabuklarını soymadan folyoya veya yağlı kağıda sarın ve 200°C fırında bıçak kolayca batana kadar 35 dakika pişirin (veya suda haşlayın).', timerMinutes: 35 },
      { stepNumber: 2, text: 'Ilıyan pancarların kabuklarını soyup rendenin ince tarafıyla rendeleyin ve fazla pembe suyunu hafifçe elinizle sıkın.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Derin kasede süzme yoğurt, labne peyniri, ezilmiş sarımsak, tuz ve zeytinyağının yarısını pürüzsüz olana kadar çırpın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Rendelenmiş pancarı ve cevizin yarısını yoğurtlu karışıma ilave edip parlak pembe bir renk alana dek karıştırın.', timerMinutes: 2 },
      { stepNumber: 5, text: 'Meze tabağına alıp üzerine kalan cevizleri, zeytinyağını ve taze nane yapraklarını yerleştirerek soğuk servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Pancarları suda haşlamak yerine fırında kendi suyunda pişirmek hem rengini hem de doğal tatlılığını korur.',
      'Labne peyniri yoğurdun ekşiliğini dengeler ve kadifemsi bir yapı kazandırır.',
      'Ellerinizin boyanmaması için pancarı soyup rendelerken mutfak eldiveni takabilirsiniz.'
    ],
    tags: ['Pembe Sultan', 'Pancarlı', 'Rengarenk'],
    imageUrl: '/recipes/a-35.jpg'
  },
  {
    id: 'a-36',
    title: 'Yoğurtlu Köz Biber',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Közlenip kabukları soyulmuş etli kırmızı kapya biberlerin sarımsaklı süzme yoğurt, kuru nane ve zeytinyağıyla buluştuğu pratik ve renkli meze. Tatlı köz biber kokusuyla et yemeklerinin yanına çok yakışır.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 18,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 125, protein: 6, carbs: 8, fat: 8, fiber: 2 },
    ingredients: [
      { name: 'Etli Kırmızı Kapya Biber', amount: '4 adet büyük' },
      { name: 'Susuz Süzme Yoğurt', amount: '1.5 su bardağı' },
      { name: 'Sarımsak', amount: '2 diş (ezilmiş)' },
      { name: 'Kuru Nane & Pul Biber', amount: '1 çk nane, yarım çk pul biber' },
      { name: 'Sızma Zeytinyağı', amount: '2 yemek kaşığı' },
      { name: 'Ceviz & Tuz', amount: '2 yk kırılmış ceviz, yarım çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kapya biberleri yağlı kağıt serili tepsiye dizip 220°C fırında kabukları kabarana dek 18 dakika közleyin, ardından poşete koyup 10 dakika terletin.', timerMinutes: 18 },
      { stepNumber: 2, text: 'Kabuklarını ve çekirdeklerini temizlediğiniz biberleri küçük küpler veya kısa şeritler halinde doğrayıp süzgeçte 5 dakika fazla suyunu akıtın.', timerMinutes: 7 },
      { stepNumber: 3, text: 'Süzme yoğurdu ezilmiş sarımsak ve tuzla pürüzsüz olana kadar çırpın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Soğuyan köz biberleri yoğurtla karıştırıp tabağa alın; üzerine zeytinyağı, kuru nane, pul biber ve ceviz serperek servis yapın.', timerMinutes: 3 }
    ],
    tips: [
      'Közlenmiş biberleri süzgeçte bekletmezseniz bıraktığı kırmızı su yoğurdu cıvıklaştırır.',
      'İçine 2 yemek kaşığı kavrulmuş mısır veya ince doğranmış taze dereotu da çok yakışır.',
      'Zeytinyağı yerine 1 kaşık tereyağında hafif ısıtılmış nane gezdirerek aromasını artırabilirsiniz.'
    ],
    tags: ['Yoğurtlu', 'Köz Biber', 'Hafif'],
    imageUrl: '/recipes/a-36.jpg'
  },
  {
    id: 'a-37',
    title: 'Acılı Ezme',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Gaziantep Mutfağı',
    description: 'Zırhla veya keskin bıçakla pirinç tanesi boyutunda kıyılmış domates, biber, soğan ve maydanozun Antep biber salçası, Urfa isotu ve nar ekşisiyle harmanlandığı kebapçı usulü hakiki acılı ezme. Sulu ve canlı dokusuyla iştah açar.',
    prepTimeMinutes: 18,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 110, protein: 2, carbs: 12, fat: 6, fiber: 3 },
    ingredients: [
      { name: 'Olgun Domates', amount: '3 adet (kabuğu soyulmuş çekirdeksiz)' },
      { name: 'Kırmızı Kapya Biber', amount: '1 adet' },
      { name: 'Acı Yeşil Sivri Biber', amount: '2 adet' },
      { name: 'Kuru Soğan & Sarımsak', amount: '1 küçük soğan, 2 diş sarımsak' },
      { name: 'Taze Maydanoz', amount: '1/2 demet' },
      { name: 'Acı Biber Salçası', amount: '1.5 tatlı kaşığı' },
      { name: 'Urfa İsotu & Sumak', amount: '1 yk isot, 1 tatlı kaşığı sumak' },
      { name: 'Hakiki Nar Ekşisi & Zeytinyağı', amount: '2 yk nar ekşisi, 3 yk zeytinyağı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Domateslerin kabuklarını soyup çekirdekli sulu kısımlarını çıkarın. Domatesleri, kapya biberi, acı yeşil biberleri, soğanı, sarımsağı ve maydanozu kesme tahtasında bıçakla pirinç tanesi büyüklüğünde incecik kıyın.', timerMinutes: 12 },
      { stepNumber: 2, text: 'Doğranmış sebzeleri süzgece alıp 3-4 dakika bekletin ve elinizle bastırmadan fazla suyunun süzülmesini sağlayın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Süzülen sebzeleri kaseye alıp üzerine biber salçasını, Urfa isotunu, sumağı, tuzu, nar ekşisini ve sızma zeytinyağını ilave edin.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Salça tamamen dağılana dek karıştırın ve yayvan tabağa alıp kenarlarına limon dilimleri yerleştirerek sıcak pide yanında sunun.', timerMinutes: 2 }
    ],
    tips: [
      'Acılı ezmeyi asla mutfak robotundan çekmeyin; robot sebzeleri köpürtüp püre haline getirir. Orijinal dokusu sadece bıçak veya zırhla elde edilir.',
      'Birkaç damla taze sıkılmış limon suyu renklerin parlaklığını korur.',
      'Salçanın topaklanmaması için zeytinyağı ve nar ekşisiyle önceden küçük bir kasede açıp sebzelere ekleyebilirsiniz.'
    ],
    tags: ['Acılı Ezme', 'Kebap Yanı', 'Gaziantep'],
    imageUrl: '/recipes/a-37.jpg'
  },
  {
    id: 'a-38',
    title: 'Patates Salatası',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / Akdeniz',
    description: 'Kabuklu haşlanıp sıcakken hardal, elma sirkesi ve sızma zeytinyağı sosunu içine çeken bebek patateslerin taze soğan, kornişon turşu ve dereotuyla buluştuğu modern Akdeniz patates salatası. Mayonezsiz ferah sosuyla hafif ve aromalıdır.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 175, protein: 4, carbs: 28, fat: 6, fiber: 3 },
    ingredients: [
      { name: 'Taze Bebek Patates (veya Sarı Patates)', amount: '550g' },
      { name: 'Taneli Dijon Hardalı', amount: '1.5 yemek kaşığı' },
      { name: 'Elma Sirkesi', amount: '1.5 yemek kaşığı' },
      { name: 'Sızma Zeytinyağı', amount: '4 yemek kaşığı' },
      { name: 'Taze Soğan', amount: '4 sap (ince halkalar)' },
      { name: 'Kornişon Turşu', amount: '5 adet (ince doğranmış)' },
      { name: 'Taze Dereotu', amount: '1/2 demet (ince kıyılmış)' },
      { name: 'Tuz & Taze Çekilmiş Karabiber', amount: '1 çk tuz, yarım çk karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Patatesleri iyice yıkayıp kabuklarıyla beraber tuzlu soğuk suya koyun ve bıçak rahatça batana ancak dağılmayana kadar yaklaşık 18-20 dakika haşlayın.', timerMinutes: 20 },
      { stepNumber: 2, text: 'Küçük bir kavanozda taneli Dijon hardalını, elma sirkesini, sızma zeytinyağını, tuzu ve karabiberi krema gibi olana kadar çalkalayın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Süzülen sıcak patatesleri soyun (bebek patatesse kabuklu bırakabilirsiniz), iri küpler halinde doğrayıp hemen kaseye alın ve sosun yarısını sıcak patateslerin üzerine dökün.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Patatesler ılındıktan sonra kalan sosu, ince doğranmış taze soğanları, kornişon turşuları ve dereotunu ekleyip ezmeden harmanlayarak ılık veya soğuk servis edin.', timerMinutes: 3 }
    ],
    tips: [
      'Patatesleri kabuklu haşlamak içine fazla su çekmesini önler ve lezzetini yoğun tutar.',
      'Hardallı sosu patatesler henüz sıcakken dökmek sosun nişasta tarafından emilmesini sağlar.',
      'İsteğe göre içine 1 tatlı kaşığı kapari ekleyerek Akdeniz karakterini güçlendirebilirsiniz.'
    ],
    tags: ['Dünya Mutfağı', 'Patates', 'Hardallı'],
    imageUrl: '/recipes/a-38.jpg'
  },
  {
    id: 'a-39',
    title: 'Baharatlı Nohut',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Modern Türk',
    description: 'İyice kurulanıp zeytinyağı, kimyon, füme kırmızı toz biber, sarımsak tozu ve deniz tuzuyla harmanlanarak fırında kıtır kıtır kızartılan sağlıklı atıştırmalık meze. Dışı cips gibi çıtır kalırken içi dolgun nohut lezzetini korur.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 28,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 165, protein: 7, carbs: 22, fat: 6, fiber: 6 },
    ingredients: [
      { name: 'Haşlanmış Nohut', amount: '2 su bardağı (süzülmüş)' },
      { name: 'Sızma Zeytinyağı', amount: '2 yemek kaşığı' },
      { name: 'Kimyon', amount: '1 çay kaşığı' },
      { name: 'Füme Paprika (veya Tatlı Toz Biber)', amount: '1 tatlı kaşığı' },
      { name: 'Sarımsak Tozu', amount: '1 çay kaşığı' },
      { name: 'Kuru Kekik & Pul Biber', amount: '1 çk kekik, yarım çk pul biber' },
      { name: 'Deniz Tuzu', amount: '1 çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Haşlanmış nohutları temiz bir mutfak havlusu veya kağıt havlu üzerine yayın ve gevşeyen kabuklarını ayıklayarak tamamen kuruyana dek nazikçe kurulayın.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Derin kasede nohutları sızma zeytinyağı, kimyon, füme paprika, sarımsak tozu, kekik, pul biber ve tuzla her tanesi kaplanacak şekilde harmanlayın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Yağlı kağıt serili fırın tepsisine nohutları birbirine değmeyecek şekilde tek kat halinde yayın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Önceden ısıtılmış 200°C fırında her 10 dakikada bir tepsiyi sallayarak toplam 25-28 dakika dışı çıtır çıtır olana kadar pişirin; oda sıcaklığına alınca servis edin.', timerMinutes: 28 }
    ],
    tips: [
      'Nohutların ıslak kalması fırında çıtırlaşmak yerine buharlaşıp yumuşamasına yol açar; kurulama çok önemlidir.',
      'Baharatların yanmaması için nohutları önce sadece yağ ve tuzla 15 dakika fırınlayıp son 10 dakikada baharatlarla harmanlayabilirsiniz.',
      'Hava almayan kavanozda 2-3 gün çıtırlığını korur; salataların üzerine kruton yerine de harika olur.'
    ],
    tags: ['Çıtır Meze', 'Vegan', 'Protein'],
    imageUrl: '/recipes/a-39.jpg'
  },
  {
    id: 'a-40',
    title: 'Guacamole',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / Meksika',
    description: 'Tam olgunlaşmış tereyağlı avokadoların çatalla taneli bırakılarak ezildiği, taze misket limonu suyu, acı jalapeno biberi, kırmızı soğan ve kişnişle tatlandırıldığı klasik Meksika dip sosu. Sağlıklı yağları ve ferah asiditesiyle sofraya tropikal tazelik getirir.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 160, protein: 2, carbs: 8, fat: 14, fiber: 6 },
    ingredients: [
      { name: 'Olgun Yumuşak Avokado', amount: '2 adet büyük' },
      { name: 'Misket Limonu (Lime) Suyu', amount: '1 adet (taze sıkılmış)' },
      { name: 'Kırmızı Soğan', amount: '1/3 adet (çok ince kıyılmış)' },
      { name: 'Jalapeno Biberi', amount: '1 adet (çekirdeksiz ince kıyılmış)' },
      { name: 'Taze Kişniş', amount: '1/2 demet (ince kıyılmış)' },
      { name: 'Çeri veya Etli Domates', amount: '1 adet (çekirdeksiz minik küp)' },
      { name: 'Deniz Tuzu & Taze Karabiber', amount: '1/2 çay kaşığı deniz tuzu, karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Avokadoları boylamasına ikiye bölüp çekirdeğini çıkarın, içini kaşıkla kaseye alın.', timerMinutes: 2 },
      { stepNumber: 2, text: 'Üzerine hemen misket limonu suyunu ve deniz tuzunu ekleyip çatalla tamamen püre yapmadan, hafif pütürlü ve taneli kalacak şekilde ezin.', timerMinutes: 3 },
      { stepNumber: 3, text: 'İnce kıyılmış kırmızı soğan, jalapeno biberi, kişniş ve çekirdeksiz doğranmış domatesi ilave edip nazikçe karıştırın.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Taze çekilmiş karabiber serpip mısır cipsleri veya kızarmış ekşi maya ekmeklerle bekletmeden servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Gerçek guacamole blenderdan çekilmez; çatalla ezilerek taneli bırakılması otantik kıvamıdır.',
      'Kalan guacamole varsa üzerine doğrudan değecek şekilde streç film kapatmak hava temasını kesip kararmayı önler.',
      'Avokadonuz sertse kağıt kese içinde 1 elma veya muzla oda sıcaklığında 1-2 gün bekleterek olgunlaştırabilirsiniz.'
    ],
    tags: ['Dünya Mutfağı', 'Avokado', 'Meksika'],
    imageUrl: '/recipes/a-40.jpg'
  },
  {
    id: 'a-41',
    title: 'Zeytinyağlı Enginar',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege Mutfağı',
    description: 'Taze soyulmuş çanak enginarların taze soğan, portakal suyu, limon suyu, kesme şeker ve bol sızma zeytinyağıyla kendi suyunda pişirilip taze dereotuyla süslendiği Ege usulü sade zeytinyağlı. Hafifliği ve parlak zeytinyağlı sosuyla yaz sofralarının incisi.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 25,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 130, protein: 4, carbs: 14, fat: 7, fiber: 6 },
    ingredients: [
      { name: 'Taze Çanak Enginar', amount: '4 adet (limonlu suda bekletilmiş)' },
      { name: 'Taze Soğan', amount: '4 sap (beyaz ve açık yeşil kısımları doğranmış)' },
      { name: 'Taze Portakal Suyu', amount: '1 çay bardağı (100ml)' },
      { name: 'Taze Limon Suyu', amount: '1/2 adet limon' },
      { name: 'Sızma Zeytinyağı', amount: '4 yemek kaşığı' },
      { name: 'Kesme Şeker & Tuz', amount: '2 adet kesme şeker, 1 çay kaşığı tuz' },
      { name: 'Taze Dereotu', amount: '1/2 demet (ince kıyılmış)' },
      { name: 'Sıcak Su', amount: '1/2 su bardağı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş ve yayvan bir tencerede zeytinyağının yarısında doğranmış taze soğanları 2 dakika yumuşayana kadar hafifçe çevirin.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Enginar çanaklarını çukur kısımları alta veya üste gelecek şekilde tek sıra halinde tencereye dizin.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Portakal suyunu, limon suyunu, yarım su bardağı sıcak suyu, tuzu ve kesme şekerleri karıştırıp tencereye dökün; enginarların üzerine yağlı kağıt kapatıp tencerenin kapağını örtün.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Kısık ateşte enginarlara çatal ucu rahatça batana dek yaklaşık 25 dakika pişirin ve ocaktan alıp kalan çiğ zeytinyağını gezdirin.', timerMinutes: 25 },
      { stepNumber: 5, text: 'Kendi tenceresinde oda sıcaklığına soğuttuktan sonra servis tabağına alın, üzerine sosundan ve bol taze dereotundan ekleyerek soğuk servis edin.', timerMinutes: 5 }
    ],
    tips: [
      'Pişirme sırasında enginarların üzerine ıslatılıp buruşturulmuş bir yağlı kağıt örtmek üstlerinin buharda eşit pişmesini sağlar ve kararmayı önler.',
      'Enginarların içine ince doğranmış taze bakla veya arpacık soğan da çok yakışır.',
      'Soğuma esnasında tencerenin kapağını kapalı tutmak zeytinyağının parlaklığının enginarlara işlemesini sağlar.'
    ],
    tags: ['Ege', 'Zeytinyağlı', 'Hafif'],
    imageUrl: '/recipes/a-41.jpg'
  },
  {
    id: 'a-42',
    title: 'Zeytin Salatası',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Hatay Mutfağı',
    description: 'Çekirdekleri çıkarılmış kırma yeşil ve siyah zeytinlerin kurutulmuş domates, iri kırılmış ceviz, taze dağ kekiği, nar ekşisi ve sızma zeytinyağıyla marine edildiği Hatay sofrası klasiği. Hem kahvaltıda hem meze tabaklarında ekmek banmalık nefis bir eşlikçidir.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 185, protein: 2, carbs: 7, fat: 18, fiber: 3 },
    ingredients: [
      { name: 'Çekirdeksiz Yeşil & Siyah Zeytin', amount: '2 su bardağı (iri doğranmış)' },
      { name: 'Kurutulmuş Domates', amount: '5 adet (ılık suda yumuşatılmış, doğranmış)' },
      { name: 'Ceviz İçi', amount: '1/2 su bardağı (iri kırılmış)' },
      { name: 'Taze Soğan & Maydanoz', amount: '2 sap taze soğan, 5 dal maydanoz' },
      { name: 'Kuru veya Taze Dağ Kekiği', amount: '1 tatlı kaşığı' },
      { name: 'Hakiki Nar Ekşisi & Sızma Zeytinyağı', amount: '2 yk nar ekşisi, 1/2 çay bardağı zeytinyağı' },
      { name: 'Kırmızı Pul Biber', amount: '1 çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kurutulmuş domatesleri ılık suda 10 dakika bekletip süzün, ardından şerit veya küçük küpler halinde doğrayın.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Yeşil ve siyah zeytinleri ikiye veya üçe bölüp doğranmış kuru domatesler, ince kıyılmış taze soğan ve maydanozla birlikte kaseye alın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Üzerine kırılmış ceviz içini, kekiği, pul biberi, hakiki nar ekşisini ve sızma zeytinyağını döküp iyice harmanlayın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Tatların zeytinlere işlemesi için en az 15 dakika dinlendirdikten sonra kızarmış ekmek dilimleri eşliğinde servis edin.', timerMinutes: 15 }
    ],
    tips: [
      'Zeytinler çok tuzluysa kullanmadan önce 15 dakika soğuk suda bekletip süzebilirsiniz.',
      'Marine sırasında içine 1 çay kaşığı limon kabuğu rendesi eklerseniz aroması ferahlar.',
      'Kapaklı cam kavanozda buzdolabında günlerce tazeliğini korur ve bekledikçe lezzeti artar.'
    ],
    tags: ['Hatay', 'Zeytin Mezesi', 'Kahvaltı & Meze'],
    imageUrl: '/recipes/a-42.jpg'
  },
  {
    id: 'a-43',
    title: 'Arnavut Ciğeri',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'İstanbul / Balkan Mutfağı',
    description: 'Zarı soyulup küp doğranmış taze kuzu veya dana ciğerinin unlanarak kızgın yağda saniyeler içinde lokum gibi kızartıldığı efsane meze. Kızartılmış küp patates, sumaklı kırmızı soğan piyazı ve maydanozla İstanbul meyhanelerinin baş tacıdır.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 8,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 325, protein: 24, carbs: 22, fat: 16, fiber: 2.5 },
    ingredients: [
      { name: 'Kuzu veya Dana Ciğeri', amount: '500g (zarı temizlenmiş, 2 cm küp)' },
      { name: 'Patates', amount: '2 adet orta boy (küp doğranmış)' },
      { name: 'Buğday Unu', amount: '1/2 su bardağı (eleme için)' },
      { name: 'Kırmızı Soğan', amount: '1 adet büyük (piyazlık ince doğranmış)' },
      { name: 'Taze Maydanoz', amount: '1/2 demet (ince kıyılmış)' },
      { name: 'Sumak & Tatlı Toz Kırmızı Biber', amount: '1.5 tatlı kaşığı sumak, 1.5 tatlı kaşığı toz biber' },
      { name: 'Tuz & Kızartma Sıvı Yağı', amount: '1 çk tuz, kızartmak için bol sıvı yağ' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Ciğerleri yıkamadan sinir ve zarlarını ayıklayıp küp doğrayın ve kanının süzülmesi için süzgeçte 15 dakika bekletin. Bu sırada soğanları piyazlık doğrayıp sumak, tuz ve maydanozla ovarak kenara alın.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Küp doğranmış patatesleri tuzlu suda yıkayıp kurulayın; derin tavada kızgın sıvı yağda altın rengi olana dek 6 dakika kızartıp havlu kağıda çıkarın.', timerMinutes: 7 },
      { stepNumber: 3, text: 'Süzülen ciğerleri temiz bir kapta un ve tuzla harmanlayın, ardından metal kevgirle fazla unlarını iyice silkeleyin.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Kızgın yağı harlı ateşe getirin. Ciğerleri 2 parti halinde yağa atıp dışı ince kabuk bağlayıp içi yumuşak kalacak şekilde yalnızca 1.5-2 dakika kızartıp kevgirle hemen çıkarın.', timerMinutes: 4 },
      { stepNumber: 5, text: 'Sıcak ciğerlerin üzerine toz kırmızı biberi ve az tuzu serpip kızarmış patateslerle harmanlayın. Yanında sumaklı soğan salatasıyla sıcak servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Ciğeri asla suyla yıkamayın; su ciğerin dokusunu sertleştirir ve kızarırken yağ sıçratır. Sadece süzgeçte süzdürmek yeterlidir.',
      'Ciğeri 2 dakikadan fazla kızartırsanız sertleşip kurur; çok kızgın yağda hızlıca mühürlemek lokum kıvamının tek sırrıdır.',
      'Kuzu ciğeri dana ciğerine göre çok daha yumuşak ve lezzetli sonuç verir.'
    ],
    tags: ['İstanbul Klasiği', 'Sıcak Meze', 'Klasik'],
    imageUrl: '/recipes/a-43.jpg'
  },
  {
    id: 'a-44',
    title: 'Kalamar Tava',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege & Marmara',
    description: 'Karbonat, şeker ve limon suyuyla uzun uzun ovularak pamuk gibi yumuşatılan kalamar halkalarının una bulanıp harlı yağda altın sarısı çıtırlaştırıldığı deniz klasiği. Bol sarımsaklı ve cevizli tarator sosuyla servis edilir.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 5,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 290, protein: 22, carbs: 18, fat: 15, fiber: 1 },
    ingredients: [
      { name: 'Temizlenmiş Taze Kalamar', amount: '500g (1.5 cm halka doğranmış)' },
      { name: 'Karbonat & Toz Şeker (Marine)', amount: '1 tatlı kaşığı karbonat, 1 tatlı kaşığı şeker' },
      { name: 'Maden Suyu & Limon Suyu (Marine)', amount: '1/2 çay bardağı soda, 1/2 limon suyu' },
      { name: 'Buğday Unu', amount: '1 su bardağı' },
      { name: 'Tuz & Kızartma Sıvı Yağı', amount: '1 çk tuz, derin kızartma yağı' },
      { name: 'Tarator Sosu İçin', amount: '3 dilim ekmek içi, 1/2 sb ceviz, 3 diş sarımsak, 2 yk yoğurt, limon, zeytinyağı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kalamar halkalarını derin bir kaseye alıp karbonat, toz şeker ve limon suyunu ekleyin. Malzeme köpürmeye başlayınca elinizle kalamarları 10-12 dakika boyunca ovalayarak yoğurun, ardından maden suyunu ekleyip üzerini kapatarak buzdolabında en az 2 saat marine edin.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Tarator sosu için ıslatılmış ekmek içi, ceviz, dövülmüş sarımsak, yoğurt, limon suyu ve zeytinyağını pürüzsüz krema olana kadar robottan çekip soğutun.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Marine edilen kalamarları sudan geçirip temizleyin ve kağıt havluyla iyice kurulayın.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Kurulanan kalamarları tuzlanmış una bulayın ve elekle fazla ununu tamamen silkeleyin.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Kızgın derin yağda kalamarları tek kat halinde 2-2.5 dakika altın rengi olana dek kızartıp hemen kağıt havluya çıkarın; tarator sos ve limon dilimleriyle sıcak servis edin.', timerMinutes: 4 }
    ],
    tips: [
      'Marine süresini 1 geceye uzatırsanız kalamarlar ağızda dağılan olağanüstü bir yumuşaklığa ulaşır.',
      'Kızartma süresini 2.5-3 dakikayla sınırlı tutun; fazla pişen kalamar sertleşir.',
      'Kalamarı kızartmadan önce mutlaka kurulayın ki un topaklanıp yağda dökülmesin.'
    ],
    tags: ['Deniz Mezesi', 'Çıtır', 'Ege'],
    imageUrl: '/recipes/a-44.jpg'
  },
  {
    id: 'a-45',
    title: 'Brokoli Salatası',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Modern Türk',
    description: 'Buharda rengini kaybetmeden diri haşlanıp buzlu suda şoklanan brokoli çiçeklerinin, sarımsaklı süzme yoğurt, köz kırmızı biber ve cevizle harmanlandığı besleyici meze. Hem sağlıklı hem de düşük kalorili sofraların aranan tabağıdır.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 6,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 120, protein: 6, carbs: 9, fat: 7, fiber: 3.5 },
    ingredients: [
      { name: 'Taze Brokoli', amount: '400g (küçük çiçeklere ayrılmış)' },
      { name: 'Susuz Süzme Yoğurt', amount: '1.5 su bardağı' },
      { name: 'Közlenmiş Kırmızı Biber', amount: '1 adet (küp doğranmış, isteğe bağlı)' },
      { name: 'Sarımsak', amount: '2 diş (ezilmiş)' },
      { name: 'Ceviz İçi', amount: '1/3 su bardağı (iri kırılmış)' },
      { name: 'Sızma Zeytinyağı & Pul Biber', amount: '2 yk zeytinyağı, 1/2 çay kaşığı pul biber' },
      { name: 'Tuz & Limon Suyu', amount: '1/2 çay kaşığı tuz, 1 tatlı kaşığı limon suyu' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Brokoliyi küçük çiçeklere ayırıp yıkayın. Kaynayan tuzlu suda veya buhar sepetinde yalnızca 4-5 dakika parlak yeşil kalacak şekilde haşlayın.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Haşlanan brokolileri kevgirle çıkarıp hemen buzlu soğuk suya atın ve 2 dakika bekletip süzgece alarak iyice kurumasını sağlayın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Kasede süzme yoğurt, ezilmiş sarımsak, tuz ve limon suyunu pürüzsüzce çırpın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Servis tabağına soğumuş brokoli çiçeklerini ve köz biber küplerini yerleştirin; üzerine sarımsaklı yoğurdu döküp kızdırılmış pul biberli zeytinyağı ve cevizle süsleyin.', timerMinutes: 3 }
    ],
    tips: [
      'Buzlu su şoku brokolinin sararmasını önler ve lokanta yeşili rengini korur.',
      'Brokolileri çok iyi süzmezseniz süzme yoğurt tabakta sulanır.',
      'İçine 2 yemek kaşığı haşlanmış mısır ekleyerek çocuklar için de daha cazip hale getirebilirsiniz.'
    ],
    tags: ['Sağlıklı', 'Brokoli', 'Yoğurtlu'],
    imageUrl: '/recipes/a-45.jpg'
  },
  {
    id: 'a-46',
    title: 'Şevketi Bostan',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege / İzmir Mutfağı',
    description: 'Ege dağlarının şifalı dikenli otu şevketi bostanın kök ve yapraklarının arpacık soğan, sarımsak, zeytinyağı ve limonlu un terbiyesiyle ağır ağır pişirildiği geleneksel İzmir mezesi. Ilık servis edilen eşsiz bir bahar lezzetidir.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 25,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 125, protein: 3, carbs: 8, fat: 9, fiber: 5 },
    ingredients: [
      { name: 'Temizlenmiş Şevketi Bostan', amount: '500g (kök ve yaprakları doğranmış)' },
      { name: 'Kuru veya Arpacık Soğan', amount: '1 büyük soğan (yemeklik)' },
      { name: 'Sarımsak', amount: '3 diş (ince doğranmış)' },
      { name: 'Sızma Zeytinyağı', amount: '4 yemek kaşığı' },
      { name: 'Taze Limon Suyu (Terbiye İçin)', amount: '1 adet limonun suyu' },
      { name: 'Buğday Unu (Terbiye İçin)', amount: '1 yemek kaşığı' },
      { name: 'Sıcak Su & Tuz', amount: '1.5 su bardağı sıcak su, 1 çay kaşığı tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Temizlenmiş şevketi bostanları limonlu suda 10 dakika bekletip yıkayın ve süzün.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Yayvan tencerede zeytinyağını ısıtıp soğan ve sarımsakları 4 dakika soteleyin.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Şevketi bostan kök ve yapraklarını tencereye alıp 3 dakika çevirin. Sıcak suyu ve tuzu ekleyip kapağı kapalı kısık ateşte kökler lokum gibi yumuşayana kadar 20 dakika pişirin.', timerMinutes: 20 },
      { stepNumber: 4, text: 'Küçük kasede limon suyunu, unu ve tencereden aldığınız 3 yemek kaşığı ılık yemek suyunu topak kalmayacak şekilde çırpın.', timerMinutes: 2 },
      { stepNumber: 5, text: 'Terbiyeyi tencereye yavaşça döküp sos hafifçe bağlanana dek 2 dakika daha kısık ateşte kaynatın ve ılık servis yapın.', timerMinutes: 3 }
    ],
    tips: [
      'Şevketi bostanın temizlenmesi zahmetli olduğu için pazardan kökleri ayıklanmış halde almanız büyük kolaylık sağlar.',
      'Köklerin sert kalmaması için bıçakla 2-3 cm kalınlığında doğrayıp önce kökleri soteleyebilirsiniz.',
      'İsteğe bağlı olarak terbiyesiz ve kuzu etli olarak ana yemek şeklinde de pişirilir.'
    ],
    tags: ['Ege Otları', 'Şifalı', 'İzmir'],
    imageUrl: '/recipes/a-46.jpg'
  },
  {
    id: 'a-47',
    title: 'Piyaz',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Antalya Mutfağı',
    description: 'İri haşlanmış dermason kuru fasulyenin Antalya usulü tahin, üzüm sirkesi, limon suyu ve sarımsaklı krema sosuyla harmanlanıp üzerine dörde bölünmüş haşlanmış yumurta, domates ve sumaklı soğan dizildiği efsanevi meze salata.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 40,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 275, protein: 13, carbs: 28, fat: 12, fiber: 8 },
    ingredients: [
      { name: 'Haşlanmış Kuru Fasulye', amount: '2.5 su bardağı (dirice haşlanmış)' },
      { name: 'Tahin (Sos İçin)', amount: '3 yemek kaşığı' },
      { name: 'Üzüm Sirkesi & Limon Suyu', amount: '2 yk sirke, 1/2 limon suyu' },
      { name: 'Sarımsak & Kimyon', amount: '2 diş ezilmiş sarımsak, 1/2 çay kaşığı kimyon' },
      { name: 'Sızma Zeytinyağı', amount: '3 yemek kaşığı' },
      { name: 'Haşlanmış Yumurta', amount: '2 adet (dörde bölünmüş)' },
      { name: 'Domates & Kuru Soğan', amount: '1 domates küp, 1 küçük soğan piyazlık' },
      { name: 'Taze Maydanoz & Sumak', amount: '5 dal kıyılmış maydanoz, 1 çk sumak' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Fasulyeleri dağılmadan yumuşayana dek haşlayıp süzün ve ılık kalması için kenara alın (sosu sıcak/ılıkken çok iyi emer).', timerMinutes: 35 },
      { stepNumber: 2, text: 'Derin bir kasede tahin, üzüm sirkesi, limon suyu, ezilmiş sarımsak, kimyon, tuz ve fasulyenin haşlama suyundan 3 yemek kaşığını pürüzsüz akışkan bir tarator sosu olana dek çırpın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Ilık fasulyelerin büyük kısmını tahinli sosa katıp karıştırın; ardından sığ bir servis tabağına yayın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Üzerine sumakla ovulmuş piyazlık soğanları, küp domatesleri, kıyılmış maydanozu ve dörde bölünmüş haşlanmış yumurtaları yerleştirin.', timerMinutes: 4 },
      { stepNumber: 5, text: 'En son üzerine sızma zeytinyağı ve kalan tahin sosundan gezdirerek hemen servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Antalya usulü piyazın en büyük sırrı sosunda kullanılan tahin ve sirkenin fasulye ılıkken eklenmesidir.',
      'Tahinli yerine klasik İstanbul piyazı isterseniz sosu sadece zeytinyağı, sirke ve limonla hazırlayabilirsiniz.',
      'Yanında ızgara şiş köfte ile servis etmek Antalya mutfağının değişmez ikilisidir.'
    ],
    tags: ['Antalya', 'Tahinli', 'Klasik Meze'],
    imageUrl: '/recipes/a-47.jpg'
  },
  {
    id: 'a-48',
    title: 'Roka Salatası',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege / İzmir',
    description: 'Taze bahçe rokasının olgun İzmir tulum peyniri, çeri domates, ceviz içi, yakut rengi nar taneleri ve nar ekşili sızma zeytinyağı sosuyla buluştuğu hafif salata meze. Balık ve deniz mahsulleri sofralarının ferahlatıcı yıldızıdır.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 175, protein: 8, carbs: 7, fat: 13, fiber: 2 },
    ingredients: [
      { name: 'Taze Bahçe Rokası', amount: '1 büyük demet (elle iri koparılmış)' },
      { name: 'İzmir Tulum Peyniri', amount: '100g (iri ufalanmış)' },
      { name: 'Çeri Domates', amount: '8 adet (ikiye bölünmüş)' },
      { name: 'Ceviz İçi', amount: '1/2 su bardağı (iri kırılmış)' },
      { name: 'Taze Nar Taneleri', amount: '1/3 su bardağı' },
      { name: 'Hakiki Nar Ekşisi & Limon Suyu', amount: '1.5 yk nar ekşisi, 1 yk limon suyu' },
      { name: 'Sızma Zeytinyağı', amount: '3 yemek kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Rokaları bol suda yıkayıp salata kurutucusunda tamamen kurulayın. Metal bıçak değdirmeden elinizle iri yapraklar halinde koparın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Küçük kavanozda sızma zeytinyağı, nar ekşisi, limon suyu ve bir tutam tuzu iyice çalkalayarak sos hazırlayın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Geniş bir kasede roka yapraklarını ve çeri domatesleri hazırladığınız sosla hafifçe harmanlayıp servis tabağına alın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Üzerine ufalanmış İzmir tulum peynirini, ceviz içini ve taze nar tanelerini serperek yapraklar sönmeden hemen servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Rokaya bıçak değdirmek yaprakların kararmasına ve acılaşmasına neden olur; mutlaka elle bölün.',
      'Sosu servis etmeden hemen önce eklerseniz roka yaprakları diri ve çıtır kalır.',
      'Mevsimine göre nar yerine ince dilimlenmiş tatlı armut veya kuru incir de ekleyebilirsiniz.'
    ],
    tags: ['Ege', 'Peynirli Meze', 'Balık Yanı'],
    imageUrl: '/recipes/a-48.jpg'
  },
  {
    id: 'a-49',
    title: 'Cacık',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Buz gibi soğuk yoğurt, minik doğranmış veya rendelenmiş Çengelköy salatalığı, ezilmiş sarımsak, kuru nane ve sızma zeytinyağının ferahlatıcı Türk klasiği. İster kıvamlı kaşık mezesi ister serinletici içecek olarak her yemeğin yanına yakışır.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 95, protein: 5, carbs: 6, fat: 5.5, fiber: 1 },
    ingredients: [
      { name: 'Tam Yağlı Yoğurt (veya Süzme Yoğurt)', amount: '500g (soğuk)' },
      { name: 'Çengelköy Salatalık', amount: '3 adet (minik küp veya rendelenmiş)' },
      { name: 'Sarımsak', amount: '2 diş (tuzla ezilmiş)' },
      { name: 'Soğuk İçme Suyu', amount: '1/2 - 1 su bardağı (kıvama göre)' },
      { name: 'Kuru Nane', amount: '1.5 tatlı kaşığı' },
      { name: 'Taze Dereotu', amount: '4 dal (ince kıyılmış)' },
      { name: 'Sızma Zeytinyağı', amount: '2 yemek kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Salatalıkları yıkayıp alacalı soyun; meze kıvamı için minik küpler halinde doğrayın (veya klasik cacık için rendeleyin).', timerMinutes: 4 },
      { stepNumber: 2, text: 'Derin kasede soğuk yoğurdu pürüzsüz krema olana dek çırpma teliyle iyice çırpın, ardından istediğiniz kıvama göre soğuk içme suyunu azar azar ekleyip karıştırın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Bir tutam tuzla dövülmüş sarımsağı, doğranmış salatalıkları, kuru nanenin yarısını ve ince kıyılmış dereotunu yoğurda katıp karıştırın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Kaselere paylaştırıp üzerine sızma zeytinyağı ve kalan kuru naneyi serperek buz gibi soğuk servis yapın (dilerseniz 1-2 buz küpü ekleyin).', timerMinutes: 2 }
    ],
    tips: [
      'Meze tabağında koyu kıvamlı (Kuru Cacık) hazırlamak için su eklemeden süzme yoğurt kullanın.',
      'Salatalıkları rendelemek yerine bıçakla minicik doğramak daha diri ve çıtır bir his verir.',
      'Servis sırasında üzerine gezdirilen kaliteli sızma zeytinyağı cacığın aromasını tamamlar.'
    ],
    tags: ['Yoğurtlu', 'Ferah', 'Klasik'],
    imageUrl: '/recipes/a-49.jpg'
  },
  {
    id: 'a-50',
    title: 'Ot Kavurması',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege Mutfağı',
    description: 'Ispanak, ısırgan, radika ve turp otu gibi taze Ege otlarının kuru soğan ve sarımsakla harlı ateşte zeytinyağında sotelenip üzerine sarımsaklı süzme yoğurt ve pul biberli yağ gezdirildiği vitamin dolu sıcak meze.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 8,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 135, protein: 6, carbs: 7, fat: 9, fiber: 4 },
    ingredients: [
      { name: 'Karışık Taze Ege Otları (Ispanak, Pazı, Radika)', amount: '500g (yıkanmış doğranmış)' },
      { name: 'Kuru Soğan & Taze Soğan', amount: '1 küçük kuru soğan, 3 sap taze soğan' },
      { name: 'Sarımsak', amount: '3 diş (2 dişi kavurmaya, 1 dişi yoğurda)' },
      { name: 'Sızma Zeytinyağı', amount: '3 yemek kaşığı' },
      { name: 'Susuz Süzme Yoğurt', amount: '1 su bardağı' },
      { name: 'Kırmızı Pul Biber & Tuz', amount: '1 çk pul biber, 1 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Otları sirkeli suda yıkayıp kalın saplarını ayırın ve iri parçalar halinde doğrayarak iyice süzün.', timerMinutes: 6 },
      { stepNumber: 2, text: 'Geniş bir tavada 2 yemek kaşığı zeytinyağını ısıtıp doğranmış kuru soğanı, taze soğanları ve 2 diş sarımsağı 3 dakika soteleyin.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Ateşi yükseltip doğranmış otları tavaya alın; otlar suyunu salıp kararmadan sönene kadar hızlıca yalnızca 4-5 dakika soteleyip tuzunu ekleyin.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Otları yayvan servis tabağına alın, üzerine ezilmiş sarımsakla çırpılmış süzme yoğurdu gezdirin ve kalan 1 yemek kaşığı zeytinyağında kızdırdığınız pul biberi dökerek ılık servis edin.', timerMinutes: 3 }
    ],
    tips: [
      'Otları yüksek ateşte ve kapağı açık hızlıca pişirmek hem parlak yeşil rengini hem de besin değerini korur.',
      'Radika veya ısırgan gibi hafif acı otlar kullanıyorsanız pişirmeden önce 2 dakika kaynar suya batırıp çıkarabilirsiniz.',
      'Üzerine yumurta kırarak harika bir sahanda kahvaltılığa da dönüştürebilirsiniz.'
    ],
    tags: ['Ege Otları', 'Sıcak Meze', 'Sağlıklı'],
    imageUrl: '/recipes/a-50.jpg'
  }
];
