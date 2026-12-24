import type { FirebaseApp } from 'firebase/app'
import type { Auth } from 'firebase/auth'
import type { Firestore } from 'firebase/firestore'

export interface FirebaseHandles {
  app: FirebaseApp
  auth: Auth
  db: Firestore
}

export interface FirebaseSettings {
  apiKey: string
  authDomain: string
  projectId: string
  appId: string
}

let handles: FirebaseHandles | null = null
let attempted = false

/** Firebase yapılandırması girilmiş mi? (.env boşsa yerel yedek servis kullanılır) */
export function isFirebaseConfigured(s: FirebaseSettings): boolean {
  return Boolean(s.apiKey && s.projectId && s.appId)
}

/** Yalnızca istemci tarafında çağrılır (plugins/firebase.client.ts). */
export async function initFirebase(settings: FirebaseSettings): Promise<FirebaseHandles | null> {
  if (handles) return handles
  if (attempted || !isFirebaseConfigured(settings)) return null
  attempted = true
  try {
    const [{ initializeApp }, { getAuth }, { initializeFirestore }] = await Promise.all([
      import('firebase/app'),
      import('firebase/auth'),
      import('firebase/firestore'),
    ])
    const app = initializeApp(settings)
    handles = { app, auth: getAuth(app), db: initializeFirestore(app, { ignoreUndefinedProperties: true }) }
    return handles
  } catch (err) {
    console.warn('[firebase] başlatılamadı, yerel servise dönülüyor', err)
    return null
  }
}

export function getFirebase(): FirebaseHandles | null {
  return handles
}
