import { Recipe } from '../types/recipe';

export const APPETIZERS_EXTRA_50: Recipe[] = [
  {
    id: 'a-51',
    title: 'Tarama',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Rum & Türk Meze Mutfağı',
    description: 'Tuzlu balık yumurtasının bayat ekmek içi, taze limon suyu ve zeytinyağı ile pürüzsüz çırpılarak kremsi bir kıvama getirildiği klasik deniz ürünü mezesi. Kızarmış ekmek dilimleri ve siyah zeytinle meyhane sofralarının incilerindendir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 225, protein: 6, carbs: 14, fat: 16, fiber: 1 },
    ingredients: [
      { name: 'Balık Yumurtası (Tarama)', amount: '120g' },
      { name: 'Bayat Beyaz Ekmek İçi', amount: '2 dilim (kabuksuz, ıslatılıp sıkılmış)' },
      { name: 'Kuru Soğan', amount: '1/2 adet küçük (ince rendelenmiş)' },
      { name: 'Sızma Zeytinyağı', amount: '1/2 su bardağı (100ml)' },
      { name: 'Taze Limon Suyu', amount: '1 adet büyük limonun suyu' },
      { name: 'Siyah Zeytin & Dereotu', amount: 'Süsleme için' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kabukları ayrılmış bayat ekmek içlerini suda 1 dakika ıslatıp avucunuzla suyunu iyice sıkın ve mutfak robotuna alın.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Üzerine balık yumurtası, rendelenmiş soğan ve yarım limon suyunu ekleyip pürüzsüz macun olana dek robotta çekin.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Robot çalışırken zeytinyağını ince bir ip gibi azar azar dökün (mayonez yapar gibi); karışım kabarıp ipeksi krema kıvamı alacaktır.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Kalan limon suyunu ekleyip son kez karıştırın; tabağa yayıp zeytinyağı ve siyah zeytinle soğuk servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Zeytinyağını tek seferde değil ip gibi akıtarak eklerseniz tarama kesilmez ve bembeyaz kabarır.',
      'Balık yumurtası zaten tuzlu olduğu için ayrıca tuz eklemeden önce tadına mutlaka bakın.'
    ],
    tags: ['Deniz Ürünü', 'Meyhane', 'Soğuk Meze'],
    imageUrl: '/recipes/a-51.jpg'
  },
  {
    id: 'a-52',
    title: 'Lakerda',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'İstanbul & Boğaz Mutfağı',
    description: 'İri palamut veya torik balıklarının iri kaya tuzunda bekletilerek olgunlaştırıldığı, sızma zeytinyağı, kırmızı soğan halkaları ve taze limonla servis edilen asil İstanbul mezesi. Sabırla marine edilen lokum gibi dokusuyla sofraların baş tacıdır.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 0,
    servings: 6,
    difficulty: 'Zor',
    nutrition: { calories: 210, protein: 22, carbs: 2, fat: 13, fiber: 0.5 },
    ingredients: [
      { name: 'Taze Palamut veya Torik', amount: '1 kg (4 cm takoz dilimlenmiş)' },
      { name: 'İri Kaya Tuzu', amount: '1 su bardağı' },
      { name: 'Buzlu Soğuk Su', amount: 'Kanını süzmek için' },
      { name: 'Defne Yaprağı & Tane Karabiber', amount: '2 defne yaprağı, 8 adet karabiber' },
      { name: 'Sızma Zeytinyağı & Kırmızı Soğan', amount: 'Yarım su bardağı yağ, 1 kırmızı soğan (servis için)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Takoz dilimlenmiş palamutların orta kemiğindeki iliği çöp şişle dikkatlice temizleyin; kılçık ve kan kalmayacak şekilde buzlu suda 2 saat (suyu 3 kez değiştirerek) beyazlaşana kadar bekletin.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Balıkları çıkarıp kağıt havluyla tamamen kurulayın. Cam kavanoz veya derin kap tabanına kaya tuzu serpin.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Balık dilimlerinin her yüzeyini kaya tuzuna bulayıp aralarına defne yaprağı ve tane karabiber koyarak kavanoza sıkıca dizin; üzerine hafif bir ağırlık koyup buzdolabında 5-7 gün bekletin.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Olgunlaşan lakerdayı tuzundan arındırıp ince dilimleyin; üzerine sızma zeytinyağı gezdirip kırmızı soğan halkaları ve limonla servis yapın.', timerMinutes: 5 }
    ],
    tips: [
      'Orta kemikteki kan iliğini tamamen temizlemek lakerdanın bembeyaz ve temiz lezzetli olmasının en kritik adımıdır.',
      'Servis öncesi fazla tuzlu gelirse dilimleri 15 dakika soğuk suda bekletip kurulayabilirsiniz.'
    ],
    tags: ['İstanbul', 'Deniz Ürünü', 'Geleneksel'],
    imageUrl: '/recipes/a-52.jpg'
  },
  {
    id: 'a-53',
    title: 'Ahtapot Salatası',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege & Akdeniz Mutfağı',
    description: 'Lokum gibi haşlanmış ahtapot kollarının zeytinyağı, taze limon suyu, elma sirkesi, kapari, kırmızı soğan ve maydanozla marine edildiği ferah deniz ürünü mezesi. Ege sahil sofralarının vazgeçilmez başlangıcıdır.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 45,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 195, protein: 24, carbs: 6, fat: 8, fiber: 1 },
    ingredients: [
      { name: 'Temizlenmiş Ahtapot', amount: '700g' },
      { name: 'Defne Yaprağı, Kuru Soğan & Tane Karabiber', amount: 'Haşlama suyu için (1 soğan, 2 defne, 6 karabiber)' },
      { name: 'Sızma Zeytinyağı & Limon Suyu', amount: '5 yemek kaşığı zeytinyağı, 1 limon suyu' },
      { name: 'Üzüm veya Elma Sirkesi', amount: '2 yemek kaşığı' },
      { name: 'Kırmızı Soğan, Kapari & Maydanoz', amount: '1 küçük kırmızı soğan, 1 yk kapari, yarım demet maydanoz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Büyük tencerede 1 soğan, defne yaprağı ve tane karabiberle su kaynatın. Ahtapotu kaynar suya 3 kez batırıp çıkarın (kollarının güzel kıvrılması için), ardından kapağı kapalı kısık ateşte bıçak kolayca batana dek 40-45 dakika haşlayın (düdüklüde 20 dk).', timerMinutes: 45 },
      { stepNumber: 2, text: 'Haşlanan ahtapotu kendi suyunda ılınmaya bırakın, ardından çıkarıp vantuzlarının dışındaki mor zarını elinizle hafifçe sıyırın ve lokmalık verev dilimleyin.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Derin kasede zeytinyağı, limon suyu, sirke, ince doğranmış kırmızı soğan, kapari, kıyılmış maydanoz ve tuzu karıştırın.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Dilimlenmiş ahtapotları sosla harmanlayıp buzdolabında en az 2 saat marine ettikten sonra soğuk servis edin.', timerMinutes: 5 }
    ],
    tips: [
      'Ahtapotu haşlarken suyuna tuz atmayın ki eti sertleşmesin; tuzunu salataya ekleyin.',
      'Kendi haşlama suyunun içinde ılınmasını beklemek etin yumuşacık kalmasını sağlar.'
    ],
    tags: ['Deniz Ürünü', 'Ege', 'Yüksek Protein'],
    imageUrl: '/recipes/a-53.jpg'
  },
  {
    id: 'a-54',
    title: 'Karides Kokteyl',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'Klasik Dünya Mutfağı',
    description: 'Diri şekilde haşlanmış jumbo karideslerin ince kıyılmış çıtır göbek marul yatağında mayonez, ketçap, limon ve acı soslu kokteyl sosla buluştuğu şık başlangıç. Kadehlerde sunulduğunda davet sofralarına anında zarafet katar.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 5,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 215, protein: 18, carbs: 9, fat: 12, fiber: 1.5 },
    ingredients: [
      { name: 'Ayıklanmış Çiğ Karides', amount: '350g (kuyrukları üzerinde kalabilir)' },
      { name: 'Göbek Marul & Avokado', amount: '1/2 göbek marul (ince doğranmış), 1 küçük avokado (küp)' },
      { name: 'Mayonez & Ketçap', amount: '4 yemek kaşığı mayonez, 2 yemek kaşığı ketçap' },
      { name: 'Taze Limon Suyu & Acı Sos', amount: '2 yemek kaşığı limon suyu, 3-4 damla acı sos' },
      { name: 'Hardal & Tuz/Karabiber', amount: '1 çay kaşığı hardal, yarım çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Küçük tencerede tuzlu ve limon dilimli su kaynatın; ayıklanmış karidesleri atıp renkleri tamamen pembeleşene dek sadece 2.5 - 3 dakika haşlayın ve hemen buzlu soğuk suya alıp süzün.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Kokteyl sos için kasede mayonez, ketçap, limon suyu, hardal, acı sos ve tuzu pürüzsüz çırpın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Kadehlerin veya kaselerin tabanına ince kıyılmış marulu ve küp avokadoyu yerleştirin.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Üzerine soğutulmuş karidesleri ve kokteyl sosu paylaştırın; kadeh kenarına birer taze limon dilimi takıp soğuk servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Karidesi 3 dakikadan fazla haşlarsanız lastik gibi sertleşir; pembeleştiği an sudan çıkarın.',
      'Sosun yarısını marulla karıştırıp kalanını üstten gezdirmek lezzet dengesini mükemmel yapar.'
    ],
    tags: ['Deniz Ürünü', 'Şık Sunum', 'Pratik'],
    imageUrl: '/recipes/a-54.jpg'
  },
  {
    id: 'a-55',
    title: 'Somon Füme Kanape',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'İskandinav & Dünya Mutfağı',
    description: 'Tereyağında hafifçe kızartılmış tam buğday veya baget ekmek dilimlerinin üzerinde dereotlu labne peyniri, ince somon füme dilimleri, kapari ve kırmızı soğanın buluştuğu şık kokteyl kanapeleri. Hazırlaması 10 dakika süren kusursuz bir başlangıçtır.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 4,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 185, protein: 11, carbs: 14, fat: 10, fiber: 1.5 },
    ingredients: [
      { name: 'Dilimlenmiş Somon Füme', amount: '150g' },
      { name: 'Baget veya Çavdar Ekmeği', amount: '12 ince dilim' },
      { name: 'Labne veya Krem Peynir', amount: '150g' },
      { name: 'Taze Dereotu & Limon Kabuğu Rendesi', amount: '4 dal ince kıyılmış dereotu, 1 çk limon kabuğu' },
      { name: 'Kapari Çiçeği & Kırmızı Soğan', amount: '12 adet kapari, ince halkalar kırmızı soğan' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Ekmek dilimlerini tavada veya fırın ızgarasında çok hafif çıtırlaşana kadar 3-4 dakika kızartıp soğutun.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Kasede labne peynirini kıyılmış dereotu, limon kabuğu rendesi ve birkaç damla limon suyu ile pürüzsüz karıştırın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Soğumuş ekmeklerin üzerine dereotlu labneyi bolca sürün.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Üstlerine somon füme dilimlerini gül gibi kıvırarak yerleştirin; kapari, ince kırmızı soğan ve taze dereotu dallarıyla süsleyip servis yapın.', timerMinutes: 3 }
    ],
    tips: [
      'Kanapelerin ekmekleri mutlaka tamamen soğuduktan sonra labne sürün ki peynir erimesin.',
      'Ekmek yerine salatalık dilimleri üzerinde sunarak glutensiz hafif bir versiyon da yapabilirsiniz.'
    ],
    tags: ['Kokteyl', 'Deniz Ürünü', 'Pratik'],
    imageUrl: '/recipes/a-55.jpg'
  },
  {
    id: 'a-56',
    title: 'İç Baklalı Enginar',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege & İzmir Mutfağı',
    description: 'Taze çanak enginarların baharın habercisi körpe iç baklalar, arpacık soğan ve bol dereotu eşliğinde portakal ve limon sulu sızma zeytinyağında pişirildiği enfes Ege mezesi. Soğuk servis edilen en hafif zeytinyağlı şölenidir.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 25,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 195, protein: 7, carbs: 21, fat: 9, fiber: 7 },
    ingredients: [
      { name: 'Temizlenmiş Çanak Enginar', amount: '4 adet (limonlu suda bekletilmiş)' },
      { name: 'Kabuğu Soyulmuş Taze İç Bakla', amount: '1.5 su bardağı' },
      { name: 'Arpacık Soğan veya Taze Soğan', amount: '8 adet arpacık soğan' },
      { name: 'Sızma Zeytinyağı', amount: '5 yemek kaşığı' },
      { name: 'Taze Limon & Portakal Suyu', amount: '1/2 limon suyu, yarım çay bardağı portakal suyu' },
      { name: 'Taze Dereotu, Un, Tuz & Şeker', amount: 'Yarım demet dereotu, 1 tatlı kaşığı şeker, 1 çk un' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yayvan tencerede 3 yemek kaşığı zeytinyağında arpacık soğanları 3 dakika soteleyin.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Enginar çanaklarını yüzleri yukarı bakacak şekilde tencereye dizin ve çukurlarına ayıklanmış iç baklaları doldurun.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Küçük kasede 1 su bardağı su, portakal suyu, limon suyu, 1 çay kaşığı un (sosun bağlanması ve beyaz kalması için), tuz ve şekeri çırpıp enginarların üzerine gezdirin.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Kapağı kapalı kısık ateşte enginar ve baklalar bıçak kolayca batana kadar yaklaşık 25 dakika pişirin.', timerMinutes: 25 },
      { stepNumber: 5, text: 'Tenceresinde oda sıcaklığına soğutup üzerine kalan 2 yemek kaşığı çiğ zeytinyağı ve bol taze dereotu serperek servis yapın.', timerMinutes: 5 }
    ],
    tips: [
      'İç baklaların dış zarlarını soyarsanız hem rengi zümrüt yeşili kalır hem de çok daha yumuşak pişer.',
      'Un ve limon karışımı enginarların kararmasını önleyip bembeyaz kalmasını sağlar.'
    ],
    tags: ['Ege', 'Zeytinyağlı', 'Vegan'],
    imageUrl: '/recipes/a-56.jpg'
  },
  {
    id: 'a-57',
    title: 'Köpoğlu Mancası',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Trakya & Edirne Mutfağı',
    description: 'Közlenmiş veya küp kızartılmış patlıcan ve yeşil biberlerin, süzme sarımsaklı yoğurt yatağının üzerine alınıp üstünün taze sarımsaklı domates sosuyla taçlandırıldığı meşhur Trakya mezesi. Hem serin yoğurdu hem sıcak sosuyla ekmek banmalık bir harikadır.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 190, protein: 5, carbs: 14, fat: 13, fiber: 4 },
    ingredients: [
      { name: 'Kemer Patlıcan', amount: '3 adet orta boy' },
      { name: 'Yeşil Köy Biberi & Kapya Biber', amount: '3 yeşil biber, 2 kapya biber' },
      { name: 'Domates', amount: '3 adet olgun (kabuksuz küp doğranmış)' },
      { name: 'Süzme Yoğurt', amount: '1.5 su bardağı' },
      { name: 'Sarımsak', amount: '4 diş (2 diş yoğurda, 2 diş domates sosa)' },
      { name: 'Zeytinyağı, Sirke & Tuz', amount: '4 yemek kaşığı yağ, 1 tatlı kaşığı sirke, 1.5 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Patlıcan ve biberleri közleyin (veya küp doğrayıp az yağlı fırında/tavada kızartın), kabuklarını soyup iri küpler halinde doğrayın.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Süzme yoğurdu 2 diş ezilmiş sarımsak ve yarım çay kaşığı tuzla pürüzsüz çırpın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Sos için tavada zeytinyağını ısıtıp 2 diş sarımsağı 30 saniye çevirin; doğranmış domates, sirke ve tuzu ekleyip koyu parlak bir sos olana dek 8 dakika pişirin.', timerMinutes: 9 },
      { stepNumber: 4, text: 'Servis tabağının tabanına doğranmış köz patlıcan ve biberleri yayın (veya yoğurtla karıştırın); üzerine sarımsaklı yoğurdu döküp en üstüne hazırladığınız domates sosunu gezdirerek servis edin.', timerMinutes: 3 }
    ],
    tips: [
      'Domates sosuna eklenen 1 tatlı kaşığı üzüm sirkesi Köpoğlu mancasının Trakya mutfağındaki gerçek sırrıdır.',
      'Patlıcanları közleyerek hazırlarsanız hem hafif olur hem de nefis bir is kokusu verir.'
    ],
    tags: ['Trakya', 'Yoğurtlu Meze', 'Köz'],
    imageUrl: '/recipes/a-57.jpg'
  },
  {
    id: 'a-58',
    title: 'Mamzana',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Trakya & Edirne Mutfağı',
    description: 'Közlenmiş bostan patlıcanı, köz kapya biber ve taze domatesin süzme yoğurt, sarımsak, sızma zeytinyağı ve sirkeyle harmanlandığı enfes Trakya salatası-mezesi. Et ve mangal yemeklerinin yanında ferahlatıcı lezzetiyle başroldedir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 155, protein: 4, carbs: 12, fat: 10, fiber: 4 },
    ingredients: [
      { name: 'Bostan Patlıcanı', amount: '2 adet büyük' },
      { name: 'Kırmızı Kapya Biber & Yeşil Biber', amount: '3 kapya, 2 yeşil biber' },
      { name: 'Domates & Maydanoz', amount: '2 orta domates (kabuksuz küp), 5 dal maydanoz' },
      { name: 'Süzme Yoğurt', amount: '1 su bardağı' },
      { name: 'Sarımsak & Üzüm Sirkesi', amount: '2 diş sarımsak, 1 yemek kaşığı sirke' },
      { name: 'Sızma Zeytinyağı & Tuz', amount: '3 yemek kaşığı zeytinyağı, 1 çay kaşığı tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Patlıcan, kapya biber ve yeşil biberleri ocakta veya 220°C fırında kabukları yanana dek 20 dakika közleyin.', timerMinutes: 20 },
      { stepNumber: 2, text: 'Sıcakken kabuklarını soyup bıçakla incecik (püre yapmadan) kıyın ve fazla suyunu süzgeçte 5 dakika süzdürün.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Ilınmış köz sebzeleri küp doğranmış taze domates, ince kıyılmış maydanoz, ezilmiş sarımsak, süzme yoğurt, sirke, tuz ve zeytinyağıyla karıştırın.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Yayvan tabağa alıp üzerine zeytinyağı ve pul biber gezdirerek soğuk servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Patlıcanların renginin kararmaması için közledikten sonra soyunca birkaç damla limon suyuyla ovabilirsiniz.',
      'Yoğurdun sulanmaması için patlıcanın suyunu süzüp soğumasını beklemek çok önemlidir.'
    ],
    tags: ['Trakya', 'Mangal Yanı', 'Köz'],
    imageUrl: '/recipes/a-58.jpg'
  },
  {
    id: 'a-59',
    title: 'Borani',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Anadolu & Hatay Mutfağı',
    description: 'Kavrularak sotelenmiş taze ıspanak yapraklarının soğan ve haşlanmış nohutla buluşup sarımsaklı süzme yoğurt üzerine alındığı, üstünde tereyağlı pul biber cızırdatılan doyurucu Anadolu mezesi. Hem sıcak hem soğuk yenebilen çok besleyici bir seçenektir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 205, protein: 8, carbs: 14, fat: 13, fiber: 4 },
    ingredients: [
      { name: 'Taze Ispanak', amount: '500g (yıkanmış, iri doğranmış)' },
      { name: 'Kuru Soğan', amount: '1 adet orta boy (ince doğranmış)' },
      { name: 'Haşlanmış Nohut (isteğe bağlı)', amount: '1/2 su bardağı' },
      { name: 'Süzme Yoğurt & Sarımsak', amount: '1.5 su bardağı yoğurt, 2 diş ezilmiş sarımsak' },
      { name: 'Tereyağı & Zeytinyağı', amount: '2 yemek kaşığı zeytinyağı (kavurmaya), 1 yk tereyağı (üzerine)' },
      { name: 'Pul Biber, Ceviz & Tuz', amount: '1 çk pul biber, 2 yk kırılmış ceviz, 1 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş tavada zeytinyağını ısıtıp doğranmış soğanları 4 dakika yumuşayana dek kavurun.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Doğranmış ıspanakları ve tuzu tavaya ekleyip yüksek ateşte ıspanaklar suyunu salıp tamamen çekene dek 5-6 dakika soteleyin (haşlanmış nohut da katacaksanız bu aşamada ekleyin) ve ılınmaya bırakın.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Kasede süzme yoğurdu ezilmiş sarımsakla çırpın; ılıyan ıspanakları servis tabağına yayın (veya yoğurtla harmanlayın) ve üzerine sarımsaklı yoğurdu dökün.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Küçük tavada tereyağı ve cevizi 1 dakika kızdırıp pul biber ekleyerek yoğurtlu boraninin üstüne gezdirip servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Ispanağı haşlamak yerine soğanla yüksek ateşte sotelemek vitaminlerini ve yeşil rengini korur.',
      'Ispanaklar mutlaka ılındıktan sonra yoğurtla buluşturulmalıdır.'
    ],
    tags: ['Yoğurtlu Meze', 'Sağlıklı', 'Anadolu'],
    imageUrl: '/recipes/a-59.jpg'
  },
  {
    id: 'a-60',
    title: 'Sarımsaklı Yoğurtlu Ispanak',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Zeytinyağında hızlıca sotelenmiş körpe ıspanak yapraklarının susuz süzme yoğurt ve ezilmiş sarımsakla harmanlandığı ferah meze. İnce çekilmiş ceviz ve kırmızı toz biberli yağ ile 15 dakikada sofralara renk katar.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 8,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 165, protein: 7, carbs: 8, fat: 12, fiber: 3 },
    ingredients: [
      { name: 'Körpe Ispanak Yaprakları', amount: '400g (yıkanıp kurulanmış)' },
      { name: 'Susuz Süzme Yoğurt', amount: '1.5 su bardağı' },
      { name: 'Sarımsak', amount: '2 diş (ezilmiş)' },
      { name: 'Sızma Zeytinyağı', amount: '3 yemek kaşığı' },
      { name: 'Tuz & Toz Kırmızı Biber', amount: '1 çay kaşığı tuz, yarım çk toz biber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Doğranmış ıspanakları geniş tavada 2 yemek kaşığı zeytinyağı ve tuz ile yüksek ateşte suyu buharlaşana dek sadece 4 dakika soteleyip soğumaya bırakın.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Kasede süzme yoğurt ve ezilmiş sarımsağı pürüzsüz çırpın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Tamamen soğumuş ve fazla suyu sıkılmış ıspanakları sarımsaklı yoğurtla karıştırın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Servis tabağına alıp üzerine kalan 1 yemek kaşığı zeytinyağı ve toz kırmızı biber gezdirerek soğuk servis yapın.', timerMinutes: 1 }
    ],
    tips: [
      'Ispanağı soğuttuktan sonra avucunuzla hafifçe suyunu sıkarsanız mezeniz asla sulanmaz.',
      'İsterseniz içine yarım çay bardağı ince doğranmış taze dereotu da ekleyebilirsiniz.'
    ],
    tags: ['Pratik', 'Düşük Kalori', 'Yoğurtlu Meze'],
    imageUrl: '/recipes/a-60.jpg'
  },
  {
    id: 'a-61',
    title: 'Tahinli Kabak',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Akdeniz & Ege Mutfağı',
    description: 'Fırında karamelize edilmiş veya rendelenip sotelenmiş taze sakız kabağının halis tahin, süzme yoğurt, sarımsak ve limon suyuyla harmanlandığı ipeksi meze. Üzerine dökülen kavrulmuş ceviz ve nar ekşisiyle hem farklı hem çok hafiftir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 220, protein: 7, carbs: 11, fat: 17, fiber: 3 },
    ingredients: [
      { name: 'Taze Sakız Kabak', amount: '3 adet orta boy (rendelenmiş veya halka dilimlenmiş)' },
      { name: 'Halis Tahin', amount: '3 yemek kaşığı' },
      { name: 'Süzme Yoğurt', amount: '4 yemek kaşığı' },
      { name: 'Sarımsak & Limon Suyu', amount: '2 diş sarımsak, yarım limon suyu' },
      { name: 'Zeytinyağı, Ceviz & Tuz', amount: '3 yk zeytinyağı, 3 yk ceviz, 1 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kabakları rendeleyin (veya ince dilimleyin); geniş tavada 2 yemek kaşığı zeytinyağıyla orta-yüksek ateşte suyunu tamamen çekip hafif kızarana dek 8 dakika soteleyin ve soğumaya bırakın.', timerMinutes: 8 },
      { stepNumber: 2, text: 'Derin kasede tahin, süzme yoğurt, limon suyu, ezilmiş sarımsak ve tuzu pürüzsüz krema kıvamı alana kadar çırpın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Tamamen soğuyan kabakları tahinli yoğurtla nazikçe karıştırın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Servis tabağına yayıp üzerine kavrulmuş ceviz kırıkları, 1 yemek kaşığı zeytinyağı ve pul biber serperek servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Kabakları rendeledikten sonra suyunu sıkmak tavada sulanmadan hızla karamelize olmasını sağlar.',
      'Tahin karışımı çok koyu olursa 1-2 yemek kaşığı soğuk su ekleyerek açabilirsiniz.'
    ],
    tags: ['Tahinli', 'Meze', 'Vejetaryen'],
    imageUrl: '/recipes/a-61.jpg'
  },
  {
    id: 'a-62',
    title: 'Köz Patlıcan Salatası',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Ateşte közlenmiş is kokulu patlıcanların ince kıyılmış soğan, maydanoz, taze limon suyu ve sızma zeytinyağı ile sade ama en saf haliyle harmanlandığı klasik salata-meze. Kebap ve ızgaraların yanına yoğurtsuz en yakışan eşlikçidir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 20,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 130, protein: 2, carbs: 11, fat: 9, fiber: 5 },
    ingredients: [
      { name: 'Bostan veya Uzun Patlıcan', amount: '4 adet iri' },
      { name: 'Kırmızı veya Kuru Soğan', amount: '1 adet küçük (çok ince doğranmış)' },
      { name: 'Sarımsak & Taze Limon Suyu', amount: '2 diş sarımsak, 1 adet limonun suyu' },
      { name: 'Sızma Zeytinyağı', amount: '4 yemek kaşığı' },
      { name: 'Taze Maydanoz & Tuz', amount: '1/2 demet ince kıyılmış maydanoz, 1 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Patlıcanları bıçakla birkaç yerinden delip ocak ateşinde veya 220°C fırında kabukları yanıp içleri lokum gibi yumuşayana dek 20 dakika közleyin.', timerMinutes: 20 },
      { stepNumber: 2, text: 'Közlenen patlıcanları sıcakken soyup kararmaması için hemen üzerine limon suyunun yarısını gezdirin ve bıçakla incecik kıyın.', timerMinutes: 6 },
      { stepNumber: 3, text: 'İnce doğranmış soğanı çok az tuzla hafifçe ovup acısını alın; kıyılmış patlıcan, sarımsak, maydanoz, kalan limon suyu, tuz ve zeytinyağıyla harmanlayın.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Tabağa alıp üzerine çeri domates ve ekstra zeytinyağı gezdirerek servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Patlıcanları robottan geçirmek yerine keskin bıçakla zırhlayarak kıymak dokusunu çok daha güzel bırakır.',
      'Soyduktan hemen sonra limon sürmek renginin açık krem kalmasını garantiler.'
    ],
    tags: ['Köz', 'Vegan', 'Kebap Yanı'],
    imageUrl: '/recipes/a-62.jpg'
  },
  {
    id: 'a-63',
    title: 'Cevizli Tulum Ezmesi',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege & Anadolu Mutfağı',
    description: 'Erzincan veya İzmir tulum peynirinin süzme yoğurt, tereyağı, dövülmüş ceviz ve kırmızı biberle pürüzsüz ezme haline getirildiği kahvaltılık ve meyhane mezesi. Sıcak kızarmış köy ekmeğinin üzerine sürülerek yenmesi doyumsuzdur.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 265, protein: 11, carbs: 4, fat: 23, fiber: 1.5 },
    ingredients: [
      { name: 'Tulum Peyniri (İzmir veya Erzincan)', amount: '200g' },
      { name: 'Süzme Yoğurt & Tereyağı', amount: '3 yemek kaşığı yoğurt, 1 yk oda sıcaklığında tereyağı' },
      { name: 'İnce Kırılmış Ceviz İçi', amount: '1/2 su bardağı' },
      { name: 'Sarımsak & Sızma Zeytinyağı', amount: '1 diş ezilmiş sarımsak, 2 yemek kaşığı zeytinyağı' },
      { name: 'Kırmızı Pul Biber, Kekik & Dereotu', amount: '1 çay kaşığı pul biber, yarım çk kekik, 3 dal dereotu' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tulum peyniri, süzme yoğurt, yumuşak tereyağı ve sarımsağı rondoda veya çatalla ezerek sürülebilir kıvama getirin.', timerMinutes: 4 },
      { stepNumber: 2, text: 'İçine dövülmüş ceviz içinin çoğunu, kıyılmış dereotunu, kekiği ve pul biberi ekleyip kaşıkla karıştırın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Servis kasesine alıp ortasını hafif açın; üzerine sızma zeytinyağı gezdirip kalan cevizlerle süsleyerek sıcak ekmek eşliğinde servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Tulum peyniri tuzlu olduğu için tarife kesinlikle ekstra tuz eklemeyin.',
      'Arzu ederseniz içine 1 tatlı kaşığı köz kapya biber salçası katarak pembe-turuncu renk verebilirsiniz.'
    ],
    tags: ['Peynirli', 'Pratik', 'Cevizli'],
    imageUrl: '/recipes/a-63.jpg'
  },
  {
    id: 'a-64',
    title: 'Vişneli Yaprak Sarma',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Osmanlı Saray Mutfağı',
    description: 'Taze asma yapraklarının tarçın, yenibahar, kuş üzümü, bol soğan ve çekirdeksiz vişneli pirinç harcıyla kalem gibi incecik sarılıp vişne suyunda ağır ağır pişirildiği Osmanlı saray mezesi. Mayhoş vişne aromasıyla klasik zeytinyağlı sarmaya büyüleyici bir yorum katar.',
    prepTimeMinutes: 45,
    cookTimeMinutes: 40,
    servings: 6,
    difficulty: 'Orta',
    nutrition: { calories: 215, protein: 4, carbs: 34, fat: 7, fiber: 3 },
    ingredients: [
      { name: 'Salamura veya Taze Asma Yaprağı', amount: '300g' },
      { name: 'Baldo Pirinç', amount: '1.5 su bardağı (yıkanmış)' },
      { name: 'Çekirdeksiz Vişne (taze/donuk)', amount: '1 su bardağı (harcına ve üstüne)' },
      { name: 'Kuru Soğan', amount: '3 adet büyük (ince doğranmış)' },
      { name: 'Dolmalık Fıstık & Kuş Üzümü', amount: '2 yemek kaşığı fıstık, 2 yk üzüm' },
      { name: 'Sızma Zeytinyağı & Vişne Suyu', amount: '1/2 su bardağı yağ, 1 su bardağı vişne suyu' },
      { name: 'Tarçın, Yenibahar, Nane & Tuz', amount: 'Yarımşar çay kaşığı baharat, 1 çk kuru nane, 1 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Salamura yaprakları tuzu gidene dek ılık suda 30 dakika bekletip süzün. Geniş tavada zeytinyağının yarısında doğranmış soğanları ve çam fıstıklarını 8 dakika yumuşayana dek kavurun.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Yıkanmış pirinci ekleyip 3 dakika çevirin; yarım su bardağı sıcak su, kuş üzümü, doğranmış yarım su bardağı vişne, tarçın, yenibahar, nane ve tuzu ekleyip pirinç suyu çekene dek 4 dakika pişirin ve ılınmaya bırakın.', timerMinutes: 8 },
      { stepNumber: 3, text: 'Yaprakların damarsız parlak yüzü alta gelecek şekilde serip iç harçtan 1 tatlı kaşığı koyun ve kalem gibi incecik sarın.', timerMinutes: 25 },
      { stepNumber: 4, text: 'Tencerenin dibine birkaç yırtık yaprak serin; sarmaları dizip aralarına kalan bütün vişneleri yerleştirin. Üzerine 1 su bardağı vişne suyu, yarım su bardağı sıcak su ve kalan zeytinyağını döküp porselen tabakla bastırarak kısık ateşte 35-40 dakika pişirin; tenceresinde soğutup servis edin.', timerMinutes: 40 }
    ],
    tips: [
      'Pişirme suyuna yarı yarıya vişne suyu eklemek sarmalara hem yakut parlaklığı hem de tatlı-ekşi saray lezzeti verir.',
      'Soğumadan kapağını açmazsanız yaprakların rengi kararmaz.'
    ],
    tags: ['Osmanlı', 'Zeytinyağlı', 'Vişneli'],
    imageUrl: '/recipes/a-64.jpg'
  },
  {
    id: 'a-65',
    title: 'Midye Dolma',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'İstanbul & İzmir Sokak Lezzeti',
    description: 'İyice fırçalanıp temizlenmiş kara midyelerin tarçınlı, yenibaharlı, soğanlı ve karabiberli iç pilavla doldurulup kendi kabuğu içinde buharda pişirildiği meşhur deniz kıyısı lezzeti. Üzerine taze limon sıkılarak yenmesi gelenekseldir.',
    prepTimeMinutes: 40,
    cookTimeMinutes: 25,
    servings: 4,
    difficulty: 'Zor',
    nutrition: { calories: 290, protein: 16, carbs: 38, fat: 8, fiber: 2 },
    ingredients: [
      { name: 'Taze Kara Kabuklu Midye', amount: '35-40 adet' },
      { name: 'Baldo Pirinç', amount: '1.5 su bardağı' },
      { name: 'Kuru Soğan', amount: '3 adet ince doğranmış' },
      { name: 'Dolmalık Fıstık & Kuş Üzümü', amount: '2\'şer yemek kaşığı' },
      { name: 'Zeytinyağı & Sıcak Su', amount: '1/2 su bardağı yağ, 1 su bardağı sıcak su' },
      { name: 'Yenibahar, Tarçın, Karabiber & Tuz', amount: '1\'er çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Midye kabuklarını bıçakla kazıyıp fırçayla iyice yıkayın ve kenarındaki sakal kısmını çekip çıkarın. Bıçağın ucunu iki kabuğun arasına sokup birbirinden tamamen ayırmadan açın ve tekrar durulayın.', timerMinutes: 25 },
      { stepNumber: 2, text: 'İç harç için zeytinyağında soğanları ve fıstığı 6 dakika kavurun; yıkanmış pirinci katıp 3 dakika kavurduktan sonra yenibahar, tarçın, karabiber, tuz, kuş üzümü ve 1 su bardağı suyu ekleyip yarı pişmiş (diri) halde ocaktan alın.', timerMinutes: 12 },
      { stepNumber: 3, text: 'Açtığınız her midye kabuğunun içine çok sıkıştırmadan (pirinç şişeceği için) yarım-bir tatlı kaşığı harç doldurup kabukları kapatın.', timerMinutes: 15 },
      { stepNumber: 4, text: 'Midyeleri tencereye dikey veya kat kat sıkıca dizin; yarım su bardağı sıcak su ve 2 yemek kaşığı zeytinyağı gezdirip üzerine tabak bastırarak kısık ateşte 20-25 dakika buharda pişirin. Ilık veya soğuk limonla servis edin.', timerMinutes: 25 }
    ],
    tips: [
      'Midye kabuklarını doldururken harcı tepeleme doldurmayın, aksi halde pirinç şiştikçe kabuklar patlayıp harç dışarı taşar.',
      'Baharatlarda yenibahar ve karabiberi bol tutmak gerçek sokak midye dolması kokusunu verir.'
    ],
    tags: ['Deniz Ürünü', 'Sokak Lezzeti', 'Meze'],
    imageUrl: '/recipes/a-65.jpg'
  },
  {
    id: 'a-66',
    title: 'Kalamar Izgara',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege & Akdeniz Mutfağı',
    description: 'Süt ve maden suyunda marine edilerek yumuşatılan temizlenmiş bütün kalamarların zeytinyağı, sarımsak ve kekikle kızgın döküm ızgarada mühürlenerek lokum gibi pişirildiği nefis sıcak deniz mezesi. Kızartmaya göre çok daha hafif ve protein doludur.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 6,
    servings: 2,
    difficulty: 'Orta',
    nutrition: { calories: 225, protein: 28, carbs: 4, fat: 10, fiber: 0 },
    ingredients: [
      { name: 'Temizlenmiş Bütün Tüp Kalamar', amount: '400g (2-3 adet)' },
      { name: 'Süt & Karbonat (Yumuşatma için)', amount: '1/2 su bardağı süt, yarım çay kaşığı karbonat + şeker' },
      { name: 'Sos: Sızma Zeytinyağı & Sarımsak', amount: '3 yk zeytinyağı, 2 diş ezilmiş sarımsak' },
      { name: 'Limon Suyu, Kekik, Karabiber & Tuz', amount: '1/2 limon suyu, 1 çk kekik, yarım çk tuz-karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kalamar tüplerini süt, yarım çay kaşığı karbonat ve 1 çay kaşığı şeker karışımında elinizle 3-4 dakika ovup buzdolabında en az 2 saat (veya 30 dk) dinlendirerek liflerini yumuşatın, ardından sudan geçirip kurulayın.', timerMinutes: 25 },
      { stepNumber: 2, text: 'Kalamarların bir yanına keskin bıçakla çapraz çizikler atın (içine beyaz peynir veya domates doldurmayacaksanız bütün veya halka bırakabilirsiniz).', timerMinutes: 3 },
      { stepNumber: 3, text: 'Zeytinyağı, sarımsak, limon suyu, kekik, tuz ve karabiberi karıştırıp kalamarları bu sosa bulayın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Döküm tavayı veya ızgarayı iyice kızdırın. Kalamarları yüksek ateşte her yüzeyi güzel ızgara izi alıp opak beyaz olana kadar sadece 2-2.5\'er dakika pişirip limonla sıcak servis yapın.', timerMinutes: 5 }
    ],
    tips: [
      'Kalamar ya 4-5 dakika çok hızlı yüksek ateşte pişirilmelidir ya da 40 dakika ağır pişirilmelidir; orta sürede pişirirseniz sertleşir.',
      'Marine ederken biraz karbonat ve şeker eklemek lokum yumuşaklığı verir.'
    ],
    tags: ['Deniz Ürünü', 'Sıcak Meze', 'Yüksek Protein'],
    imageUrl: '/recipes/a-66.jpg'
  },
  {
    id: 'a-67',
    title: 'Peynirli Patlıcan Sarma',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Akdeniz & Modern Türk',
    description: 'Fırında veya ızgarada yağ çekmeden yumuşacık pişirilmiş ince uzun patlıcan dilimlerinin içine tulum/beyaz peynir, ceviz ve fesleğenli harç konulup rulo sarıldığı zarif meze. Üzerine gezdirilen nar ekşili zeytinyağı ile kokteyl ve davet sofralarının yıldızıdır.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 215, protein: 8, carbs: 10, fat: 16, fiber: 4 },
    ingredients: [
      { name: 'Uzun Kemer Patlıcan', amount: '3 adet (boydan 0.5 cm kalınlığında dilimlenmiş)' },
      { name: 'Beyaz Peynir & Labne Karışımı', amount: '150g beyaz peynir, 2 yk labne' },
      { name: 'Ceviz İçi & Taze Maydanoz/Fesleğen', amount: '3 yemek kaşığı ince ceviz, 5 dal maydanoz' },
      { name: 'Sarımsak & Zeytinyağı', amount: '1 diş sarımsak, 3 yemek kaşığı zeytinyağı' },
      { name: 'Nar Ekşisi & Çeri Domates', amount: '1 yemek kaşığı nar ekşisi (üzerine)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Uzun dilimlenmiş patlıcanları tuzlu suda 15 dakika bekletip kurulayın; yağlı kağıtlı fırın tepsisine dizip her iki yüzüne fırçayla zeytinyağı sürün ve 200°C fırında rulo yapılabilecek kadar yumuşayana dek 15 dakika pişirin.', timerMinutes: 18 },
      { stepNumber: 2, text: 'Kasede beyaz peynir, labne, ezilmiş sarımsak, ince kıyılmış maydanoz ve dövülmüş cevizi karıştırın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Ilıyan patlıcan şeritlerinin uç kısmına birer tatlı kaşığı peynirli harçtan koyup rulo şeklinde sarın ve kürdanla veya dikiş yeri altta kalacak şekilde tabağa dizin.', timerMinutes: 6 },
      { stepNumber: 4, text: 'Üzerlerine nar ekşisi ve sızma zeytinyağı gezdirip taze fesleğenle süsleyerek servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Patlıcanları fırında pişirmek hem sıfır yağ çekmesini sağlar hem de yırtılmadan esnek sarılmasını kolaylaştırır.',
      'Dilimleri 0.5 cm\'den kalın kesmeyin ki rulo yaparken açılmasın.'
    ],
    tags: ['Peynirli', 'Davet', 'Glutensiz'],
    imageUrl: '/recipes/a-67.jpg'
  },
  {
    id: 'a-68',
    title: 'Labneli Pancar Mezesi',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Modern Türk Meze Mutfağı',
    description: 'Fırında közlenip rendelenmiş şeker gibi kırmızı pancarın susuz süzme yoğurt, labne peyniri, sarımsak ve zeytinyağıyla harmanlanarak göz alıcı fuşya rengine kavuştuğu ferah meze. Ceviz ve nar ekşisiyle görsel bir sanat eseri gibidir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 40,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 165, protein: 5, carbs: 13, fat: 11, fiber: 3 },
    ingredients: [
      { name: 'Kırmızı Pancar', amount: '3 adet orta boy' },
      { name: 'Süzme Yoğurt & Labne Peyniri', amount: '1 su bardağı süzme yoğurt, 2 yemek kaşığı labne' },
      { name: 'Sarımsak', amount: '2 diş (ezilmiş)' },
      { name: 'Ceviz İçi & Taze Dereotu', amount: '1/2 çay bardağı kırılmış ceviz, 4 dal dereotu' },
      { name: 'Sızma Zeytinyağı & Tuz', amount: '3 yemek kaşığı yağ, 1 çay kaşığı tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Yıkanmış pancarları kabuklarıyla birlikte tek tek folyoya veya yağlı kağıda sarıp 200°C fırında bıçak kolayca batana dek 40 dakika közleyin (dilerseniz 30 dk haşlayabilirsiniz); ılıyınca kabuklarını soyup rendeleyin.', timerMinutes: 40 },
      { stepNumber: 2, text: 'Geniş kasede süzme yoğurt, labne, ezilmiş sarımsak ve tuzu pürüzsüz olana dek çırpın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Tamamen soğumuş rendelenmiş pancarları ve cevizlerin yarısını ekleyip mor-pembe mermer rengi alana kadar karıştırın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Servis tabağına alıp üzerine sızma zeytinyağı, kalan cevizler ve dereotu serperek soğuk servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Pancarları haşlamak yerine fırında közlemek doğal şekerini yoğunlaştırıp rengini çok daha parlak tutar.',
      'Soyarken elinizin boyanmaması için mutfak eldiveni takabilirsiniz.'
    ],
    tags: ['Renkli Meze', 'Sağlıklı', 'Vejetaryen'],
    imageUrl: '/recipes/a-68.jpg'
  },
  {
    id: 'a-69',
    title: 'Fırında Hellim Peyniri',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Kıbrıs & Akdeniz Mutfağı',
    description: 'Kalın dilimlenmiş Kıbrıs hellim peynirinin çeri domatesler, taze kekik, sarımsak ve zeytinyağıyla fırında ya da döküm tavada altın kabuk bağlayıp bal/nar ekşisiyle servis edildiği sıcak meze. Sıcakken dışı çıtır, içi sakızımsı yumuşak dokusuyla mest eder.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 270, protein: 16, carbs: 5, fat: 21, fiber: 1 },
    ingredients: [
      { name: 'Kıbrıs Hellim Peyniri', amount: '250g (1 cm kalınlığında dilimlenmiş)' },
      { name: 'Çeri Domates', amount: '12 adet bütün' },
      { name: 'Sızma Zeytinyağı & Sarımsak', amount: '3 yemek kaşığı zeytinyağı, 2 diş ezilmiş sarımsak' },
      { name: 'Taze Kekik & Pul Biber', amount: '3 dal kekik, yarım çay kaşığı pul biber' },
      { name: 'Bal veya Nar Ekşisi', amount: '1 yemek kaşığı (servis öncesi üzerine)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Hellim peynirinin fazla tuzunu almak için dilimleri 15 dakika soğuk suda bekletip kağıt havluyla iyice kurulayın.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Küçük fırın kabına veya döküm tavaya hellim dilimlerini ve çeri domatesleri yan yana dizin.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Üzerine zeytinyağı, sarımsak, taze kekik yaprakları ve pul biberi gezdirin.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Önceden ısıtılmış 210°C fırının üst rafında hellimler altın sarısı kızarıp domatesler çatlayana kadar 12-15 dakika pişirin; çıkar çıkmaz üzerine 1 yemek kaşığı bal veya nar ekşisi gezdirip sıcak servis yapın.', timerMinutes: 15 }
    ],
    tips: [
      'Hellim peyniri soğudukça sertleşir; bu yüzden fırından çıkar çıkmaz sıcakken servis etmek en doğrusudur.',
      'Tuzlu hellim üzerine birkaç damla bal ve kekik muhteşem bir tatlı-tuzlu uyum yakalar.'
    ],
    tags: ['Kıbrıs', 'Sıcak Meze', 'Peynirli'],
    imageUrl: '/recipes/a-69.jpg'
  },
  {
    id: 'a-70',
    title: 'Sucuklu Humus',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Adana & Antakya Mutfağı',
    description: 'Kabukları soyulmuş nohut, tahin, kimyon ve limonla hazırlanmış sıcak kadife humusun ortasına tereyağında cızırdayarak kızartılmış küp sucuk dilimlerinin yerleştirildiği nefis sıcak meze. Adana sofralarının baş tacı olan bu meze sıcak pidesiz düşünülmez.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 8,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 330, protein: 13, carbs: 21, fat: 22, fiber: 5 },
    ingredients: [
      { name: 'Haşlanmış Nohut', amount: '2 su bardağı (kabukları soyulmuş)' },
      { name: 'Halis Tahin & Limon Suyu', amount: '4 yemek kaşığı tahin, 1 adet limonun suyu' },
      { name: 'Dana Kasap Sucuk', amount: '120g (küp veya yarım ay doğranmış)' },
      { name: 'Sarımsak, Kimyon & Buzlu Su', amount: '2 diş sarımsak, 1.5 çk kimyon, 3 yk buzlu su' },
      { name: 'Tereyağı & Toz/Pul Biber', amount: '1 yemek kaşığı tereyağı, 1 çay kaşığı toz biber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Mutfak robotunda tahin, limon suyu ve sarımsağı 1 dakika çırpın. Kabuğu soyulmuş nohut, kimyon, tuz ve 3 yemek kaşığı buzlu suyu ekleyip ipeksi beyaz bir püre olana kadar 3 dakika çekin.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Humusu ısıya dayanıklı güveç kabına veya tabağa yayın (isterseniz toprak güveçte fırında 5 dk ısıtabilirsiniz).', timerMinutes: 3 },
      { stepNumber: 3, text: 'Küçük tavada 1 yemek kaşığı tereyağını eritip sucukları orta ateşte her yüzeyi kızarana dek 3 dakika pişirin; ocaktan alırken toz kırmızı biber katın.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Kızarmış sucukları baharatlı yağıyla birlikte sıcak humusun ortasına döküp taze maydanozla hemen servis yapın.', timerMinutes: 1 }
    ],
    tips: [
      'Nohutların kabuğunu soymak ve mutfak robotuna buzlu su eklemek humusun köpük gibi pürüzsüz olmasını sağlar.',
      'Sucuk yağlı olduğu için tavaya eklediğiniz tereyağını fazla tutmayın.'
    ],
    tags: ['Sıcak Meze', 'Adana', 'Antakya'],
    imageUrl: '/recipes/a-70.jpg'
  },
  {
    id: 'a-71',
    title: 'Tahinli Karnabahar',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Orta Doğu & Akdeniz Mutfağı',
    description: 'Kimyon ve zeytinyağıyla fırında kenarları çıtırlaşana kadar kızartılmış karnabahar çiçeklerinin tahin, limon suyu ve sarımsaklı sos üzerinde nar taneleri ve maydanozla sunulduğu modern meze. Karnabahara ön yargısı olanları bile hayran bırakan lezzettedir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 25,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 215, protein: 7, carbs: 14, fat: 15, fiber: 5 },
    ingredients: [
      { name: 'Taze Karnabahar', amount: '500g (küçük çiçeklere ayrılmış)' },
      { name: 'Zeytinyağı, Kimyon & Toz Biber', amount: '3 yk zeytinyağı, 1 çk kimyon, 1 çk tatlı toz biber, 1 çk tuz' },
      { name: 'Sos: Halis Tahin & Süzme Yoğurt', amount: '3 yemek kaşığı tahin, 2 yemek kaşığı yoğurt' },
      { name: 'Limon Suyu, Sarımsak & Su', amount: '1 limon suyu, 1 diş sarımsak, 3 yemek kaşığı soğuk su' },
      { name: 'Nar Taneleri & Maydanoz', amount: 'Üzerini süslemek için' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Karnabahar çiçeklerini geniş kasede zeytinyağı, kimyon, toz biber, tuz ve karabiberle harmanlayıp yağlı kağıt serili tepsiye tek sıra yayın.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Önceden ısıtılmış 210°C fırında kenarları kızarıp közlenmiş çıtır bir doku alana kadar 22-25 dakika pişirin.', timerMinutes: 25 },
      { stepNumber: 3, text: 'Sos için tahin, yoğurt, limon suyu, ezilmiş sarımsak, az tuz ve suyu pürüzsüz akışkan kıvam alana dek çırpın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Servis tabağına tahinli sosu yayın, üzerine sıcak fırınlanmış karnabaharları yerleştirin; nar taneleri ve ince kıyılmış maydanozla süsleyerek servis edin.', timerMinutes: 3 }
    ],
    tips: [
      'Karnabaharları fırın tepsisine üst üste binmeyecek şekilde aralıklı dizin ki buharda haşlanmak yerine çıtır kızarsın.',
      'Tahin sosunu sıcak veya oda sıcaklığındaki karnabaharın altına taban olarak sermek sunumu çok şık yapar.'
    ],
    tags: ['Fırın', 'Tahinli', 'Sağlıklı'],
    imageUrl: '/recipes/a-71.jpg'
  },
  {
    id: 'a-72',
    title: 'Nohutlu Yoğurtlama',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Güneydoğu & Orta Doğu (Fatteh)',
    description: 'Fırında kıtırlaştırılmış lavaş/pide parçalarının üzerinde baharatlı haşlanmış nohut, tahinli sarımsaklı süzme yoğurt ve üstünde tereyağlı çam fıstıklı pul biber sosuyla servis edilen katmanlı meze. Tek başına bile doyurucu efsane bir akşam başlangıcıdır.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 12,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 340, protein: 12, carbs: 36, fat: 16, fiber: 6 },
    ingredients: [
      { name: 'Haşlanmış Nohut', amount: '2 su bardağı' },
      { name: 'Lavaş veya Pide Ekmeği', amount: '2 adet (küp doğranmış)' },
      { name: 'Süzme Yoğurt & Tahin', amount: '1.5 su bardağı yoğurt, 2 yemek kaşığı tahin' },
      { name: 'Sarımsak & Limon Suyu', amount: '2 diş sarımsak, yarım limon suyu' },
      { name: 'Tereyağı, Çam Fıstığı/Ceviz & Pul Biber', amount: '2 yk tereyağı, 2 yk fıstık, 1 çk kimyon, 1 çk pul biber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Küp doğranmış lavaş veya pide ekmeklerini 1 yemek kaşığı zeytinyağı ve az kekikle harmanlayıp 190°C fırında 8-10 dakika kıtırlaşana dek kızartın.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Haşlanmış nohutları kendi suyundan 3 yemek kaşığı, kimyon ve tuzla tavada 3 dakika ısıtın.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Kasede süzme yoğurt, tahin, ezilmiş sarımsak, limon suyu ve tuzu pürüzsüz çırpın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Yayvan tabağa önce kıtır ekmekleri, üzerine sıcak nohutları, onun üzerine tahinli yoğurdu yayın; tereyağında kızartılmış fıstık ve pul biberi en üste gezdirip maydanozla hemen servis edin.', timerMinutes: 4 }
    ],
    tips: [
      'Kıtır ekmeklerin çıtırlığını kaybetmemesi için katmanları mutlaka servisten hemen önce birleştirin.',
      'İçine biraz nar tanesi eklemek hem renk hem lezzet olarak çok yakışır.'
    ],
    tags: ['Baklagil', 'Yoğurtlu Meze', 'Kıtır'],
    imageUrl: '/recipes/a-72.jpg'
  },
  {
    id: 'a-73',
    title: 'Avokado Humus',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'Modern Akdeniz Füzyon',
    description: 'Haşlanmış nohut ve tahinin olgun avokado, taze limon suyu, sarımsak ve zeytinyağıyla robotta çekilerek zümrüt yeşili ipeksi bir püreye dönüştürüldüğü modern meze. Cipsler ve çiğ sebze çubuklarıyla hafif, kremamsı bir dip sos sunar.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 240, protein: 6, carbs: 17, fat: 17, fiber: 7 },
    ingredients: [
      { name: 'Olgun Avokado', amount: '1 adet büyük' },
      { name: 'Haşlanmış Nohut', amount: '1.5 su bardağı (kabukları ayrılmış)' },
      { name: 'Halis Tahin & Sızma Zeytinyağı', amount: '2 yemek kaşığı tahin, 3 yemek kaşığı zeytinyağı' },
      { name: 'Taze Limon Suyu & Sarımsak', amount: '1 adet limonun suyu, 1 diş sarımsak' },
      { name: 'Kimyon, Tuz & Taze Kişniş/Maydanoz', amount: '1 çk kimyon, 1 çk tuz, 4 dal maydanoz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Olgun avokadoyu ortadan kesip çekirdeğini çıkarın ve kaşıkla mutfak robotuna alın.', timerMinutes: 2 },
      { stepNumber: 2, text: 'Kabuksuz nohut, tahin, taze limon suyu, sarımsak, kimyon, tuz ve maydanoz yapraklarını robota ekleyin.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Zeytinyağını ve gerekirse 2 yemek kaşığı soğuk suyu ekleyip tamamen pürüzsüz, kadifemsi yeşil bir humus olana dek 2 dakika çekin.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Kaseye alıp üzerine zeytinyağı, çörek otu veya pul biber gezdirerek bekletmeden servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Avokadonun kararmaması için limon suyunu mutlaka taze ve bolca kullanın.',
      'Üzerini streç filmle yüzeyine temas edecek şekilde kapatırsanız dolapta 1 gün rengi bozulmadan saklanabilir.'
    ],
    tags: ['Vegan', 'Modern Meze', 'Sağlıklı'],
    imageUrl: '/recipes/a-73.jpg'
  },
  {
    id: 'a-74',
    title: 'Pancarlı Humus',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'Modern Akdeniz Mutfağı',
    description: 'Fırınlanmış tatlı kırmızı pancarın nohut, tahin, sarımsak ve limon suyuyla çekilerek büyüleyici yakut pembesi bir meze tabağına dönüştüğü sağlıklı lezzet. Hem rengiyle sofrayı aydınlatır hem de hafif tatlımsı aromasıyla çok beğenilir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 35,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 205, protein: 7, carbs: 22, fat: 10, fiber: 6 },
    ingredients: [
      { name: 'Közlenmiş veya Haşlanmış Kırmızı Pancar', amount: '1 adet büyük (soyulup doğranmış)' },
      { name: 'Haşlanmış Nohut', amount: '1.5 su bardağı' },
      { name: 'Halis Tahin & Zeytinyağı', amount: '3 yemek kaşığı tahin, 3 yemek kaşığı zeytinyağı' },
      { name: 'Limon Suyu & Sarımsak', amount: '1 limon suyu, 2 diş sarımsak' },
      { name: 'Kimyon, Tuz & Susam/Feta', amount: '1 çk kimyon, 1 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Pancarları fırında közleyin (veya haşlayın) ve soyup soğumaya bırakın.', timerMinutes: 35 },
      { stepNumber: 2, text: 'Mutfak robotunda doğranmış pancar, nohut, tahin, limon suyu, sarımsak, kimyon ve tuzu pürüzsüz olana dek çekin.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Kıvam alırken zeytinyağını ve 2 yemek kaşığı buzlu suyu ekleyip 1 dakika daha çırparak ipeksi parlak bir humus elde edin.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Tabağa kaşıkla spiral şekil verip üzerine zeytinyağı, susam ve ufalanmış beyaz peynir serperek servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Pancar kendi başına tatlı olduğu için limon suyunu tam 1 limon olarak eklemek tadı mükemmel dengeler.',
      'Kızarmış tam buğday lavaş cipsleriyle nefis olur.'
    ],
    tags: ['Renkli Meze', 'Vegan', 'Sağlıklı'],
    imageUrl: '/recipes/a-74.jpg'
  },
  {
    id: 'a-75',
    title: 'Köz Sarımsaklı Labne',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Modern Türk & Akdeniz',
    description: 'Fırında zeytinyağı ve kekikle közlenerek karamelize olmuş yumuşacık sarımsakların susuz labne ve süzme yoğurtla çırpıldığı çiğ kokusuz enfes dip meze. Fırınlanmış sarımsağın tatlı fındıksı aromasıyla ekmek banmaya doyamayacaksınız.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 35,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 195, protein: 7, carbs: 6, fat: 16, fiber: 0.5 },
    ingredients: [
      { name: 'Bütün Baş Sarımsak', amount: '2 baş (tepesinden yarım cm kesilmiş)' },
      { name: 'Labne Peyniri & Süzme Yoğurt', amount: '200g labne, 3 yemek kaşığı süzme yoğurt' },
      { name: 'Sızma Zeytinyağı', amount: '4 yemek kaşığı' },
      { name: 'Taze Kekik, Pul Biber & Deniz Tuzu', amount: '1\'er çay kaşığı' },
      { name: 'Ceviz veya Kuru Domates', amount: 'Süsleme için 2 yemek kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'İki baş sarımsağın üst kısmını dişler hafif görünecek şekilde kesin; folyo veya yağlı kağıt üzerine koyup üzerlerine 2 yemek kaşığı zeytinyağı, tuz ve kekik gezdirip bohça gibi sarın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Önceden ısıtılmış 195°C fırında sarımsak dişleri krem gibi yumuşayana kadar 35 dakika közleyin ve ılındıktan sonra kabuklarından sıkarak pürelerini kaseye çıkarın.', timerMinutes: 35 },
      { stepNumber: 3, text: 'Çatalla ezdiğiniz tatlı köz sarımsakların içine labne peyniri, süzme yoğurt ve tuzu ekleyip pürüzsüz çırpın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Servis tabağına yayıp üzerine kalan 2 yemek kaşığı zeytinyağı, pul biber ve ince kıyılmış ceviz gezdirerek kızarmış ekmeklerle servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Közlenen sarımsak acılığını ve keskin kokusunu tamamen kaybedip karamelize tatlı bir kremaya dönüşür.',
      'İsterseniz sarımsakların içine birkaç adet çeri domates de koyup birlikte közleyebilirsiniz.'
    ],
    tags: ['Peynirli', 'Köz', 'Pratik'],
    imageUrl: '/recipes/a-75.jpg'
  },
  {
    id: 'a-76',
    title: 'Zeytinyağlı Taze Fasulye',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'Kılçıksız körpe çalı veya şeker fasulyelerin bol soğan, sarımsak ve olgun domateslerle hiç su eklenmeden kendi buharında ağır ağır pişirildiği yaz sofralarının baştacı zeytinyağlısı. Soğutulup limonla sunulduğunda lezzeti benzersizdir.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 35,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 165, protein: 4, carbs: 16, fat: 10, fiber: 6 },
    ingredients: [
      { name: 'Taze Çalı Fasulyesi', amount: '600g (ayıklanıp ikiye bölünmüş)' },
      { name: 'Kuru Soğan & Sarımsak', amount: '2 büyük soğan (piyazlık), 3 diş sarımsak' },
      { name: 'Olgun Domates', amount: '4 adet kabuksuz küp doğranmış' },
      { name: 'Sızma Zeytinyağı', amount: '5 yemek kaşığı' },
      { name: 'Toz Şeker & Tuz', amount: '1 tatlı kaşığı şeker, 1.5 çay kaşığı tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş tencerede 3 yemek kaşığı zeytinyağını ısıtıp doğranmış soğan ve sarımsakları kısık ateşte 5 dakika yumuşatın.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Yıkanmış taze fasulyeleri tencereye yayın ve tencereyi kapatıp kendi buharında fasulyeler sararıp diriliğini kaybedene dek 10 dakika ara ara alt-üst ederek terletin.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Kabuksuz doğranmış domatesleri, şekeri ve tuzu fasulyelerin üzerine ekleyip kapağını kapatın (domatesin suyu yeterli olacaktır; çok kuruysa sadece yarım çay bardağı sıcak su katın).', timerMinutes: 2 },
      { stepNumber: 4, text: 'En kısık ateşte fasulyeler lokum gibi yumuşayana kadar 25-30 dakika pişirin; ocaktan alınca kalan 2 yemek kaşığı çiğ zeytinyağını gezdirip tenceresinde soğutarak servis edin.', timerMinutes: 28 }
    ],
    tips: [
      'Fasulyeyi ilk 10 dakika domates koymadan soğanla terletmek hem yeşil tadını alır hem de lokum gibi yumuşak olmasını sağlar.',
      'Domatesi başta atarsanız asidi fasulyenin geç pişmesine neden olabilir.'
    ],
    tags: ['Zeytinyağlı', 'Vegan', 'Yaz'],
    imageUrl: '/recipes/a-76.jpg'
  },
  {
    id: 'a-77',
    title: 'Zeytinyağlı Biber Dolması',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'İnce kabuklu dolmalık biberlerin bol soğanlı, çam fıstıklı, kuş üzümlü, tarçınlı ve taze naneli zeytinyağlı pirinç harcıyla doldurularak domates kapaklarıyla tencerede ağır ağır pişirildiği klasik Türk dolması. Ilık veya soğuk olarak her davet sofrasının gözdesidir.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 35,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 230, protein: 5, carbs: 35, fat: 8, fiber: 4 },
    ingredients: [
      { name: 'Küçük-Orta Dolmalık Yeşil Biber', amount: '12 adet (çekirdekleri temizlenmiş)' },
      { name: 'Baldo Pirinç', amount: '1.5 su bardağı' },
      { name: 'Kuru Soğan', amount: '3 adet büyük (ince doğranmış)' },
      { name: 'Domates & Salça', amount: '2 domates (1\'i harca rendelenmiş, 1\'i kapak), 1 yk salça' },
      { name: 'Dolmalık Fıstık & Kuş Üzümü', amount: '2\'şer yemek kaşığı' },
      { name: 'Taze Maydanoz, Dereotu & Nane', amount: 'Çeyrekşer demet ince kıyılmış' },
      { name: 'Sızma Zeytinyağı, Yenibahar, Tarçın & Tuz', amount: '1/2 sb yağ, yarımşar çk baharat, 1.5 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tavada 4 yemek kaşığı zeytinyağında soğanları ve fıstıkları 7 dakika kavurun; yıkanmış pirinci ekleyip 3 dakika çevirin.', timerMinutes: 10 },
      { stepNumber: 2, text: 'Salça, rendelenmiş domates, kuş üzümü, yenibahar, tarçın, tuz, yarım su bardağı sıcak su ve 1 çay kaşığı şekeri katıp pirinç suyu çekene dek 5 dakika pişirin; ocaktan alınca taze yeşillikleri ekleyip ılıtın.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Biberlerin alt kısımlarına bıçakla 2 minik delik açın (içine su girip pirinç iyi pişsin diye) ve harçla 1 parmak boşluk kalacak şekilde doldurup üstlerini domates dilimleriyle kapatın.', timerMinutes: 10 },
      { stepNumber: 4, text: 'Tencereye dik dizin; yarısına gelecek kadar sıcak su ve kalan zeytinyağını gezdirip kapağı kapalı kısık ateşte biberler ve pirinç yumuşayana dek 35 dakika pişirin. Dinlendirip soğuk servis edin.', timerMinutes: 35 }
    ],
    tips: [
      'Biberleri ağzına kadar sıkı doldurmayın; pirinç piştikçe şişeceği için üstte 1 parmak pay bırakmak şarttır.',
      'Harçtaki taze nane ve dereotu kokuyu tavan yaptırır.'
    ],
    tags: ['Zeytinyağlı', 'Dolma', 'Vegan'],
    imageUrl: '/recipes/a-77.jpg'
  },
  {
    id: 'a-78',
    title: 'Kabak Çiçeği Dolması',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Ege & Girit Mutfağı',
    description: 'Sabah gün doğmadan toplanmış taptaze turuncu kabak çiçeklerinin narin yapraklarını yırtmadan pirinç, taze soğan, dereotu ve nane harcıyla doldurup zeytinyağında pişirdiğimiz Ege’nin en zarif yaz mezesi. İpeksi yumuşaklığı ve çiçek aromasıyla benzersizdir.',
    prepTimeMinutes: 35,
    cookTimeMinutes: 25,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 195, protein: 4, carbs: 28, fat: 8, fiber: 3 },
    ingredients: [
      { name: 'Taze Kabak Çiçeği', amount: '20 adet (günlük toplanmış, ortasındaki sarı polen sapı alınmış)' },
      { name: 'Baldo veya Kırık Pirinç', amount: '1 su bardağı' },
      { name: 'Taze Soğan & Kuru Soğan', amount: '4 sap taze soğan, 1 kuru soğan' },
      { name: 'Domates', amount: '1 adet (kabuksuz rendelenmiş)' },
      { name: 'Taze Dereotu, Nane & Maydanoz', amount: 'Çeyrekşer demet ince kıyılmış' },
      { name: 'Sızma Zeytinyağı & Limon Suyu', amount: '5 yk zeytinyağı, yarım limon suyu, 1 çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Çiçeklerin dışındaki ince yeşil yaprakçıkları ve içindeki sarı polen sapını çiçek taç yapraklarını yırtmadan nazikçe koparın, su dolu kapta nazikçe çalkalayıp havluya dizin.', timerMinutes: 12 },
      { stepNumber: 2, text: 'İç harç için zeytinyağında kuru soğanı 4 dakika kavurun; yıkanmış pirinci, rendelenmiş domatesi, tuzu ve yarım çay bardağı suyu ekleyip 3 dakika çevirin. Ocaktan alınca taze soğan ve yeşillikleri katıp soğutun.', timerMinutes: 8 },
      { stepNumber: 3, text: 'Her kabak çiçeğinin içine tatlı kaşığıyla çok fazla doldurmadan (yaklaşık yarısına kadar) harç koyun ve taç yapraklarını üst üste katlayıp kapatın.', timerMinutes: 15 },
      { stepNumber: 4, text: 'Kat yerleri alta gelecek şekilde yayvan tencereye dizin; 1 su bardağı sıcak su, limon suyu ve zeytinyağı gezdirip üzerine hafif bir tabak koyarak en kısık ateşte 22-25 dakika pişirip ılık/soğuk servis edin.', timerMinutes: 25 }
    ],
    tips: [
      'Kabak çiçekleri çok narin olduğu için pişirirken hararetli kaynatmayın; tıngırdayan çok kısık ateşte pişirin.',
      'Pişen dolmaları sıcakken tabağa almayın, tenceresinde ılınınca dağılmadan kolayca çıkar.'
    ],
    tags: ['Ege', 'Zeytinyağlı', 'Yaz'],
    imageUrl: '/recipes/a-78.jpg'
  },
  {
    id: 'a-79',
    title: 'Soğan Dolması',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Anadolu & Balkan Mutfağı',
    description: 'Bütün haşlanıp kat kat ayrılan tatlı soğan yapraklarının içine nar ekşili, salçalı, tarçınlı ve bol baharatlı pirinçli (veya kıymalı) harç sarılarak fırınlanmış veya tencerede pişirilmiş nefis dolma. Karamelize olmuş soğan katmanlarıyla damakta erir.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 40,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 255, protein: 5, carbs: 39, fat: 9, fiber: 4 },
    ingredients: [
      { name: 'Orta-Büyük Kuru Soğan', amount: '6 adet (yuvarlak ve düzgün)' },
      { name: 'Baldo Pirinç', amount: '1.5 su bardağı' },
      { name: 'Domates & Biber Salçası', amount: '1 yk domates, 1 tatlı kaşığı biber salçası' },
      { name: 'Nar Ekşisi & Sumak', amount: '2 yemek kaşığı nar ekşisi, 1 tatlı kaşığı sumak' },
      { name: 'Zeytinyağı & Tereyağı', amount: '4 yk zeytinyağı, 1 yk tereyağı' },
      { name: 'Maydanoz, Kuru Nane, Tarçın & Tuz', amount: '1/4 demet maydanoz, 1 tatlı kaşığı nane, yarım çk tarçın' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Soğanların kabuğunu soyup alt-üst başlarını kesin ve bir yanından ortasına (merkezine) kadar dikey tek bir çizik atın. Kaynar tuzlu suda katları kolayca ayrılana dek 12 dakika haşlayıp soğuk suya alın.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Soğanların en içteki minik cücük kısımlarını ince doğrayıp harçta kullanmak için tavada 3 yemek kaşığı zeytinyağında kavurun; salçaları, yıkanmış pirinci, nar ekşisi, baharatlar, tuz ve maydanozu katıp 3 dakika çevirip ocaktan alın.', timerMinutes: 8 },
      { stepNumber: 3, text: 'Soğan yapraklarını tek tek ayırıp içlerine harç koyarak rulo şeklinde sarın ve tencereye veya borcama sıkıca dizin.', timerMinutes: 12 },
      { stepNumber: 4, text: 'Üzerine 1.5 su bardağı sıcak suda açılmış 1 tatlı kaşığı salça ve nar ekşisi dökün; kapağı kapalı kısık ateşte (veya 190°C fırında) suyu çekip soğanlar karamelize olana dek 35-40 dakika pişirin.', timerMinutes: 38 }
    ],
    tips: [
      'Soğanın merkeze kadar tek çizik atılıp haşlanması katlarının yırtılmadan halka şeklinde açılmasını sağlar.',
      'İçine yarım çay kaşığı sumak ve nar ekşisi katmak soğanın tatlılığıyla muhteşem bir denge kurar.'
    ],
    tags: ['Dolma', 'Anadolu', 'Karamelize'],
    imageUrl: '/recipes/a-79.jpg'
  },
  {
    id: 'a-80',
    title: 'Kuru Biber Dolması',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Gaziantep Mutfağı',
    description: 'Güneşte kurutulmuş Antep kırmızı dolmalık biberlerinin nar ekşili, sumaklı, sarımsaklı ve bol salçalı pirinç harcıyla doldurularak hafif ekşili suda pişirildiği efsane Güneydoğu mezesi. Üzerinde sarımsaklı yoğurtla sunulduğunda lezzeti katlanır.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 40,
    servings: 6,
    difficulty: 'Orta',
    nutrition: { calories: 245, protein: 5, carbs: 36, fat: 9, fiber: 4 },
    ingredients: [
      { name: 'Kurutulmuş Dolmalık Biber', amount: '20 adet' },
      { name: 'Baldo Pirinç', amount: '1.5 su bardağı' },
      { name: 'Kuru Soğan & Sarımsak', amount: '2 büyük soğan, 4 diş sarımsak' },
      { name: 'Domates & Acı/Tatlı Biber Salçası', amount: '1 yk domates, 1 yk biber salçası' },
      { name: 'Nar Ekşisi & Sumak', amount: '2.5 yemek kaşığı nar ekşisi, 1 yemek kaşığı sumak' },
      { name: 'Zeytinyağı & Kuru Nane/Maydanoz', amount: '1/2 su bardağı zeytinyağı, 1 yk kuru nane, çeyrek demet maydanoz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kuru biberleri iplerinden çıkarıp kaynar suda sadece 6-7 dakika yumuşayana (yırtılmayacak kıvama) dek haşlayıp soğuk suya alıp süzün.', timerMinutes: 8 },
      { stepNumber: 2, text: 'İç harç için çiğ veya hafif kavrulmuş ince doğranmış soğan, sarımsak, yıkanmış pirinç, salçalar, nar ekşisi, sumak, zeytinyağı, nane, maydanoz ve tuzu iyice karıştırın.', timerMinutes: 8 },
      { stepNumber: 3, text: 'Biberlerin yarısından biraz fazlasını (pirinç şişeceği için) doldurup ağız kısımlarını elinizle hafifçe bastırarak kapatın ve birinin ağzı diğerinin içine girecek şekilde tencereye yatay dizin.', timerMinutes: 12 },
      { stepNumber: 4, text: 'Üzerine dolma taşı/porselen tabak koyup, 2.5 su bardağı sıcak su (varsa 1 yemek kaşığı sumak veya nar ekşisi eklenmiş) gezdirerek kısık ateşte 35-40 dakika pişirin; ılıyınca servis yapın.', timerMinutes: 38 }
    ],
    tips: [
      'Kuru biberleri haşlarken çok bekletmeyin; yoksa dağılır, 6-7 dakika esnemesi için yeterlidir.',
      'Dolmaların içindeki harç ağzından taşmasın diye bir biberin açık ağzını yanındaki diğer biberin tabanına yaslayarak sıkı dizin.'
    ],
    tags: ['Antep', 'Dolma', 'Vegan'],
    imageUrl: '/recipes/a-80.jpg'
  },
  {
    id: 'a-81',
    title: 'Fesleğenli Pesto Dip',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'İtalyan Mutfağı',
    description: 'Taze fesleğen yaprakları, kavrulmuş çam fıstığı (veya ceviz), parmesan peyniri, sarımsak ve sızma zeytinyağının soğuk çekilerek zümrüt yeşili aromatik bir sosa dönüştüğü klasik İtalyan pestosu. Kızarmış bruschetta ekmekleri veya labneye karıştırılarak mükemmel bir meze sunar.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 255, protein: 6, carbs: 3, fat: 25, fiber: 1.5 },
    ingredients: [
      { name: 'Taze Fesleğen Yaprakları', amount: '2 büyük demet (yaklaşık 60g, sapları ayrılmış)' },
      { name: 'Dolmalık Çam Fıstığı veya Ceviz', amount: '3 yemek kaşığı (yağsız tavada hafif kavrulmuş)' },
      { name: 'Rendelenmiş Parmesan Peyniri', amount: '1/2 su bardağı' },
      { name: 'Sızma Zeytinyağı', amount: '1/2 su bardağı' },
      { name: 'Sarımsak, Limon Suyu & Tuz', amount: '1-2 diş sarımsak, 1 çay kaşığı limon suyu, yarım çk tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Fesleğen yapraklarını yıkayıp tamamen kurulayın. Çam fıstıklarını kuru tavada 2 dakika altın rengi alana dek kavurup soğutun.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Mutfak robotuna sarımsak, kavrulmuş fıstık, tuz ve fesleğen yapraklarını koyup kesik kesik çalıştırarak (yaprakları ısıtıp karartmadan) parçalayın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Parmesan peynirini ve zeytinyağını ekleyip pürüzsüz ama hafif dokulu bir dip sos olana kadar 30 saniye daha karıştırın (isterseniz 2 yk süzme yoğurt/labneye karıştırıp meze dip yapabilirsiniz).', timerMinutes: 2 },
      { stepNumber: 4, text: 'Kaseye alıp üzerine çam fıstığı ve zeytinyağı gezdirerek kızarmış ekmek dilimleriyle servis yapın.', timerMinutes: 1 }
    ],
    tips: [
      'Robotta çok uzun süre aralıksız çekerseniz bıçaklar ısınır ve fesleğen kararır; kısa aralıklarla (pulse) çekin.',
      'Limon suyu canlı yeşil rengin saatlerce korunmasına yardımcı olur.'
    ],
    tags: ['İtalyan', 'Dip Sos', 'Pratik'],
    imageUrl: '/recipes/a-81.jpg'
  },
  {
    id: 'a-82',
    title: 'Labneh',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Orta Doğu & Hatay Mutfağı',
    description: 'Tülbentte bir gece süzülerek krema kıvamı kazanmış ev yapımı süzme yoğurt peynirinin tabağa dalgalı şekilde yayılıp üzerine zahter/kekik, sumak, susam ve bol sızma zeytinyağı gezdirildiği en saf kahvaltılık ve meze. Taze sıcak pideyle enfes olur.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 195, protein: 9, carbs: 6, fat: 15, fiber: 0.5 },
    ingredients: [
      { name: 'Susuz Süzme Yoğurt (veya 1 kg tülbentte süzülmüş ev yoğurdu)', amount: '400g' },
      { name: 'Sızma Zeytinyağı', amount: '4 yemek kaşığı' },
      { name: 'Zahter veya Kuru Kekik & Sumak', amount: '1 yemek kaşığı zahter/kekik, 1 tatlı kaşığı sumak' },
      { name: 'Kavrulmuş Susam & Kuru Nane', amount: '1 yemek kaşığı susam, 1 çk kuru nane' },
      { name: 'Deniz Tuzu & Çeri Domates', amount: '1/2 çay kaşığı tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Klasik yoğurt kullanıyorsanız temiz bir tülbende 1 çay kaşığı tuzla karıştırıp koyarak buzdolabında 12 saat süzün (hazır susuz süzme yoğurt kullanıyorsanız doğrudan karıştırma kabına alın).', timerMinutes: 5 },
      { stepNumber: 2, text: 'Tuz ve 1 yemek kaşığı zeytinyağını katıp kaşıkla krema gibi pürüzsüz olana dek 1 dakika çırpın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Yayvan tabağa alın ve kaşığın sırtıyla döndürerek kenarları yüksek orta çukurlar/oluklar açın.', timerMinutes: 2 },
      { stepNumber: 4, text: 'Açılan oluklara sızma zeytinyağını doldurun; üzerine zahter/kekik, sumak, kavrulmuş susam ve kuru nane serperek zeytin ve sıcak pideyle servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Zeytinyağının birikmesi için kaşıkla tabakta dairesel kanallar açmak sunumu restoran kalitesine taşır.',
      'Üzerine biraz nar tanesi veya kırılmış ceviz eklemek de çok yakışır.'
    ],
    tags: ['Kahvaltı', 'Vejetaryen', 'Pişirmesiz'],
    imageUrl: '/recipes/a-82.jpg'
  },
  {
    id: 'a-83',
    title: 'Saganaki',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'Yunan & Ege Mutfağı',
    description: 'Kalın dilimlenmiş sert gravyer, hellim veya kaşar peynirinin soğuk suya batırılıp una bulandıktan sonra tereyağı ve zeytinyağı karışımında dışı çıtır, içi akışkan eriyene dek tavada kızartıldığı sıcak Ege mezesi. Üzerine taze sıkılmış limon gezdirilerek cızırdayarak yenir.',
    prepTimeMinutes: 5,
    cookTimeMinutes: 6,
    servings: 2,
    difficulty: 'Kolay',
    nutrition: { calories: 335, protein: 19, carbs: 10, fat: 24, fiber: 0.5 },
    ingredients: [
      { name: 'Kars Gravyeri, Hellim veya Eski Kaşar', amount: '200g (tek parça 1.5 cm kalınlığında dilim)' },
      { name: 'Buğday Unu', amount: '3 yemek kaşığı' },
      { name: 'Tereyağı & Zeytinyağı', amount: '1 yk tereyağı, 2 yk zeytinyağı' },
      { name: 'Taze Limon & Kuru Kekik', amount: '1/2 limon, yarım çay kaşığı kekik' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Kalın peynir dilimini soğuk suya batırıp çıkarın, ardından her yerini tabaktaki una bulayıp fazlasını silkeleyin (su unun kalın çıtır kabuk oluşturmasını sağlar).', timerMinutes: 2 },
      { stepNumber: 2, text: 'Küçük tavada zeytinyağı ve tereyağını orta-yüksek ateşte kızdırın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Unlanmış peyniri tavaya koyup alt yüzü altın kahverengi çıtırlaşana dek 2 dakika, ters çevirip diğer yüzünü de 2 dakika kızartın.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Tavadan tabağa alır almaz üzerine taze limon suyu sıkıp kekik serperek bekletmeden sıcak servis yapın.', timerMinutes: 1 }
    ],
    tips: [
      'Peyniri kızartmadan önce soğuk suya batırmak unun eşit tutunmasını ve çıtırlaşmasını sağlayan klasik Ege sırrıdır.',
      'Bal ve susamla kaplanmış versiyonu da tatlı-tuzlu olarak harikadır.'
    ],
    tags: ['Ege', 'Sıcak Meze', 'Peynirli'],
    imageUrl: '/recipes/a-83.jpg'
  },
  {
    id: 'a-84',
    title: 'Caponata',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'İtalyan (Sicilya) Mutfağı',
    description: 'Küp kızartılmış patlıcan, kereviz sapı, kapya biber ve domatesin kapari, yeşil zeytin, balzamik/üzüm sirkesi ve hafif şeker dokunuşuyla tatlı-ekşi sos içinde pişirildiği meşhur Sicilya zeytinyağlı mezesi. Kızarmış bruschetta ekmeği üzerinde soğuk veya ılık yenir.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 25,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 195, protein: 3, carbs: 18, fat: 13, fiber: 6 },
    ingredients: [
      { name: 'Kemer Patlıcan', amount: '2 adet iri (küp doğranmış)' },
      { name: 'Kereviz Sapı & Kuru Soğan', amount: '2 dal kereviz sapı (ince dilimli), 1 büyük soğan' },
      { name: 'Domates & Salça', amount: '3 domates (küp), 1 yemek kaşığı domates salçası' },
      { name: 'Çekirdeksiz Yeşil Zeytin & Kapari', amount: '1/2 su bardağı yeşil zeytin, 2 yemek kaşığı kapari' },
      { name: 'Üzüm veya Balzamik Sirke & Şeker', amount: '3 yemek kaşığı sirke, 1 yemek kaşığı toz şeker (veya bal)' },
      { name: 'Sızma Zeytinyağı, Çam Fıstığı & Fesleğen', amount: '5 yk yağ, 2 yk fıstık, taze fesleğen' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Küp patlıcanları 3 yemek kaşığı zeytinyağıyla harmanlayıp 200°C fırında (veya tavada) altın kızarana kadar 18 dakika pişirip kenara alın.', timerMinutes: 18 },
      { stepNumber: 2, text: 'Geniş tavada 2 yemek kaşığı zeytinyağında soğan ve kereviz saplarını 6 dakika yumuşayana dek soteleyin.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Salça ve domatesleri ekleyip 5 dakika pişirin; ardından doğranmış yeşil zeytin, kapari, sirke, şeker, tuz ve kızarmış patlıcanları tavaya katın.', timerMinutes: 8 },
      { stepNumber: 4, text: 'Kısık ateşte tüm tatlar birbirine geçip sos özleşene dek 5 dakika daha karıştırarak pişirin. Oda sıcaklığına gelince kavrulmuş fıstık ve fesleğenle servis yapın.', timerMinutes: 5 }
    ],
    tips: [
      'Sirke ve şeker oranı Sicilya caponatasının imza tatlı-ekşi dengesini oluşturur.',
      'Bir gün buzdolabında dinlendirilince lezzeti iki katına çıkar.'
    ],
    tags: ['İtalyan', 'Vegan', 'Zeytinyağlı'],
    imageUrl: '/recipes/a-84.jpg'
  },
  {
    id: 'a-85',
    title: 'Tapenade',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'Fransız (Provence) Mutfağı',
    description: 'Çekirdeksiz siyah zeytin, kapari, sarımsak, kekik ve sızma zeytinyağının dişe gelir pütürlü kıvamda çekilmesiyle hazırlanan klasik Akdeniz zeytin ezmesi. Kahvaltıda sıcak ekmek veya mezelerde kraker üzerinde benzersiz bir lezzet sunar.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 165, protein: 1.5, carbs: 4, fat: 16, fiber: 2 },
    ingredients: [
      { name: 'Çekirdeksiz Siyah Zeytin (Kalamata veya Gemlik)', amount: '1.5 su bardağı (200g)' },
      { name: 'Kapari Çiçeği', amount: '2 yemek kaşığı (durulanmış)' },
      { name: 'Sarımsak & Taze Limon Suyu', amount: '1 diş sarımsak, 1 yemek kaşığı limon suyu' },
      { name: 'Sızma Zeytinyağı', amount: '4 yemek kaşığı' },
      { name: 'Taze Kekik & Karabiber', amount: '1 çay kaşığı kekik, yarım çk karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Siyah zeytinlerin çekirdeklerinin tamamen temizlendiğinden emin olun; fazla tuzluysa 10 dakika soğuk suda bekletip kurulayın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Mutfak robotuna zeytinleri, kapariyi, sarımsağı, kekiği, limon suyunu ve karabiberi koyun.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Zeytinyağını ekleyerek robotu kısa aralıklarla (pulse) sadece küçük taneli ezme olana dek 20-30 saniye çalıştırın (tamamen püre yapmayın).', timerMinutes: 2 },
      { stepNumber: 4, text: 'Kaseye alıp üzerine 1 yemek kaşığı ekstra zeytinyağı gezdirerek kızarmış baget dilimleriyle servis yapın.', timerMinutes: 1 }
    ],
    tips: [
      'Zeytin ve kapari doğal olarak tuzlu olduğu için tarife ekstra tuz koymayın.',
      'İsterseniz içine 3-4 adet kırılmış ceviz ekleyerek dokusunu zenginleştirebilirsiniz.'
    ],
    tags: ['Fransız', 'Vegan', 'Kahvaltı'],
    imageUrl: '/recipes/a-85.jpg'
  },
  {
    id: 'a-86',
    title: 'Arancini',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'İtalyan (Sicilya) Mutfağı',
    description: 'Parmesanlı kremamsı risotto pirincinin ortasına uzayan mozzarella küpü yerleştirilip yuvarlandıktan sonra galeta ununa bulanarak altın sarısı kızartıldığı meşhur Sicilya pirinç topları. Dışı çıtır çıtır, içinden ise erimiş peynir uzayan harika sıcak atıştırmalıktır.',
    prepTimeMinutes: 30,
    cookTimeMinutes: 25,
    servings: 6,
    difficulty: 'Orta',
    nutrition: { calories: 335, protein: 11, carbs: 39, fat: 15, fiber: 2 },
    ingredients: [
      { name: 'Arborio veya Baldo Pirinç', amount: '1.5 su bardağı' },
      { name: 'Sıcak Tavuk/Sebze Suyu', amount: '4 su bardağı' },
      { name: 'Rendelenmiş Parmesan & Tereyağı', amount: '1/2 su bardağı parmesan, 2 yk tereyağı' },
      { name: 'Taze Mozzarella veya Dil/Kaşar Peyniri', amount: '150g (1.5 cm küpler halinde)' },
      { name: 'Pane: Un, Çırpılmış Yumurta & Galeta Unu/Panko', amount: 'Yarımşar sb un, 2 yumurta, 1.5 sb galeta unu' },
      { name: 'Kızartmak için Sıvı Yağ', amount: '2 su bardağı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tereyağında 1 küçük doğranmış soğanı kavurup pirinci ekleyin; sıcak suyu azar azar vererek 18 dakika koyu kıvamlı risotto pişirin. Ocaktan alınca parmesan ve tuzu katıp tepsiye yayarak tamamen soğutun.', timerMinutes: 20 },
      { stepNumber: 2, text: 'Soğuyan pirinçten mandalina büyüklüğünde parçalar alın; avucunuzda açıp ortasına bir küp mozzarella yerleştirin ve yuvarlayarak top haline getirin.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Pirinç toplarını sırasıyla önce una, sonra çırpılmış yumurtaya, en son panko/galeta ununa her yanları kaplanacak şekilde bulayın.', timerMinutes: 6 },
      { stepNumber: 4, text: 'Derin kızgın yağda toplar her yanı altın kahverengi olana dek 4 dakika kızartın; kağıt havluda süzüp sıcak domates sosu (marinara) ile servis edin.', timerMinutes: 8 }
    ],
    tips: [
      'Pirinç harcının mutlaka buzdolabında tamamen soğumuş olması top şekli vermeyi kolaylaştırır ve yağda dağılmasını önler.',
      'Bir gün önceden artan risottoları değerlendirmek için mükemmel bir tarifidir.'
    ],
    tags: ['İtalyan', 'Sıcak Meze', 'Peynirli'],
    imageUrl: '/recipes/a-86.jpg'
  },
  {
    id: 'a-87',
    title: 'Quesadilla',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'Meksika Mutfağı',
    description: 'İki tortilla lavaşının arasına bol rendelenmiş kaşar-cheddar peyniri, sotelenmiş renkli biberler, mısır ve baharatlı tavuk (veya sadece sebze) konulup tavada eriyene kadar kızartıldığı çıtır Meksika böreği. Üçgen kesilip yoğurt ve salsa sosla servis edilen hızlı bir paylaşımlıktır.',
    prepTimeMinutes: 12,
    cookTimeMinutes: 10,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 365, protein: 19, carbs: 32, fat: 18, fiber: 3 },
    ingredients: [
      { name: 'Büyük Tortilla Lavaş', amount: '4 adet' },
      { name: 'Cheddar & Kaşar Peyniri', amount: '2 su bardağı rendelenmiş' },
      { name: 'Küp Tavuk Göğsü (isteğe bağlı)', amount: '200g' },
      { name: 'Kırmızı Biber, Mısır & Meksika Fasulyesi', amount: '1 biber, yarım su bardağı mısır, 2 yk fasulye' },
      { name: 'Kimyon, Toz Kırmızı Biber & Tuz', amount: 'Yarımşar çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tavada 1 yemek kaşığı yağda küp tavukları ve doğranmış kırmızı biberleri baharatlarla 5 dakika soteleyin; mısır ve fasulyeyi ekleyip kenara alın.', timerMinutes: 6 },
      { stepNumber: 2, text: 'Geniş yapışmaz tavayı kısık-orta ateşte ısıtıp 1 adet tortillayı serin; üzerine peynir karışımının yarısını, tavuklu sebzeli harcı ve üstüne tekrar peynir serpip ikinci tortillayla kapatın (veya tek tortillayı yarım ay katlayın).', timerMinutes: 3 },
      { stepNumber: 3, text: 'Alt yüzü altın kahverengi çıtır olunca geniş spatula ile dikkatlice çevirip diğer yüzünü de 2-3 dakika peynirler tamamen eriyene dek kızartın.', timerMinutes: 5 },
      { stepNumber: 4, text: 'Tahtaya alıp pizza dilimi gibi üçgenlere bölün ve süzme yoğurt/guacamole eşliğinde sıcak servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Peyniri hem alt katmana hem de harcın üstüne serpmek iki lavaşın birbirine yapışmasını sağlar.',
      'Çok harlı ateşte pişirmeyin ki lavaş yanmadan peynir tamamen erisin.'
    ],
    tags: ['Meksika', 'Pratik', 'Sıcak Atıştırmalık'],
    imageUrl: '/recipes/a-87.jpg'
  },
  {
    id: 'a-88',
    title: 'Nachos',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'Meksika Mutfağı',
    description: 'Çıtır mısır cipslerinin fırın kabında rendelenmiş cheddar ve kaşar peyniri, Meksika fasulyesi, mısır ve jalapeno turşusuyla eritilip üzerine avokado ezmesi, salsa ve ekşi krema eklenerek sunulduğu efsane paylaşım tabağı. Film gecelerinin ve arkadaş buluşmalarının bir numaralı lezzetidir.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 8,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 390, protein: 12, carbs: 36, fat: 22, fiber: 4 },
    ingredients: [
      { name: 'Tuzlu Sade Mısır Cipsi (Tortilla Chips)', amount: '200g' },
      { name: 'Rendelenmiş Cheddar & Kaşar Peyniri', amount: '1.5 su bardağı' },
      { name: 'Haşlanmış Meksika Fasulyesi & Mısır', amount: '1/2\'şer su bardağı' },
      { name: 'Dilimlenmiş Jalapeno Biber Turşusu', amount: '2 yemek kaşığı' },
      { name: 'Üzerine: Domates Salsa, Süzme Yoğurt & Avokado Ezmesi', amount: '2\'şer yemek kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş bir fırın tepsisine veya döküm tavaya mısır cipslerini yarısını yayın.', timerMinutes: 2 },
      { stepNumber: 2, text: 'Üzerine peynirin, Meksika fasulyesinin ve mısırın yarısını serpin; ardından kalan cipsleri ve kalan peynir-fasulye-mısır ile jalapeno dilimlerini katman olarak dizin.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Önceden ısıtılmış 200°C fırında peynirler tamamen eriyip cips kenarları kızarana dek 7-8 dakika pişirin.', timerMinutes: 8 },
      { stepNumber: 4, text: 'Fırından çıkar çıkmaz üzerine taze domates salsa, süzme yoğurt, ezilmiş avokado ve doğranmış taze soğan ekleyerek sıcak servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Cipsleri tek kat yerine iki kat halinde peynirlemek alttaki cipslerin de peynirli kalmasını sağlar.',
      'Islak sosları (yoğurt, salsa) mutlaka fırından çıkardıktan sonra koyun ki cipsler yumuşamasın.'
    ],
    tags: ['Paylaşımlık', 'Meksika', 'Pratik'],
    imageUrl: '/recipes/a-88.jpg'
  },
  {
    id: 'a-89',
    title: 'Baharatlı Patates Kızartması',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'Modern Bistro & Dünya Mutfağı',
    description: 'Elma dilim veya parmak kesilmiş patateslerin nişastası giderilip fırında ya da tavada dışı cam gibi çıtır pişirildikten sonra sarımsak tozu, tütsülenmiş toz biber, kekik ve parmesanla harmanlandığı bistro klasiği. Yanında sarımsaklı mayonezle efsanedir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 25,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 270, protein: 5, carbs: 36, fat: 12, fiber: 4 },
    ingredients: [
      { name: 'Kızartmalık Patates', amount: '4 adet iri boy' },
      { name: 'Zeytinyağı', amount: '3 yemek kaşığı (fırın için) veya kızartma yağı' },
      { name: 'Tatlı Toz Kırmızı Biber & Kekik', amount: '1\'er çay kaşığı' },
      { name: 'Sarımsak Tozu, Karabiber & Tuz', amount: '1/2\'şer çay kaşığı sarımsak tozu-karabiber, 1 çk tuz' },
      { name: 'İnce Kıyılmış Maydanoz veya Parmesan (isteğe bağlı)', amount: '2 yemek kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Patatesleri elma dilim veya kalın parmak şeklinde kesip fazla nişastasını atması için soğuk suda 15 dakika bekletin, süzüp temiz havluyla tamamen kurulayın.', timerMinutes: 15 },
      { stepNumber: 2, text: 'Derin kasede kurulanan patatesleri zeytinyağı, toz biber, sarımsak tozu, kekik ve karabiberle her yeri kaplanacak şekilde harmanlayın (tuzu çıkınca ekleyin).', timerMinutes: 3 },
      { stepNumber: 3, text: 'Yağlı kağıt serili tepsiye birbirine değmeyecek şekilde tek sıra yayın (veya tavada çift aşamalı kızartın).', timerMinutes: 3 },
      { stepNumber: 4, text: '215°C önceden ısıtılmış fırında arada bir kez çevirerek dışı çıtır, içi yumuşak olana dek 25-30 dakika pişirin; sıcakken tuz ve maydanoz serpip servis edin.', timerMinutes: 28 }
    ],
    tips: [
      'Patatesleri soğuk suda bekletip kurutmak nişastasını alır ve çıtır kabuk oluşturur.',
      'Tuzu fırına girmeden önce koymak patatesi sulandırır; piştikten hemen sonra tuzlamak en çıtır sonucu verir.'
    ],
    tags: ['Atıştırmalık', 'Çıtır', 'Ekonomik'],
    imageUrl: '/recipes/a-89.jpg'
  },
  {
    id: 'a-90',
    title: 'Soğan Halkası',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'Amerikan Bistro',
    description: 'Kalın halka doğranmış tatlı soğanların maden sulu kabarık tempura/pane hamuruna ve galeta/panko ununa bulanarak altın sarısı çıtır çıtır kızartıldığı klasik sıcak atıştırmalık. Burgerlerin ve soğuk sosların en sevilen eşlikçisidir.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 12,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 285, protein: 5, carbs: 36, fat: 14, fiber: 2 },
    ingredients: [
      { name: 'İri Kuru Soğan', amount: '2 adet büyük (1 cm kalınlığında halkalara ayrılmış)' },
      { name: 'Buğday Unu & Mısır Nişastası', amount: '1 su bardağı un, 2 yemek kaşığı nişasta' },
      { name: 'Soğuk Maden Suyu', amount: '1 şişe (200ml, buz gibi)' },
      { name: 'Galeta Unu veya Panko', amount: '1.5 su bardağı' },
      { name: 'Tuz, Kabartma Tozu & Toz Kırmızı Biber', amount: '1\'er çay kaşığı' },
      { name: 'Sıvı Yağ', amount: 'Kızartmak için' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Soğanları 1 cm kalınlığında dilimleyip iç içe halkalarını tek tek ayırın ve içindeki ince zarı soyun (kaplamanın kaymaması için).', timerMinutes: 6 },
      { stepNumber: 2, text: 'Kaplama sosu için kasede un, nişasta, kabartma tozu, tuz ve toz kırmızı biberi karıştırıp soğuk maden suyunu ekleyerek krep hamurundan koyu bir bulamaç çırpın.', timerMinutes: 3 },
      { stepNumber: 3, text: 'Soğan halkalarını önce kuru una hafifçe bulayıp ardından maden sulu karışıma batırın, son olarak panko/galeta ununa bulayıp fazlasını silkeleyin.', timerMinutes: 6 },
      { stepNumber: 4, text: 'Derin kızgın yağda her iki yüzeyi altın rengi çıtırlaşana kadar yaklaşık 3 dakika kızartıp kağıt havluda süzerek sıcak servis yapın.', timerMinutes: 8 }
    ],
    tips: [
      'Soğan halkalarının içindeki şeffaf zarı soymak ısırınca soğanın kaplamadan kayıp çıkmasını önler.',
      'Buz gibi soğuk maden suyu kaplamanın yağda puf puf kabarmasını sağlar.'
    ],
    tags: ['Çıtır', 'Atıştırmalık', 'Vejetaryen'],
    imageUrl: '/recipes/a-90.jpg'
  },
  {
    id: 'a-91',
    title: 'Mozzarella Çubukları',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'İtalyan-Amerikan Mutfağı',
    description: 'Kalın çubuklar halinde kesilmiş mozzarella veya dil peynirinin çift kat kekikli galeta ununa bulanıp dondurulduktan sonra yağda hızla kızartıldığı uzayan peynirli sıcak atıştırmalık. Sıcak domates marinara sosuyla batırılarak yenir.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 6,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 320, protein: 16, carbs: 22, fat: 19, fiber: 1 },
    ingredients: [
      { name: 'Blok Mozzarella veya Az Tuzlu Kaşar/Dil Peyniri', amount: '250g (parmak çubuklar halinde kesilmiş)' },
      { name: 'Buğday Unu', amount: '1/2 su bardağı' },
      { name: 'Yumurta', amount: '2 adet (2 yk sütle çırpılmış)' },
      { name: 'Galeta Unu / Panko', amount: '1.5 su bardağı' },
      { name: 'Kuru Kekik, Sarımsak Tozu & Tuz', amount: '1\'er çay kaşığı (galetaya karıştırılacak)' },
      { name: 'Sıvı Yağ', amount: 'Kızartmak için' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Peyniri yaklaşık 1.5 cm kalınlığında 7-8 cm uzunluğunda çubuklar halinde doğrayın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Çubukları önce una, sonra yumurtaya, sonra baharatlı galeta ununa bulayın. Peynirlerin kızarırken akmaması için tekrar yumurtaya ve ikinci kez galeta ununa bulayarak çift zırh kaplayın.', timerMinutes: 8 },
      { stepNumber: 3, text: 'Kaplanmış çubukları tepsiye dizip mutlaka derin dondurucuda en az 1 saat dondurun (bu adım peynirin yağda patlamasını önleyen tek kuraldır).', timerMinutes: 5 },
      { stepNumber: 4, text: 'Donmuş çubukları kızgın derin yağda altın rengi olana dek sadece 1.5 - 2 dakika kızartıp domates sosuyla hemen sıcak servis yapın.', timerMinutes: 4 }
    ],
    tips: [
      'Çift kat yumurta-galeta kaplaması ve en az 1 saat dondurma işlemi yapılmazsa peynir eriyip yağın içine akar.',
      'Kızartırken 2 dakikayı geçmeyin; dışı kızardığı an yağdan alın.'
    ],
    tags: ['Peynirli', 'Çıtır', 'Sıcak Meze'],
    imageUrl: '/recipes/a-91.jpg'
  },
  {
    id: 'a-92',
    title: 'Edamame',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'Japon Mutfağı',
    description: 'Taze yeşil soya fasulyesi kabuklarının tuzlu suda diri kalacak şekilde haşlanıp susam yağı, sarımsak, pul biber ve iri deniz tuzuyla harmanlandığı ultra pratik ve yüksek proteinli Japon meze-atıştırmalığı. 10 dakikada hazırlanan en hafif başlangıçtır.',
    prepTimeMinutes: 2,
    cookTimeMinutes: 6,
    servings: 2,
    difficulty: 'Kolay',
    nutrition: { calories: 145, protein: 12, carbs: 10, fat: 6, fiber: 5 },
    ingredients: [
      { name: 'Kabuklu Edamame Fasulyesi', amount: '300g (dondurulmuş veya taze)' },
      { name: 'İri Deniz Tuzu', amount: '1 tatlı kaşığı' },
      { name: 'Susam Yağı (isteğe bağlı baharatlı versiyon)', amount: '1 tatlı kaşığı' },
      { name: 'Acı Pul Biber & Kavrulmuş Susam', amount: 'Yarımşar çay kaşığı' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Tencerede bol su kaynatıp içine 1 tatlı kaşığı tuz ekleyin.', timerMinutes: 3 },
      { stepNumber: 2, text: 'Edamame fasulyelerini kaynar suya atıp kabukları canlı parlak yeşil kalarak taneler yumuşayana dek tam 5 dakika haşlayın ve süzün.', timerMinutes: 5 },
      { stepNumber: 3, text: 'Sıcakken geniş kasede susam yağı (veya zeytinyağı), deniz tuzu, pul biber ve kavrulmuş susamla harmanlayıp kabuklarından sıkarak tüketmek üzere servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Sadece sade deniz tuzlu versiyon için haşladıktan sonra üzerine iri maldon tuzu serpmeniz yeterlidir.',
      'Kabukları yenmez; dişlerinizle kabuğun içindeki taneleri sıyırarak yenir.'
    ],
    tags: ['Japon', 'Vegan', 'Yüksek Protein'],
    imageUrl: '/recipes/a-92.jpg'
  },
  {
    id: 'a-93',
    title: 'Spring Roll',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'Uzak Doğu Mutfağı',
    description: 'İncecik pirinç/çin böreği yufkasının içine yüksek ateşte sotelenmiş ince jülyen lahana, havuç, kabak, soya filizi ve zencefil harcı sarılıp altın sarısı çıtır kızartıldığı Uzak Doğu sebze böreği. Tatlı acı sos (sweet chili) eşliğinde mükemmel bir başlangıçtır.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 12,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 225, protein: 5, carbs: 29, fat: 10, fiber: 3 },
    ingredients: [
      { name: 'Kare Baklava Yufkası veya Spring Roll Yufkası', amount: '12 adet' },
      { name: 'Beyaz Lahana & Havuç', amount: '1.5 su bardağı ince kıyılmış lahana, 1 büyük havuç (jülyen)' },
      { name: 'Kültür Mantarı & Taze Soğan', amount: '4 adet mantar (ince dilimli), 3 dal taze soğan' },
      { name: 'Soya Sosu & Susam Yağı', amount: '2 yk soya sosu, 1 tatlı kaşığı susam yağı' },
      { name: 'Taze Zencefil & Sarımsak', amount: '1 tatlı kaşığı rendelenmiş zencefil, 1 diş sarımsak' },
      { name: 'Sıvı Yağ & Tatlı Acı Sos', amount: 'Kızartma yağı, servis için sweet chili sos' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Wok tavada susam yağı ve 1 yemek kaşığı sıvı yağı kızdırın; sarımsak ve zencefili 30 saniye çevirip jülyen havuç, lahana ve mantarı yüksek ateşte sebzeler diri kalacak şekilde 4 dakika soteleyin.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Soya sosu ve doğranmış taze soğanı katıp 1 dakika daha çevirerek süzgece alıp soğumaya bırakın (suyu süzülsün ki börek yırtılmasın).', timerMinutes: 4 },
      { stepNumber: 3, text: 'Yufkayı baklava dilimi gibi elmas şeklinde önünüze koyup alt köşeye soğumuş sebzeli harçtan koyun; yanları içeri katlayıp rulo sarın ve ucunu su-un karışımıyla yapıştırın.', timerMinutes: 10 },
      { stepNumber: 4, text: 'Kızgın yağda her yanı çıtır altın rengi olana dek 3 dakika kızartıp (veya yağlayıp 200°C fırında 18 dk) tatlı acı sosla servis edin.', timerMinutes: 6 }
    ],
    tips: [
      'İç harcın tamamen soğuyup fazla suyunun süzülmesi yufkanın yırtılmadan çıtır kalmasını sağlar.',
      'Evde spring roll yufkası yoksa iki kat yapılmış kare kesilmiş baklava yufkası aynı çıtırtıyı verir.'
    ],
    tags: ['Uzak Doğu', 'Vegan', 'Çıtır'],
    imageUrl: '/recipes/a-93.jpg'
  },
  {
    id: 'a-94',
    title: 'Gyoza',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'Japon Mutfağı',
    description: 'Zencefilli, sarımsaklı ve taze soğanlı tavuk/dana kıymalı harcın ince yuvarlak hamurlara yarım ay pileli şekilde kapatılıp, tavada altı çıtır kızartıldıktan sonra buharda pişirildiği meşhur Japon mantısı. Altı çıtır üstü ipeksi yumuşak dokusuyla soya soslu sirkede efsanedir.',
    prepTimeMinutes: 35,
    cookTimeMinutes: 10,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 290, protein: 16, carbs: 32, fat: 11, fiber: 2 },
    ingredients: [
      { name: 'Hamur: Un, Sıcak Su & Tuz', amount: '2 su bardağı un, 1/2 sb + 2 yk kaynar su, yarım çk tuz (veya hazır gyoza hamuru)' },
      { name: 'Harç: Tavuk veya Dana Kıyma', amount: '250g' },
      { name: 'İnce Kıyılmış Beyaz Lahana & Taze Soğan', amount: '1 su bardağı lahana, 3 dal taze soğan' },
      { name: 'Sarımsak, Zencefil, Soya Sosu & Susam Yağı', amount: '2 diş sarımsak, 1 tatlı kaşığı zencefil, 2 yk soya sosu, 1 çk susam yağı' },
      { name: 'Dip Sos: Soya Sosu, Sirke & Pul Biber', amount: '3 yk soya sosu, 1 yk elma/pirinç sirkesi' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Un ve tuzu karıştırıp kaynar suyu azar azar ekleyerek pürüzsüz elastik bir hamur yoğurun ve üzerini örtüp 25 dakika dinlendirin.', timerMinutes: 25 },
      { stepNumber: 2, text: 'İnce kıyılmış lahanayı 1 tutam tuzla ovup suyunu sıkın; kıyma, taze soğan, sarımsak, zencefil, soya sosu ve susam yağıyla harmanlayın.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Hamuru incecik açıp su bardağıyla yuvarlaklar kesin; ortasına 1 tatlı kaşığı harç koyup kenarlarını suyla ıslatarak yarım ay pileli kapatın.', timerMinutes: 15 },
      { stepNumber: 4, text: 'Kapaklı geniş yapışmaz tavada 1 yemek kaşığı yağ ısıtıp gyozaları dizin ve altları altın kahverengi çıtır olana dek 3 dakika kızartın. Ardından tavaya yarım çay bardağı su döküp hemen kapağı kapatın; buharda 5 dakika pişirip kapağı açarak son 1 dakika tekrar çıtırlaştırın ve dip sosla servis edin.', timerMinutes: 9 }
    ],
    tips: [
      'Önce tavada kızartıp sonra az su ekleyerek kapağını kapatma tekniği (pan-steam) gyozanın altını çıtır, üstünü yumuşacık yapar.',
      'Lahananın suyunu tuzlayıp sıkmak içinin hamur olmasını engeller.'
    ],
    tags: ['Japon', 'Mantı', 'Sıcak Meze'],
    imageUrl: '/recipes/a-94.jpg'
  },
  {
    id: 'a-95',
    title: 'Tempura Karides',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'Japon Mutfağı',
    description: 'Kuyrukları üzerinde temizlenip düzeltilmiş jumbo karideslerin buz gibi soğuk maden sulu hafif tempura hamuruna batırılarak kızgın yağda tüy gibi çıtır kızartıldığı Japon klasiği. Yağ çekmeyen incecik çıtır kaplamasıyla acılı mayonezle sunulur.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 8,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 275, protein: 19, carbs: 21, fat: 13, fiber: 0.5 },
    ingredients: [
      { name: 'İri Jumbo Karides', amount: '16 adet (kabuğu soyulmuş, kuyruğu kalmış, sırtı çizilmiş)' },
      { name: 'Buğday Unu & Mısır Nişastası', amount: '3/4 su bardağı un, 2 yemek kaşığı nişasta' },
      { name: 'Buz Gibi Maden Suyu & Yumurta Sarısı', amount: '1 su bardağı buzlu maden suyu, 1 yumurta sarısı' },
      { name: 'Sıvı Yağ', amount: 'Derin kızartma için' },
      { name: 'Acılı Mayonez veya Soya Sosu', amount: 'Servis için' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Karideslerin iç kıvrımlarına bıçakla 2-3 küçük kesik atıp parmakla nazikçe bastırarak dümdüz olmalarını sağlayın ve kağıt havluyla iyice kurulayın.', timerMinutes: 6 },
      { stepNumber: 2, text: 'Hamur için derin kasede buzlu maden suyu ve yumurta sarısını hafifçe çırpın; elenmiş un ve nişastayı katıp çubukla/çatalla pütürleri kalsa bile çok fazla çırpmadan sadece 5-6 saniye karıştırın.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Karidesleri hafifçe kuru una bulayıp kuyruklarından tutarak buz gibi tempura hamuruna batırın.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Kızgın derin yağda altın rengi olana dek 2.5 - 3 dakika kızartıp tel süzgeçte süzerek sıcak servis yapın.', timerMinutes: 6 }
    ],
    tips: [
      'Tempura hamurunun sırrı malzemelerin buz gibi soğuk olması ve hamuru pürüzsüzleşene dek çırpmamaktır; içindeki küçük topaklar o çıtır dantel dokuyu oluşturur.',
      'Hamuru kızartmadan hemen önce hazırlayın, bekletmeyin.'
    ],
    tags: ['Japon', 'Deniz Ürünü', 'Çıtır'],
    imageUrl: '/recipes/a-95.jpg'
  },
  {
    id: 'a-96',
    title: 'Ceviche',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'Peru & Latin Amerika Mutfağı',
    description: 'Çok taze beyaz etli levrek filetolarının taze sıkılmış lime ve limon suyu asidinde soğuk olarak "pişirilip" kırmızı soğan, avokado, mısır, acı biber ve taze kişnişle harmanlandığı ferah Peru deniz ürünü mezesi. Yazın en serin ve hafif lezzetlerinden biridir.',
    prepTimeMinutes: 25,
    cookTimeMinutes: 0,
    servings: 4,
    difficulty: 'Orta',
    nutrition: { calories: 195, protein: 22, carbs: 11, fat: 7, fiber: 3 },
    ingredients: [
      { name: 'Çok Taze Levrek veya Çupra Fileto (derisiz)', amount: '400g (1.5 cm küp doğranmış)' },
      { name: 'Taze Lime & Limon Suyu', amount: '1/2 su bardağı (4-5 adet lime + 1 limon)' },
      { name: 'Kırmızı Soğan', amount: '1/2 adet (çok ince piyazlık)' },
      { name: 'Avokado & Haşlanmış Mısır', amount: '1/2 avokado (küp), 3 yemek kaşığı mısır' },
      { name: 'Taze Acı Kırmızı Biber & Kişniş/Maydanoz', amount: '1/2 ince doğranmış acı biber, çeyrek demet kişniş/maydanoz' },
      { name: 'Sızma Zeytinyağı & Deniz Tuzu', amount: '1 yemek kaşığı zeytinyağı, 1 çay kaşığı tuz' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Günlük çok taze balık filetolarını kılçıksız ve derisiz şekilde 1.5 cm küpler halinde doğrayıp cam bir kaseye alın.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Üzerine taze sıkılmış lime-limon suyunu ve tuzu dökün; balıkların asit içinde opak beyaz renk alması için buzdolabında tam 15-20 dakika soğuk marine edin (daha uzun bekletmeyin).', timerMinutes: 18 },
      { stepNumber: 3, text: 'Soğuk suda 5 dakika bekletip acısını aldığınız ince kırmızı soğanları, doğranmış acı biberi, mısırı ve kıyılmış kişniş/maydanozu ekleyin.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Son olarak küp avokado ve zeytinyağını nazikçe harmanlayıp soğutulmuş kaselerde mısır cipsiyle hemen servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Ceviche pişirilmediği için mutlaka aynı gün tutulmuş en taze ve güvenilir sashimi kalitesinde beyaz etli deniz balığı kullanın.',
      'Limon suyunda 20 dakikadan fazla bekletirseniz balık fazla pişip kurur.'
    ],
    tags: ['Peru', 'Deniz Ürünü', 'Yüksek Protein'],
    imageUrl: '/recipes/a-96.jpg'
  },
  {
    id: 'a-97',
    title: 'Carpaccio',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'İtalyan Mutfağı',
    description: 'Dondurucuda hafifçe sertleştirilip kağıt inceliğinde dilimlenmiş dana bonfilenin taze bebek roka, ince tıraşlanmış parmesan peyniri, kapari, limon suyu ve sızma zeytinyağıyla servis edildiği klasik İtalyan başlangıcı. İtalyan restoranlarının en zarif soğuk tabağıdır.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 0,
    servings: 2,
    difficulty: 'Orta',
    nutrition: { calories: 255, protein: 24, carbs: 2, fat: 17, fiber: 1 },
    ingredients: [
      { name: 'Çok Taze Sinirsiz Dana Bonfile', amount: '200g (streçlenip buzlukta 45 dk sertleştirilmiş)' },
      { name: 'Bebek Roka', amount: '1 avuç' },
      { name: 'Eski Parmesan Peyniri', amount: '40g (sebze soyacağıyla ince yapraklar halinde)' },
      { name: 'Kapari Çiçeği & Taze Limon Suyu', amount: '1 yemek kaşığı kapari, 2 yk limon suyu' },
      { name: 'Kaliteli Sızma Zeytinyağı, Deniz Tuzu & Karabiber', amount: '3 yemek kaşığı zeytinyağı, taze çekilmiş karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Sinirlerinden arındırılmış dana bonfileyi sıkıca rulo şeklinde streçleyip buzlukta kolay ince kesilmesi için 45 dakika yarı sertleştirin.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Çok keskin bir bıçakla bonfileyi kağıt inceliğinde yuvarlak dilimlere kesin; gerekirse iki yağlı kağıt arasında et döveceğinin düz yüzüyle nazikçe vurarak daha da inceltin.', timerMinutes: 10 },
      { stepNumber: 3, text: 'Dilimleri soğuk geniş düz tabağa kenarları hafif üst üste gelecek şekilde tek kat dizin.', timerMinutes: 3 },
      { stepNumber: 4, text: 'Üzerine sızma zeytinyağı, limon suyu, deniz tuzu ve taze karabiber gezdirin; ortasına bebek roka, kapari ve parmesan yaprakları yerleştirip hemen servis edin.', timerMinutes: 2 }
    ],
    tips: [
      'Etin çiğ yenebilmesi için mutlaka kasabınızdan günlük taze kesilmiş merkezi bonfile temin edin.',
      'Servis tabağını önceden 10 dakika buzdolabında soğutmak etin tazeliğini korur.'
    ],
    tags: ['İtalyan', 'Şık Sunum', 'Yüksek Protein'],
    imageUrl: '/recipes/a-97.jpg'
  },
  {
    id: 'a-98',
    title: 'Peynir Tabağı',
    category: 'meze',
    cuisine: 'world',
    cuisineOrigin: 'Gurme Sunum',
    description: 'Eski kaşar, Ezine beyaz peynir, brie/camembert, tulum ve rokfor gibi farklı dokulardaki seçkin peynirlerin; kuru incir, üzüm, ceviz, badem, bal ve kıtır grissinilerle sanat eseri gibi dizildiği davet sofrası tabağı. Beş dakikada hazırlanan en zengin ikramdır.',
    prepTimeMinutes: 15,
    cookTimeMinutes: 0,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 350, protein: 16, carbs: 18, fat: 24, fiber: 3 },
    ingredients: [
      { name: 'Sert & Yarı Sert Peynirler (Eski Kaşar, Kars Gravyeri)', amount: '150g (üçgen veya küp dilimli)' },
      { name: 'Yumuşak & Küflü Peynirler (Brie, Ezine, Rokfor)', amount: '150g' },
      { name: 'Taze Üzüm & Kuru İncir/Kayısı', amount: '1 salkım üzüm, 4 kuru incir' },
      { name: 'Çiğ Badem, Ceviz & Zeytin', amount: '1/2 su bardağı kuruyemiş, 10 adet zeytin' },
      { name: 'Petek Bal, Reçel & Grissini/Kraker', amount: '2 yemek kaşığı bal, 1 avuç kraker' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Peynirleri aromalarını tam vermeleri için servisten 30 dakika önce buzdolabından çıkarıp oda sıcaklığına getirin.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Geniş ahşap veya mermer sunum tahtasına önce küçük kaselerde bal ve zeytinleri yerleştirip tabağın odak noktalarını belirleyin.', timerMinutes: 2 },
      { stepNumber: 3, text: 'Sert peynirleri üçgen dilimler, Ezine peynirini küpler halinde kesip tahtanın farklı köşelerine aralıklı dizin.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Aralardaki boşlukları taze üzüm salkımları, dörde bölünmüş kuru incir, ceviz, badem, taze biberiye dalları ve krakerlerle doldurarak servis edin.', timerMinutes: 4 }
    ],
    tips: [
      'İyi bir peynir tabağında en az bir sert (kaşar/gravyer), bir yumuşak (brie/labne), bir tuzlu/ufalanan (Ezine/tulum) doku bulunmalıdır.',
      'Peynirleri mutlaka oda sıcaklığında servis edin; soğuk peynirin tadı kapalı kalır.'
    ],
    tags: ['Gurme', 'Davet', 'Pişirmesiz'],
    imageUrl: '/recipes/a-98.jpg'
  },
  {
    id: 'a-99',
    title: 'Peynirli Rulo Börek',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Geleneksel Türk',
    description: 'İnce yufkadan üçgen kesilip içine beyaz peynir, kaşar ve maydanoz doldurularak incecik sarılan klasik sigara/rulo böreği. İster tavada altın çıtır kızartılan ister fırında hafifçe pişirilen bu lezzet her sofranın değişmez sıcak başlangıcıdır.',
    prepTimeMinutes: 20,
    cookTimeMinutes: 12,
    servings: 6,
    difficulty: 'Kolay',
    nutrition: { calories: 295, protein: 11, carbs: 28, fat: 16, fiber: 1 },
    ingredients: [
      { name: 'Taze Günlük Yufka', amount: '3 adet (her biri 8 üçgene bölünmüş)' },
      { name: 'Yağlı Beyaz Peynir & Kaşar Peyniri', amount: '200g beyaz peynir, 100g rendelenmiş kaşar' },
      { name: 'Taze Maydanoz', amount: '1/2 demet ince kıyılmış' },
      { name: 'Sıvı Yağ', amount: 'Kızartmak için (veya fırınlamak için 3 yemek kaşığı)' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Geniş kasede beyaz peyniri çatalla ezip rendelenmiş kaşar ve ince kıyılmış maydanozla karıştırın.', timerMinutes: 4 },
      { stepNumber: 2, text: 'Yufkaları üst üste koyup pizza gibi 8 eşit üçgene kesin (toplam 24 parça). Her üçgenin geniş kenarına 1 tatlı kaşığı peynir harcı koyun.', timerMinutes: 6 },
      { stepNumber: 3, text: 'Yan kenarlarını 1.5 cm içe kıvırıp ne çok sıkı (patlamaması için) ne çok gevşek olacak şekilde rulo sarın; ucunu suya batırıp yapıştırın.', timerMinutes: 10 },
      { stepNumber: 4, text: 'Tavada orta kızgın yağda çevirerek 4-5 dakika altın sarısı kızartın (veya yumurta sarısı sürüp 190°C fırında 22 dakika pişirin) ve sıcak servis yapın.', timerMinutes: 8 }
    ],
    tips: [
      'Börekleri çok sıkı sararsanız kızarırken içindeki peynir şişip yufkayı patlatır.',
      'Fazla sardığınız börekleri buzdolabı poşetinde derin dondurucuda saklayıp çözülmeden doğrudan kızartabilirsiniz.'
    ],
    tags: ['Börek', 'Sıcak Meze', 'Çay Saati'],
    imageUrl: '/recipes/a-99.jpg'
  },
  {
    id: 'a-100',
    title: 'Tereyağlı Mantar Sote',
    category: 'meze',
    cuisine: 'turkish',
    cuisineOrigin: 'Klasik Bistro & Türk Mutfağı',
    description: 'Bütün veya dörde bölünmüş taze kültür mantarlarının kızgın tavada hiç sulandırılmadan tereyağı, sarımsak, soya/limon dokunuşu ve taze kekikle yüksek ateşte karamelize edildiği enfes sıcak meze. Et yemeklerinin yanında ya da kahvaltıda 10 dakikada hazırlanır.',
    prepTimeMinutes: 10,
    cookTimeMinutes: 10,
    servings: 4,
    difficulty: 'Kolay',
    nutrition: { calories: 145, protein: 5, carbs: 6, fat: 12, fiber: 2 },
    ingredients: [
      { name: 'Taze Kültür veya Kestane Mantarı', amount: '500g (nemli bezle silinip dörde bölünmüş)' },
      { name: 'Köy Tereyağı & Zeytinyağı', amount: '2 yemek kaşığı tereyağı, 1 yk zeytinyağı' },
      { name: 'Sarımsak', amount: '3 diş (ince kıyılmış)' },
      { name: 'Taze Kekik & Maydanoz', amount: '2 dal kekik, 5 dal maydanoz' },
      { name: 'Limon Suyu (veya Soya Sosu), Tuz & Karabiber', amount: '1 yemek kaşığı limon suyu, 1\'er çk tuz-karabiber' }
    ],
    instructions: [
      { stepNumber: 1, text: 'Mantarları yıkamadan nemli kağıt havluyla silip temizleyin ve eşit irilikte dörde bölün.', timerMinutes: 5 },
      { stepNumber: 2, text: 'Geniş tavayı yüksek ateşte iyice kızdırın. Zeytinyağını koyup mantarları tek kat yayın; ilk 3 dakika hiç karıştırmadan altlarının kahverengi mühürlenmesini bekleyin.', timerMinutes: 4 },
      { stepNumber: 3, text: 'Mantarlar karamelize olmaya başlayınca tereyağını, sarımsağı ve taze kekik yapraklarını ekleyin; orta-yüksek ateşte 4 dakika soteleyin.', timerMinutes: 4 },
      { stepNumber: 4, text: 'Ocaktan almaya yakın limon suyunu, tuz, taze çekilmiş karabiber ve kıyılmış maydanozu ekleyip harmanlayarak sıcak servis yapın.', timerMinutes: 2 }
    ],
    tips: [
      'Tuzu ve tereyağını en başta değil, mantarlar yüksek ateşte kızardıktan sonra eklemek mantarın suyunu salıp lastikleşmesini tamamen önler.',
      'Geniş tava kullanın ki mantarlar üst üste binip buharda haşlanmasın.'
    ],
    tags: ['Sıcak Meze', 'Pratik', 'Düşük Karbonhidrat'],
    imageUrl: '/recipes/a-100.jpg'
  }
];
