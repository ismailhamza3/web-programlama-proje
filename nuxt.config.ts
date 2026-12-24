// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: false },

  // Dev sunucusundaki 'Failed to resolve import "#app-manifest"' hatasını önler (kullanılmayan özellik)
  experimental: { appManifest: false },

  modules: ['@pinia/nuxt', '@nuxtjs/tailwindcss'],

  // Atomic Design klasörleri: yol öneki olmadan otomatik içe aktarım (AppButton, SearchBar...)
  components: [
    { path: '~/components/atoms', pathPrefix: false },
    { path: '~/components/molecules', pathPrefix: false },
    { path: '~/components/organisms', pathPrefix: false },
  ],

  pinia: {
    storesDirs: ['./stores/**'],
  },

  css: ['~/assets/css/main.css'],

  typescript: {
    strict: true,
    typeCheck: false,
  },

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:3001/api',
      siteName: 'NOVA',
      // Firebase: boş bırakılırsa uygulama yerel (localStorage) yedek servisle çalışır
      firebaseApiKey: process.env.NUXT_PUBLIC_FIREBASE_API_KEY || '',
      firebaseAuthDomain: process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
      firebaseProjectId: process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID || '',
      firebaseAppId: process.env.NUXT_PUBLIC_FIREBASE_APP_ID || '',
    },
  },

  // Sayfa bazlı render modu (gerekçeler README.md içinde)
  routeRules: {
    // SSR: SEO + ilk yükleme hızı, içerik sık değişir
    '/': { ssr: true },
    '/category/**': { ssr: true },
    '/product/**': { ssr: true },
    '/search': { ssr: true },
    '/store': { ssr: true },
    '/ai': { ssr: true },
    '/offers': { ssr: true },
    '/brand/**': { ssr: true },
    '/campaigns/**': { ssr: true },

    // SSG: içerik nadiren değişir, build sırasında HTML üretilir
    '/about': { prerender: true },
    '/faq': { prerender: true },
    '/contact': { prerender: true },
    '/privacy': { prerender: true },
    '/returns': { prerender: true },
    '/terms': { prerender: true },

    // CSR: kullanıcıya özel içerik, SEO gerekmez
    '/cart': { ssr: false },
    '/checkout': { ssr: false },
    '/order-success/**': { ssr: false },
    '/account/**': { ssr: false },
    '/login': { ssr: false },
    '/register': { ssr: false },
    '/forgot-password': { ssr: false },
  },

  nitro: {
    prerender: {
      crawlLinks: false,
      failOnError: false,
      routes: ['/about', '/faq', '/contact', '/privacy', '/returns', '/terms'],
    },
  },

  app: {
    head: {
      link: [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Figtree:wght@300..900&display=swap' }],
      htmlAttrs: { lang: 'tr' },
      titleTemplate: '%s | NOVA',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#0b1220' },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },
})
