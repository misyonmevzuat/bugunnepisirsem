import { Recipe } from '../types/recipe';

export const MAINS_50: Recipe[] = [
  {
    id: 'm-1',
    title: 'Karnıyarık',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Alacalı soyulup kızartılmış kemer patlıcanların, soğan, sarımsak, domates ve baharatlarla kavrulmuş dana kıymalı harçla doldurularak fırınlandığı klasik Türk mutfağı başyapıtı. Sıcak salçalı sosu ve üzerine eklenen biber-domates dilimleriyle pirinç pilavı ve cacık eşliğinde kusursuz bir akşam yemeği sunar.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 35,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 320, protein: 18, carbs: 16, fat: 21, fiber: 6 },
    ingredients: [
      { name: 'Kemer Patlıcan', amount: '4 adet orta boy (aynı ebatta)' },
      { name: 'Orta Yağlı Dana Kıyma', amount: '300g' },
      { name: 'Kuru Soğan', amount: '2 adet orta boy, ince yemeklik doğranmış' },
      { name: 'Domates', amount: '3 adet olgun, kabuksuz küp doğranmış' },
      { name: 'Yeşil Sivri Biber', amount: '4 adet (2 adedi harca, 2 adedi üzerine)' },
      { name: 'Sarımsak', amount: '3 diş ince kıyılmış' },
      { name: 'Domates Salçası', amount: '1 yemek kaşığı (sos için)' },
      { name: 'Zeytinyağı', amount: '4 yemek kaşığı' },
      { name: 'Taze Maydanoz', amount: '1/4 demet ince kıyılmış' },
      { name: 'Tuz, Karabiber & Pul Biber', amount: '1\'er çay kaşığı' },
      { name: 'Sıcak Su', amount: '1 su bardağı (200ml)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Patlıcanların sap kısımlarını kısaltıp alacalı (pijamalı) soyun. Acısının çıkması ve yağ çekmemesi için 1 yemek kaşığı tuz eklediğiniz soğuk suda 20 dakika bekletin, ardından süzüp kağıt havluyla tamamen kurulayın.', timerMinutes: 20 },
      { stepNumber: 2, text: 'Geniş bir tavada 3 yemek kaşığı zeytinyağını ısıtın. Kurulanmış patlıcanları orta-yüksek ateşte her yüzeyi altın rengi alıp hafifçe yumuşayana dek çevirerek kızartın ve fırın kabına dizin.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Aynı tavaya kalan 1 yemek kaşığı yağı alıp kıymayı ekleyin. Orta ateşte kıyma suyunu salıp tamamen çekene kadar kaşığın tersiyle ezerek tane tane kavurun.', timerMinutes: 6 },
      { stepNumber: 4, text: 'Kıymaya doğranmış soğan, sarımsak ve 2 adet ince doğranmış sivri biberi ekleyin. Soğanlar saydamlaşana dek 4 dakika soteleyin, ardından küp domatesleri, tuz, karabiber ve pul biberi ilave edip 5 dakika suyunu çekene kadar pişirin. Ocaktan alırken maydanozu katın.', timerMinutes: 9 },
      { stepNumber: 5, text: 'Fırın kabındaki patlıcanların ortasını bıçak sırtıyla boydan boya yarıp kaşıkla hafifçe genişletin. Kıymalı harcı patlıcanların içine tepeleme paylaştırın, üzerlerine birer dilim domates ve yarım sivri biber yerleştirin.', timerMinutes: 4 },
      { stepNumber: 6, text: 'Domates salçasını 1 su bardağı sıcak suyla pürüzsüz açıp tepsinin kenarından dökün. Önceden ısıtılmış 190°C alt-üst ayarlı fırında üzeri kızarıp sosu hafifçe özleşene kadar 25 dakika pişirin.', timerMinutes: 25 }
    ],
    tips: [
      'Patlıcanları tuzlu sudan aldıktan sonra çok iyi kurularsanız hem yağ sıçratmaz hem de hafif kalır.',
      'Kızartma yerine hafifçe yağlayıp 200°C fırında 20 dakika közleyerek çok daha düşük kalorili hazırlayabilirsiniz.',
      'Yanında tereyağlı şehriyeli pirinç pilavı ve buz gibi cacık ile servis edilmesi gelenekseldir.'
    ],
    tags: ['Klasik', 'Etli', 'Fırın Yemeği'],
    imageUrl: '/recipes/m-1.jpg'
  },
  {
    id: 'm-2',
    title: 'Hünkar Beğendi',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Osmanlı Saray Mutfağı',
    description: 'Közlenmiş patlıcanların tereyağlı, sütlü ve eski kaşarlı kadifemsi beşamel sosla harmanlandığı beğendi yatağı üzerinde, kendi suyunda lokum gibi pişmiş kuzu eti. Osmanlı saray mutfağından günümüze uzanan en gösterişli davet yemeklerinden biridir.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 45,
    servings: 4,
    difficulty: 'Zor',
    nutrition: { calories: 485, protein: 32, carbs: 18, fat: 33, fiber: 5 },
    ingredients: [
      { name: 'Kuşbaşı Kuzu veya Dana Eti', amount: '550g (but veya sırt)' },
      { name: 'Bostan Patlıcanı', amount: '4 adet iri boy' },
      { name: 'Kuru Soğan', amount: '1 adet büyük, ince doğranmış' },
      { name: 'Domates', amount: '2 adet rendelenmiş' },
      { name: 'Domates Salçası', amount: '1 yemek kaşığı' },
      { name: 'Tereyağı', amount: '3 yemek kaşığı (1 yk ete, 2 yk beğendiye)' },
      { name: 'Buğday Unu', amount: '2 yemek kaşığı tepeleme' },
      { name: 'Süt', amount: '1.5 su bardağı ılık süt (300ml)' },
      { name: 'Eski Kaşar Peyniri', amount: '1 su bardağı (100g) ince rendelenmiş' },
      { name: 'Taze Limon Suyu', amount: '1 tatlı kaşığı (patlıcanın kararmaması için)' },
      { name: 'Tuz, Karabiber & Muskat Rendesi', amount: '1 çk tuz, yarım çk karabiber, 1 çimdik muskat' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş bir tencerede 1 yemek kaşığı tereyağını kızdırıp etleri yüksek ateşte mühürleyin. Et suyunu salıp çekene kadar orta ateşte karıştırarak kavurun.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Etlerin üzerine ince doğranmış soğanı ekleyip 4 dakika kavurun. Salça ve rendelenmiş domatesi ilave edip 3 dakika çevirdikten sonra üzerini 2 parmak geçecek kadar sıcak su ekleyin ve kısık ateşte etler lokum gibi yumuşayana dek kapağı kapalı pişirin.', timerMinutes: 35 },
      { stepNumber: 3, text: 'Bostan patlıcanlarını bıçakla birkaç yerinden delip ocak ateşinde veya 220°C fırında kabukları yanıp içi yumuşayana dek közleyin. Kabuklarını soyup bıçakla zırhlayarak incecik kıyın ve kararmaması için limon suyuyla ovun.', timerMinutes: 15 },
      { stepNumber: 4, text: 'Beğendi için ayrı bir tencerede 2 yemek kaşığı tereyağını eritin, unu ekleyip kısık ateşte unun rengi dönmeden mis gibi kokusu çıkana kadar 3 dakika sürekli karıştırarak kavurun.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Ilık sütü bir yandan çırpma teliyle hızlıca karıştırırken azar azar una ekleyin. Topaksız, koyu muhallebi kıvamına gelince közlenmiş patlıcanları ve rendelenmiş eski kaşarı katıp tuz, karabiber ve muskat rendesini ekleyin.', timerMinutes: 5 },
      { stepNumber: 6, text: 'Beğendi pürüzsüz ve uzayan bir kıvama gelince servis tabağına yayın, ortasını kaşıkla hafif çukurlaştırıp sıcak kuzu etini sosuyla beraber üzerine yerleştirerek hemen servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Patlıcanları doğrudan ocak alevinde közlerseniz gerçek saray mutfağı is kokusunu yakalarsınız.',
      'Beğendiye mutlaka oda sıcaklığında veya ılık süt ekleyin; soğuk süt unu topaklandırabilir.',
      'Etlerin daha kolay yumuşaması için tuzu pişmenin son 5 dakikasında ekleyin.'
    ],
    tags: ['Saray Mutfağı', 'Et Yemeği', 'Özel Davet'],
    imageUrl: '/recipes/m-2.jpg'
  },
  {
    id: 'm-3',
    title: 'Kuru Fasulye',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Akşamdan ıslatılmış İspir şeker fasulyesinin tereyağlı, salçalı ve isteğe bağlı kuşbaşı etli güveçte ağır ağır helmelendiği milli lezzetimiz. Tane tane tereyağlı pirinç pilavı, kuru soğan ve karışık turşu ile Türk sofralarının değişmez baş tacıdır.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 50,
    servings: 6,
    difficulty: 'Orta',
    nutrition: { calories: 390, protein: 16, carbs: 58, fat: 12, fiber: 14 },
    ingredients: [
      { name: 'İspir Kuru Fasulye', amount: '2 su bardağı (yaklaşık 400g)' },
      { name: 'Kuşbaşı Dana Eti', amount: '250g (isteğe bağlı pastırma veya sucuk)' },
      { name: 'Kuru Soğan', amount: '2 adet iri, ince yemeklik doğranmış' },
      { name: 'Domates Salçası', amount: '1 yemek kaşığı tepeleme' },
      { name: 'Tatlı Biber Salçası', amount: '1 yemek kaşığı' },
      { name: 'Tereyağı', amount: '2 yemek kaşığı' },
      { name: 'Zeytinyağı', amount: '2 yemek kaşığı' },
      { name: 'Kurutulmuş Acı Arnavut Biberi', amount: '2 adet bütün' },
      { name: 'Sıcak Su veya Et Suyu', amount: '5 su bardağı (1 litre)' },
      { name: 'Tuz, Kimyon & Toz Şeker', amount: '1.5 çk tuz, yarım çk kimyon, 1 küp şeker' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kuru fasulyeleri bir gece önceden bol oda sıcaklığında suyla ıslatın (en az 10 saat). Ertesi gün ıslatma suyunu süzüp temiz suyla tencereye alın ve 15 dakika orta ateşte ön haşlama yaparak üzerinde biriken köpükleri kevgirle alın, ardından süzün.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Güveç veya kalın tabanlı derin tencerede tereyağı ve zeytinyağını ısıtın. Kuşbaşı etleri yüksek ateşte suyunu salıp çekene kadar kavurun.', timerMinutes: 8 },
      { stepNumber: 3, text: 'Doğranmış soğanları etlere ekleyip şeffaflaşana dek 5 dakika soteleyin. Ardından domates ve biber salçalarını ekleyip salçanın çiğ kokusu gidene kadar 3 dakika kavurun.', timerMinutes: 8 },
      { stepNumber: 4, text: 'Süzülen yarı haşlanmış fasulyeleri, bütün kurutulmuş biberleri ve tuzu/kimyonu ekleyin. Fasulyeleri ezmeden 1-2 dakika sosla harmanlayın.', timerMinutes: 2 },
      { stepNumber: 5, text: 'Üzerini 2-3 parmak geçecek kadar sıcak su ekleyip kaynamaya bırakın. Kaynadıktan sonra ocağı en kısık ayara alın ve kapağı kapalı şekilde fasulyeler dağılmadan lokum gibi yumuşayıp suyu özleşene kadar pişirin (düdüklüde 20 dk, normal tencerede 40-45 dk).', timerMinutes: 40 },
      { stepNumber: 6, text: 'Ocaktan aldıktan sonra kapağını açmadan 15 dakika dinlendirin ki nişastası suyu bağlayıp tam kıvamlı helmesini oluştursun. Sıcak servis yapın.', timerMinutes: 15 }
    ],
    tips: [
      'İçine atacağınız 1 küçük küp şeker hem gaz yapıcı etkiyi azaltır hem de salçanın asidini dengeler.',
      'Kimyon fasulyenin sindirimini kolaylaştırır ve harika bir aroma derinliği verir.',
      'Ertesi güne kaldığında tadı iki katına çıkar; ağır ateşte ısıtıp tereyağlı pilavla sunun.'
    ],
    tags: ['Milli Lezzet', 'Tencere Yemeği', 'Bakliyat'],
    imageUrl: '/recipes/m-3.jpg'
  },
  {
    id: 'm-4',
    title: 'Mantı',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Kayseri Mutfağı',
    description: 'İncecik açılmış yumurtalı hamur karelerinin baharatlı soğanlı kıyma harcıyla bohçalanıp haşlanması, ardından sarımsaklı süzme yoğurt ve tereyağlı sumaklı nane sosuyla taçlandırılması. Kayseri usulü el emeği gerçek bir Anadolu şöleni.',
    prepTimeMinutes: 50,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Zor',
    nutrition: { calories: 440, protein: 22, carbs: 56, fat: 14, fiber: 3 },
    ingredients: [
      { name: 'Baklavalık / Böreklik Un', amount: '3.5 su bardağı' },
      { name: 'Yumurta', amount: '1 adet oda sıcaklığında' },
      { name: 'Ilık Su', amount: '1 su bardağı (kontrollü)' },
      { name: 'Az Yağlı Dana Kıyma', amount: '250g' },
      { name: 'Kuru Soğan', amount: '1 adet rendelenip suyu sıkılmış' },
      { name: 'Süzme Yoğurt', amount: '2 su bardağı' },
      { name: 'Sarımsak', amount: '3 diş ezilmiş' },
      { name: 'Tereyağı', amount: '3 yemek kaşığı' },
      { name: 'Domates & Biber Salçası', amount: '1 tatlı kaşığı salça' },
      { name: 'Kuru Nane, Sumak & Pul Biber', amount: '1\'er tatlı kaşığı' },
      { name: 'Tuz & Karabiber', amount: '1.5 çk tuz, yarım çk karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Un, yumurta, 1 çay kaşığı tuz ve azar azar eklenen ılık suyu yoğurarak ele yapışmayan oldukça sert bir hamur elde edin. Üzerini nemli bezle örtüp 20 dakika dinlendirin.', timerMinutes: 20 },
      { stepNumber: 2, text: 'İç harcı için kıymayı, suyu sıkılmış rendelenmiş soğanı, tuzu ve karabiberi elinizle iyice özleşene kadar yoğurun.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Hamuru iki bezeye ayırın. Her bezeyi unlanmış tezgahta oklava ile 1.5 mm kalınlığında açın ve bıçakla 2x2 cm boyutunda küçük kareler kesin.', timerMinutes: 18 },
      { stepNumber: 4, text: 'Her karenin ortasına nohut büyüklüğünde kıymalı harç koyup dört ucunu ortada birleştirerek sıkıca bohçalayın (haşlanırken açılmaması için uçları iyice yapıştırın).', timerMinutes: 20 },
      { stepNumber: 5, text: 'Büyük bir tencerede bol su ve 1 tatlı kaşığı tuzu kaynatın. Mantıları kaynayan suya atıp hamuru yumuşayıp içi pişene kadar yaklaşık 12-14 dakika haşlayın ve kevgirle alın.', timerMinutes: 14 },
      { stepNumber: 6, text: 'Sarımsaklı yoğurdu çırpıp mantıların üzerine gezdirin. Küçük tavada tereyağını eritip salça, pul biber ve naneyi köpürterek üzerine dökün; sumak serperek sıcak servis yapın.', timerMinutes: 3 }
    ],
    tips: [
      'Hamurun sert olması mantıların haşlanırken hamurlaşmamasının ve dağılmamasının en önemli sırrıdır.',
      'Mantıları servis tabağına alırken haşlama suyundan 2 yemek kaşığı eklerseniz sosla mükemmel bütünleşir.',
      'Dilerseniz yaptığınız mantıları unlu tepside 10 dakika 100°C fırında kurutup derin dondurucuda aylarca saklayabilirsiniz.'
    ],
    tags: ['El Emeği', 'Kayseri', 'Geleneksel'],
    imageUrl: '/recipes/m-4.jpg'
  },
  {
    id: 'm-5',
    title: 'Mercimek Çorbası',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Kırmızı mercimek, havuç, patates ve soğanın tereyağlı un meyanesiyle ağır ateşte pişirilip pürüzsüz kadife kıvamına getirildiği esnaf lokantası usulü süzme çorba. Üzerine gezdirilen köpük pul biberli tereyağı ve taze limonla içinizi ısıtır.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 25,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 185, protein: 9, carbs: 28, fat: 4, fiber: 6 },
    ingredients: [
      { name: 'Kırmızı Mercimek', amount: '1.5 su bardağı (iyice yıkanmış)' },
      { name: 'Kuru Soğan', amount: '1 adet büyük, iri doğranmış' },
      { name: 'Patates', amount: '1 adet orta boy, küp doğranmış' },
      { name: 'Havuç', amount: '1 adet orta boy, halka doğranmış' },
      { name: 'Tereyağı', amount: '2 yemek kaşığı (1 yk çorbaya, 1 yk sosa)' },
      { name: 'Sıvı Yağ', amount: '1 yemek kaşığı' },
      { name: 'Buğday Unu', amount: '1 yemek kaşığı (kıvam ve parlaklık için)' },
      { name: 'Sıcak Su veya Et/Tavuk Suyu', amount: '6 su bardağı (1.2 litre)' },
      { name: 'Zerdeçal & Kimyon', amount: 'Yarım çay kaşığı zerdeçal, 1 çk kimyon' },
      { name: 'Tuz, Karabiber & Pul Biber', amount: '1.5 çk tuz, yarım çk karabiber, 1 çk pul biber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kırmızı mercimeği nişastalı bulanık suyu tamamen berraklaşana kadar bol soğuk su altında 3-4 kez yıkayıp süzün.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Derin tencerede 1 yemek kaşığı tereyağı ve sıvı yağı eritin. İri doğranmış soğanları ekleyip 3 dakika kavurun, ardından unu ilave edip kokusu çıkana kadar 2 dakika daha çevirin.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Küp doğranmış patates, havuç ve yıkanmış mercimeği tencereye aktarıp zerdeçal, kimyon ve tuzu ekleyin; sebzelerle 2 dakika karıştırın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Sıcak su veya tavuk suyunu ilave edin. Orta-kısık ateşte kapağı yarı aralık bırakarak mercimekler ve sebzeler tamamen dağılana dek yaklaşık 22 dakika kaynatın.', timerMinutes: 22 },
      { stepNumber: 5, text: 'Sebzeler yumuşayınca el blenderı ile çorbayı tamamen pürüzsüz, ipeksi bir kıvama gelene kadar çekin. Kıvamı koyuysa yarım bardak sıcak su ekleyip 2 dakika daha kaynatın.', timerMinutes: 3 },
      { stepNumber: 6, text: 'Sos tavasında kalan 1 yemek kaşığı tereyağını yakmadan eritip pul biberi kızdırın. Çorbayı kaseye alıp üzerine biberli yağ gezdirin; limon dilimleri ve kıtır ekmekle servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Zerdeçal esnaf lokantalarının o parlak altın sarısı rengini ve şifasını verir.',
      'Tavuk suyu veya kemik suyu kullanmak çorbanın lezzetini restoran seviyesine çıkarır.',
      'Blenderdan geçirdikten sonra ince tel süzgeçten geçirirseniz gerçek süzme lokanta mercimeği olur.'
    ],
    tags: ['Çorba', 'Esnaf Lokantası', 'Ekonomik'],
    imageUrl: '/recipes/m-5.jpg'
  },
  {
    id: 'm-6',
    title: 'İskender Kebap',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Bursa Mutfağı',
    description: 'Tırnak pide küpleri üzerinde incecik dilimlenmiş mühürlü yaprak döner eti, koyu domates sosu, közlenmiş biber-domates, yanında kaymaklı süzme yoğurt ve servis anında üzerine cızırdayan köpüklü tereyağı. Bursa\'nın dünyaca ünlü efsane lezzeti.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 25,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 580, protein: 36, carbs: 42, fat: 30, fiber: 3 },
    ingredients: [
      { name: 'Yaprak Dana Döner Eti (veya ince biftek dilimleri)', amount: '500g' },
      { name: 'Tırnak Pide', amount: '2 adet taze, küp küp doğranmış' },
      { name: 'Domates Salçası', amount: '2 yemek kaşığı' },
      { name: 'Domates Püresi', amount: '1 su bardağı (200ml)' },
      { name: 'Tereyağı', amount: '4 yemek kaşığı (hakiki tereyağı)' },
      { name: 'Süzme Yoğurt', amount: '1.5 su bardağı' },
      { name: 'Yeşil Sivri Biber & Çeri Domates', amount: '4 biber, 4 domates (közlemelik)' },
      { name: 'Sıcak Et Suyu', amount: '1 su bardağı' },
      { name: 'Kekik, Karabiber & Tuz', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tırnak pideleri 2-3 cm küpler halinde doğrayıp fırın tepsisine yayın. 180°C fırında kenarları hafif çıtırlaşana kadar 6-7 dakika ısıtın (kurutmayın, içi yumuşak kalsın).', timerMinutes: 7 },
      { stepNumber: 2, text: 'Domates sosu için sos tenceresinde 1 yemek kaşığı tereyağını eritin. Domates salçasını 2 dakika kavurun, domates püresi, sıcak et suyu, tuz, karabiber ve bir tutam şeker ekleyip kısık ateşte koyulaşana dek 10 dakika kaynatın.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Geniş döküm tavayı iyice ısıtın. İnce yaprak döner etlerini (veya çok ince doğranmış biftekleri) 1 yemek kaşığı tereyağı ile yüksek ateşte 5-6 dakika mühürleyip hafifçe kızartın.', timerMinutes: 6 },
      { stepNumber: 4, text: 'Aynı tavada sivri biberleri ve ikiye bölünmüş domatesleri 3 dakika közleyin.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Isıtılmış servis tabaklarına önce pide küplerini yerleştirin, pidelerin üzerine sıcak domates sosundan 2-3 kaşık gezdirip ıslatın. Üzerine kızarmış döner yapraklarını ve kalan domates sosunu yayın.', timerMinutes: 2 },
      { stepNumber: 6, text: 'Tabağın bir kenarına koyu kıvamlı yoğurdu, diğer yanına közlenmiş biber ve domatesi koyun. Küçük tavada kalan 2 yemek kaşığı tereyağını köpürüp hafif fındık kokusu çıkana kadar kızdırıp tam servis anında kebapların üzerine cızırdatarak dökün.', timerMinutes: 2 }
    ],
    tips: [
      'Evde döner eti kullanacaksanız hafif dondurup çok ince yapraklar halinde keserseniz tıpkı dışarıdaki gibi olur.',
      'Tereyağını yakmadan sadece köpürtüp hafif kahverengileştirmek gerçek Bursa İskender aromasını verir.',
      'Servis tabaklarını önceden fırında 1-2 dakika ısıtırsanız yemek masaya gelene kadar sıcak kalır.'
    ],
    tags: ['Bursa', 'Kebap', 'Et Yemeği'],
    imageUrl: '/recipes/m-6.jpg'
  },
  {
    id: 'm-7',
    title: 'Izgara Köfte',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Rendelenmiş soğan, bayat ekmek içi, kimyon ve sarımsakla uzun süre yoğurulup dinlendirilmiş, dışı nar gibi mühürlü içi sulu kalan kasap usulü ızgara köfte. Közlenmiş yeşil biber, domates ve sumaklı soğan piyazıyla mükemmel uyum sağlar.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 350, protein: 27, carbs: 11, fat: 22, fiber: 1.5 },
    ingredients: [
      { name: 'Orta Yağlı Dana Döş & Kuzu Karışık Kıyma', amount: '500g' },
      { name: 'Kuru Soğan', amount: '1 adet orta boy, rendelenmiş ve suyu sıkılmış' },
      { name: 'Bayat Ekmek İçi (ufalanmış)', amount: '1 su bardağı (veya yarım su bardağı galeta unu)' },
      { name: 'Sarımsak', amount: '2 diş ezilmiş' },
      { name: 'Karbonat', amount: 'Yarım çay kaşığı (puf puf kabarması için)' },
      { name: 'Kimyon', amount: '1.5 çay kaşığı' },
      { name: 'Karabiber & Tatlı Pul Biber', amount: '1\'er çay kaşığı' },
      { name: 'Tuz', amount: '1.5 çay kaşığı' },
      { name: 'Sivri Biber & Domates', amount: '4 adet yeşil biber, 2 domates (yanında közlemek için)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kıymayı derin bir yoğurma kabına alın. Suyu sıkılmış rendelenmiş soğan, ufalanmış ekmek içi, ezilmiş sarımsak, kimyon, karbonat, karabiber, pul biber ve tuzu ekleyin.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Harca 2 yemek kaşığı soğuk su veya maden suyu ekleyip harç sakız gibi birbirine tutunana kadar en az 8-10 dakika kuvvetlice yoğurun.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Yoğrulan harcın üzerini streç filmle kapatıp lezzetlerin oturması ve kıvam alması için buzdolabında en az 1 saat (mümkünse 3 saat) dinlendirin.', timerMinutes: 60 },
      { stepNumber: 4, text: 'Dinlenen harçtan cevizden biraz büyük parçalar koparıp avucunuzda yassı oval veya parmak köfte şekli verin.', timerMinutes: 6 },
      { stepNumber: 5, text: 'Döküm ızgara tavasını dumanı çıkana kadar yağsız olarak iyice kızdırın. Köfteleri tavaya dizip hiç dokunmadan 3 dakika mühürleyin, ardından maşa ile çevirip diğer yüzünü de 3 dakika pişirin.', timerMinutes: 7 },
      { stepNumber: 6, text: 'Köfteleri aldıktan sonra aynı tavada biber ve domatesleri 3 dakika közleyin. Köfteleri sıcak tabağa alıp yanında piyaz ve köz sebzelerle servis edin.', timerMinutes: 3 }
    ],
    tips: [
      'Soğanın acı suyunu sıkmak köftenin pişerken dağılmasını önler ve ekşime yapmaz.',
      'Köfteleri pişirirken spatulayla üzerine bastırmayın; içindeki değerli et suyunun akıp kurumasına neden olur.',
      'Yarım çay kaşığı karbonat ve 2 yemek kaşığı maden suyu köftelere esnek ve sulu kasap köftesi dokusu kazandırır.'
    ],
    tags: ['Izgara', 'Etli', 'Pratik'],
    imageUrl: '/recipes/m-7.jpg'
  },
  {
    id: 'm-8',
    title: 'Çökertme Kebabı',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Bodrum / Ege Mutfağı',
    description: 'Kibrit çöpü inceliğinde çıtır kızarmış patates yatağı üzerinde sarımsaklı süzme yoğurt, domates sosu ve tereyağında lokum gibi mühürlenmiş marine dana bonfile şeritleri. Bodrum ve Ege kıyılarının en sevilen imza lezzetidir.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 470, protein: 30, carbs: 35, fat: 23, fiber: 3 },
    ingredients: [
      { name: 'Dana Bonfile veya Antrikot', amount: '500g jülyen ince şerit kesilmiş' },
      { name: 'Sarı Patates (kızartmalık)', amount: '3 adet büyük boy' },
      { name: 'Süzme Yoğurt', amount: '1.5 su bardağı' },
      { name: 'Sarımsak', amount: '2 diş ezilmiş' },
      { name: 'Domates Püresi', amount: '1 su bardağı' },
      { name: 'Domates Salçası', amount: '1 tatlı kaşığı' },
      { name: 'Zeytinyağı', amount: '4 yemek kaşığı (marinasyon + sos)' },
      { name: 'Tereyağı', amount: '2 yemek kaşığı' },
      { name: 'Süt & Soğan Suyu', amount: '2 yk süt, 2 yk soğan suyu (et marinasyonu)' },
      { name: 'Kekik, Biberiye, Tuz & Karabiber', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Jülyen kesilmiş bonfile şeritlerini süt, soğan suyu, 2 yemek kaşığı zeytinyağı, kekik ve karabiberle harmanlayıp buzdolabında 30 dakika marine edin.', timerMinutes: 30 },
      { stepNumber: 2, text: 'Patatesleri kibrit çöpü inceliğinde rendeleyin veya doğrayın. Nişastasını atması için soğuk suda 10 dakika bekletip süzün ve havluyla tamamen kurulayın.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Kızgın derin yağda patatesleri azar azar atarak altın sarısı çıtır çıtır olana kadar kızartın ve kağıt havlu üzerine alın.', timerMinutes: 8 },
      { stepNumber: 4, text: 'Domates sosu için 1 yemek kaşığı zeytinyağında salçayı çevirin, domates püresi, tuz ve bir tutam şeker ekleyip koyulaşana dek 6 dakika kaynatın.', timerMinutes: 6 },
      { stepNumber: 5, text: 'Kızgın döküm tavada tereyağını eritip marine edilmiş etleri tek kat halinde yüksek ateşte suyunu salmadan hızla mühürleyerek 5 dakika pişirin (tuzu ocaktan alırken ekleyin).', timerMinutes: 5 },
      { stepNumber: 6, text: 'Geniş tabağa sırasıyla çıtır kibrit patatesleri yayın, üzerine sarımsaklı süzme yoğurdu, ardından sıcak domates sosunu ve en üste lokum et şeritlerini yerleştirip hemen servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Patateslerin çıtır kalması için yoğurt ve sosu mutlaka sadece servis anında ekleyin.',
      'Marine harcındaki süt ve soğan suyu etin liflerini gevşetip pamuk gibi yumuşak kalmasını sağlar.',
      'Etleri tavaya tek seferde yığmayın; gerekirse iki partide yüksek ateşte mühürleyin ki suyunu salıp sertleşmesin.'
    ],
    tags: ['Bodrum', 'Kebap', 'Özel Menü'],
    imageUrl: '/recipes/m-8.jpg'
  },
  {
    id: 'm-9',
    title: 'Orman Kebabı',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Kuşbaşı dana etinin havuç, patates, bezelye ve arpacık soğanla salçalı ve taze kekikli et suyunda ağır ağır pişirildiği klasik tencere yemeği. Rengarenk sebzeleri ve şifalı suyuyla tam bir aile sofrası klasiğidir.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 45,
    servings: 5,
    difficulty: 'Orta',
    nutrition: { calories: 380, protein: 26, carbs: 27, fat: 18, fiber: 5 },
    ingredients: [
      { name: 'Kuşbaşı Dana Eti', amount: '500g' },
      { name: 'Patates', amount: '2 adet büyük boy, iri küp doğranmış' },
      { name: 'Havuç', amount: '2 adet, kalın halka veya küp doğranmış' },
      { name: 'Bezelye', amount: '1 su bardağı (taze veya konserve)' },
      { name: 'Arpacık Soğan', amount: '10 adet soyulmuş (veya 1 büyük soğan)' },
      { name: 'Sarımsak', amount: '2 diş' },
      { name: 'Domates Salçası', amount: '1.5 yemek kaşığı' },
      { name: 'Tereyağı & Zeytinyağı', amount: '1 yk tereyağı, 2 yk zeytinyağı' },
      { name: 'Kuru Kekik & Defne Yaprağı', amount: '1 tatlı kaşığı kekik, 1 defne yaprağı' },
      { name: 'Sıcak Su veya Et Suyu', amount: '3 su bardağı (600ml)' },
      { name: 'Tuz & Tane Karabiber', amount: '1.5 çk tuz, yarım çk karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş tencerede tereyağı ve zeytinyağını ısıtıp kuşbaşı etleri yüksek ateşte mühürleyin. Ardından ocağı kısarak etler kendi suyunu salıp çekene kadar yaklaşık 20 dakika pişirin.', timerMinutes: 20 },
      { stepNumber: 2, text: 'Etlerin üzerine soyulmuş bütün arpacık soğanları ve sarımsakları ekleyip 4 dakika soteleyin.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Domates salçasını ilave edip 2 dakika kokusu çıkana kadar kavurun. Üzerine 3 su bardağı sıcak su ve defne yaprağını ekleyip etler yarı yumuşayana kadar 15 dakika kaynatın.', timerMinutes: 15 },
      { stepNumber: 4, text: 'Doğranmış havuç ve patatesleri tencereye ilave edin. Orta-kısık ateşte sebzeler hafifçe yumuşayana kadar 12 dakika pişirin.', timerMinutes: 12 },
      { stepNumber: 5, text: 'Son olarak bezelyeleri, tuzu, karabiberi ve kekik ilave edip kapağı kapalı şekilde 6-8 dakika daha tüm lezzetler özleşene dek pişirin. 10 dakika dinlendirip servis yapın.', timerMinutes: 8 }
    ],
    tips: [
      'Patateslerin yemeğin suyunda dağılmaması için isterseniz küp patatesleri önceden az yağda hafifçe soteleyebilirsiniz.',
      'Kekiği pişmenin son 5 dakikasında eklerseniz aromasını kaybetmez ve acılaşmaz.',
      'Yanında tereyağlı şehriye pilavı ile servis edildiğinde doyurucu bir ana menü olur.'
    ],
    tags: ['Tencere Yemeği', 'Etli', 'Sebzeli'],
    imageUrl: '/recipes/m-9.jpg'
  },
  {
    id: 'm-10',
    title: 'Lahmacun',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Gaziantep Mutfağı',
    description: 'Taş fırın tadında çıtır ince açılmış mayasız hamur üzerinde; zırh kıvamında kıyma, kapya biber, domates, sarımsak, maydanoz ve baharatların çiğden yayılıp yüksek ısıda pişirilmesiyle hazırlanan Gaziantep usulü ev yapımı lahmacun.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 12,
    servings: 6,
    difficulty: 'Orta',
    nutrition: { calories: 330, protein: 16, carbs: 40, fat: 12, fiber: 3 },
    ingredients: [
      { name: 'Un', amount: '4 su bardağı (yaklaşık 480g)' },
      { name: 'Ilık Su', amount: '1.5 su bardağı' },
      { name: 'Tuz (hamur için)', amount: '1.5 çay kaşığı' },
      { name: 'Orta Yağlı Kuzu-Dana Karışık Kıyma', amount: '350g' },
      { name: 'Kırmızı Kapya Biber & Yeşil Biber', amount: '2 kırmızı kapya, 2 yeşil sivri biber' },
      { name: 'Domates', amount: '3 adet kabuksuz olgun domates' },
      { name: 'Kuru Soğan & Sarımsak', amount: '1 büyük soğan, 3 diş sarımsak' },
      { name: 'Domates & Biber Salçası', amount: '1 yk domates, 1 yk tatlı biber salçası' },
      { name: 'Taze Maydanoz', amount: '1/2 demet ince kıyılmış' },
      { name: 'Zeytinyağı', amount: '3 yemek kaşığı' },
      { name: 'İsot, Pul Biber, Kimyon & Tuz', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Un, tuz ve suyu yoğurarak pürüzsüz ve yumuşak bir hamur elde edin. 8 veya 10 eşit bezeye ayırıp üzerlerini nemli bezle örterek 20 dakika dinlendirin.', timerMinutes: 20 },
      { stepNumber: 2, text: 'İç harç için soğan, sarımsak, kapya biber, yeşil biber ve domatesi mutfak robotundan püre olmadan incecik (bıçak kıyması gibi) geçirin.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Sebze karışımını kıymanın üzerine alıp salçaları, ince kıyılmış maydanozu, zeytinyağını ve tüm baharatları ekleyip kaşıkla veya elinizle akışkan sürülebilir bir kıvam alana dek harmanlayın (gerekirse 2 yk soğuk su ekleyin).', timerMinutes: 4 },
      { stepNumber: 4, text: 'Bezeleri unlu tezgahta servis tabağı büyüklüğünde (1-2 mm inceliğinde) açın. Hazırladığınız kıymalı harçtan her hamurun kenarlarına kadar ince ve eşit tabaka halinde yayın.', timerMinutes: 10 },
      { stepNumber: 5, text: 'Fırını en yüksek dereceye (250°C alt-üst) ayarlayın ve tepsiyi içinde önceden kızdırın (veya geniş kapaklı tavada yapın). Yağlı kağıt üzerindeki lahmacunları kızgın tepsiye aktarıp 6-7 dakika altı çıtır üstü pişene dek fırınlayın.', timerMinutes: 7 },
      { stepNumber: 6, text: 'Fırından çıkan sıcak lahmacunları aralarına kıyılmış maydanoz, sumaklı soğan ve limon sıkarak rulo yapıp hemen servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Harcı mutlaka robotta püre haline getirmeyin, hafif taneli kalması etin sulanıp hamuru yumuşatmasını engeller.',
      'Evde taş fırın etkisi için döküm tavanın kapağını kapatıp orta-yüksek ateşte 6 dakika pişirme yöntemi de muhteşem çıtırlık verir.',
      'Yanında bol köpüklü yayık ayran ve sumaklı soğan salatası vazgeçilmezdir.'
    ],
    tags: ['Gaziantep', 'Çıtır', 'Fırın'],
    imageUrl: '/recipes/m-10.jpg'
  },
  {
    id: 'm-11',
    title: 'Adana Kebap',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Adana Mutfağı',
    description: 'Zırhta çekilmiş kuzu kaburga ve kuyruk yağı dokunuşlu kıymanın kapya biber, pul biber ve tuzla özleşene dek yoğurulup yassı şişlerde közlenerek lavaş, sumaklı soğan ve köz domates-biberle sunulan efsane Adana kebabı.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Zor',
    nutrition: { calories: 520, protein: 32, carbs: 14, fat: 37, fiber: 2 },
    ingredients: [
      { name: 'Yağlı Kuzu Döş / Kaburga Kıyma (tek çekim)', amount: '600g (tercihen %20 kuyruk yağlı)' },
      { name: 'Kırmızı Kapya Biber', amount: '1.5 adet çekirdeksiz, çok ince kıyılmış ve suyu sıkılmış' },
      { name: 'Acı Pul Biber (Urfa veya Maraş biberi)', amount: '1 yemek kaşığı' },
      { name: 'Tuz', amount: '1.5 çay kaşığı' },
      { name: 'Lavaş Ekmeği', amount: '4 adet taze' },
      { name: 'Kuru Soğan', amount: '1 büyük boy piyazlık doğranmış' },
      { name: 'Sumak & Maydanoz', amount: '1 yk sumak, yarım demet maydanoz (salata için)' },
      { name: 'Sivri Biber & Domates', amount: '4 biber, 2 domates (közlemek için)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kırmızı kapya biberleri bıçakla zırh kıyması gibi pirinç tanesi boyutunda doğrayın ve temiz bir tülbentle sıkıp fazla suyunu tamamen akıtın (suyu kalırsa şişten düşer).', timerMinutes: 6 },
      { stepNumber: 2, text: 'Kıymayı geniş tepsiye alıp suyu sıkılmış biber, pul biber ve tuzu ekleyin. Et yağını salıp macun gibi yapışkan kıvam alana dek 10 dakika yoğurun.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Yoğrulan kebap harcının üzerini kapatıp buz gibi soğuması ve etin yağının donması için buzdolabında en az 1 saat dinlendirin.', timerMinutes: 60 },
      { stepNumber: 4, text: 'Elinizi soğuk suyla ıslatıp soğumuş harçtan yumruk kadar parçalar alın, yassı kebap şişlerine (veya fırın ızgara teline rulo/yassı şerit şeklinde) bastırarak baş parmağınızla klasik boğum izlerini verin.', timerMinutes: 8 },
      { stepNumber: 5, text: 'Kızgın mangalda veya 240°C fırının üst ızgarasında/döküm ızgara tavada her iki yüzünü çevirerek içi sulu dışı karamelize olana dek toplam 10-12 dakika pişirin. Aynı anda domates ve biberleri de közleyin.', timerMinutes: 12 },
      { stepNumber: 6, text: 'Lavaşları etin yağına bastırıp ısıtın. Kebapları lavaş üzerine çekin; yanında sumaklı maydanozlu soğan piyazı, közlenmiş domates ve biber ile sıcak servis edin.', timerMinutes: 3 }
    ],
    tips: [
      'Adana kebap harcına kesinlikle sarımsak, kuru soğan, ekmek içi veya kimyon konulmaz; gerçek lezzet etin yağı ve kapya biberden gelir.',
      'Eti buzdolabında iyice soğuttuktan sonra şişe geçirirseniz pişerken yağ hemen erimez ve et şişten dökülmez.',
      'Fırında yaparken tepsinin altına su koyup kebapları üst tele asarsanız duman yapmadan ızgara lezzeti yakalarsınız.'
    ],
    tags: ['Adana', 'Kebap', 'Mangal'],
    imageUrl: '/recipes/m-11.jpg'
  },
  {
    id: 'm-12',
    title: 'Fırında Tavuk',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Tereyağı, sarımsak, biberiye, kekik ve limon kabuğuyla derisinin altı dahi lezzetlendirilip döküm tavada nar gibi kızarana dek fırınlanmış çıtır derili, içi sulu ve aromatik fırında bütün tavuk.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 55,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 395, protein: 35, carbs: 4, fat: 26, fiber: 0.5 },
    ingredients: [
      { name: 'Bütün Köy veya Organik Tavuk', amount: '1 adet (1.4 - 1.6 kg)' },
      { name: 'Oda Sıcaklığında Tereyağı', amount: '3 yemek kaşığı (45g)' },
      { name: 'Zeytinyağı', amount: '2 yemek kaşığı' },
      { name: 'Sarımsak', amount: '5 diş (3\'ü ezilmiş, 2\'si bütün)' },
      { name: 'Limon', amount: '1 adet (kabuğu rendelenmiş ve ikiye kesilmiş)' },
      { name: 'Tatlı Toz Kırmızı Biber', amount: '1.5 çay kaşığı' },
      { name: 'Taze Kekik & Biberiye', amount: '2\'şer dal' },
      { name: 'Kuru Soğan', amount: '1 adet dörde bölünmüş' },
      { name: 'Tuz & Taze Çekilmiş Karabiber', amount: '2 çk tuz, 1 çk karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tavuğu kağıt havluyla içi dışı tamamen kuru kalana kadar kurulayın (kuru deri fırında çıtır olmasını sağlar).', timerMinutes: 4 },
      { stepNumber: 2, text: 'Bir kasede yumuşamış tereyağını zeytinyağı, ezilmiş sarımsak, limon kabuğu rendesi, tatlı toz kırmızı biber, ince kıyılmış kekik, tuz ve karabiberle macun kıvamında karıştırın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Parmaklarınızla tavuğun göğüs derisinin altını dikkatlice aralayıp baharatlı tereyağının yarısını doğrudan etin üzerine sürün; kalan yağı ise tavuğun tüm dış yüzeyine masaj yaparak yedirin.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Tavuğun iç boşluğuna ikiye bölünmüş limonu, dörde bölünmüş soğanı, bütün sarımsakları ve biberiye dallarını yerleştirin; but uçlarını mutfak ipiyle bağlayın.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Tavuğu döküm tavaya veya fırın kabına yerleştirip önceden ısıtılmış 200°C fırında derisi nar gibi kızarıp altın rengi alana dek yaklaşık 55-60 dakika pişirin (arada tepside biriken yağdan kaşıkla üzerine gezdirin).', timerMinutes: 55 },
      { stepNumber: 6, text: 'Fırından çıkan tavuğu et sularının içinde kalması için kesmeden önce 10 dakika dinlendirin, ardından parçalayıp tepsideki aromatik sosuyla servis yapın.', timerMinutes: 10 }
    ],
    tips: [
      'Derinin altına tereyağı sürmek tavuğun göğüs etinin dahi kurumasını tamamen engeller.',
      'Pişip pişmediğini anlamak için but kısmına bıçak batırın; çıkan su berraksa tavuk tam kıvamında pişmiştir.',
      'Yanında fırınlanmış bebek patates ve tereyağlı pilavla harika bir hafta sonu ziyafeti olur.'
    ],
    tags: ['Fırın', 'Tavuk', 'Ana Yemek'],
    imageUrl: '/recipes/m-12.jpg'
  },
  {
    id: 'm-13',
    title: 'Tavuk Sote',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Yüksek ateşte mühürlenmiş lokum tavuk göğsü küplerinin kapya biber, yeşil biber, domates, sarımsak ve kekikle kendi suyunda özleştiği renkli, pratik ve çok sevilen klasik tava yemeği.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 310, protein: 32, carbs: 10, fat: 15, fiber: 3 },
    ingredients: [
      { name: 'Tavuk Göğsü veya Kemiksiz But', amount: '600g kuşbaşı doğranmış' },
      { name: 'Kırmızı Kapya Biber', amount: '2 adet, iri küp veya şerit doğranmış' },
      { name: 'Yeşil Çarliston Biber', amount: '3 adet doğranmış' },
      { name: 'Olgun Domates', amount: '2 adet kabuğu soyulup küp doğranmış' },
      { name: 'Kuru Soğan', amount: '1 adet büyük, yemeklik doğranmış' },
      { name: 'Sarımsak', amount: '3 diş ince dilimlenmiş' },
      { name: 'Domates Salçası', amount: '1 yemek kaşığı' },
      { name: 'Zeytinyağı & Tereyağı', amount: '2 yk zeytinyağı, 1 yk tereyağı' },
      { name: 'Kekik, Pul Biber, Karabiber & Tuz', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş bir wok veya döküm tavayı yağ koymadan önce iyice ısıtın. Zeytinyağını ekleyip kuşbaşı tavukları tavaya tek kat halinde yayın.', timerMinutes: 2 },
      { stepNumber: 2, text: 'Tavukları yüksek ateşte suyunu salıp tekrar çekene ve dışları hafifçe altın rengi alana kadar karıştırarak mühürleyin.', timerMinutes: 7 },
      { stepNumber: 3, text: 'Tereyağı, doğranmış soğan ve sarımsağı ekleyip 3 dakika soteleyin; ardından yeşil biber ve kapya biberleri katıp diriliğini hafifçe kaybedene dek 4 dakika pişirin.', timerMinutes: 7 },
      { stepNumber: 4, text: 'Domates salçasını ekleyip 1 dakika kavurun, hemen ardından küp doğranmış domatesleri ilave edin.', timerMinutes: 2 },
      { stepNumber: 5, text: 'Tuz, karabiber, pul biber ve kekiği katıp tavanın kapağını kapatın. Kısık ateşte domatesler suyunu salıp sos kıvamına gelene dek 7 dakika demlendirin. Taze fesleğen veya maydanoz serperek sıcak servis yapın.', timerMinutes: 7 }
    ],
    tips: [
      'Tavuk but eti kullanırsanız göğüs etine göre çok daha sulu ve yumuşak bir sonuç alırsınız.',
      'Tavayı baştan kızgın tutmak tavuğun haşlanmasını önler ve mühürlü restoran lezzeti verir.',
      'Sade bulgur pilavı veya taze pide ile servis edildiğinde sosuna ekmek banmaya doyum olmaz.'
    ],
    tags: ['Pratik', 'Tavuk', 'Tava Yemeği'],
    imageUrl: '/recipes/m-13.jpg'
  },
  {
    id: 'm-14',
    title: 'Yayla Çorbası',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Pirinç tanelerinin yumuşacık haşlandığı, yumurta sarılı ve unlu süzme yoğurt terbiyesinin kesilmeden ipeksi bir kıvamla bağlandığı şifalı Anadolu çorbası. Üzerindeki tereyağlı kuru nane sosuyla her mevsim sofraların gözdesidir.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 25,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 195, protein: 7, carbs: 24, fat: 8, fiber: 1 },
    ingredients: [
      { name: 'Baldo veya Osmancık Pirinç', amount: 'Yarım su bardağı (yıkanmış)' },
      { name: 'Yoğurt (tercihen süzme veya koyu ev yoğurdu)', amount: '1.5 su bardağı' },
      { name: 'Yumurta Sarısı', amount: '1 adet' },
      { name: 'Buğday Unu', amount: '2 yemek kaşığı' },
      { name: 'Su', amount: '6 su bardağı (1.2 litre)' },
      { name: 'Tereyağı', amount: '2 yemek kaşığı' },
      { name: 'Kuru Nane', amount: '1.5 tatlı kaşığı' },
      { name: 'Pul Biber', amount: 'Yarım çay kaşığı (isteğe bağlı)' },
      { name: 'Tuz', amount: '1.5 çay kaşığı (mutlaka en son)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yıkanmış pirinci 6 su bardağı suyla tencereye alın. Orta ateşte pirinçler tamamen yumuşayıp açılana kadar yaklaşık 15 dakika haşlayın.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Ayrı bir kapta yoğurt, yumurta sarısı ve 2 yemek kaşığı unu çırpma teliyle hiç topak kalmayacak şekilde pürüzsüz çırpın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Çorbanın kaynayan sıcak suyundan kepçeyle alıp yavaş yavaş ve sürekli çırparak yoğurtlu terbiyeye ekleyin (bu ılıştırma işlemi yoğurdun kesilmesini önler).', timerMinutes: 2 },
      { stepNumber: 4, text: 'Ilışan terbiyeyi tencereye ince bir ip gibi akıtırken bir yandan tahta kaşıkla sürekli karıştırın. Çorba kaynayana kadar karıştırmayı bırakmayın, kaynadıktan sonra kısık ateşte 5 dakika daha pişirin.', timerMinutes: 6 },
      { stepNumber: 5, text: 'Küçük bir tavada tereyağını eritip kuru naneyi (ve isterseniz pul biberi) yakmadan 30 saniye kokusu çıkana dek kızdırın. Çorbanın altını kapattıktan sonra tuzunu ekleyin ve naneli yağı üzerine gezdirin.', timerMinutes: 2 }
    ],
    tips: [
      'Yoğurtlu çorbalarda tuz en başta eklenirse yoğurt kesilir; tuzu mutlaka ocağı kapattıktan sonra ilave edin.',
      'Naneli tereyağını yakmamak için yağ kızar kızmaz ocağı kapatıp naneyi öyle ekleyin.',
      'Haşlama suyunun 1 bardağını tavuk suyu kullanırsanız şifası ve lezzeti ikiye katlanır.'
    ],
    tags: ['Çorba', 'Yoğurtlu', 'Şifa'],
    imageUrl: '/recipes/m-14.jpg'
  },
  {
    id: 'm-15',
    title: 'Tepsi Böreği',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Taze yufka katlarının süt, yumurta ve yoğurtlu sosla ıslatılıp arasına beyaz peynir-maydanoz harcı serilerek su böreği tadında fırınlandığı çıtır üzeri yumuşacık içli geleneksel tepsi böreği.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 35,
    servings: 8,
    difficulty: 'Orta',
    nutrition: { calories: 340, protein: 12, carbs: 32, fat: 18, fiber: 1.5 },
    ingredients: [
      { name: 'Taze Günlük Yufka', amount: '5 adet' },
      { name: 'Beyaz Peynir & Lor Peyniri Karışımı', amount: '350g ufalanmış' },
      { name: 'Taze Maydanoz', amount: '1/2 demet ince kıyılmış' },
      { name: 'Süt', amount: '1.5 su bardağı' },
      { name: 'Yoğurt', amount: '3 yemek kaşığı' },
      { name: 'Sıvı Yağ', amount: 'Yarım su bardağı (100ml)' },
      { name: 'Eritilmiş Tereyağı', amount: '2 yemek kaşığı' },
      { name: 'Yumurta', amount: '2 adet (1 tam sos içine, 1 sarısı üzerine)' },
      { name: 'Maden Suyu', amount: 'Yarım şişe (100ml, çıtır ve kabarık olması için)' },
      { name: 'Susam & Çörek Otu', amount: '1\'er tatlı kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Derin bir kasede süt, yoğurt, sıvı yağ, eritilmiş tereyağı, 1 adet bütün yumurta ve 1 yumurtanın beyazını iyice çırpın. Peynir ve kıyılmış maydanozu başka bir kapta harmanlayın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Büyük boy fırın tepsisini tereyağıyla yağlayın. İlk yufkayı kenarları tepsinin dışına taşacak şekilde serip üzerine sostan gezdirin.', timerMinutes: 3 },
      { stepNumber: 3, text: 'İkinci ve üçüncü yufkaları büzüştürerek (pileli şekilde) tepsiye yerleştirip her katı sosla bolca ıslatın. Orta kata peynirli maydanoz harcının tamamını eşit yayın.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Dördüncü ve beşinci yufkaları da büzüştürüp soslayarak dizin; dışarı sarkan ilk yufka kenarlarını böreğin üzerine katlayarak kapatın.', timerMinutes: 5 },
      { stepNumber: 5, text: 'Böreği kare dilimler halinde kesin. Kalan sosun içine yarım şişe maden suyu ve ayırdığınız yumurta sarısını çırpıp böreğin her yerine gezdirin, susam ve çörek otu serpin. Sosu çekmesi için 20 dakika bekletin.', timerMinutes: 20 },
      { stepNumber: 6, text: 'Önceden ısıtılmış 190°C alt-üst ayarlı fırında altı ve üzeri nar gibi kızarana dek yaklaşık 35 dakika pişirin. 10 dakika dinlendirip sıcak servis yapın.', timerMinutes: 35 }
    ],
    tips: [
      'Pişirmeden önce 20 dakika bekletmek ve maden suyu kullanmak böreğin su böreği gibi kat kat kabarmasını sağlar.',
      'Arasına dilediğinizde kavrulmuş kıyma veya ıspanaklı harç da koyabilirsiniz.',
      'Yanında demli çay ile kahvaltıdan akşam çayına kadar her öğüne yakışır.'
    ],
    tags: ['Hamur İşi', 'Börek', 'Çay Saati'],
    imageUrl: '/recipes/m-15.jpg'
  },
  {
    id: 'm-16',
    title: 'Ali Nazik',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Gaziantep Mutfağı',
    description: 'Ocak ateşinde islenmiş köz patlıcanların sarımsaklı süzme yoğurtla harmanlandığı serin yatağın üzerine, tereyağında pul biberle cızırdatılmış yumuşacık kıyma veya kuşbaşı etin döküldüğü Gaziantep usulü şahane kebap.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 375, protein: 25, carbs: 14, fat: 24, fiber: 5 },
    ingredients: [
      { name: 'Kemer veya Bostan Patlıcan', amount: '4 adet iri boy' },
      { name: 'Orta Yağlı Dana/Kuzu Kıyma (veya ince kuşbaşı)', amount: '400g' },
      { name: 'Süzme Yoğurt', amount: '1.5 su bardağı (katı kıvamlı)' },
      { name: 'Sarımsak', amount: '2 diş ezilmiş' },
      { name: 'Tereyağı', amount: '2 yemek kaşığı' },
      { name: 'Domates Salçası veya Biber Salçası', amount: '1 tatlı kaşığı' },
      { name: 'Acı veya Tatlı Pul Biber', amount: '1.5 çay kaşığı' },
      { name: 'Tuz & Karabiber', amount: '1\'er çay kaşığı' },
      { name: 'Maydanoz', amount: 'Süsleme için birkaç dal' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Patlıcanları birkaç yerinden bıçakla delin. Doğrudan ocak ateşinde veya 220°C fırında kabukları iyice yanıp içleri yumuşayana kadar 20 dakika közleyin.', timerMinutes: 20 },
      { stepNumber: 2, text: 'Közlenen patlıcanları sıcakken kabuklarından sıyırıp incecik zırhlayın (doğrayın) ve suyunun süzülmesi için süzgeçte 5 dakika bekletip oda sıcaklığına getirin.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Bir tavada kıymayı (veya minik doğranmış eti) orta-yüksek ateşte kendi yağında suyunu salıp çekene kadar kavurun. Tereyağını, salçayı, tuzu, karabiberi ve pul biberi ekleyip 3 dakika daha özleştirin.', timerMinutes: 12 },
      { stepNumber: 4, text: 'Ilımış köz patlıcanları geniş bir kasede süzme yoğurt, ezilmiş sarımsak ve yarım çay kaşığı tuzla pürüzsüz karıştırın.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Patlıcanlı yoğurt karışımını servis tabağına yayın, üzerine tavadaki cızırdayan sıcak tereyağlı kıymayı dökün. Maydanoz yaprakları ve pide eşliğinde vakit kaybetmeden servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Patlıcanları mutlaka oda sıcaklığına soğuttuktan sonra yoğurtla karıştırın; aksi halde yoğurt sulanır ve kesilir.',
      'Susuz katı süzme yoğurt kullanmak tabağın formunu korur.',
      'Yanında sade pirinç pilavı veya taze sıcak tırnak pide harika eşlik eder.'
    ],
    tags: ['Gaziantep', 'Patlıcan', 'Pratik'],
    imageUrl: '/recipes/m-16.jpg'
  },
  {
    id: 'm-17',
    title: 'Kuru Bamya',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Konya / Anadolu Mutfağı',
    description: 'İpe dizilmiş küçük çiçek kuru bamyaların limon tuzuyla ön haşlanıp kuzu eti, arpacık soğan, tereyağı ve limon suyuyla ekşili özlü bir çorba-yemek kıvamında pişirildiği Konya mutfağının baş tacı.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 40,
    servings: 6,
    difficulty: 'Orta',
    nutrition: { calories: 250, protein: 16, carbs: 20, fat: 12, fiber: 7 },
    ingredients: [
      { name: 'Çiçek Kuru Bamya', amount: '100g (yaklaşık 1 dizi)' },
      { name: 'Kuşbaşı Kuzu Eti (minik doğranmış)', amount: '250g' },
      { name: 'Kuru Soğan', amount: '2 adet ince yemeklik doğranmış' },
      { name: 'Domates Salçası', amount: '1.5 yemek kaşığı' },
      { name: 'Tereyağı', amount: '2 yemek kaşığı' },
      { name: 'Taze Limon Suyu', amount: '1.5 limonun suyu (veya yarım çk limon tuzu)' },
      { name: 'Sıcak Su veya Et Suyu', amount: '6 su bardağı (1.2 litre)' },
      { name: 'Tuz & Karabiber', amount: '1.5 çk tuz, yarım çk karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'İpteki kuru bamyaları temiz bir bezle ovalayarak üzerindeki ince tüyleri dökün. İpini çıkarmadan tencereye alıp üzerini geçecek su ve yarım limon suyu ekleyerek 15 dakika orta ateşte yumuşayana kadar haşlayın.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Haşlanan bamyaları süzüp soğuk sudan geçirin, ardından ipinden dikkatlice sıyırıp çıkarın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Tencerede tereyağını eritip minik doğranmış kuzu etlerini suyunu salıp çekene kadar 10 dakika kavurun. Doğranmış soğanları ekleyip pembeleşene kadar 4 dakika daha soteleyin.', timerMinutes: 14 },
      { stepNumber: 4, text: 'Salçayı ilave edip 2 dakika kavurun. Sıcak su (veya et suyu) ekleyip etler tam yumuşayana dek 15 dakika kaynatın.', timerMinutes: 15 },
      { stepNumber: 5, text: 'İpten sıyrılan bamyaları, kalan limon suyunu, tuzu ve karabiberi tencereye ilave edin. Kısık ateşte karıştırmadan (tencereyi hafif sallayarak) bamyalar lokum gibi olana dek 15 dakika pişirin ve 10 dakika dinlendirip sıcak servis yapın.', timerMinutes: 15 }
    ],
    tips: [
      'Ön haşlama suyuna mutlaka limon suyu veya limon tuzu ekleyin; bu bamyaların salyalanmasını önler ve diriliğini korur.',
      'Pişirirken kaşıkla çok karıştırırsanız bamyalar dağılabilir; tencereyi kulplarından tutup hafifçe çalkalamak yeterlidir.',
      'Konya düğün pilavının yanında başlangıç olarak ikram edilen geleneksel bir lezzettir.'
    ],
    tags: ['Konya', 'Geleneksel', 'Ekşili'],
    imageUrl: '/recipes/m-17.jpg'
  },
  {
    id: 'm-18',
    title: 'Yaprak Sarması',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Tokat / Ege Mutfağı',
    description: 'Taze salamuradan arındırılmış incecik asma yapraklarının bol soğanlı, tarçın-yenibahar-kuşüzümü aromalı veya etli pirinç harcıyla kalem gibi sarılıp limon dilimleri ve zeytinyağıyla ağır ateşte pişirildiği eşsiz Türk mutfağı klasiği.',
    prepTimeMinutes: 45,
    cookTimeMinutes: 40,
    servings: 6,
    difficulty: 'Orta',
    nutrition: { calories: 280, protein: 6, carbs: 42, fat: 10, fiber: 4 },
    ingredients: [
      { name: 'Salamura Asma Yaprağı', amount: '400g (ince damarsız yapraklar)' },
      { name: 'Baldo veya Kırık Pirinç', amount: '2 su bardağı (yıkanmış süzülmüş)' },
      { name: 'Kuru Soğan', amount: '3 adet büyük, ince yemeklik doğranmış' },
      { name: 'Sızma Zeytinyağı', amount: '1 çay bardağı (100ml, yarısı harca yarısı üzerine)' },
      { name: 'Domates Salçası', amount: '1 yemek kaşığı' },
      { name: 'Kuş Üzümü & Dolmalık Fıstık', amount: '2\'şer yemek kaşığı (isteğe bağlı)' },
      { name: 'Taze Nane & Maydanoz & Dereotu', amount: '1/2\'şer demet ince kıyılmış' },
      { name: 'Kuru Nane, Yenibahar, Tarçın & Karabiber', amount: '1 yk kuru nane, yarım\'şar çk baharatlar' },
      { name: 'Limon', amount: '1.5 adet (yarısı harca, 1\'i halka dilimli üzerine)' },
      { name: 'Sıcak Su', amount: '2.5 su bardağı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Salamura yaprakların tuzunun çıkması için ılık suda 30 dakika bekletin, ardından soğuk sudan geçirip sap kısımlarını temizleyin.', timerMinutes: 30 },
      { stepNumber: 2, text: 'Geniş bir tavada yarım çay bardağı zeytinyağını ısıtıp doğranmış soğanları ve dolmalık fıstıkları kısık ateşte 8 dakika karamelize olana dek kavurun. Salçayı ekleyip 2 dakika çevirin.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Yıkanmış pirinci, ıslatılmış kuş üzümünü, kuru nane, yenibahar, tarçın, karabiber ve az tuzu ekleyip 3 dakika kavurun. Yarım su bardağı sıcak su ekleyip suyunu çekene dek demlendirin; ocaktan alınca taze otları katın.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Her asma yaprağının parlak yüzü alta gelecek şekilde tezgaha serin, ortasına 1 tatlı kaşığı harç koyup kenarlarını içe katlayarak kalem inceliğinde sıkıca sarın.', timerMinutes: 30 },
      { stepNumber: 5, text: 'Tencerenin dibine birkaç yırtık yaprak serin (yanmasını önlemek için), sarmaları yan yana sıkıca dizin. Üzerine limon dilimleri ve kalan yarım çay bardağı zeytinyağını gezdirip dağılmasın diye porselen bir tabak kapatın.', timerMinutes: 5 },
      { stepNumber: 6, text: 'Sarmaların hizasına kadar 2 su bardağı sıcak su ekleyip kısık ateşte yapraklar lokum gibi olana dek yaklaşık 40 dakika pişirin. Kapağını açmadan tencerede dinlendirin.', timerMinutes: 40 }
    ],
    tips: [
      'Pişerken üzerine ısıya dayanıklı düz bir tabak kapatmak sarmaların açılmasını ve pirinçlerin dağılmasını önler.',
      'Piştikten sonra kapağı kapalı şekilde soğutursanız zeytinyağlı yapraklar kararmaz ve parlak kalır.',
      'Yanında sarımsaklı yoğurt ile hem sıcak hem soğuk meze olarak ikram edebilirsiniz.'
    ],
    tags: ['Zeytinyağlı', 'Klasik', 'Dolma'],
    imageUrl: '/recipes/m-18.jpg'
  },
  {
    id: 'm-19',
    title: 'Tas Kebabı',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Osmanlı / Türk Mutfağı',
    description: 'Kuşbaşı dana etinin soğan, sarımsak, salça, defne yaprağı ve tane karabiberle kendi buharında ağır ağır pişirildiği, yoğun soslu ve ağızda dağılan lokum kıvamında klasik esnaf lokantası tas kebabı.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 50,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 410, protein: 30, carbs: 14, fat: 26, fiber: 2 },
    ingredients: [
      { name: 'Kuşbaşı Dana Eti (kontrafile veya tranc)', amount: '600g' },
      { name: 'Kuru Soğan', amount: '2 adet büyük boy, yarım ay doğranmış' },
      { name: 'Sarımsak', amount: '3 diş doğranmış' },
      { name: 'Domates Salçası', amount: '1.5 yemek kaşığı' },
      { name: 'Tereyağı', amount: '2 yemek kaşığı' },
      { name: 'Zeytinyağı', amount: '1 yemek kaşığı' },
      { name: 'Defne Yaprağı', amount: '2 adet' },
      { name: 'Kekik, Tane Karabiber & Tuz', amount: '1 çk kekik, 5-6 tane karabiber, 1.5 çk tuz' },
      { name: 'Sıcak Su veya Et Suyu', amount: '2.5 su bardağı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kalın tabanlı tencerede tereyağı ve zeytinyağını kızdırın. Etleri yüksek ateşte mühürleyip suyunu saldıktan sonra tamamen çekene kadar karıştırarak kavurun.', timerMinutes: 12 },
      { stepNumber: 2, text: 'Doğranmış soğanları ve sarımsakları ekleyip soğanlar yumuşayıp hafifçe karamelize olana kadar 6 dakika kavurun.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Domates salçasını ekleyip kokusu çıkana kadar 2 dakika kavurun, ardından defne yaprağı ve tane karabiberleri katın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Etlerin üzerini geçecek kadar sıcak su ekleyip tencerenin kapağını sıkıca kapatın. En kısık ateşte etler çatalla kolayca bölünecek lokum kıvamına gelene dek yaklaşık 40 dakika pişirin.', timerMinutes: 40 },
      { stepNumber: 5, text: 'Pişmenin son 5 dakikasında tuz ve kekiği ekleyip sosun hafifçe koyulaşması için 5 dakika daha kaynatın. Yanında tereyağlı pirinç pilavı veya patates püresi ile servis yapın.', timerMinutes: 5 }
    ],
    tips: [
      'Geleneksel sunum için pirinç pilavını bir kaseye bastırıp servis tabağına ters çevirin, etrafına tas kebabını sosuyla dökün.',
      'Defne yaprağı ve tane karabiber sosun et kokusunu dengeleyerek derin bir aroma verir.',
      'Dilerseniz son 15 dakikada içine küp patates ve havuç da ekleyebilirsiniz.'
    ],
    tags: ['Etli', 'Lokanta Usulü', 'Klasik'],
    imageUrl: '/recipes/m-19.jpg'
  },
  {
    id: 'm-20',
    title: 'İzmir Köfte',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege / İzmir Mutfağı',
    description: 'Kimyonlu parmak anne köftelerinin elma dilim patateslerle hafifçe kızartılıp yeşil biber, domates dilimleri ve kekikli salçalı sos banyosunda fırınlandığı, suyu ekmek banmalık nefis İzmir köfte.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 30,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 410, protein: 25, carbs: 32, fat: 20, fiber: 4 },
    ingredients: [
      { name: 'Orta Yağlı Dana Kıyma', amount: '450g' },
      { name: 'Kuru Soğan', amount: '1 adet rendelenip suyu sıkılmış' },
      { name: 'Bayat Ekmek İçi veya Galeta Unu', amount: 'Yarım su bardağı' },
      { name: 'Yumurta', amount: '1 adet' },
      { name: 'Patates', amount: '3 adet büyük, elma dilim kesilmiş' },
      { name: 'Yeşil Sivri Biber', amount: '4 adet iri doğranmış' },
      { name: 'Domates', amount: '2 adet halka dilimlenmiş' },
      { name: 'Domates Salçası', amount: '1.5 yemek kaşığı' },
      { name: 'Zeytinyağı', amount: '3 yemek kaşığı (kızartma/sos için)' },
      { name: 'Kimyon, Kekik, Karabiber & Tuz', amount: '1\'er çay kaşığı' },
      { name: 'Sıcak Su', amount: '2 su bardağı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kıyma, rendelenmiş soğan, yumurta, galeta unu, kimyon, karabiber ve tuzu 6-7 dakika yoğurun. Harçtan parmak şeklinde uzun köfteler hazırlayın.', timerMinutes: 8 },
      { stepNumber: 2, text: 'Elma dilim kestiğiniz patatesleri geniş tavada az zeytinyağında dışları hafifçe mühürlenip sarı renk alana kadar 5-6 dakika soteleyin ve fırın kabına alın.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Aynı tavada köfteleri de dışları kızarana kadar 4 dakika çevirerek mühürleyin (tam pişmeyecek, fırında sosla pişecek).', timerMinutes: 4 },
      { stepNumber: 4, text: 'Fırın tepsisine patatesleri ve köfteleri yan yana sıra halinde dizin; aralarına domates dilimleri ve yeşil sivri biberleri yerleştirin.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Tavada kalan yağda domates salçasını 1 dakika kavurup sıcak su ve kekikle açın; bu sosu köfte ve patateslerin üzerine eşitçe gezdirin.', timerMinutes: 3 },
      { stepNumber: 6, text: 'Önceden ısıtılmış 200°C alt-üst ayarlı fırında patatesler yumuşayıp sos özleşene kadar 25-30 dakika pişirin. Sıcak servis yapın.', timerMinutes: 28 }
    ],
    tips: [
      'Patates ve köfteleri önceden tavada hafifçe mühürlemek hem fırın süresini kısaltır hem de sosun içinde dağılmalarını önler.',
      'Köfte harcına ekleyeceğiniz 2 yemek kaşığı ince kıyılmış maydanoz ferah bir aroma katar.',
      'Yanında pirinç pilavı ve bol yeşillikli mevsim salatasıyla tam bir akşam yemeğidir.'
    ],
    tags: ['Fırın Yemeği', 'İzmir', 'Klasik'],
    imageUrl: '/recipes/m-20.jpg'
  },
  {
    id: 'm-21',
    title: 'Ezogelin Çorbası',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Gaziantep Mutfağı',
    description: 'Kırmızı mercimek, ince bulgur ve pirincin sarımsak, soğan, biber salçası, kuru nane ve sumakla kaynayıp taneli ve doyurucu bir kıvama kavuştuğu Gaziantep yöresinin meşhur şifa çorbası.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 30,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 195, protein: 8, carbs: 32, fat: 4, fiber: 6 },
    ingredients: [
      { name: 'Kırmızı Mercimek', amount: '1 su bardağı (yıkanmış)' },
      { name: 'Pirinç', amount: '2 yemek kaşığı' },
      { name: 'İnce Kısırlık Bulgur', amount: '2 yemek kaşığı' },
      { name: 'Kuru Soğan', amount: '1 adet küçük, çok ince doğranmış' },
      { name: 'Sarımsak', amount: '2 diş ezilmiş' },
      { name: 'Domates & Biber Salçası', amount: '1 yk domates, 1 yk tatlı biber salçası' },
      { name: 'Tereyağı & Zeytinyağı', amount: '1 yk tereyağı, 1 yk zeytinyağı' },
      { name: 'Kuru Nane & Pul Biber & Sumak', amount: '1 tatlı kaşığı nane, 1 çk pul biber, yarım çk sumak' },
      { name: 'Sıcak Su veya Et Suyu', amount: '7 su bardağı (1.4 litre)' },
      { name: 'Tuz & Karabiber', amount: '1.5 çk tuz, yarım çk karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yıkanmış kırmızı mercimek, pirinç ve bulguru 6 su bardağı sıcak suyla tencereye alıp kısık ateşte bakliyatlar tamamen yumuşayıp açılana kadar 20 dakika haşlayın.', timerMinutes: 20 },
      { stepNumber: 2, text: 'Ayrı bir sos tavasında tereyağı ve zeytinyağını eritip ince doğranmış soğan ve sarımsağı pembeleşene kadar 4 dakika kavurun.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Kavrulmuş soğanların üzerine domates ve biber salçasını ekleyip 2 dakika kokusu çıkana dek çevirin; ardından kuru nane, pul biber ve sumağı ekleyip ocağı kapatın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Hazırladığınız salçalı naneli sosu haşlanan çorbaya aktarıp 1 su bardağı daha sıcak su ve tuzu/karabiberi ekleyin.', timerMinutes: 2 },
      { stepNumber: 5, text: 'Çorbayı kısık ateşte tüm tatlar bütünleşip kıvam bağlayana dek 8-10 dakika daha kaynatın (blenderdan geçirmeden taneli bırakın veya yarısını çok hafif çektirin). Limon dilimleriyle sıcak servis yapın.', timerMinutes: 9 }
    ],
    tips: [
      'Gerçek Ezogelin çorbası pürüzsüz çekilmez, içindeki bulgur ve pirinç taneleri hafifçe hissedilir.',
      'Pişip dinlendikçe bulgur suyu çekip koyulaşacağı için servis öncesi az sıcak suyla kıvamını açabilirsiniz.',
      'Bir tutam sumak Antep usulü hafif ekşimsi derinliği verir.'
    ],
    tags: ['Çorba', 'Gaziantep', 'Doyurucu'],
    imageUrl: '/recipes/m-21.jpg'
  },
  {
    id: 'm-22',
    title: 'Somon Fileto',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / İskandinav',
    description: 'Zeytinyağı, sarımsak, taze dereotu ve limon kabuğuyla marine edilmiş Omega-3 deposu somon filetonun derisi çıtır içi sulu ve pembe kalacak şekilde döküm tavada tereyağıyla mühürlenerek sunulması.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 12,
    servings: 2,
    difficulty: 'Kolay',
    nutrition: { calories: 380, protein: 34, carbs: 2, fat: 26, fiber: 0.5 },
    ingredients: [
      { name: 'Derili Somon Fileto', amount: '2 dilim (her biri 200g)' },
      { name: 'Zeytinyağı', amount: '2 yemek kaşığı' },
      { name: 'Tereyağı', amount: '1 yemek kaşığı' },
      { name: 'Sarımsak', amount: '2 diş bıçak sırtıyla ezilmiş' },
      { name: 'Limon', amount: '1 adet (yarısının suyu, diğer yarısı dilimli)' },
      { name: 'Taze Biberiye veya Dereotu', amount: '2 dal' },
      { name: 'Deniz Tuzu & Tane Karabiber', amount: '1 çk tuz, yarım çk karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Somon filetoları kağıt havluyla iyice kurulayın. Her iki yüzünü zeytinyağı, deniz tuzu ve taze çekilmiş karabiberle ovup oda sıcaklığında 10 dakika bekletin.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Yapışmaz veya döküm tavayı orta-yüksek ateşte ısıtıp 1 yemek kaşığı zeytinyağı ekleyin. Somonları derili tarafları alta gelecek şekilde tavaya yerleştirip spatulayla 10 saniye hafifçe bastırın ki deri kıvrılmasın.', timerMinutes: 1 },
      { stepNumber: 3, text: 'Derili tarafı hiç oynatmadan 4-5 dakika çıtır çıtır olana kadar pişirin; balığın yan kısmından renginin yarıdan yukarı doğru açık pembeye döndüğünü göreceksiniz.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Filetoları dikkatlice çevirin. Tavaya tereyağı, ezilmiş sarımsaklar ve biberiyeyi atın; eriyen aromatik yağı kaşıkla somonların üzerine gezdirerek 3 dakika daha pişirin.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Ocaktan almadan hemen önce yarım limon suyunu sıkın. Yanında roka salatası veya haşlanmış kuşkonmaz/brokoli ile sıcak servis yapın.', timerMinutes: 1 }
    ],
    tips: [
      'Somonu gereğinden uzun pişirirseniz kurur; ortası hafif sulu ve yumuşak kaldığında en lezzetli formundadır.',
      'Balığı tavaya koymadan önce mutlaka kağıt havluyla kurulayın; aksi halde derisi çıtır olmaz.',
      'Limon suyunu pişmenin en sonunda eklerseniz tereyağını kesmez ve ferahlığını korur.'
    ],
    tags: ['Balık', 'Omega-3', 'Hafif'],
    imageUrl: '/recipes/m-22.jpg'
  },
  {
    id: 'm-23',
    title: 'Tavuk Çorbası',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Kemikli tavuk budu ve havuç-kerevizle kaynatılmış şifalı ev yapımı tavuk suyuna arpa şehriye eklenip yumurtalı limonlu terbiyeyle bağlanan, bol maydanoz ve karabiberli klasik anne usulü şifa çorbası.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 35,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 210, protein: 16, carbs: 18, fat: 8, fiber: 1.5 },
    ingredients: [
      { name: 'Kemikli Tavuk But (2 adet)', amount: '400g' },
      { name: 'Arpa Şehriye (veya tel şehriye)', amount: 'Yarım su bardağı' },
      { name: 'Havuç', amount: '1 adet küçük küp veya rendelenmiş' },
      { name: 'Kereviz Sapı veya Patates', amount: '1 küçük dal (isteğe bağlı aroma için)' },
      { name: 'Sarımsak', amount: '2 diş ince kıyılmış' },
      { name: 'Tereyağı', amount: '1.5 yemek kaşığı' },
      { name: 'Buğday Unu', amount: '1 yemek kaşığı' },
      { name: 'Yumurta Sarısı & Limon Suyu', amount: '1 yumurta sarısı, yarım limon suyu (terbiye için)' },
      { name: 'Taze Maydanoz', amount: '1/4 demet ince kıyılmış' },
      { name: 'Tuz & Taze Çekilmiş Karabiber', amount: '1.5 çk tuz, 1 çk karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tavuk butlarını 7 su bardağı su, yarım çay kaşığı tuz ve kereviz sapıyla tencereye alıp tavuk etleri kemikten kolayca ayrılana kadar 25 dakika haşlayın.', timerMinutes: 25 },
      { stepNumber: 2, text: 'Tavukları çıkarıp ılıyınca derisinden ayırıp didikleyin; tavuk suyunu ince süzgeçten geçirip kenara ayırın.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Aynı tencerede tereyağını eritip doğranmış havuç ve sarımsağı 3 dakika soteleyin. Unu ekleyip 1 dakika kokusu çıkana kadar kavurun.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Süzdüğünüz sıcak tavuk suyunu çırparak tencereye dökün. Kaynayınca arpa şehriyeyi ve didiklenen tavuk etlerini ekleyip şehriyeler yumuşayana dek 10 dakika pişirin.', timerMinutes: 10 },
      { stepNumber: 5, text: 'Bir kasede yumurta sarısı ve limon suyunu çırpıp çorbadan 1 kepçe sıcak suyla ılıştırın ve tencereye karıştırarak dökün. 2 dakika daha kaynatıp tuz, bol karabiber ve ince kıyılmış maydanoz ekleyerek sıcak servis yapın.', timerMinutes: 3 }
    ],
    tips: [
      'Kemikli tavuk but kullanmak göğüs etine göre çorba suyuna gerçek kolajen ve lezzet katar.',
      'Terbiye yerine şehriye ile sade bırakmak isterseniz un ve yumurta sarısı adımını atlayabilirsiniz.',
      'Servis sırasında taze limon sıkmak ve bol taze çekilmiş karabiber eklemek şifasını artırır.'
    ],
    tags: ['Şifa', 'Çorba', 'Pratik'],
    imageUrl: '/recipes/m-23.jpg'
  },
  {
    id: 'm-24',
    title: 'Biber Dolması',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Etli veya zeytinyağlı taze dolmalık biberlerin pirinç, rendelenmiş domates, taze nane, dereotu ve baharatlı iç harçla doldurulup domates kapaklı ve salçalı sos içinde ağır ateşte lokum gibi pişirildiği klasik ev yemeği.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 35,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 265, protein: 8, carbs: 40, fat: 8, fiber: 4 },
    ingredients: [
      { name: 'Orta Boy Dolmalık Yeşil Biber', amount: '10-12 adet' },
      { name: 'Baldo veya Osmancık Pirinç', amount: '1.5 su bardağı (yıkanmış)' },
      { name: 'Orta Yağlı Kıyma (veya zeytinyağlı için ek soğan)', amount: '200g' },
      { name: 'Kuru Soğan', amount: '2 adet ince doğranmış' },
      { name: 'Olgun Domates', amount: '3 adet (2\'si harca rendelenmiş, 1\'i kapak için)' },
      { name: 'Domates Salçası', amount: '1.5 yemek kaşığı' },
      { name: 'Zeytinyağı', amount: '4 yemek kaşığı' },
      { name: 'Taze Maydanoz & Dereotu & Nane', amount: '1/4\'er demet ince kıyılmış' },
      { name: 'Kuru Nane, Karabiber, Pul Biber & Tuz', amount: '1 tatlı kaşığı kuru nane, 1\'er çk baharatlar' },
      { name: 'Sıcak Su', amount: '2 su bardağı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Dolmalık biberlerin sap kısımlarını parmağınızla bastırıp çevirerek çıkarın ve içindeki çekirdekleri temizleyip yıkayın.', timerMinutes: 6 },
      { stepNumber: 2, text: 'Geniş kasede yıkanmış pirinç, kıyma, ince doğranmış soğan, 2 rendelenmiş domates, 1 yemek kaşığı salça, 3 yemek kaşığı zeytinyağı, kıyılmış yeşillikler, kuru nane, karabiber, pul biber ve tuzu iyice karıştırın.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Biberlerin içini pirinçlerin şişme payını bırakacak şekilde üstten 1 parmak boşluk kalana kadar doldurun (asla bastırarak sıkıştırmayın).', timerMinutes: 8 },
      { stepNumber: 4, text: 'Kestiğiniz domates parçalarını biberlerin ağızlarına kapak olarak kapatın ve biberleri dik şekilde tencereye yan yana dizin.', timerMinutes: 4 },
      { stepNumber: 5, text: 'Kalan yarım yemek kaşığı salçayı 2 su bardağı sıcak su ve 1 yemek kaşığı zeytinyağıyla açıp biberlerin aralarından tencereye dökün (su biberlerin yarısına gelmeli).', timerMinutes: 2 },
      { stepNumber: 6, text: 'Kapağı kapalı şekilde kaynadıktan sonra kısık ateşte pirinçler ve biberler tamamen yumuşayana kadar 35 dakika pişirin. 10 dakika dinlendirip yanında yoğurtla servis edin.', timerMinutes: 35 }
    ],
    tips: [
      'Biberlerin alt kısmına bıçak ucuyla 1-2 minik delik açarsanız pişme suyu içine girer ve pirinçler çiğ kalmaz.',
      'Harcı doldururken bastırmazsanız pirinçler tane tane kabarır.',
      'Zeytinyağlı versiyonu için kıymayı çıkarıp soğanı 3 adede çıkarın ve harca 1 yemek kaşığı kuş üzümü ile 1 çay kaşığı tarçın ekleyin.'
    ],
    tags: ['Dolma', 'Tencere Yemeği', 'Geleneksel'],
    imageUrl: '/recipes/m-24.jpg'
  },
  {
    id: 'm-25',
    title: 'Kuru Köfte',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Dışı gevrek kızarmış içi sulu ve yumuşacık anne usulü tava köftesi. Rendelenmiş soğan, sarımsak, kimyon ve maydanozla yoğrulup dinlendirilmiş kıymanın az yağda nar gibi kızartılıp yanında çıtır patatesle sunulduğu klasik lezzet.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 360, protein: 26, carbs: 12, fat: 23, fiber: 1.5 },
    ingredients: [
      { name: 'Orta Yağlı Dana Kıyma', amount: '500g' },
      { name: 'Kuru Soğan', amount: '1 adet büyük, ince rendelenip suyu sıkılmış' },
      { name: 'Yumurta', amount: '1 adet' },
      { name: 'Bayat Ekmek İçi veya Galeta Unu', amount: 'Yarım su bardağı' },
      { name: 'Sarımsak', amount: '2 diş ezilmiş' },
      { name: 'Taze Maydanoz', amount: '1/4 demet çok ince kıyılmış' },
      { name: 'Kimyon & Karabiber & Pul Biber', amount: '1.5 çk kimyon, 1\'er çk biberler' },
      { name: 'Tuz', amount: '1.5 çay kaşığı' },
      { name: 'Sıvı Yağ (kızartmak için)', amount: '4 yemek kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş bir kaba kıyma, suyu sıkılmış soğan, yumurta, galeta unu, ezilmiş sarımsak, ince kıyılmış maydanoz, kimyon, karabiber, pul biber ve tuzu alın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Harç homojen ve macun kıvamında olana dek 8-10 dakika kuvvetlice yoğurun. Üzerini kapatıp buzdolabında en az 30 dakika dinlendirin.', timerMinutes: 35 },
      { stepNumber: 3, text: 'Dinlenen harçtan ceviz büyüklüğünde parçalar koparıp elinizde yuvarlayarak hafif yassı köfte şekli verin.', timerMinutes: 6 },
      { stepNumber: 4, text: 'Geniş tavada sıvı yağı orta-yüksek ateşte ısıtın. Köfteleri tavaya dizip her iki yüzünü 3-4\'er dakika nar gibi koyu altın rengi alana dek kızartın.', timerMinutes: 8 },
      { stepNumber: 5, text: 'Kızaran köfteleri kağıt havlu serili tabağa alıp fazla yağını çektirin. Yanında elma dilim patates kızartması, piyaz ve domates-biberle sıcak servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Kıymayı kasaba iki kez çektirirseniz anne köftesi gibi pürüzsüz ve dağılmayan bir doku elde edersiniz.',
      'Kızartma yağının çok kızgın olması köftelerin yağ çekmesini engeller ve suyunu içine hapseder.',
      'Soğuduktan sonra sandviç veya ekmek arası piknik menüsü olarak da harika olur.'
    ],
    tags: ['Anne Yemeği', 'Köfte', 'Pratik'],
    imageUrl: '/recipes/m-25.jpg'
  },
  {
    id: 'm-26',
    title: 'Patlıcan Musakka',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Küp veya halka doğranıp kızartılmış patlıcan katmanlarının baharatlı domatesli kıyma harcı ve isteğe bağlı hafif beşamel veya sade salçalı sosla fırında özleştiği, Türk ve Akdeniz mutfağının baş tacı musakka.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 30,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 355, protein: 19, carbs: 18, fat: 23, fiber: 6 },
    ingredients: [
      { name: 'Kemer Patlıcan', amount: '4 adet orta boy (alacalı soyulup halka doğranmış)' },
      { name: 'Orta Yağlı Dana Kıyma', amount: '350g' },
      { name: 'Kuru Soğan', amount: '1 adet büyük, yemeklik doğranmış' },
      { name: 'Yeşil Sivri Biber', amount: '3 adet doğranmış' },
      { name: 'Domates', amount: '2 adet küp doğranmış' },
      { name: 'Sarımsak', amount: '3 diş ince kıyılmış' },
      { name: 'Domates Salçası', amount: '1.5 yemek kaşığı' },
      { name: 'Zeytinyağı', amount: '4 yemek kaşığı' },
      { name: 'Taze Maydanoz', amount: '1/4 demet' },
      { name: 'Tuz, Karabiber & Pul Biber', amount: '1\'er çay kaşığı' },
      { name: 'Sıcak Su', amount: '1.5 su bardağı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Halka veya kalın yarım ay doğradığınız patlıcanları tuzlu suda 20 dakika bekletip süzün ve havluyla kurulayın.', timerMinutes: 20 },
      { stepNumber: 2, text: 'Geniş tavada 3 yemek kaşığı zeytinyağında patlıcanları önlü arkalı hafifçe altın rengi alana dek kızartıp kağıt havluya alın (veya fırında 200°C\'de 15 dk közleyin).', timerMinutes: 10 },
      { stepNumber: 3, text: 'Aynı tavada kıymayı kavurup suyunu çektirin. Soğan, sarımsak ve yeşil biberleri ekleyip 4 dakika soteleyin; domatesleri, 1 yemek kaşığı salçayı ve baharatları ilave edip 5 dakika pişirin.', timerMinutes: 10 },
      { stepNumber: 4, text: 'Fırın kabına veya karnıyarık tenceresine kızarmış patlıcanların yarısını dizin, üzerine kıymalı harcın yarısını yayın. Kalan patlıcan ve kıymayı ikinci kat olarak yerleştirin.', timerMinutes: 4 },
      { stepNumber: 5, text: 'Kalan yarım yemek kaşığı salçayı 1.5 su bardağı sıcak suyla açıp kabın kenarından dökün. Üzerini domates ve biber dilimleriyle süsleyip 190°C fırında 25 dakika (veya ocakta kısık ateşte 20 dk) sosu özleşene dek pişirin.', timerMinutes: 25 }
    ],
    tips: [
      'Patlıcanları hafifçe kızartmak yerine yağlayıp fırınlamak yemeği çok daha hafif yapar.',
      'Pişen musakkanın üzerine kıyılmış taze maydanoz serpip yanında cacık ve pirinç pilavı ile sunun.',
      'Yunan usulü beşamel katmanı isterseniz üzerine 2 kaşık un-süt-tereyağı beşameli ve kaşar gezdirip kızartabilirsiniz.'
    ],
    tags: ['Patlıcan', 'Etli', 'Fırın Yemeği'],
    imageUrl: '/recipes/m-26.jpg'
  },
  {
    id: 'm-27',
    title: 'Tatlı Ekşi Tavuk',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / Uzakdoğu',
    description: 'Mısır nişastasıyla kaplanıp çıtır çıtır kızartılmış tavuk parçalarının; ananas, renkli biberler, elma sirkesi, bal ve soya soslu parlak tatlı-ekşi sosla wok tavada buluştuğu, yasemin pilavı eşliğinde harika Uzakdoğu klasiği.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    servings: 3,
    difficulty: 'Orta',
    nutrition: { calories: 410, protein: 27, carbs: 46, fat: 13, fiber: 2.5 },
    ingredients: [
      { name: 'Tavuk Göğsü', amount: '450g lokmalık küp doğranmış' },
      { name: 'Mısır Nişastası', amount: '4 yemek kaşığı (kaplama) + 1 yk (sos için)' },
      { name: 'Yumurta Akı', amount: '1 adet' },
      { name: 'Kırmızı & Yeşil Dolmalık Biber', amount: '1\'er adet iri kare doğranmış' },
      { name: 'Kuru Soğan', amount: '1 adet iri kare doğranmış' },
      { name: 'Ananas Dilimleri (isteğe bağlı)', amount: '3 halka, küp doğranmış' },
      { name: 'Ketçap & Domates Salçası', amount: '3 yemek kaşığı ketçap' },
      { name: 'Elma Sirkesi', amount: '3 yemek kaşığı' },
      { name: 'Bal veya Esmer Şeker', amount: '2 yemek kaşığı' },
      { name: 'Soya Sosu', amount: '2 yemek kaşığı' },
      { name: 'Zencefil & Sarımsak & Susam', amount: '1 çk taze zencefil, 2 diş sarımsak, 1 yk susam' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tavuk küplerini yumurta akı, 1 yemek kaşığı soya sosu ve karabiberle karıştırıp mısır nişastasına bulayarak fazla nişastasını silkeleyin.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Küçük bir kasede sos için ketçap, elma sirkesi, bal, kalan soya sosu, yarım su bardağı su ve 1 yemek kaşığı nişastayı pürüzsüz çırpın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Geniş tavada sıvı yağı kızdırıp nişastalı tavukları altın sarısı çıtır olana kadar 6-7 dakika kızartın ve kağıt havluya alın.', timerMinutes: 7 },
      { stepNumber: 4, text: 'Wok tavada 1 yemek kaşığı yağda rendelenmiş sarımsak, zencefil, soğan ve renkli biberleri yüksek ateşte 3 dakika diri kalacak şekilde soteleyin.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Ananas küplerini ve hazırladığınız sos karışımını tavaya dökün; sos kaynayıp şeffaf parlak kıvama gelince (yaklaşık 2 dk) çıtır tavukları ekleyip 1 dakika hızlıca harmanlayın. Kavrulmuş susam serperek buharda pişmiş yasemin pilavıyla sıcak servis edin.', timerMinutes: 3 }
    ],
    tips: [
      'Tavukların çıtırlığını kaybetmemesi için sos koyulaştıktan hemen sonra tavukları ekleyin ve sadece 1 dakika çevirip ocağı kapatın.',
      'Ananas kullanmayacaksanız elma sirkesi ve bal dengesini damak tadınıza göre ayarlayabilirsiniz.',
      'Susam ve ince doğranmış taze yeşil soğanla harika bir restoran sunumu elde edersiniz.'
    ],
    tags: ['Uzakdoğu', 'Tavuk', 'Wok'],
    imageUrl: '/recipes/m-27.jpg'
  },
  {
    id: 'm-28',
    title: 'Lazanya',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / İtalyan',
    description: 'Ağır ateşte pişmiş sebzeli bolonez kıyma sosu, ipeksi muskatlı beşamel sos ve uzayan mozzarella-parmesan peynirlerinin taze lazanya yaprakları arasında kat kat dizilerek fırınlandığı İtalyan mutfağının başyapıtı.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 35,
    servings: 6,
    difficulty: 'Orta',
    nutrition: { calories: 520, protein: 28, carbs: 46, fat: 25, fiber: 3 },
    ingredients: [
      { name: 'Lazanya Yaprakları', amount: '12 adet (ön haşlama gerektirmeyen)' },
      { name: 'Dana Kıyma', amount: '450g' },
      { name: 'Kuru Soğan & Havuç & Kereviz Sapı', amount: '1 soğan, 1 küçük havuç, 1 sap kereviz (ince kıyılmış)' },
      { name: 'Sarımsak', amount: '3 diş ezilmiş' },
      { name: 'Domates Püresi (Passata)', amount: '500ml' },
      { name: 'Domates Salçası', amount: '1 yemek kaşığı' },
      { name: 'Tereyağı & Un (beşamel için)', amount: '3 yk tereyağı, 3 yk un' },
      { name: 'Süt (beşamel için)', amount: '3 su bardağı (600ml)' },
      { name: 'Rendelenmiş Mozzarella & Parmesan', amount: '200g mozzarella, 50g parmesan' },
      { name: 'Kekik, Fesleğen, Muskat, Tuz & Karabiber', amount: '1\'er çay kaşığı otlar, 1 çimdik muskat' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Bolonez sos için 2 yemek kaşığı zeytinyağında ince doğranmış soğan, havuç ve kereviz sapını 5 dakika yumuşayana dek soteleyin; sarımsak ve kıymayı ekleyip suyunu çekene dek kavurun.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Domates salçasını 1 dakika kavurup domates püresi, yarım bardak su, kekik, fesleğen, tuz ve karabiberi ekleyin. Kısık ateşte 15 dakika özleşene kadar pişirin.', timerMinutes: 15 },
      { stepNumber: 3, text: 'Beşamel için tencerede tereyağını eritin, unu ekleyip 2 dakika kavurun. Sütü azar azar sürekli çırparak ekleyin, kaynayıp koyulaşana dek 5 dakika pişirin; tuz, karabiber ve muskat rendesini katın.', timerMinutes: 7 },
      { stepNumber: 4, text: 'Dikdörtgen fırın kabının tabanına ince bir kat beşamel ve bolonez sürün. Üzerine yan yana lazanya yapraklarını dizin; ardından sırasıyla bolonez, beşamel ve mozzarella serpin. Bu katmanları 3-4 kat tekrarlayın.', timerMinutes: 8 },
      { stepNumber: 5, text: 'En üst kata bol beşamel, mozzarella ve parmesan peyniri yayın. Üzerini yağlı kağıt + folyo ile kapatıp 190°C fırında 20 dakika pişirin.', timerMinutes: 20 },
      { stepNumber: 6, text: 'Üzerindeki folyoyu alıp peynirler nar gibi kızarana dek 15 dakika daha fırınlayın. Fırından çıkınca katmanların oturması için mutlaka 10 dakika dinlendirip dilimleyerek servis edin.', timerMinutes: 15 }
    ],
    tips: [
      'Lazanyayı kesmeden önce 10 dakika bekletmek dilimlerin dağılmadan kalıp gibi çıkmasını sağlar.',
      'Beşamel sosun biraz akışkan olması ön haşlamasız lazanya yapraklarının tam yumuşamasını garantiler.',
      'Yanında taze roka ve balsamikli yeşil salata ile harika dengelenir.'
    ],
    tags: ['İtalyan', 'Makarna', 'Fırın Yemeği'],
    imageUrl: '/recipes/m-28.jpg'
  },
  {
    id: 'm-29',
    title: 'Smash Burger',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / Amerikan',
    description: 'Kızgın döküm tavada spatulayla incecik ezilerek kenarları dantel gibi çıtır karamelize olmuş çift dana döş köftesi, erimiş cheddar peyniri, karamelize soğan, kornişon turşu ve özel burger sosuyla yumuşacık brioche ekmeğinde efsane burger.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 10,
    servings: 2,
    difficulty: 'Kolay',
    nutrition: { calories: 620, protein: 35, carbs: 36, fat: 36, fiber: 2 },
    ingredients: [
      { name: '%20 Yağlı Dana Döş Kıyma (tek çekim)', amount: '360g (4 adet 90g top)' },
      { name: 'Brioche Burger Ekmeği', amount: '2 adet taze' },
      { name: 'Cheddar Peyniri', amount: '4 dilim' },
      { name: 'Tereyağı', amount: '1 yemek kaşığı (ekmekleri kızartmak için)' },
      { name: 'Kornişon Turşu', amount: '4 adet ince uzun dilimlenmiş' },
      { name: 'Karamelize Soğan veya Kırmızı Soğan', amount: '1 adet ince halka' },
      { name: 'Mayonez, Ketçap & Hardal (burger sosu için)', amount: '2 yk mayonez, 1 yk ketçap, 1 tatlı kaşığı hardal' },
      { name: 'Deniz Tuzu & Taze Çekilmiş Karabiber', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Sos için mayonez, ketçap, hardal, 1 çay kaşığı ince doğranmış kornişon turşu ve 1 çay kaşığı turşu suyunu küçük kasede karıştırın.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Brioche burger ekmeklerini ortadan ikiye kesip iç yüzlerine hafifçe tereyağı sürün ve sıcak tavada 1-2 dakika altın sarısı olana dek kızartıp alın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Döküm tavayı en yüksek ateşte dumanı çıkana kadar ısıtın. Hiç yoğurmadan sadece yuvarladığınız 90g\'lık kıyma toplarını tavaya koyun.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Topların üzerine küçük bir yağlı kağıt parçası koyup geniş metal spatulayla kuvvetlice bastırarak olabildiğince ince disk haline getirin. Tuz ve karabiber serpip kenarları koyu kahverengi çıtır olana dek 90 saniye pişirin.', timerMinutes: 2 },
      { stepNumber: 5, text: 'Köfteleri kazıyarak ters çevirin, hemen her köftenin üzerine birer dilim cheddar peyniri koyup 45 saniye eritin. İki köfteyi üst üste alıp kızarmış ekmeğe sos, turşu ve soğanla yerleştirerek sıcak servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Gerçek smash burger kıyması kesinlikle yoğrulmaz ve içine soğan/ekmek konmaz; gevşek dokusu sayesinde çıtır kenarlar oluşur.',
      'Tavaya yağ koymayın; döküm tava kuru ve çok sıcak olmalı ki Maillard reaksiyonuyla karamelize kabuk oluşsun.',
      'Pişirirken mutfak aspiratörünü en yüksek ayara getirmeyi unutmayın.'
    ],
    tags: ['Burger', 'Amerikan', 'Hızlı'],
    imageUrl: '/recipes/m-29.jpg'
  },
  {
    id: 'm-30',
    title: 'Levrek Buğulama',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege Mutfağı',
    description: 'Taze taze temizlenmiş levrek filetolarının yağlı kağıt veya güveç içinde halka limon, defne yaprağı, sarımsak, soğan ve zeytinyağı eşliğinde kendi buharında pamuk gibi yumuşacık pişirildiği sağlıklı Ege lezzeti.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 25,
    servings: 2,
    difficulty: 'Kolay',
    nutrition: { calories: 310, protein: 35, carbs: 8, fat: 15, fiber: 2 },
    ingredients: [
      { name: 'Taze Levrek Fileto veya Bütün Levrek', amount: '2 adet (her biri ~350g)' },
      { name: 'Kuru Soğan', amount: '1 adet ince halka doğranmış' },
      { name: 'Patates', amount: '1 adet çok ince halka dilimlenmiş' },
      { name: 'Limon', amount: '1.5 adet (ince halka dilimlenmiş)' },
      { name: 'Sarımsak', amount: '3 diş ince dilimlenmiş' },
      { name: 'Sızma Zeytinyağı', amount: '3 yemek kaşığı' },
      { name: 'Tereyağı', amount: '1 yemek kaşığı (parçalar halinde)' },
      { name: 'Defne Yaprağı & Taze Maydanoz', amount: '2 defne yaprağı, 4-5 dal maydanoz' },
      { name: 'Tuz & Taze Çekilmiş Karabiber', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Levrekleri yıkayıp kağıt havluyla kurulayın; iç ve dış yüzeylerini tuz, karabiber ve 1 yemek kaşığı zeytinyağı ile ovun.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Geniş bir parça yağlı kağıdın (veya fırın güvecinin) tabanına ince halka patates ve soğan dilimlerini dizip üzerine hafif tuz ve zeytinyağı gezdirin.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Levrekleri sebze yatağının üzerine yerleştirin. Balıkların içine ve üzerine limon halkalarını, dilimlenmiş sarımsakları, defne yapraklarını, maydanoz dallarını ve minik tereyağı parçalarını koyun.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Kalan zeytinyağını gezdirip yağlı kağıdı kenarlarından sıkıca bohça şeklinde kapatın ki buharı içinde kalsın.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Önceden ısıtılmış 195°C fırında 22-25 dakika pişirin. Fırından çıkınca kağıdı masada açıp sıcak buharı ve aromasıyla servis edin.', timerMinutes: 25 }
    ],
    tips: [
      'Patatesleri mutlaka çok ince (cips kalınlığında) dilimleyin ki balıkla aynı sürede yumuşasın.',
      'Yağlı kağıt içinde pişirme (en papillote) yöntemi balığın suyunu %100 içinde tutar ve mutfağa koku yaymaz.',
      'Yanında kırmızı soğanlı roka salatasıyla nefis bir akşam yemeği olur.'
    ],
    tags: ['Balık', 'Sağlıklı', 'Ege'],
    imageUrl: '/recipes/m-30.jpg'
  },
  {
    id: 'm-31',
    title: 'Etli Nohut',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Bir gece önceden ıslatılmış iri koçbaşı nohutların kuşbaşı dana eti, soğan, tereyağı ve biber salçasıyla ağır ateşte helmelendiği, kemik suyunun verdiği yoğun kıvamla pirinç pilavının en iyi dostu klasik tencere yemeği.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 55,
    servings: 6,
    difficulty: 'Orta',
    nutrition: { calories: 390, protein: 22, carbs: 46, fat: 13, fiber: 11 },
    ingredients: [
      { name: 'Koçbaşı Kuru Nohut', amount: '2 su bardağı (400g, akşamdan ıslatılmış)' },
      { name: 'Kuşbaşı Dana Eti', amount: '300g' },
      { name: 'Kuru Soğan', amount: '2 adet ince yemeklik doğranmış' },
      { name: 'Domates Salçası', amount: '1 yemek kaşığı' },
      { name: 'Tatlı Biber Salçası', amount: '1 yemek kaşığı' },
      { name: 'Tereyağı', amount: '2 yemek kaşığı' },
      { name: 'Zeytinyağı', amount: '2 yemek kaşığı' },
      { name: 'Kimyon, Karabiber & Tuz', amount: '1 çk kimyon, yarım çk karabiber, 1.5 çk tuz' },
      { name: 'Sıcak Su', amount: '5 su bardağı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Akşamdan en az 10 saat soğuk suda ıslatılmış nohutları süzüp tencereye alın ve üzerini geçecek temiz suda 15 dakika ön haşlama yaparak kabuk ve köpüklerini alın.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Başka bir tencerede tereyağı ve zeytinyağını ısıtıp etleri suyunu salıp çekene kadar 10 dakika kavurun.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Doğranmış soğanları ekleyip pembeleşene dek 5 dakika soteleyin; ardından domates ve biber salçalarını katıp 2 dakika kokusu çıkana kadar kavurun.', timerMinutes: 7 },
      { stepNumber: 4, text: 'Süzülmüş nohutları, kimyonu ve karabiberi ekleyip sosla 2 dakika karıştırın.', timerMinutes: 2 },
      { stepNumber: 5, text: 'Nohutların üzerini 2 parmak geçecek kadar sıcak su ekleyin. Kaynadıktan sonra kısık ateşte nohut ve etler tamamen yumuşayıp suyu bağlanana dek (normal tencerede 45-50 dk, düdüklüde 20 dk) pişirin. Son 5 dakikada tuzu katıp 10 dk dinlendirin.', timerMinutes: 45 }
    ],
    tips: [
      'Nohutu ıslattığınız suya bir çay kaşığı karbonat veya 1 yemek kaşığı tuz atmak kabuklarının kolay yumuşamasını sağlar (pişirmeden önce mutlaka durulayın).',
      'İçine ekleyeceğiniz bir adet kemik veya et suyu yemeğin kıvamını lokanta seviyesine taşır.',
      'Yanında tereyağlı pirinç pilavı ve turşu ile servis edin.'
    ],
    tags: ['Bakliyat', 'Etli', 'Tencere Yemeği'],
    imageUrl: '/recipes/m-31.jpg'
  },
  {
    id: 'm-32',
    title: 'Karnabahar Graten',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Modern Türk',
    description: 'Diri kalacak şekilde haşlanmış karnabahar çiçeklerinin muskatlı kremamsı beşamel sos, kaşar peyniri ve tereyağlı galeta unu kaplamasıyla fırında altın sarısı kızartıldığı, sebze sevmeyenlere bile karnabaharı sevdiren lezzet.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 25,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 340, protein: 14, carbs: 24, fat: 21, fiber: 4 },
    ingredients: [
      { name: 'Orta Boy Karnabahar', amount: '1 adet (çiçeklerine ayrılmış)' },
      { name: 'Süt', amount: '2.5 su bardağı (500ml, artı haşlama suyuna yarım bardak)' },
      { name: 'Tereyağı', amount: '2 yemek kaşığı' },
      { name: 'Buğday Unu', amount: '2.5 yemek kaşığı' },
      { name: 'Rendelenmiş Kaşar Peyniri', amount: '1.5 su bardağı (150g)' },
      { name: 'Galeta Unu veya Ekmek Kırıntısı', amount: '2 yemek kaşığı (üzeri için çıtır katman)' },
      { name: 'Muskat Rendesi, Tuz & Beyaz/Karabiber', amount: '1 çimdik muskat, 1.5 çk tuz, yarım çk karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Karnabahar çiçeklerini kaynayan tuzlu suya yarım çay bardağı süt ekleyerek (kokusunu alır ve beyaz tutar) sadece 7-8 dakika hafif diri kalacak şekilde haşlayın ve iyice süzün.', timerMinutes: 8 },
      { stepNumber: 2, text: 'Beşamel sos için tencerede tereyağını eritin, unu ekleyip kısık ateşte kokusu çıkana kadar 3 dakika kavurun.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Sütü azar azar sürekli çırparak una ilave edin. Kaynayıp muhallebi kıvamına gelince tuz, karabiber, muskat rendesi ve kaşar peynirinin yarısını ekleyip eritin.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Haşlanıp suyu süzülmüş karnabaharları yağlanmış fırın kabına yerleştirin ve sıcak beşamel sosu her yerine eşitçe dökün.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Üzerine kalan kaşar peyniri ve galeta ununu serpin. Önceden ısıtılmış 200°C alt-üst ayarlı fırında üzeri kabarıp nar gibi kızarana dek 22-25 dakika pişirin.', timerMinutes: 24 }
    ],
    tips: [
      'Haşlama suyuna yarım çay bardağı süt veya birkaç damla limon suyu eklerseniz evde karnabahar kokusu oluşmaz.',
      'Karnabaharları çok haşlarsanız fırında sulanır; mutlaka hafif diri (al dente) bırakın.',
      'Sosu hazırlarken içine 1 çay kaşığı Dijon hardal eklerseniz nefis bir Fransız graten dokunuşu yakalarsınız.'
    ],
    tags: ['Fırın', 'Vejetaryen', 'Peynirli'],
    imageUrl: '/recipes/m-32.jpg'
  },
  {
    id: 'm-33',
    title: 'Mantar Güveç',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Kültür veya kestane mantarlarının tereyağı, sarımsak, yeşil-kırmızı biber, domates ve kekikle yüksek ateşte sotelenip toprak güveç kaplarında erimiş kaşar peyniri altında fırınlandığı iştah açıcı güveç yemeği.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 230, protein: 12, carbs: 9, fat: 16, fiber: 3 },
    ingredients: [
      { name: 'Kültür veya Kestane Mantarı', amount: '600g (nemli bezle silinip iri doğranmış)' },
      { name: 'Kırmızı Kapya & Yeşil Sivri Biber', amount: '1 kapya, 2 sivri biber (doğranmış)' },
      { name: 'Domates', amount: '2 adet kabuksuz küp doğranmış' },
      { name: 'Kuru Soğan & Sarımsak', amount: '1 küçük soğan, 3 diş sarımsak' },
      { name: 'Tereyağı & Zeytinyağı', amount: '2 yk tereyağı, 1 yk zeytinyağı' },
      { name: 'Rendelenmiş Kaşar Peyniri', amount: '1 su bardağı (100g)' },
      { name: 'Kekik, Pul Biber, Tuz & Karabiber', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Mantarları yıkamadan nemli bezle temizleyip iri dilimler halinde doğrayın (su çekmemesi için iri doğranır).', timerMinutes: 5 },
      { stepNumber: 2, text: 'Geniş tavada tereyağı ve zeytinyağını iyice kızdırın. Önce doğranmış soğan, sarımsak ve biberleri 3 dakika yüksek ateşte soteleyin.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Mantarları tavaya ekleyip yüksek ateşte hiç kapağını kapatmadan suyunu salıp tekrar çekene dek 7-8 dakika kavurun.', timerMinutes: 8 },
      { stepNumber: 4, text: 'Küp domatesleri, kekiği, pul biberi, tuzu ve karabiberi ekleyip 3 dakika daha pişirin.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Harcı porsiyonluk toprak güveç kaplarına bölüştürün, üzerlerine bolca rendelenmiş kaşar peyniri serpip 210°C fırının üst rafında peynirler eriyip kızarana dek 10 dakika fırınlayın.', timerMinutes: 10 }
    ],
    tips: [
      'Mantarları asla suyun altında yıkayıp bekletmeyin; sünger gibi su çeker ve pişerken lezzetini kaybeder.',
      'Tuzu mantarlar suyunu salıp çektikten sonra eklerseniz çok daha az sulanır.',
      'Dilerseniz tavuk sote veya sucuk dilimleri ekleyerek ana yemek boyutunu zenginleştirebilirsiniz.'
    ],
    tags: ['Güveç', 'Vejetaryen', 'Peynirli'],
    imageUrl: '/recipes/m-33.jpg'
  },
  {
    id: 'm-34',
    title: 'Tavuk Fajita',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / Meksika',
    description: 'Lime suyu, kimyon, sarımsak ve tütsülenmiş toz biberle marine edilmiş tavuk şeritlerinin, rengarenk kapya-yeşil biber ve soğan halkalarıyla cızırdayan döküm tavada yüksek ateşte mühürlenip tortilla, guacamole ve ekşi kremayla sunulduğu Meksika şöleni.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 12,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 390, protein: 30, carbs: 28, fat: 17, fiber: 4 },
    ingredients: [
      { name: 'Tavuk Göğsü veya Kemiksiz But', amount: '550g jülyen uzun şerit kesilmiş' },
      { name: 'Kırmızı, Sarı & Yeşil Dolmalık Biber', amount: '1\'er adet jülyen doğranmış' },
      { name: 'Kuru Soğan veya Kırmızı Soğan', amount: '1 adet büyük, yarım ay doğranmış' },
      { name: 'Zeytinyağı', amount: '3 yemek kaşığı' },
      { name: 'Misket Limonu (Lime) veya Limon Suyu', amount: '1 adet taze sıkılmış' },
      { name: 'Sarımsak', amount: '2 diş ezilmiş' },
      { name: 'Kimyon & Toz Kırmızı Biber & Kekik', amount: '1.5 çk kimyon, 1.5 çk toz biber, 1 çk kekik' },
      { name: 'Tortilla Lavaş Ekmeği', amount: '6-8 adet ısıtılmış' },
      { name: 'Tuz & Karabiber & Acı Pul Biber', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş bir kapta 2 yemek kaşığı zeytinyağı, lime suyu, ezilmiş sarımsak, kimyon, toz kırmızı biber, kekik, tuz ve karabiberi karıştırın. Tavuk şeritlerini ekleyip harmanlayarak 20 dakika marine edin.', timerMinutes: 20 },
      { stepNumber: 2, text: 'Döküm tavayı en yüksek ateşte iyice kızdırın. Kalan 1 yemek kaşığı yağda jülyen biberleri ve soğanları hafif çıtır kalacak ve kenarları yanık iz alacak şekilde 4 dakika hızlıca soteleyip kenara alın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Aynı kızgın tavaya marine edilmiş tavuk şeritlerini tek kat halinde yayın. Yüksek ateşte her yüzünü 3-4 dakika karamelize olana dek mühürleyin.', timerMinutes: 7 },
      { stepNumber: 4, text: 'Kızaran tavukların üzerine kenara aldığınız renkli biber ve soğanları geri ekleyip 1 dakika tüm aromaların buluşmasını sağlayın.', timerMinutes: 1 },
      { stepNumber: 5, text: 'Tavayı cızırdayan haliyle masaya getirin. Isıtılmış tortilla ekmekleri, süzme yoğurt veya guacamole sos eşliğinde dürüm yaparak servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Sebzeleri tavuklarla aynı anda koymak yerine ayrı soteleyip en son birleştirirseniz biberler yumuşayıp lapalaşmaz, rengi canlı kalır.',
      'Marineye ekleyeceğiniz yarım çay kaşığı bal veya esmer şeker tavukların dışı için enfes bir karamelizasyon sağlar.',
      'Tortillaları kuru tavada 20\'şer saniye ısıtıp temiz bir beze sararak masaya getirin.'
    ],
    tags: ['Meksika', 'Tavuk', 'Dürüm'],
    imageUrl: '/recipes/m-34.jpg'
  },
  {
    id: 'm-35',
    title: 'İslim Kebabı',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Gaziantep Mutfağı',
    description: 'İnce uzun dilimlenip kızartılmış patlıcan şeritlerinin artı şeklinde serilip ortasına sulu anne köftesi yerleştirilerek bohça gibi sarıldığı, kürdanla tutturulmuş domates-biber şapkalı saray şıklığında kürdan kebabı.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 30,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 380, protein: 24, carbs: 16, fat: 25, fiber: 5 },
    ingredients: [
      { name: 'Uzun Kemer Patlıcan', amount: '4 adet (boylamasına 3-4 mm ince şerit kesilmiş)' },
      { name: 'Orta Yağlı Dana Kıyma', amount: '450g' },
      { name: 'Kuru Soğan', amount: '1 adet rendelenip suyu sıkılmış' },
      { name: 'Bayat Ekmek İçi veya Galeta Unu', amount: 'Yarım su bardağı' },
      { name: 'Sarımsak', amount: '2 diş ezilmiş' },
      { name: 'Çeri Domates & Yeşil Biber', amount: '8 çeri domates, 4 yeşil biber (kürdan tepesi için)' },
      { name: 'Domates Salçası', amount: '1.5 yemek kaşığı' },
      { name: 'Sıvı Yağ', amount: 'Kızartma ve sos için' },
      { name: 'Kimyon, Karabiber, Pul Biber & Tuz', amount: '1\'er çay kaşığı' },
      { name: 'Sıcak Su', amount: '1.5 su bardağı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'İnce uzun dilimlediğiniz patlıcan şeritlerini tuzlu suda 20 dakika bekletip kağıt havluyla kurulayın. Az yağda veya fırında yumuşayıp esnek hale gelene kadar önlü arkalı kızartın.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Kıyma, soğan, galeta unu, sarımsak, kimyon, tuz ve karabiberi iyice yoğurup 8-10 adet iri yuvarlak köfte şekillendirin. Kızgın tavada köftelerin dışını 4 dakika mühürleyin.', timerMinutes: 10 },
      { stepNumber: 3, text: 'İki patlıcan şeridini tabakta artı (+) şeklinde üst üste koyun. Tam ortasına 1 adet mühürlenmiş köfte yerleştirip patlıcan uçlarını sırayla üzerine kapatarak bohça yapın.', timerMinutes: 6 },
      { stepNumber: 4, text: 'Açılmaması için her bohçanın tepesine bir parça yeşil biber ve bir çeri domates geçirip kürdanla sabitleyin ve fırın kabına dizin.', timerMinutes: 4 },
      { stepNumber: 5, text: 'Tavada domates salçasını 1 dakika kavurup 1.5 su bardağı sıcak suyla açın ve kebapların aralarından tepsiye dökün. 190°C fırında sosu koyulaşıp domatesler közlenene dek 25 dakika pişirin.', timerMinutes: 25 }
    ],
    tips: [
      'Patlıcan şeritlerini çok kalın keserseniz sararken kırılır; yaklaşık 3-4 mm kalınlık en idealidir.',
      'Köfteleri önceden az yağda mühürlemek kebabın yağlı değil tam kıvamında ve sulu olmasını sağlar.',
      'Yanında tane tane pirinç pilavı ve cacıkla özel misafir sofralarına çok yakışır.'
    ],
    tags: ['Gaziantep', 'Davet Yemeği', 'Kebap'],
    imageUrl: '/recipes/m-35.jpg'
  },
  {
    id: 'm-36',
    title: 'Ispanak Yemeği',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Taze köy ıspanaklarının zeytinyağlı salçalı soğan kavurması ve pirinçle kendi suyunda besin değerini kaybetmeden pişirildiği, üzerine sarımsaklı yoğurt veya kırılmış yumurtayla harika giden demir deposu geleneksel sebze yemeği.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 220, protein: 8, carbs: 20, fat: 12, fiber: 6 },
    ingredients: [
      { name: 'Taze Ispanak', amount: '750g (iyice yıkanıp iri doğranmış)' },
      { name: 'Kuru Soğan', amount: '1 adet büyük, yemeklik doğranmış' },
      { name: 'Pirinç (veya bulgur)', amount: '3 yemek kaşığı (yıkanmış)' },
      { name: 'Domates Salçası', amount: '1 yemek kaşığı' },
      { name: 'Zeytinyağı', amount: '4 yemek kaşığı' },
      { name: 'Sarımsak', amount: '2 diş ince kıyılmış' },
      { name: 'Sıcak Su', amount: 'Yarım su bardağı (100ml)' },
      { name: 'Tuz, Karabiber & Pul Biber', amount: '1 çk tuz, yarım çk karabiber, 1 çk pul biber' },
      { name: 'Sarımsaklı Yoğurt', amount: 'Servis için yanında' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Ispanakların köklerini ayırıp sirkeli suda bekleterek toprağından tamamen arındırın; ardından durulayıp iri iri doğrayın.', timerMinutes: 8 },
      { stepNumber: 2, text: 'Geniş tencerede zeytinyağını ısıtıp doğranmış soğan ve sarımsakları pembeleşene kadar 4 dakika kavurun.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Domates salçasını ekleyip kokusu çıkana dek 2 dakika çevirin, ardından yıkanmış pirinci ekleyip 1 dakika daha kavurun.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Doğranmış ıspanakları tencereye azar azar koyun (hacmi büyük görünse de 2 dakika içinde sönecektir). Kapağını kapatıp 3 dakika kendi suyunu salmasını bekleyin.', timerMinutes: 4 },
      { stepNumber: 5, text: 'Tuz, karabiber, pul biber ve yarım su bardağı sıcak suyu ekleyip kısık ateşte pirinçler yumuşayana dek yaklaşık 12-15 dakika pişirin. Sarımsaklı yoğurtla servis yapın.', timerMinutes: 14 }
    ],
    tips: [
      'Ispanağı gereğinden fazla pişirmeyin; rengi koyulaşıp vitaminleri ölmesin, 15 dakika yeterlidir.',
      'İçine doğrayacağınız yarım yemek kaşığı tatlı biber salçası veya 1 adet havuç lezzetini artırır.',
      'Dilerseniz pişmenin son 3 dakikasında üzerine 3 adet yumurta kırıp kapağını kapatarak yumurtalı ıspanak da yapabilirsiniz.'
    ],
    tags: ['Sebze', 'Demir Deposu', 'Sağlıklı'],
    imageUrl: '/recipes/m-36.jpg'
  },
  {
    id: 'm-37',
    title: 'Domates Çorbası',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Tereyağında kavrulmuş un meyanesinin olgun domates rendesi, salça ve sütle pürüzsüz kadifemsi kıvama getirildiği, üzerine taze rendelenmiş kaşar peyniri ve sarımsaklı çıtır krutonlarla sunulan klasik domates çorbası.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 210, protein: 7, carbs: 22, fat: 11, fiber: 2.5 },
    ingredients: [
      { name: 'Olgun Domates', amount: '5 adet büyük, kabuksuz rendelenmiş' },
      { name: 'Domates Salçası', amount: '1 yemek kaşığı' },
      { name: 'Tereyağı', amount: '2 yemek kaşığı' },
      { name: 'Buğday Unu', amount: '2 yemek kaşığı' },
      { name: 'Süt (oda sıcaklığında)', amount: '1 su bardağı (200ml)' },
      { name: 'Sıcak Su veya Tavuk Suyu', amount: '4 su bardağı (800ml)' },
      { name: 'Sarımsak', amount: '1 diş ezilmiş' },
      { name: 'Rendelenmiş Kaşar Peyniri & Kruton', amount: 'Servis için bolca' },
      { name: 'Tuz, Karabiber & Toz Şeker', amount: '1 çk tuz, yarım çk karabiber, yarım çk şeker' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Orta boy tencerede tereyağını eritin. Unu ekleyip kısık ateşte kokusu çıkıp hafif krem rengini alana dek 3 dakika sürekli karıştırarak kavurun.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Domates salçasını ve ezilmiş sarımsağı ekleyip 1 dakika çevirin, hemen ardından rendelenmiş domatesleri ilave edip 5 dakika kaynatarak domatesin çiğ kokusunu alın.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Sıcak suyu (veya tavuk suyunu) topaklanmaması için bir yandan çırpma teliyle karıştırarak azar azar ekleyin ve 8 dakika orta ateşte kaynatın.', timerMinutes: 8 },
      { stepNumber: 4, text: 'Çorbayı el blenderından pürüzsüz geçirin. Ardından ocağı en kısığa alıp oda sıcaklığındaki sütü yavaşça ve sürekli karıştırarak ekleyin (kesilmemesi için süt mutlaka sıcak olmamalı ve azar azar dökülmelidir).', timerMinutes: 3 },
      { stepNumber: 5, text: 'Tuz, karabiber ve domatesin asidini kıran yarım çay kaşığı şekeri katıp 2 dakika daha ısıtın (fokurdatmadan). Kaselere alıp üzerine kaşar rendesi ve kıtır ekmekle servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Sütü eklerken çorbanın altını kısıp ılınmış süte 1 kepçe çorbadan karıştırarak ılıştırırsanız asla kesilmez.',
      'Kış aylarında taze domates tatlı değilse evde hazırlanmış yazlık domates konservesi kullanmak muhteşem lezzet verir.',
      'Üzerine birkaç yaprak taze fesleğen veya kekik harika aroma katar.'
    ],
    tags: ['Çorba', 'Klasik', 'Kaşarlı'],
    imageUrl: '/recipes/m-37.jpg'
  },
  {
    id: 'm-38',
    title: 'Kuzu İncik',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Saray Mutfağı',
    description: 'Bütün kuzu inciklerin mühürlenip arpacık soğan, sarımsak, havuç, biberiye ve salçalı et suyunda ağır ateşte kemiğinden sıyrılacak kadar pişirildiği, yanında tereyağlı patates püresi veya iç pilavla sunulan şahane davet yemeği.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 110,
    servings: 4,
    difficulty: 'Zor',
    nutrition: { calories: 590, protein: 38, carbs: 14, fat: 42, fiber: 2 },
    ingredients: [
      { name: 'Bütün Kuzu İncik', amount: '4 adet (her biri 350-400g)' },
      { name: 'Arpacık Soğan', amount: '12 adet soyulmuş bütün' },
      { name: 'Havuç', amount: '2 adet iri doğranmış' },
      { name: 'Sarımsak', amount: '6 diş bütün' },
      { name: 'Domates Salçası', amount: '1.5 yemek kaşığı' },
      { name: 'Tereyağı & Zeytinyağı', amount: '2 yk tereyağı, 2 yk zeytinyağı' },
      { name: 'Taze Biberiye & Defne Yaprağı', amount: '2 dal biberiye, 2 defne yaprağı' },
      { name: 'Tane Karabiber & Kekik & Tuz', amount: '8 tane karabiber, 1 çk kekik, 1.5 çk tuz' },
      { name: 'Sıcak Su veya Et Suyu', amount: '3 su bardağı (600ml)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kuzu incikleri kağıt havluyla kurulayıp tuz ve karabiberle ovun. Kalın tabanlı döküm tencerede zeytinyağı ve 1 yemek kaşığı tereyağını kızdırıp incikleri her yüzü koyu kahverengi olana dek toplam 10 dakika mühürleyin ve kenara alın.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Aynı tencereye soyulmuş arpacık soğan, iri havuç ve sarımsakları atıp 4 dakika kavurun; salçayı ekleyip 2 dakika daha çevirin.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Mühürlenen kuzu incikleri tekrar tencereye yerleştirin, biberiye, defne yaprağı, tane karabiber ve sıcak et suyunu ekleyin.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Tencerenin kapağını sıkıca kapatın (veya fırına dayanıklı döküm tencereyi 160°C fırına verin). Etler kemikten kendiliğinden sıyrılacak yumuşaklığa gelene dek yaklaşık 1.5 - 2 saat ağır ağır pişirin (düdüklüde 40 dk).', timerMinutes: 95 },
      { stepNumber: 5, text: 'Etleri servis tabağına alın; tencerede kalan sosu yüksek ateşte 5 dakika çektirip kalan 1 yemek kaşığı soğuk tereyağını karıştırarak parlak kıvam verin ve inciklerin üzerine dökerek patates püresiyle servis yapın.', timerMinutes: 5 }
    ],
    tips: [
      'Ağır ateşte uzun süre pişirmek etin içindeki kolajeni jelatine dönüştürür ve lokum kıvamını sağlar.',
      'Mühürleme adımını atlamayın; sosun rengi ve derinliği etin mühürlenen kabuğundan gelir.',
      'Yanında kremamsı patates püresi veya bademli iç pilav ile restoran sunumu yapabilirsiniz.'
    ],
    tags: ['Saray Mutfağı', 'Kuzu Eti', 'Özel Davet'],
    imageUrl: '/recipes/m-38.jpg'
  },
  {
    id: 'm-39',
    title: 'Çalı Fasulyesi',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege Mutfağı',
    description: 'Taze yeşil çalı fasulyelerinin soğuk kırma yöntemiyle kırılıp bol domates, soğan, sarımsak ve sızma zeytinyağı eşliğinde hiç su eklemeden kendi suyunda ağır ağır pişirildiği Ege usulü nefis zeytinyağlı fasulye.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 35,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 165, protein: 4, carbs: 16, fat: 9, fiber: 6 },
    ingredients: [
      { name: 'Taze Çalı veya Ayşekadın Fasulyesi', amount: '600g (kılçıkları temizlenip kırılmış)' },
      { name: 'Olgun Domates', amount: '4 adet kabuksuz küp doğranmış' },
      { name: 'Kuru Soğan', amount: '2 adet ince yemeklik doğranmış' },
      { name: 'Sarımsak', amount: '3 diş ince doğranmış' },
      { name: 'Sızma Zeytinyağı', amount: '5 yemek kaşığı' },
      { name: 'Domates Salçası', amount: '1 tatlı kaşığı (isteğe bağlı)' },
      { name: 'Toz Şeker & Tuz', amount: '1 küp şeker (veya 1 çk), 1.5 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Fasulyelerin uçlarını ve kılçıklarını temizleyip yıkayın, ardından ortadan ikiye veya üçe kırın/kesin.', timerMinutes: 8 },
      { stepNumber: 2, text: 'Geniş yayvan bir tencerede 3 yemek kaşığı zeytinyağı ile doğranmış soğan ve sarımsağı kısık ateşte yumuşayana kadar 5 dakika soteleyin.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Fasulyeleri tencereye yayın, üzerine küp doğranmış domatesleri, şekeri ve tuzu serpin. Kapağını sıkıca kapatıp en kısık ateşte 10 dakika sebzelerin kendi suyunu salmasını bekleyin.', timerMinutes: 10 },
      { stepNumber: 4, text: 'Sebzeler suyunu salınca hafifçe karıştırın (hala kuruysa yarım çay bardağı sıcak su ekleyin). Kısık ateşte fasulyeler lokum gibi yumuşayana kadar 25 dakika ağır ağır pişirin.', timerMinutes: 25 },
      { stepNumber: 5, text: 'Ocağı kapattıktan sonra üzerine kalan 2 yemek kaşığı çiğ sızma zeytinyağını gezdirin. Kapağı kapalı olarak oda sıcaklığında dinlendirip ılık veya soğuk servis yapın.', timerMinutes: 10 }
    ],
    tips: [
      'Zeytinyağlı fasulyeyi ne kadar az suyla ve kısık ateşte kendi domates suyunda pişirirseniz lezzeti o kadar yoğun olur.',
      'Pişme bittikten sonra üzerine gezdirilen çiğ sızma zeytinyağı yemeğe Ege usulü parlaklık ve meyvemsi koku verir.',
      'Ertesi gün buzdolabında dinlenmiş haliyle yanında cacık ve taze ekmekle harikadır.'
    ],
    tags: ['Zeytinyağlı', 'Ege', 'Vegan'],
    imageUrl: '/recipes/m-39.jpg'
  },
  {
    id: 'm-40',
    title: 'Chili Con Carne',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / Meksika',
    description: 'Kıyma, Meksika kırmızı fasulyesi, kapya biber, domates püresi, kimyon, kişniş ve acı biberin döküm tencerede bir parça bitter çikolata dokunuşuyla uzun süre özleştiği, pirinç veya nachos ile sunulan doyurucu Teksa-Meksika güveci.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 40,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 430, protein: 27, carbs: 38, fat: 18, fiber: 10 },
    ingredients: [
      { name: 'Orta Yağlı Dana Kıyma', amount: '450g' },
      { name: 'Haşlanmış Kırmızı Meksika Fasulyesi', amount: '1.5 su bardağı (süzülmüş)' },
      { name: 'Mısır Tanesi', amount: 'Yarım su bardağı' },
      { name: 'Kuru Soğan & Kırmızı Kapya Biber', amount: '1 soğan, 1 kapya biber (küp doğranmış)' },
      { name: 'Sarımsak', amount: '3 diş ezilmiş' },
      { name: 'Domates Püresi & Salça', amount: '400ml domates püresi, 1 yk salça' },
      { name: 'Kimyon, Toz Kırmızı Biber & Kekik', amount: '2 çk kimyon, 1.5 çk toz biber, 1 çk kekik' },
      { name: 'Acı Pul Biber veya Jalapeno', amount: '1 çay kaşığı (damak tadına göre)' },
      { name: 'Bitter Çikolata (%70)', amount: '1 küçük kare (10g, derinlik için)' },
      { name: 'Zeytinyağı & Et Suyu', amount: '2 yk zeytinyağı, yarım bardak et suyu' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş döküm tencerede zeytinyağını ısıtıp doğranmış soğan, kapya biber ve sarımsağı yumuşayana kadar 5 dakika kavurun.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Kıymayı ekleyip yüksek ateşte suyunu çekip kahverengileşene dek 7 dakika kavurun.', timerMinutes: 7 },
      { stepNumber: 3, text: 'Domates salçası, kimyon, toz kırmızı biber, kekik ve acı biberi ekleyip baharatların aroması açığa çıkana dek 2 dakika çevirin.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Domates püresi ve yarım su bardağı et suyunu katıp karıştırın; kısık ateşte kapağı yarı aralık şekilde sos koyulaşana dek 20 dakika kaynatın.', timerMinutes: 20 },
      { stepNumber: 5, text: 'Süzülmüş kırmızı fasulye, mısır ve 1 kare bitter çikolatayı ekleyip 10 dakika daha pişirin. Süzme yoğurt, taze kişniş/maydanoz ve tortilla cips veya pilavla servis yapın.', timerMinutes: 10 }
    ],
    tips: [
      '1 küçük kare bitter çikolata domatesin asidini dengeler ve Meksika usulü kadifemsi bir sos derinliği yaratır.',
      'Servis ederken üzerine 1 yemek kaşığı soğuk süzme yoğurt veya avokado dilimleri koymak acıyı harika dengeler.',
      'Bir gece beklediğinde baharatlar tamamen oturur ve tadı çok daha güzelleşir.'
    ],
    tags: ['Meksika', 'Baharatlı', 'Bakliyat'],
    imageUrl: '/recipes/m-40.jpg'
  },
  {
    id: 'm-41',
    title: 'Köri Soslu Tavuk',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / Füzyon',
    description: 'Tereyağında mühürlenmiş lokum tavuk göğsü ve renkli biberlerin sarımsak, taze zencefil, körili baharat karışımı ve krema ile ipeksi bir sosta buluştuğu, tane tane basmati pilavı eşliğinde 25 dakikada hazır nefis ana yemek.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 18,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 470, protein: 30, carbs: 14, fat: 32, fiber: 2 },
    ingredients: [
      { name: 'Tavuk Göğsü (veya kemiksiz but)', amount: '600g kuşbaşı doğranmış' },
      { name: 'Sıvı Krema', amount: '1 paket (200ml)' },
      { name: 'Madras Köri Baharatı', amount: '1.5 yemek kaşığı' },
      { name: 'Zerdeçal', amount: 'Yarım çay kaşığı (canlı altın rengi için)' },
      { name: 'Kuru Soğan', amount: '1 adet küçük, ince doğranmış' },
      { name: 'Sarımsak', amount: '2 diş ezilmiş' },
      { name: 'Kültür Mantarı veya Renkli Biber', amount: '150g dilimlenmiş (isteğe bağlı)' },
      { name: 'Tereyağı & Zeytinyağı', amount: '1 yk tereyağı, 2 yk zeytinyağı' },
      { name: 'Tuz & Taze Çekilmiş Karabiber', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş tavada tereyağı ve zeytinyağını ısıtıp doğranmış soğan ve sarımsağı 3 dakika soteleyin.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Kuşbaşı tavukları ekleyip yüksek ateşte suyunu salıp çekene ve dışları hafifçe kızarana dek 7 dakika mühürleyin (mantar/biber ekleyecekseniz bu aşamada katıp 3 dk çevirin).', timerMinutes: 7 },
      { stepNumber: 3, text: 'Ocağı kısıp köri baharatını ve zerdeçalı tavukların üzerine serpin; baharatların yağıyla kavrulup kokusunu salması için 1 dakika karıştırın.', timerMinutes: 1 },
      { stepNumber: 4, text: 'Sıvı kremayı, tuzu ve karabiberi dökün. Kısık ateşte sos kabarcıklar çıkarıp koyulaşana ve tavuklarla tamamen özleşene dek 5-6 dakika pişirin.', timerMinutes: 6 },
      { stepNumber: 5, text: 'İnce kıyılmış taze maydanoz veya kişniş serpip yanında buharda pişmiş basmati pilavı veya makarna ile sıcak servis yapın.', timerMinutes: 1 }
    ],
    tips: [
      'Köri baharatını kremadan hemen önce yağda 1 dakika kavurmak aromasını iki katına çıkarır.',
      'Krema yerine yarım su bardağı sütle 1 tatlı kaşığı nişastayı çırparak daha hafif bir sos da hazırlayabilirsiniz.',
      'Yanında tereyağlı basmati pilavı sosu mükemmel çeker.'
    ],
    tags: ['Hızlı', 'Tavuk', 'Kremalı'],
    imageUrl: '/recipes/m-41.jpg'
  },
  {
    id: 'm-42',
    title: 'Türlü',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Patlıcan, kabak, taze fasulye, patates, biber ve domatesin ister etli ister zeytinyağlı olarak sarımsak ve salçalı sosla güveçte ağır ağır pişirildiği, yaz sebzelerinin tüm lezzetini bir araya getiren bereketli Anadolu yemeği.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 40,
    servings: 6,
    difficulty: 'Orta',
    nutrition: { calories: 330, protein: 17, carbs: 26, fat: 18, fiber: 7 },
    ingredients: [
      { name: 'Kuşbaşı Dana veya Kuzu Eti', amount: '350g (zeytinyağlı için çıkarılabilir)' },
      { name: 'Kemer Patlıcan', amount: '2 adet alacalı soyulup iri küp doğranmış' },
      { name: 'Sakız Kabak', amount: '2 adet iri küp doğranmış' },
      { name: 'Patates', amount: '2 adet iri küp doğranmış' },
      { name: 'Taze Fasulye', amount: '200g kırılmış' },
      { name: 'Yeşil Sivri & Kapya Biber', amount: '2\'şer adet doğranmış' },
      { name: 'Olgun Domates', amount: '3 adet kabuksuz küp doğranmış' },
      { name: 'Kuru Soğan & Sarımsak', amount: '1 büyük soğan, 4 diş sarımsak' },
      { name: 'Domates & Biber Salçası', amount: '1 yk domates, 1 tatlı kaşığı biber salçası' },
      { name: 'Zeytinyağı', amount: '4 yemek kaşığı' },
      { name: 'Tuz, Karabiber & Kekik', amount: '1.5 çk tuz, yarım\'şar çk karabiber ve kekik' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Patlıcanları tuzlu suda 15 dakika bekletip süzün ve kurulayın. Tencerede 3 yemek kaşığı zeytinyağında etleri suyunu çekene kadar 10 dakika kavurun.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Doğranmış soğan ve sarımsağı ekleyip 4 dakika soteleyin, salçaları ilave edip 2 dakika kokusu çıkana dek kavurun.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Tencereye önce sert sebzeler olan taze fasulye ve patatesi, ardından patlıcan, biber ve en üste kabağı ile küp domatesleri katman halinde yayın (karıştırmayın).', timerMinutes: 4 },
      { stepNumber: 4, text: 'Tuz, karabiber, kekik ve yarım su bardağı sıcak suyu tencerenin kenarından dökün.', timerMinutes: 2 },
      { stepNumber: 5, text: 'Kapağı sıkıca kapalı olarak en kısık ateşte (sebzelerin ezilmemesi için karıştırmadan, ara sıra tencereyi hafifçe sallayarak) tüm sebzeler yumuşayana dek 35-40 dakika pişirin.', timerMinutes: 38 }
    ],
    tips: [
      'Sebzeleri katman halinde dizip pişerken kaşıkla karıştırmazsanız patlıcan ve kabaklar lapalaşmadan formunu korur.',
      'Toprak güveçte hazırlayıp üzerini yağlı kağıtla kapatarak 180°C fırında 50 dakika pişirirseniz tadına doyum olmaz.',
      'Sıcak ekmek ve süzme yoğurt eşliğinde servis edin.'
    ],
    tags: ['Güveç', 'Sebzeli', 'Bereketli'],
    imageUrl: '/recipes/m-42.jpg'
  },
  {
    id: 'm-43',
    title: 'Paça Çorbası',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Saatlerce kaynatılmış kolajen deposu hakiki kemik-paça suyu, didiklenmiş yumuşacık kuzu/dana paça eti, yumurta-un-yoğurt terbiyesi ve servis anında eklenen sarımsaklı sirke sosuyla bağışıklık dostu geleneksel çorba.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 90,
    servings: 6,
    difficulty: 'Zor',
    nutrition: { calories: 290, protein: 24, carbs: 10, fat: 17, fiber: 0.5 },
    ingredients: [
      { name: 'Haşlanmış Kuzu/Dana Paça veya İncik Eti', amount: '500g (kemik suyuyla birlikte)' },
      { name: 'Süzülmüş Paça / Kemik Suyu', amount: '7 su bardağı (1.4 litre)' },
      { name: 'Buğday Unu', amount: '2 yemek kaşığı' },
      { name: 'Yoğurt', amount: '1 çay bardağı' },
      { name: 'Yumurta Sarısı', amount: '1 adet' },
      { name: 'Sarımsak', amount: '5 diş ezilmiş (sos için)' },
      { name: 'Üzüm Sirkesi', amount: '3 yemek kaşığı (sos için)' },
      { name: 'Tereyağı & Pul Biber', amount: '2 yk tereyağı, 1 tatlı kaşığı pul biber' },
      { name: 'Tuz & Karabiber', amount: '1.5 çk tuz, 1 çk karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Temizlenmiş paça veya kemikli incikleri defne yaprağı ve tane karabiberle düdüklüde 60-75 dakika (normal tencerede 2.5 saat) et kemikten ayrılana dek haşlayın. Etleri didikleyin, suyunu ince süzgeçten geçirin.', timerMinutes: 70 },
      { stepNumber: 2, text: 'Terbiye için kasede yoğurt, un, yumurta sarısı ve 2 yemek kaşığı limon suyunu pürüzsüz çırpın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Süzülen sıcak kemik suyunu tencerede kaynamaya bırakın. İçinden 1-2 kepçe sıcak su alıp terbiyeye yavaşça ekleyerek ılıştırın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Ilışan terbiyeyi kaynayan suya sürekli karıştırarak dökün; ardından didiklenmiş etleri ekleyip kısık ateşte 10 dakika kıvam alana dek pişirin. En son tuzu ekleyin.', timerMinutes: 10 },
      { stepNumber: 5, text: 'Küçük bir kasede ezilmiş sarımsak ve üzüm sirkesini karıştırın; tavada tereyağıyla pul biberi kızdırın. Çorbayı kaseye alıp yanında sarımsaklı sirke ve üzerine biberli yağ gezdirerek sıcak servis yapın.', timerMinutes: 3 }
    ],
    tips: [
      'Haşlama suyuna 1 yemek kaşığı sirke ve 1 baş bütün soğan atmak hem kokuyu alır hem de etin berrak olmasını sağlar.',
      'Terbiyeli çorbalarda tuz her zaman en son eklenmelidir.',
      'Gerçek lezzet için sarımsaklı sirke sosunu mutlaka taze hazırlayın.'
    ],
    tags: ['Şifa', 'Kolajen', 'Çorba'],
    imageUrl: '/recipes/m-43.jpg'
  },
  {
    id: 'm-44',
    title: 'Şehriye Çorbası',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Tereyağında hafif kavrulmuş salça ve domates püresine tel veya arpa şehriye eklenip tavuk suyuyla pişirilen, taze maydanoz ve limon suyuyla hafif ve iştah açıcı anne usulü domatesli şehriye çorbası.',
    prepTimeMinutes: 8,
    cookTimeMinutes: 18,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 165, protein: 5, carbs: 26, fat: 5, fiber: 1.5 },
    ingredients: [
      { name: 'Tel Şehriye (veya arpa şehriye)', amount: '1 çay bardağı' },
      { name: 'Domates', amount: '2 adet ince rendelenmiş' },
      { name: 'Domates Salçası', amount: '1 yemek kaşığı' },
      { name: 'Tereyağı', amount: '1.5 yemek kaşığı' },
      { name: 'Sıvı Yağ', amount: '1 yemek kaşığı' },
      { name: 'Sıcak Su veya Tavuk Suyu', amount: '6 su bardağı (1.2 litre)' },
      { name: 'Kuru Nane & Pul Biber', amount: '1 çk nane, yarım çk pul biber' },
      { name: 'Taze Maydanoz', amount: '1/4 demet ince kıyılmış' },
      { name: 'Tuz & Karabiber', amount: '1.5 çk tuz, yarım çk karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tencerede tereyağı ve sıvı yağı eritip domates salçasını kokusu çıkana kadar 2 dakika kavurun.', timerMinutes: 2 },
      { stepNumber: 2, text: 'Rendelenmiş domatesleri ekleyip suyu hafifçe çekene kadar 3 dakika soteleyin; kuru nane ve pul biberi katın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Sıcak su veya tavuk suyunu tencereye döküp harlı ateşte kaynamaya bırakın.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Su kaynayınca şehriyeleri ve tuzu/karabiberi ekleyin. Kısık ateşte şehriyeler yumuşayana dek ara sıra karıştırarak 10-12 dakika pişirin.', timerMinutes: 11 },
      { stepNumber: 5, text: 'Ocaktan almadan hemen önce ince kıyılmış maydanozu katıp 2 dakika dinlendirin. Taze limon sıkarak sıcak servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Şehriyeler bekledikçe suyu çekip şişebileceği için 1 çay bardağından fazla koymamaya özen gösterin.',
      'Çocuklar ve hastalar için içine yarım limon suyu eklemek hem tat hem vitamin katar.',
      'Dilerseniz başlangıçta 1 diş sarımsak da soteleyebilirsiniz.'
    ],
    tags: ['Çorba', 'Pratik', 'Hafif'],
    imageUrl: '/recipes/m-44.jpg'
  },
  {
    id: 'm-45',
    title: 'Fırın Makarna',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Kalın fırın makarna çubuklarının yumuşacık beyaz peynir ve muskatlı kremamsı beşamel sosla harmanlanıp üzerine rendelenmiş kaşar peyniri kaplanarak fırında börek gibi nar gibi kızartıldığı efsane ev lezzeti.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 30,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 480, protein: 18, carbs: 56, fat: 20, fiber: 2.5 },
    ingredients: [
      { name: 'Fırın Makarna (uzun delikli çubuk makarna)', amount: '1 paket (500g)' },
      { name: 'Süt', amount: '4 su bardağı (800ml)' },
      { name: 'Tereyağı', amount: '3 yemek kaşığı' },
      { name: 'Buğday Unu', amount: '3 yemek kaşığı tepeleme' },
      { name: 'Beyaz Peynir', amount: '200g ufalanmış' },
      { name: 'Rendelenmiş Kaşar Peyniri', amount: '1.5 su bardağı (150g)' },
      { name: 'Taze Maydanoz', amount: '1/4 demet ince kıyılmış (isteğe bağlı)' },
      { name: 'Muskat Rendesi, Tuz & Karabiber', amount: '1 çimdik muskat, 1.5 çk tuz, yarım çk karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Makarnayı bol tuzlu kaynar suda paket süresinden 2 dakika daha kısa (hafif diri, yaklaşık 7-8 dakika) haşlayıp süzün; soğuk sudan geçirmeyin.', timerMinutes: 8 },
      { stepNumber: 2, text: 'Beşamel sos için tencerede tereyağını eritin, unu ekleyip kısık ateşte kokusu çıkana kadar 3 dakika kavurun. Sütü sürekli çırparak azar azar ekleyin ve pürüzsüz koyu boza kıvamına gelene dek 6 dakika pişirin.', timerMinutes: 9 },
      { stepNumber: 3, text: 'Sosa tuz, karabiber ve muskat rendesini ekleyip ocaktan alın.', timerMinutes: 1 },
      { stepNumber: 4, text: 'Süzdüğünüz sıcak makarnayı geniş bir kaba alıp ufalanmış beyaz peyniri, kaşar peynirinin yarısını, maydanozu ve beşamel sosun 2/3\'ünü ekleyip iyice harmanlayın.', timerMinutes: 3 },
      { stepNumber: 5, text: 'Tereyağıyla yağlanmış fırın tepsisine makarnayı yayın, kalan beşameli üzerine düzleyin ve en üste kalan kaşar peynirini serpin.', timerMinutes: 3 },
      { stepNumber: 6, text: 'Önceden ısıtılmış 195°C alt-üst ayarlı fırında üzeri altın sarısı kızarıp kabuk tutana dek 25-30 dakika pişirin. Dilimlemeden önce 10 dakika dinlendirip kare keserek servis yapın.', timerMinutes: 28 }
    ],
    tips: [
      'Makarnayı haşladıktan sonra kesinlikle soğuk sudan geçirmeyin; nişastası üzerinde kalırsa sosla börek gibi bütünleşir.',
      'Beşamelin çok katı olmaması gerekir ki fırında makarnanın içini nemlendirsin.',
      'Fırından çıktıktan sonra 10 dakika dinlendirirseniz börek gibi kalıp halinde dilimlenir.'
    ],
    tags: ['Fırın', 'Makarna', 'Peynirli'],
    imageUrl: '/recipes/m-45.jpg'
  },
  {
    id: 'm-46',
    title: 'Spagetti Carbonara',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / İtalyan',
    description: 'Krema kullanılmadan sadece yumurta sarısı, rendelenmiş pecorino-parmesan peyniri, makarnanın nişastalı haşlama suyu ve taze çekilmiş karabiberle oluşturulan ipeksi sosun al dente spagettiyle buluştuğu gerçek Roma usulü Carbonara.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    servings: 2,
    difficulty: 'Orta',
    nutrition: { calories: 510, protein: 22, carbs: 58, fat: 21, fiber: 3 },
    ingredients: [
      { name: 'Spagetti Makarna', amount: '220g' },
      { name: 'Dana Füme Et veya Pastırma (ince şerit)', amount: '100g' },
      { name: 'Yumurta Sarısı + 1 Tam Yumurta', amount: '2 yumurta sarısı + 1 tam yumurta (oda sıcaklığında)' },
      { name: 'Rendelenmiş Parmesan veya Pecorino Peyniri', amount: '60g (artı servis için)' },
      { name: 'Sarımsak', amount: '1 diş bütün (yağa aroma verip çıkarılacak)' },
      { name: 'Zeytinyağı', amount: '1 yemek kaşığı' },
      { name: 'Taze Çekilmiş Tane Karabiber', amount: '1.5 çay kaşığı (bolca)' },
      { name: 'Tuz', amount: 'Makarna haşlama suyu için 1 tatlı kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Spagettiyi bol tuzlu kaynar suda al dente (hafif diri, yaklaşık 8-9 dakika) olacak şekilde haşlayın. Süzmeden önce mutlaka 1 su bardağı haşlama suyundan kenara ayırın.', timerMinutes: 9 },
      { stepNumber: 2, text: 'Derin bir kasede yumurta sarılarını, 1 tam yumurtayı, rendelenmiş parmesan peynirini ve bol taze çekilmiş karabiberi çatalla pürüzsüz krema kıvamına gelene dek çırpın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Geniş tavada 1 yemek kaşığı zeytinyağı ve bütün sarımsağı orta ateşte ısıtın. İnce şerit doğranmış füme eti ekleyip kenarları çıtırlaşana dek 4 dakika soteleyin, sarımsağı tavadan çıkarıp ocağı kapatın.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Süzdüğünüz sıcak spagettiyi doğrudan ocağı kapalı tavaya alıp etin yağıyla karıştırın (tava çok sıcak olmamalı yoksa yumurta omlet gibi pişer!).', timerMinutes: 1 },
      { stepNumber: 5, text: 'Tavaya ayırdığınız sıcak makarna suyundan yarım kepçe ekleyin ve yumurta-peynir sosunu döküp maşayla hızlıca ve durmadan çevirin. Gerekirse biraz daha makarna suyu ekleyip krema gibi parlak bir sos oluştuğunda hemen tabaklara alıp parmesanla servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Gerçek Carbonara\'da krema kullanılmaz; o kremamsı dokuyu yumurta sarısı, peynir ve nişastalı makarna suyunun emülsiyonu verir.',
      'Yumurtalı sosu eklerken tavanın altı mutlaka kapalı olmalı; sadece makarnanın kendi ısısı sosu pastörize edip ipeksi kıvamda tutar.',
      'Karabiberi mutlaka taze çekilmiş kullanın, yemeğin imza aromasıdır.'
    ],
    tags: ['İtalyan', 'Makarna', 'Hızlı'],
    imageUrl: '/recipes/m-46.jpg'
  },
  {
    id: 'm-47',
    title: 'Tavuk Şinitzel',
    category: 'yemek',
    cuisine: 'world',
    cuisineOrigin: 'Dünya / Avusturya',
    description: 'Mutfak çekiciyle inceltilmiş tavuk göğsünün un, çırpılmış yumurta ve panko/galeta unu üçlüsüne bulanıp yağda altın sarısı çıtır çıtır kızartıldığı, yanında taze limon dilimi ve patatesle sunulan Viyana klasiği.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 10,
    servings: 2,
    difficulty: 'Kolay',
    nutrition: { calories: 460, protein: 32, carbs: 34, fat: 21, fiber: 2 },
    ingredients: [
      { name: 'Tavuk Göğsü', amount: '2 adet (her biri yatay ikiye kesilmiş, toplam 4 ince fileto)' },
      { name: 'Buğday Unu', amount: 'Yarım su bardağı' },
      { name: 'Yumurta', amount: '2 adet (1 yk sütle çırpılmış)' },
      { name: 'Panko veya İnce Galeta Unu', amount: '1 su bardağı' },
      { name: 'Toz Sarımsak & Tatlı Toz Biber', amount: 'Yarım\'şar çay kaşığı (una eklenecek)' },
      { name: 'Sıvı Yağ & Tereyağı', amount: 'Yarım su bardağı sıvı yağ + 1 yk tereyağı' },
      { name: 'Limon', amount: '1 adet (dörde bölünmüş, servis için)' },
      { name: 'Tuz & Karabiber', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'İkiye açılmış tavuk filetolarını iki streç film veya buzdolabı poşeti arasına koyup et döveceği veya merdane ile yırtmadan yaklaşık 5 mm inceliğe gelene dek dövün. Her iki yüzünü tuz ve karabiberle ovun.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Üç ayrı yayvan tabak hazırlayın: 1. tabağa un, toz sarımsak ve toz biberi; 2. tabağa sütle çırpılmış yumurtayı; 3. tabağa galeta unu veya pankoyu koyun.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Tavukları sırasıyla önce una (fazlasını silkeleyin), ardından yumurtaya ve son olarak galeta ununa bastırmadan nazikçe bulayın.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Geniş tavada sıvı yağ ve tereyağını orta-yüksek ateşte ısıtın. Tavukları tavaya yerleştirip yağın tavukların kenarından hafifçe dalgalanmasını sağlayarak her yüzünü altın sarısı çıtır olana dek 3-3.5 dakika kızartın.', timerMinutes: 7 },
      { stepNumber: 5, text: 'Kızaran şinitzelleri kağıt havlu üzerine çıkarıp fazla yağını alın. Yanında taze limon dilimleri ve patates salatası veya kızartmasıyla sıcak servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Paneyi tavuğun üzerine elinizle çok bastırırsanız kızarırken kabarmaz; gevşekçe bulamak dalgalı Viyana kabuğu oluşturur.',
      'Kızartma sırasında yağı tavukların üzerine hafifçe kaşıkla gezdirmek kabuğun ayrılıp şişmesini sağlar.',
      'Servis ederken üzerine bol taze limon sıkmak çıtırlığı ve tadı mükemmel dengeler.'
    ],
    tags: ['Avusturya', 'Çıtır', 'Tavuk'],
    imageUrl: '/recipes/m-47.jpg'
  },
  {
    id: 'm-48',
    title: 'Hamsi Tava',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Karadeniz Mutfağı',
    description: 'Ayıklanıp kılçıkları temizlenmiş taze Karadeniz hamsilerinin mısır unuyla bulanıp yelpaze gibi tavaya dizilerek az yağda iki yüzü çıtır çıtır kızartıldığı, roka ve kırmızı soğanla yenen Karadeniz efsanesi.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 12,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 340, protein: 26, carbs: 18, fat: 18, fiber: 1 },
    ingredients: [
      { name: 'Taze Karadeniz Hamsisi', amount: '1 kg (kılçığı çıkarılmış veya bütün ayıklanmış)' },
      { name: 'İnce Mısır Unu', amount: '1 su bardağı' },
      { name: 'Sıvı Yağ', amount: '4 yemek kaşığı' },
      { name: 'Tuz', amount: '1.5 çay kaşığı' },
      { name: 'Limon, Roka & Kırmızı Soğan', amount: 'Servis için yanında' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Hamsilerin kafalarını ve içlerini temizleyip bol soğuk suda yıkayın; süzgece alıp sularının tamamen süzülmesi için 10 dakika bekletin, ardından tuzlayın.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Süzülen hamsileri geniş bir kasedeki mısır ununa bulayıp fazla ununu hafifçe silkeleyin.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Yapışmaz hamsi tavasını 2 yemek kaşığı sıvı yağla fırçalayıp hamsileri kuyrukları ortaya, sırtları dışa bakacak şekilde sıkıca yelpaze formunda yan yana dizin.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Tavayı orta-yüksek ateşe alıp alt yüzü çıtır altın rengi olana dek 5-6 dakika pişirin.', timerMinutes: 6 },
      { stepNumber: 5, text: 'Tavanın üzerine düz bir kapak kapatıp tavayı ters çevirin; tavaya kalan 2 yemek kaşığı yağı gezdirip balıkları kaydırarak geri bırakın ve diğer yüzünü de 5 dakika kızartın. Roka, kırmızı soğan ve limonla sıcak servis yapın.', timerMinutes: 5 }
    ],
    tips: [
      'Hamsileri unlamadan önce mutlaka iyice süzün; ıslak kalırsa mısır unu hamurlaşır ve çıtır olmaz.',
      'Mısır unu hamsiye hem altın sarısı renk verir hem de yağ çekmesini engeller.',
      'Çevirme işlemi için düz geniş bir tabak veya hamsi tavası kapağı kullanmak işi çok kolaylaştırır.'
    ],
    tags: ['Karadeniz', 'Balık', 'Çıtır'],
    imageUrl: '/recipes/m-48.jpg'
  },
  {
    id: 'm-49',
    title: 'Kapuska',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Kışlık beyaz lahananın kuşbaşı et veya kıyma, pirinç/bulgur, soğan ve biber salçasıyla ağır ateşte yumuşacık pişirildiği, isteğe bağlı limon veya sirke dokunuşuyla içinizi ısıtan bereketli kış yemeği.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 35,
    servings: 5,
    difficulty: 'Kolay',
    nutrition: { calories: 230, protein: 13, carbs: 20, fat: 11, fiber: 6 },
    ingredients: [
      { name: 'Orta Boy Beyaz Lahana', amount: '1/2 adet (yaklaşık 700g, ince doğranmış)' },
      { name: 'Dana Kıyma veya Kuşbaşı Et', amount: '250g' },
      { name: 'Kuru Soğan', amount: '1 adet büyük, yemeklik doğranmış' },
      { name: 'Pirinç (veya pilavlık bulgur)', amount: '2 yemek kaşığı (yıkanmış)' },
      { name: 'Domates Salçası', amount: '1 yemek kaşığı' },
      { name: 'Tatlı Biber Salçası', amount: '1 yemek kaşığı' },
      { name: 'Zeytinyağı', amount: '3 yemek kaşığı' },
      { name: 'Sıcak Su', amount: '2.5 su bardağı' },
      { name: 'Pul Biber, Karabiber & Tuz', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş tencerede zeytinyağını ısıtıp kıymayı (veya kuşbaşı eti) suyunu salıp çekene kadar 7 dakika kavurun.', timerMinutes: 7 },
      { stepNumber: 2, text: 'Doğranmış soğanı ekleyip 4 dakika soteleyin; ardından domates ve biber salçalarını ekleyip 2 dakika kokusu çıkana kadar kavurun.', timerMinutes: 6 },
      { stepNumber: 3, text: 'İnce doğranmış beyaz lahanayı tencereye ekleyip yüksek-orta ateşte lahanalar hafifçe sönüp hacmi küçülene dek 5 dakika çevirin.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Yıkanmış pirinci, tuzu, karabiberi, pul biberi ve 2.5 su bardağı sıcak suyu ilave edip karıştırın.', timerMinutes: 2 },
      { stepNumber: 5, text: 'Tencerenin kapağını kapatıp kısık ateşte lahanalar lokum gibi yumuşayıp suyu özleşene dek 25-30 dakika pişirin. Servis sırasında isteğe bağlı limon suyu veya sarımsaklı yoğurtla ikram edin.', timerMinutes: 28 }
    ],
    tips: [
      'Lahananın sert orta damarlarını çıkarıp ince doğramak yemeğin eşit ve hızlı pişmesini sağlar.',
      'İçine ekleyeceğiniz 1 adet acı kuru biber kapuskaya harika bir Trakya/Anadolu lezzeti verir.',
      'Yanında kızarmış ekmek ve yoğurtla hafif ama çok doyurucu bir kış öğünü olur.'
    ],
    tags: ['Kış Yemeği', 'Ekonomik', 'Tencere'],
    imageUrl: '/recipes/m-49.jpg'
  },
  {
    id: 'm-50',
    title: 'Nohutlu Pilav',
    category: 'yemek',
    cuisine: 'turkish',
    cuisineOrigin: 'İstanbul / Sokak Lezzeti',
    description: 'Tereyağında şeffaflaşana dek kavrulmuş baldo pirincin tavuk suyu ve haşlanmış koçbaşı nohutla tane tane demlendiği, üzerine didiklenmiş haşlama tavuk ve bol taze çekilmiş karabiber eklenerek sunulan İstanbul\'un efsane sokak lezzeti.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 430, protein: 16, carbs: 64, fat: 12, fiber: 5 },
    ingredients: [
      { name: 'Baldo Pirinç', amount: '2 su bardağı' },
      { name: 'Haşlanmış Nohut', amount: '1 su bardağı' },
      { name: 'Haşlanmış Didiklenmiş Tavuk Göğsü/But', amount: '200g (isteğe bağlı üzeri için)' },
      { name: 'Tereyağı', amount: '2.5 yemek kaşığı' },
      { name: 'Sıvı Yağ', amount: '1 yemek kaşığı (parlaklık için)' },
      { name: 'Sıcak Tavuk Suyu (veya normal su)', amount: '3 su bardağı' },
      { name: 'Taze Limon Suyu', amount: '4-5 damla (bembeyaz ve tane tane olması için)' },
      { name: 'Tuz & Taze Çekilmiş Karabiber', amount: '1.5 çk tuz, servis için bol karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Pirinci bir kaseye alıp üzerine 1 tatlı kaşığı tuz ve ılık su ekleyerek nişastasını salması için 20 dakika bekletin; ardından suyunu bulandırmadan nazikçe 3 kez yıkayıp süzün.', timerMinutes: 20 },
      { stepNumber: 2, text: 'Yayvan pilav tenceresinde tereyağı ve sıvı yağı eritin. Süzülmüş pirinçleri ekleyip orta-kısık ateşte pirinçler kırılmadan şeffaflaşıp birbirine çarpan çıtır ses çıkarana dek 5-6 dakika kavurun.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Kavrulmuş pirincin üzerine haşlanmış nohutları, tuzu, birkaç damla limon suyunu ve 3 su bardağı sıcak tavuk suyunu ekleyin; sadece 1 kez hafifçe karıştırın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Tencerenin kapağını kapatın; yüksek ateşte fokurdayınca ocağı en kısık ayara getirip pirinçler suyunu tamamen çekip üzerinde göz göz delikler oluşana dek 12 dakika pişirin.', timerMinutes: 12 },
      { stepNumber: 5, text: 'Ocağı kapatıp tencereyle kapak arasına temiz bir kağıt havlu serin ve 15 dakika demlendirin. Tabağa ters çevirip üzerine didiklenmiş tavuk ve bol karabiber serperek turşuyla servis yapın.', timerMinutes: 15 }
    ],
    tips: [
      'Pirinçleri kavururken 4-5 damla limon suyu eklemek pilavın bembeyaz kalmasını ve asla lapalaşmamasını sağlar.',
      'Pişme sırasında kapağı hiç açmayın ve kaşık sokmayın; demlenme sonrası tahta kaşıkla alttan üste havalandırın.',
      'Tavuk suyunu kendiniz haşlarsanız gerçek sokak pilavcısı lezzetini yakalarsınız.'
    ],
    tags: ['Pilav', 'İstanbul', 'Klasik'],
    imageUrl: '/recipes/m-50.jpg'
  }
];
