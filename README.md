# NOVA Donanım

Vue 3 + Nuxt 3 ile geliştirilmiş, donanım/teknoloji mağazası temalı örnek bir e-ticaret ön yüzü. Ana sayfa, kategori, ürün detay, arama, sepet, çok adımlı ödeme, üyelik ve hesap sayfalarını içerir.

> **Özgün marka:** Site; bir donanım mağazasının bilinen sayfa yapısından (ana sayfa → kategori → ürün → sepet → ödeme) esinlenir, ancak hiçbir gerçek markanın logosunu, metnini veya görselini kopyalamaz. Marka adı (NOVA), logo, renkler, ürünler ve fiyatlar tamamen kurgusaldır; ürün görselleri kod ile üretilen yer tutucu SVG'lerdir. Ödeme ve kargo adımları simülasyondur.

## Hedef site ve seçim gerekçesi

- **Referans tür:** Donanım/teknoloji perakende sitesi (dizüstü, monitör, telefon, aksesuar). Geniş katalog, kampanya, marka
  mağazası ve çok adımlı ödeme gibi zengin sayfa yapısı nedeniyle seçildi.
- **Uygulanan yaklaşım:** Sayfa envanteri ve gezinme kurgusu bu tür sitelerin genel yapısından çıkarıldı. Hedef siteye **hiçbir
  otomatik istek atılmadı** (scraping yasak). Logo, metin, fotoğraf ve renk kimliği birebir alınmadı; özgün marka ve yer tutucu
  görseller kullanıldı.
- **Etkisi:** Yerleşim ve akış benzerdir; ancak marka renkleri/tipografisi hedef siteyle birebir aynı değildir. Daha yakın bir
  görünüm istenirse yalnızca `tailwind.config.ts` (renkler) ve `AppLogo.vue` değiştirilir; geri kalan yapı etkilenmez.

## Hızlı başlangıç

Gereksinim: Node.js 20.19+ veya 22.12+ (`node -v` ile kontrol edin).

```bash
npm install          # bağımlılıklar + nuxt prepare
npm run dev          # Express API (3001) + Nuxt geliştirme sunucusu (3000)
```

Tarayıcıda <http://localhost:3000> adresini açın.

**Demo hesap:** `test@nova.local` / `Test1234` (örnek bir sipariş de hazır gelir).

### Üretim derlemesi

```bash
npm run build
npm start            # API + derlenmiş sunucu
```

### Diğer komutlar

| Komut | Açıklama |
| --- | --- |
| `npm run api` | Yalnızca Express API |
| `npm run dev:web` | Yalnızca Nuxt (API ayrıca çalışmalı) |
| `npm run seed:firebase` | Firebase'e test kullanıcısı ve örnek sipariş ekler |
| `npm run seed` | `server-api/data/*.json` dosyalarını yeniden üretir (104 ürün) |
| `npm run typecheck` | `vue-tsc` ile strict TypeScript denetimi |
| `npm run generate` | Statik çıktı; API'yi kendisi başlatır (yalnızca SSG sayfaları için anlamlıdır) |

## Teknoloji

- **Nuxt 3 / Vue 3** (Composition API, `<script setup lang="ts">`)
- **TypeScript strict** (`any` kullanılmaz; `nuxt typecheck` hatasız)
- **Pinia** durum yönetimi: `auth`, `cart`, `favorites`, `catalog`, `orders`, `addresses`, `reviews`, `ui`
- **Tailwind CSS** (özel renk paleti, tamamen duyarlı tasarım)
- **Express + yerel JSON** katalog API'si
- **Firebase** (Auth + Firestore), isteğe bağlı; aşağıya bakın

## Klasör yapısı (Atomic Design)

```
components/
  atoms/       AppButton, AppInput, AppIcon, AppBadge, AppRating, AppProductImage …
  molecules/   ProductCard, SearchBar, QuantitySelector, FormField, Pagination, BaseModal …
  organisms/   AppHeader, AppFooter, HeroCarousel, ProductListing, MiniCart, ReviewSection …
composables/   useApi, useProducts, useProductListing, useCart, useAuth, useFormValidation …
stores/        Pinia mağazaları
services/      firebase, auth.service, userData.service, localStore
middleware/    auth, guest, cart-not-empty
layouts/       default, auth, checkout, account
pages/         rota sayfaları
server-api/    Express API + örnek veri + veri üretici script
utils/         format, validators, icons
types/         merkezi tip tanımları
```

Bileşenler `pathPrefix: false` ile otomatik içe aktarılır (`<ProductCard />`, `<AppButton />` …).

## Render stratejisi

Sayfa bazlı mod `nuxt.config.ts` içindeki `routeRules` ile belirlenir.

| Mod | Sayfalar | Gerekçe |
| --- | --- | --- |
| **SSR** | Ana sayfa, kategori, marka, kampanya, ürün detay, arama | SEO ve hızlı ilk boyama gerekir; içerik API'den gelir ve sık değişebilir |
| **SSG** | Hakkımızda, SSS, İletişim, Gizlilik, İade, Koşullar | İçerik nadiren değişir; derleme sırasında statik HTML üretilir |
| **CSR** | Sepet, ödeme, sipariş sonucu, hesap sayfaları, giriş/kayıt | Kullanıcıya özel içerik; SEO gerekmez, oturum tarayıcıda çözülür |

## Express API

Taban adres: `http://localhost:3001/api`. Tüm yanıtlar `{ success, data, meta? }` veya `{ success: false, error: { code, message } }` biçimindedir.

| Uç | Açıklama |
| --- | --- |
| `GET /products` | Filtre (`category`, `brand`, `campaign`, `minPrice`, `maxPrice`, `inStock`), sıralama (`sort`), sayfalama (`page`, `limit`) ve marka fasetleri |
| `GET /products/featured`, `/products/new` | Çok satanlar, yeni ürünler |
| `GET /products/:id`, `/related`, `/reviews` | Detay (id veya slug), benzer ürünler, örnek yorumlar |
| `GET /search?q=` | Arama (Türkçe karakter duyarsız) |
| `GET /suggestions?q=` | Arama önerileri |
| `GET /categories`, `/brands`, `/campaigns`, `/banners` | Sınıflandırmalar (+ `/:slug` detayları) |
| `GET /health` | Durum kontrolü |

## Firebase (isteğe bağlı)

Varsayılan olarak Firebase **yapılandırılmamıştır** ve uygulama aynı arayüzle tarayıcının `localStorage`'ını kullanan yerel yedek servise düşer; böylece proje ek kurulum olmadan çalışır.

Gerçek Firebase kullanmak için:

1. Firebase konsolunda bir proje oluşturup **Authentication → E-posta/Şifre** yöntemini ve **Firestore**'u açın.
2. `.env.example` dosyasını `.env` olarak kopyalayıp `NUXT_PUBLIC_FIREBASE_*` alanlarını doldurun.
3. `firestore.rules` dosyasındaki kuralları Firestore'a yükleyin (kullanıcı yalnızca kendi verisine erişir).
4. `npm run seed:firebase` ile test kullanıcısını ve örnek siparişi oluşturun.

Koleksiyonlar: `users` (profil), `carts`, `orders`, `favorites`, `addresses`, `reviews`.

## Doğrulama

Aşağıdakiler gerçek tarayıcıda (Chromium) ve komut satırında denenmiştir:

- `nuxt build`, `nuxt generate` ve `nuxt typecheck` (strict) hatasız; projede açık `any` yok
- 22 rotanın tamamı beklenen durum koduyla açılır; var olmayan adresler doğru `404` döner
- Konsolda hata veya uyarı yok (hidrasyon uyuşmazlığı dahil)
- Uçtan uca akış: arama → filtre/sıralama → ürün → sepet → giriş → adres/kargo/ödeme → sipariş → favoriler → hesap
- 390 px genişlikte 13 sayfada yatay taşma yok

## Sayfa listesi

| Grup | Rota | Render |
| --- | --- | --- |
| Alışveriş | `/` · `/category/[slug]` · `/search` · `/product/[id]` · `/brand/[slug]` · `/campaigns` · `/campaigns/[slug]` | SSR |
| Satın alma | `/cart` · `/checkout` · `/order-success/[id]` | CSR |
| Kimlik | `/login` · `/register` · `/forgot-password` | CSR |
| Hesap | `/account` · `/account/orders` · `/account/orders/[id]` · `/account/addresses` · `/account/favorites` · `/account/reviews` | CSR |
| Bilgilendirme | `/about` · `/faq` · `/contact` · `/privacy` · `/returns` · `/terms` | SSG |
| Sistem | `[...slug].vue` (404) · `error.vue` (genel hata) | — |

Modal/çekmeceler: mini sepet, mobil menü, mobil filtre paneli, adres ekle/düzenle, giriş modalı, hızlı önizleme, toast bildirimleri.

## Bilinen eksikler

- Ürün görselleri yer tutucudur; gerçek fotoğraf yoktur.
- Ödeme simülasyondur; kart bilgileri hiçbir yere gönderilmez veya saklanmaz.
- Yerel yedek modda veriler yalnızca o tarayıcıda tutulur ve cihazlar arası eşitlenmez.
- Firebase gerçek bir projeyle denenmedi; yalnızca yerel yedek mod uçtan uca test edildi. Demo hesap yalnızca yerel modda vardır.
- Google ile giriş (isteğe bağlı) yoktur; Vitest birim testleri ve çoklu dil (bonus) eklenmedi.
- Belgenin istediği **git geçmişi, demo videosu ve kısa rapor** bu depoda yoktur; öğrenci tarafından hazırlanmalıdır.
- `AI-LOG.md` ajan tarafından hazırlanmış bir taslaktır; öğrencinin kendi kayıtlarıyla tamamlanmalıdır.
