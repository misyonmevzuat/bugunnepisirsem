# Dinamik Canlı Yapay Zeka Menü & Tarif Entegrasyon Planı

Kullanıcının tercihi doğrultusunda, uygulamanın statik bir lezzet kataloğu yerine her açılışta ve her istekte doğrudan Gemini 3.8 Flash yapay zekasına bağlanarak sıfırdan taze, yaratıcı ve tam uyumlu 3'lü menü ve kategori tarifleri üretmesi sağlanacaktır.

## User Review & Critical Decisions

> [!IMPORTANT]
> Kullanıcı onayıyla belirlenen mimari kararlar:

- **Doğrulanmış Karar (Günün Menüsü)**: Uygulama her açıldığında statik veri yerine doğrudan sunucu üzerinden Gemini 3.8 Flash çalıştırılacak ve bugünün tarihine özel 3 taze Türk yemeği (1 Ana Yemek, 1 Tatlı, 1 Meze) sıfırdan oluşturulacaktır.
- **Doğrulanmış Karar (Dinamik Tarif Üretimi)**: Kullanıcı elindeki malzemeleri girdiğinde, fotoğraf yüklediğinde veya kategoriler arasında geçiş yaptığında yapay zeka anında devreye girerek özgün tarifler türetecektir.
- **Dayanıklılık & Hız Stratejisi**: İlk yükleme esnasında kullanıcının boş ekranla karşılaşmaması için açık yeşil neon skeleton (ışıltılı yükleme iskeleti) animasyonu gösterilecek; olası bağlantı kesintilerinde ise akıllı yerel kurtarma mekanizması (fallback) devrede kalacaktır.

---

## 1. Genel Bakış ve Temel Konsept

- **Ne Yapıyor?**: "Bugün Ne Pişirsem!", her oturumda ve her malzeme etkileşiminde kullanıcıya yapay zekadan taze üretilmiş 3 günlük menü (Ana yemek, Tatlı, Meze) ve sınırsız çeşitlilikte kişiselleştirilmiş tarifler sunar.
- **Temel Değer**: Kullanıcı aynı malzemeleri girse dahi yapay zekanın yaratıcılığı sayesinde her gün farklı pişirme yöntemleri, püf noktaları ve alternatif dünya/Türk lezzetleri keşfeder.
- **Stabilite Artışı**: Veritabanı bağımlılığı olmadan, güncel besin/kalori değerleri ve tam gramajlı malzeme listeleri Gemini 3.8 Flash API'nin yapılandırılmış JSON çıktısıyla (Structured Outputs) anlık olarak doğrulanır.

---

## 2. Kullanıcı Deneyimi & Görsel Tasarım (UX & Visual Design)

- **Açılış Akışı (Zero-State)**:
  1. Kullanıcı siteye girdiğinde "Günün 3 Özel Menü Önerisi" alanında soft neon yeşil ışıltılı iskelet kartlar (Skeleton Loaders) belirir.
  2. Arka planda `POST /api/daily-menu` çağrılır (Gemini 3.8 Flash).
  3. 2-3 saniye içinde bugüne özel dengeli menü (1 Ana Yemek, 1 Tatlı, 1 Meze) kalori ve besin değerleriyle birlikte ekrana yumuşak bir geçiş animasyonuyla yansır.
- **Canlı Yapay Zeka İndikatörü**:
  - Kartların üzerinde `"✨ Canlı AI ile Üretildi"` rozeti yer alır.
  - "Menüyü Yenile" butonuna basıldığında neon ışıklı dönen şef simgesiyle saniyeler içinde yepyeni 3'lü alternatif menü hazırlanır.
- **Kategori ve Malzeme Akışı**:
  - Yemekler, Tatlı Çeşitleri ve Mezeler sekmelerinde kullanıcının seçtiği malzemelerle uyumlu canlı öneriler tek tıkla yapay zekaya ürettirilir.
  - Yabancı yemek aramalarında (örneğin "Ramen", "Paella", "Tacos") anında dünya mutfağından orijinale sadık tarif üretilip sunulur.

---

## 3. Ürün Kararları & Mimari Tercihler (Trade-Offs)

- **Karar 1: Her Açılışta Canlı Çağrı vs. Statik Başlangıç**:
  - *Seçilen Yaklaşım*: Sayfa açılışında otomatik `useEffect` tetiklemesiyle Gemini API üzerinden taze menü çağrısı yapılır.
  - *Neden*: Kullanıcı hiçbir zaman eski/tekrarlayan menü görmez; her günün menüsü o günün enerjisine ve mevsimine göre sıfırdan hazırlanır.
- **Karar 2: Yükleme Deneyimi (Skeleton & State Management)**:
  - *Seçilen Yaklaşım*: Yükleme sırasında donma veya boş sayfa olmaması için modern cam efektli (glassmorphic) soft neon yeşil skeleton kartları gösterilir.
  - *Neden*: Yapay zeka yanıt üretirken kullanıcı arayüzün çalıştığını ve lezzetlerin hazırlandığını hisseder.
- **Karar 3: Yerel Önbellekleme (Session Cache)**:
  - *Seçilen Yaklaşım*: Üretilen yemekler mevcut oturumda localStorage'a kaydedilir; böylece kullanıcı sayfayı yenilediğinde veya geri geldiğinde favorilerini ve oluşturduğu tarifleri kaybetmez.

---

## 4. Teknik Mimari ve Veri Akışı

```
┌─────────────────────────────────────────────────────────────┐
│                    REACT FRONTEND (Vite)                   │
├──────────────────────────────┬──────────────────────────────┤
│  Sayfa Açılışı (Auto-mount)   │  Fotoğraf / Malzeme Girişi   │
│  useEffect -> /api/daily-menu│  Kullanıcı Seçimi -> /api/...│
└──────────────┬───────────────┴──────────────┬───────────────┘
               │                              │
               ▼                              ▼
┌─────────────────────────────────────────────────────────────┐
│               EXPRESS BACKEND (server.ts)                  │
├─────────────────────────────────────────────────────────────┤
│  POST /api/daily-menu        -> Gemini 3.8 Flash Prompter   │
│  POST /api/generate-recipe   -> Canlı Çoklu Tarif Motoru    │
│  POST /api/analyze-image     -> Görsel Malzeme Tanıma       │
│  User-Agent: 'aistudio-build'                               │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                 GOOGLE GEMINI 3.8 FLASH                     │
│  (JSON Modu, Kalori Hesaplama, Porsiyon & Adım Şeması)      │
└─────────────────────────────────────────────────────────────┘
```

### Yapılacak Değişiklikler:
1. `src/App.tsx`:
   - Sayfa yüklendiğinde otomatik olarak `handleRefreshDailyMenu()` fonksiyonunun tetiklenmesi.
   - Günün menüsü yüklenirken şık neon iskelet (skeleton loading) gösterimi.
   - Her sekme veya malzeme değişiminde "Yapay Zekadan Taze Öneriler Getir" motorunun entegrasyonu.
2. `src/components/DailyMenuSection.tsx`:
   - `isLoading` durumunda canlı skeleton kart tasarımı ve `"Şef Bugünün 3 Yemeğini Hazırlıyor..."` durum göstergesi.
3. `server.ts`:
   - `gemini-3.8-flash` ile `POST /api/daily-menu` ve `POST /api/generate-recipe` promptlarının mevsimsellik ve çeşitlilik katsayılarının güçlendirilmesi.
