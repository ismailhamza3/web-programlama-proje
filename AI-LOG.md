# AI-LOG.md — Yapay zeka kullanım günlüğü

> **Not:** Bu günlük, kodlama ajanı (Claude Code, model: Claude Sonnet 5.5) tarafından oturum kayıtlarından hazırlanmış bir **taslaktır**.
> Kayıtlar gerçekten yaşanan olayları yansıtır. Teslim etmeden önce kendi istemlerinizi, gözlemlerinizi ve **elle yaptığınız
> düzeltmeleri** eklemeniz gerekir; aşağıdaki "elle düzeltme" alanlarında henüz öğrenciye ait bir kayıt yoktur.

**Araç:** Claude Code (bulut çalışma alanı, Node 22) · **Doğrulama araçları:** curl, Playwright (Chromium), `nuxt build`,
`nuxt generate`, `nuxt typecheck`

---

### 1. Kapsam ve yığın kararı
- **İstem:** "Ekteki talimatları izleyerek Vue 3 ile bir e-ticaret sitesinin basit bir kopyasını yap; site hatasız açılsın."
- **Çıktı:** Nuxt 3 + Pinia + TS strict + Atomic Design + Express/JSON + Firebase iskeleti, 26 sayfa.
- **Değerlendirme:** Ajan hedef sitenin logo/metin/görsellerini kopyalamak yerine özgün bir marka (NOVA) ve kodla üretilen yer
  tutucu görseller kullandı. Ayrıca oturumun başında PDF'in metni ajanın bağlamında **görünmüyordu**; yığın ve sayılar
  teslimden önce `pdftotext` ile belge okunarak yeniden karşılaştırıldı (bkz. kayıt 12).
- **Elle düzeltme:** —

### 2. Örnek veri üreteci
- **İstem:** En az 100 ürün, 10 kategori, 8 marka; tutarlı, tekrarlanabilir veri.
- **Çıktı:** Tohumlu (mulberry32) üreteç → 104 ürün, 10 kategori, 8 marka, 4 kampanya, 4 banner, ~107 yorum.
- **Değerlendirme:** İlk sürümde ürün adı ile özellik çelişiyordu ("Lumen View 24 Monitör" → 49" ultrawide). Ekran
  görüntüsünde fark edildi; üreteç model adındaki sayıdan ekran boyutu türetecek şekilde düzeltildi (`modelSize`).
- **Elle düzeltme:** —

### 3. Express API
- **İstem:** En az 12 GET ucu; en az 2 ucunda filtre/sıralama/sayfalama; tutarlı hata kodları; CORS.
- **Çıktı:** 16 uç (`/products`, `/search`, `/suggestions`, `/categories`, `/brands`, `/campaigns`, `/banners`, …).
- **Değerlendirme:** curl ile elle denendi (404 → `PRODUCT_NOT_FOUND`, geçersiz sıralama → 400). Marka fasetinde `id`
  yerine `slug` döndürülmesi gerektiği fark edilip tip (`ProductListResult`) ve uç birlikte düzeltildi.
- **Elle düzeltme:** —

### 4. Atomic Design bileşen kütüphanesi
- **İstem:** ≥15 atom, ≥12 molecule, ≥8 organism; molecule'ler store'a erişmesin.
- **Çıktı:** 18 atom, 25 molecule, 24 organism, 4 layout.
- **Değerlendirme:** Katman kuralı elle kontrol edildi: molecule'lerde `use…Store` çağrısı yok. Bilinen sapma: `AppButton`
  (`AppSpinner`) ve `AppIconButton` (`AppIcon`) başka atomlara dayanıyor; belge yalnızca yukarı yönü yasakladığı için kabul edildi.
- **Elle düzeltme:** —

### 5. Pinia store'ları ve composable'lar
- **Çıktı:** 8 store (`auth, cart, favorites, catalog, orders, addresses, reviews, ui`), 10 composable, 3 middleware.
- **Değerlendirme:** Sepet misafirken `localStorage`, girişliyken `carts` koleksiyonunda; girişte misafir sepeti birleştirilir.
- **Elle düzeltme:** —

### 6. Hidrasyon uyuşmazlığı (hata)
- **Belirti:** Giriş yapmış kullanıcıyla tam sayfa yenilemede konsolda `Hydration completed but contains mismatches`.
- **Tanı:** Geliştirme sunucusunda ayrıntılı uyarı, `AppHeader` içindeki giriş bağlantısını gösterdi. Oturum/sepet yüklemesi
  `app:mounted` olayındaydı; `app.vue` içindeki üst düzey `await` hidrasyonu bu olaydan sonrasına ertelediği için istemci,
  sunucudan farklı çıktı üretiyordu.
- **Düzeltme:** `plugins/session.client.ts` artık `app:suspense:resolve` olayını bekliyor.
- **Elle düzeltme:** —

### 7. Marka filtresi görünmüyordu (hata)
- **Belirti:** Kategori sayfasında "Marka" grubu yoktu; test, onay kutusunu bulamadı.
- **Tanı:** `showBrands?: boolean` verilmeyince Vue bunu `false` yaptığı için `showBrands !== false` kontrolü hep başarısızdı.
- **Düzeltme:** `withDefaults(…, { showBrands: true })`; kural `AGENTS.md`'ye yazıldı.
- **Elle düzeltme:** —

### 8. 404 davranışı
- **Belirti:** Eşleşmeyen rotada Vue Router uyarısı; HTTP durum metni bozuk ("Sayfa bulunamad").
- **Düzeltme:** `pages/[...slug].vue` catch-all sayfası; `statusMessage` ASCII (`Not Found`), Türkçe metin `message` alanında.
- **Elle düzeltme:** —

### 9. Strict TypeScript hatası (TS7022)
- **Belirti:** `nuxt typecheck` → `pages/register.vue` içinde `form` kendi başlatıcısına dolaylı bağlı.
- **Düzeltme:** Şifre eşleşme kuralı açık dönüş tipli `getPassword(): string` ile yazıldı. Sonuç: 0 hata.
- **Elle düzeltme:** —

### 10. Örnek sipariş verisi tutarsızlığı
- **Belirti:** Demo siparişteki ikinci kalem, ürün sayfasındaki gerçek üründen farklı adı/fiyatı taşıyordu (uydurma ad).
- **Düzeltme:** Satırlar gerçek ürün verisinden (`p001`, `p092`) alındı, toplamlar yeniden hesaplandı.
- **Elle düzeltme:** —

### 11. Geçici geliştirme hatası (`#app-manifest`)
- **Belirti:** `build`/`typecheck` hemen ardından başlatılan `dev:all` günlüğünde "Failed to resolve import #app-manifest".
- **Tanı:** `.nuxt`, `node_modules/.cache` ve `.vite` silinip soğuk başlatılınca **yeniden üretilemedi** (0 hata); eski önbellek
  kaynaklı geçici bir durum olarak değerlendirildi. Kodda değişiklik yapılmadı.
- **Elle düzeltme:** —

### 12. Gereksinim belgesiyle karşılaştırma
- **Yöntem:** PDF metni çıkarılıp sayısal gereksinimler tek tek sayıldı; `any` taraması ve `nuxt generate` çalıştırıldı.
- **Bulgu:** `users` koleksiyonu tanımlıydı ama hiçbir yerde kullanılmıyordu; README yanlış biçimde 6 koleksiyondan söz ediyordu.
- **Düzeltme:** Profil `users` koleksiyonuyla eşitleniyor (`stores/auth.ts` → `syncProfile`).
- **Elle düzeltme:** —

### 13. Temiz kurulum doğrulaması
- **Yöntem:** Proje zip'lenip boş bir klasöre açıldı; `npm ci` → `npm run build` → `npm start`; 5 rota ve API 200 döndü.
- **Elle düzeltme:** —

---

## Ajanın yetersiz kaldığı veya doğrulama gerektiren noktalar

- Hedef sitenin **gerçek görünümüne birebir benzerlik** sağlanmadı (özgün renk/logo seçildi); ölçüt bundan etkilenebilir.
- Git geçmişi, demo videosu ve kısa rapor ajan tarafından üretilmedi; bunlar öğrencinin kendi çalışmasıyla tamamlanmalıdır.
- Firebase gerçek bir projeyle **denenmedi**; yalnızca yerel yedek mod uçtan uca test edildi.

## Arayüz güncellemesi (Claude, 23.12.2026)
- İstem: Ana sayfa ve üst menünün asus.com/tr düzenine benzetilmesi.
- Değişen dosyalar: AppHeader.vue, HeroCarousel.vue, pages/index.vue, tailwind.config.ts.
- Değerlendirme: Kod derlenmedi ve tarayıcıda test edilmedi. Logo, fotoğraf ve metinler kopyalanmadı.
- Site adı ASUS yapıldı, yazı tipi Figtree olarak değiştirildi (test edilmedi).

## Çalıştırma hatalarının düzeltilmesi (23.12.2026, Claude)

- İstem: Projenin çalışırken verdiği hataların giderilmesi, gereksinimlerin denetlenmesi, arayüzün ASUS sitesine benzetilmesi.
- Bulunan hatalar: `npm run dev` API'yi başlatmıyordu; `#app-manifest` içe aktarma hatası; API kapalıyken `generate` statik sayfalara hata mesajı gömüyordu; profil sayfasında mobil/tablet taşması; ana sayfada okunmayan başlıklar.
- Karar: Gereksinim belgesinin 3. bölümü uyarınca gerçek marka adı, logo, görsel ve metin kullanılmadı; marka NOVA'ya döndürüldü.
- Elle düzeltme: (öğrenci dolduracak)
