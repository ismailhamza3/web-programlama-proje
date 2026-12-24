import { authService } from '~/services/auth.service'
import { userData } from '~/services/userData.service'
import type { User } from '~/types'

/** Kimlik doğrulama durumu (Firebase Auth veya yerel yedek servis). */
export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const ready = ref(false)
  let initPromise: Promise<void> | null = null

  const isLoggedIn = computed(() => user.value !== null)

  /**
   * Profili `users` koleksiyonuyla eşitler: kayıt varsa onu (telefon gibi ek alanlar dahil) kullanır,
   * yoksa oturumdaki bilgiyle yeni bir kayıt oluşturur. Depolama hatası oturumu bozmaz.
   */
  async function syncProfile(base: User): Promise<User> {
    try {
      const stored = await userData.getDocument<User>('users', base.uid)
      if (stored) return { ...base, displayName: stored.displayName || base.displayName, phone: stored.phone ?? base.phone }
      await userData.setDocument('users', base.uid, base)
    } catch {
      /* profil eşitlenemedi: oturumdaki bilgiyle devam */
    }
    return base
  }

  /** Oturumu bir kez geri yükler; birden fazla çağrı aynı sözü paylaşır. */
  function init(): Promise<void> {
    if (import.meta.server) return Promise.resolve()
    if (!initPromise) {
      initPromise = authService
        .restore()
        .then(async (u) => {
          user.value = u ? await syncProfile(u) : null
        })
        .catch(() => {
          user.value = null
        })
        .finally(() => {
          ready.value = true
        })
    }
    return initPromise
  }

  async function login(email: string, password: string) {
    user.value = await syncProfile(await authService.signIn(email, password))
  }

  async function register(name: string, email: string, password: string) {
    user.value = await syncProfile(await authService.signUp(name, email, password))
  }

  async function logout() {
    await authService.signOut()
    user.value = null
  }

  async function resetPassword(email: string) {
    await authService.resetPassword(email)
  }

  async function updateProfile(patch: Pick<User, 'displayName' | 'phone'>) {
    if (!user.value) return
    const next = { ...user.value, ...patch }
    await authService.updateProfile(next)
    await userData.setDocument('users', next.uid, next)
    user.value = next
  }

  return { user, ready, isLoggedIn, init, login, register, logout, resetPassword, updateProfile }
})
