// Oturum, sepet ve favorileri hidrasyon BİTTİKTEN sonra yükler.
// Not: `app:mounted` burada yeterli değil; app.vue içindeki üst düzey `await` yüzünden
// hidrasyon Suspense çözülene kadar sürer. Erken yükleme, giriş yapmış kullanıcıda
// sunucu çıktısı ile istemci arasında uyuşmazlığa (hydration mismatch) yol açar.
export default defineNuxtPlugin((nuxtApp) => {
  async function bootstrap() {
    const auth = useAuthStore()
    const cart = useCartStore()
    const favorites = useFavoritesStore()
    await auth.init()
    await Promise.all([cart.load(), favorites.load()])

    // giriş/çıkış sonrası kullanıcıya özel verileri yeniden yükle
    watch(
      () => auth.user?.uid,
      async () => {
        await Promise.all([cart.load(), favorites.load()])
      },
    )
  }

  if (nuxtApp.isHydrating) {
    nuxtApp.hooks.hookOnce('app:suspense:resolve', () => {
      void bootstrap()
    })
  } else {
    void bootstrap()
  }
})
