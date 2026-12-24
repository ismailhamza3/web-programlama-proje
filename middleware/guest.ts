// Yalnızca misafirler: girişliyse hesap sayfasına yönlendirir.
export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.init()
  if (auth.isLoggedIn) return navigateTo('/account')
})
