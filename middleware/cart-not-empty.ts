// Ödeme yalnızca dolu sepetle açılır; boşsa sepete yönlendirir.
export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.init()
  const cart = useCartStore()
  await cart.ensureLoaded()
  if (cart.items.length === 0) return navigateTo('/cart')
})
