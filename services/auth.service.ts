import type { User } from '~/types'
import { getFirebase } from './firebase'
import { localStore } from './localStore'

interface LocalAccount extends User {
  password: string
}

const ACCOUNTS_KEY = 'nova_accounts'
const SESSION_KEY = 'nova_session'

export class AuthError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'AuthError'
  }
}

function seedAccounts(): LocalAccount[] {
  const existing = localStore.read<LocalAccount[]>(ACCOUNTS_KEY, [])
  if (existing.length) return existing
  const demo: LocalAccount = {
    uid: 'demo-user',
    email: 'test@nova.local',
    password: 'Test1234',
    displayName: 'Test Kullanıcı',
    phone: '5551234567',
    createdAt: '2026-09-01T09:00:00',
  }
  localStore.write(ACCOUNTS_KEY, [demo])
  return [demo]
}

function stripPassword(a: LocalAccount): User {
  const { password: _pw, ...user } = a
  return user
}

const firebaseMessages: Record<string, string> = {
  'auth/invalid-credential': 'E-posta veya şifre hatalı',
  'auth/user-not-found': 'Bu e-posta ile kayıtlı kullanıcı bulunamadı',
  'auth/wrong-password': 'E-posta veya şifre hatalı',
  'auth/email-already-in-use': 'Bu e-posta adresi zaten kayıtlı',
  'auth/weak-password': 'Şifre çok zayıf',
  'auth/too-many-requests': 'Çok fazla deneme yapıldı, lütfen daha sonra tekrar deneyin',
}

function mapFirebaseError(err: unknown): AuthError {
  const code = typeof err === 'object' && err !== null && 'code' in err ? String((err as { code: unknown }).code) : ''
  return new AuthError(firebaseMessages[code] ?? 'İşlem sırasında bir hata oluştu')
}

export const authService = {
  /** Mevcut oturumu döndürür (varsa). */
  async restore(): Promise<User | null> {
    const fb = getFirebase()
    if (fb) {
      const { onAuthStateChanged } = await import('firebase/auth')
      return new Promise<User | null>((resolve) => {
        const off = onAuthStateChanged(fb.auth, (u) => {
          off()
          resolve(
            u
              ? {
                  uid: u.uid,
                  email: u.email ?? '',
                  displayName: u.displayName ?? (u.email ?? '').split('@')[0] ?? '',
                  phone: '',
                  createdAt: u.metadata.creationTime ?? new Date().toISOString(),
                }
              : null,
          )
        })
      })
    }
    const uid = localStore.read<string | null>(SESSION_KEY, null)
    if (!uid) return null
    const acc = seedAccounts().find((a) => a.uid === uid)
    return acc ? stripPassword(acc) : null
  },

  async signIn(email: string, password: string): Promise<User> {
    const fb = getFirebase()
    if (fb) {
      try {
        const { signInWithEmailAndPassword } = await import('firebase/auth')
        const cred = await signInWithEmailAndPassword(fb.auth, email, password)
        const u = cred.user
        return {
          uid: u.uid,
          email: u.email ?? email,
          displayName: u.displayName ?? email.split('@')[0] ?? '',
          phone: '',
          createdAt: u.metadata.creationTime ?? new Date().toISOString(),
        }
      } catch (err) {
        throw mapFirebaseError(err)
      }
    }
    const acc = seedAccounts().find((a) => a.email.toLowerCase() === email.toLowerCase())
    if (!acc || acc.password !== password) throw new AuthError('E-posta veya şifre hatalı')
    localStore.write(SESSION_KEY, acc.uid)
    return stripPassword(acc)
  },

  async signUp(name: string, email: string, password: string): Promise<User> {
    const fb = getFirebase()
    if (fb) {
      try {
        const { createUserWithEmailAndPassword, updateProfile } = await import('firebase/auth')
        const cred = await createUserWithEmailAndPassword(fb.auth, email, password)
        await updateProfile(cred.user, { displayName: name })
        return {
          uid: cred.user.uid,
          email,
          displayName: name,
          phone: '',
          createdAt: new Date().toISOString(),
        }
      } catch (err) {
        throw mapFirebaseError(err)
      }
    }
    const accounts = seedAccounts()
    if (accounts.some((a) => a.email.toLowerCase() === email.toLowerCase())) {
      throw new AuthError('Bu e-posta adresi zaten kayıtlı')
    }
    const acc: LocalAccount = {
      uid: `u_${Date.now().toString(36)}`,
      email,
      password,
      displayName: name,
      phone: '',
      createdAt: new Date().toISOString(),
    }
    localStore.write(ACCOUNTS_KEY, [...accounts, acc])
    localStore.write(SESSION_KEY, acc.uid)
    return stripPassword(acc)
  },

  async signOut(): Promise<void> {
    const fb = getFirebase()
    if (fb) {
      const { signOut } = await import('firebase/auth')
      await signOut(fb.auth)
      return
    }
    localStore.write(SESSION_KEY, null)
  },

  async resetPassword(email: string): Promise<void> {
    const fb = getFirebase()
    if (fb) {
      try {
        const { sendPasswordResetEmail } = await import('firebase/auth')
        await sendPasswordResetEmail(fb.auth, email)
        return
      } catch (err) {
        throw mapFirebaseError(err)
      }
    }
    // yerel modda e-posta gönderilmez; işlem simüle edilir
    await new Promise((r) => setTimeout(r, 400))
  },

  async updateProfile(user: User): Promise<void> {
    const fb = getFirebase()
    if (fb) {
      if (fb.auth.currentUser) {
        const { updateProfile } = await import('firebase/auth')
        await updateProfile(fb.auth.currentUser, { displayName: user.displayName })
      }
      return
    }
    const accounts = seedAccounts().map((a) => (a.uid === user.uid ? { ...a, displayName: user.displayName, phone: user.phone } : a))
    localStore.write(ACCOUNTS_KEY, accounts)
  },
}
