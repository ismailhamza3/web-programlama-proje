import { AuthError } from '~/services/auth.service'

/** Kimlik doğrulama işlemleri: mağaza + bildirim + yönlendirme bir arada. */
export function useAuth() {
  const auth = useAuthStore()
  const ui = useUiStore()
  const toast = useToast()
  const router = useRouter()
  const route = useRoute()

  const isLoggedIn = computed(() => auth.isLoggedIn)
  const user = computed(() => auth.user)

  function safeRedirect(): string {
    const r = route.query.redirect
    return typeof r === 'string' && r.startsWith('/') && !r.startsWith('//') ? r : '/account'
  }

  async function login(email: string, password: string, opts: { redirect?: boolean } = {}): Promise<string | null> {
    try {
      await auth.login(email, password)
      toast.success('Giriş yapıldı. Hoş geldiniz!')
      ui.closeModal()
      if (opts.redirect) await router.push(safeRedirect())
      return null
    } catch (err) {
      return err instanceof AuthError ? err.message : 'Giriş yapılamadı'
    }
  }

  async function register(name: string, email: string, password: string): Promise<string | null> {
    try {
      await auth.register(name, email, password)
      toast.success('Hesabınız oluşturuldu')
      await router.push(safeRedirect())
      return null
    } catch (err) {
      return err instanceof AuthError ? err.message : 'Kayıt tamamlanamadı'
    }
  }

  async function logout() {
    await auth.logout()
    toast.info('Çıkış yapıldı')
    await router.push('/')
  }

  /** Giriş gerektiren eylemler için: girişli değilse giriş modalını açar. */
  function requireLogin(message = 'Bu işlem için giriş yapmalısınız'): boolean {
    if (auth.isLoggedIn) return true
    toast.info(message)
    ui.openModal('login')
    return false
  }

  return { isLoggedIn, user, login, register, logout, requireLogin, resetPassword: auth.resetPassword }
}
