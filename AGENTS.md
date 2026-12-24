# AGENTS.md — NOVA Donanım (yapay zeka ajanı kural dosyası)

Bu dosya, projede çalışan kodlama ajanları (Claude Code, Cursor, Copilot vb.) için bağlayıcı kuralları içerir.

## Teknoloji yığını

- **Nuxt 3** + **Vue 3** (Composition API, yalnızca `<script setup lang="ts">`; Options API **kullanılmaz**)
- **TypeScript `strict: true`**; açık `any` **yasak**. Tipler `types/index.ts` içinde merkezi tutulur.
- **Pinia** (`stores/`), **Tailwind CSS**, **Express + yerel JSON** (`server-api/`), **Firebase** (Auth + Firestore, isteğe bağlı)
- Paket yöneticisi: `npm`. Yeni bağımlılık eklemeden önce gerekçe yazılır.

## Atomic Design kuralları

| Katman | Klasör | Kural |
| --- | --- | --- |
| Atom | `components/atoms/` | Tek sorumluluk. Store, API, router çağrısı **içermez**. |
| Molecule | `components/molecules/` | Atomların birleşimi. Yalnızca `props`/`emit`; store'a **doğrudan erişmez**. |
| Organism | `components/organisms/` | Bağımsız arayüz bölümü. Gerekirse store/composable kullanabilir. |
| Template | `layouts/` | Yalnızca iskelet ve slot; veri içermez. |
| Page | `pages/` | Rotaya karşılık gelir; veriyi `useAsyncData` ile çeker, organism'leri birleştirir. |

Bağımlılık yönü yalnızca yukarıya doğrudur: atom → molecule → organism → page. Alt katman üst katmanı **içe aktaramaz**.

## İsimlendirme

- Bileşen dosyaları `PascalCase.vue`; atomlar `App` önekiyle (`AppButton`).
- Composable'lar `useXxx.ts`; store'lar `useXxxStore` ve `stores/xxx.ts`.
- Rotalar kebab-case (`forgot-password`), dinamik parçalar `[slug]` / `[id]`.
- Kullanıcıya dönük metinler Türkçe; kod, tip ve değişken adları İngilizce.

## TypeScript kuralları

- API yanıtları `ApiSuccess<T>` / `ApiFailure` ile tiplenir; `useApi().get<T>()` tipli döner.
- `defineProps<…>()` ile prop tipleri yazılır. **Boolean prop'un varsayılanı `withDefaults` ile açıkça verilir**
  (Vue, verilmeyen boolean prop'u `undefined` değil `false` yapar).
- `defineEmits` çağrı imzalı biçimde yazılır.
- Bir değişkenin tipi kendi başlatıcısına dolaylı bağlıysa (TS7022) açık dönüş tipi verilir.

## Render stratejisi

Sayfa bazlı mod yalnızca `nuxt.config.ts` → `routeRules` ile belirlenir (SSR / prerender / `ssr: false`). Yeni sayfa eklenince
orada da tanımlanır ve README'deki tablo güncellenir.

## Hidrasyon güvenliği

- Tarayıcıya özel durum (localStorage, oturum, sepet) **hidrasyon bittikten sonra** yüklenir (`plugins/session.client.ts`,
  `app:suspense:resolve`). SSR çıktısını etkileyen bir ilk render'da bu verilere dokunulmaz.
- Konsolda hata veya uyarı bırakılmaz.

## Veri katmanı

- Katalog: yalnızca Express API (`NUXT_PUBLIC_API_BASE`). `json-server` benzeri hazır araç kullanılmaz.
- Kullanıcıya özel veri: `services/userData.service.ts` (Firestore; yapılandırma yoksa localStorage yedeği).
- Gizli anahtarlar `.env` ile okunur; repoya ve ajan bağlamına konmaz. `.env.example` güncel tutulur.

## Yapılmaması gerekenler

- Hedef sitenin logosunu, ürün fotoğraflarını veya metinlerini kopyalamak; gerçek siteye otomatik istek atmak (scraping).
- Gerçek ödeme/kargo entegrasyonu eklemek (bu adımlar simülasyondur).
- `any`, `// @ts-ignore`, `v-html` ile kullanıcı girdisi basmak.
- Çalıştırıp test etmeden commit etmek; tek seferde devasa commit atmak.
- Doğrulanmamış paket/API uydurmak: bir kütüphane fonksiyonu kullanmadan önce gerçekten var olduğu kontrol edilir.

## Doğrulama kontrol listesi (her değişiklikten sonra)

1. `npm run typecheck` hatasız
2. `npm run build` ve `npm run generate` hatasız
3. `npm run dev:all` ile sayfalar tarayıcıda açılır; konsol temiz
4. Ana akış: arama → ürün → sepet → giriş → ödeme → sipariş
