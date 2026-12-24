import { getFirebase } from './firebase'
import { localStore } from './localStore'

/**
 * Kullanıcıya özel veri servisi.
 * Firebase yapılandırılmışsa Cloud Firestore, değilse localStorage kullanılır.
 * Koleksiyonlar: users, carts, orders, favorites, addresses, reviews
 */
export type CollectionName = 'users' | 'carts' | 'orders' | 'favorites' | 'addresses' | 'reviews'

interface Identified {
  id: string
}

const lsKey = (c: CollectionName) => `nova_col_${c}`

export const userData = {
  /** Belge kimliği = uid olan koleksiyonlar (carts, favorites, users) */
  async getDocument<T>(collection: CollectionName, id: string): Promise<T | null> {
    const fb = getFirebase()
    if (fb) {
      const { doc, getDoc } = await import('firebase/firestore')
      const snap = await getDoc(doc(fb.db, collection, id))
      return snap.exists() ? (snap.data() as T) : null
    }
    const all = localStore.read<Record<string, T>>(lsKey(collection), {})
    return all[id] ?? null
  },

  async setDocument<T extends object>(collection: CollectionName, id: string, data: T): Promise<void> {
    const fb = getFirebase()
    if (fb) {
      const { doc, setDoc } = await import('firebase/firestore')
      await setDoc(doc(fb.db, collection, id), data)
      return
    }
    const all = localStore.read<Record<string, T>>(lsKey(collection), {})
    all[id] = data
    localStore.write(lsKey(collection), all)
  },

  /** Alan eşleşmesine göre liste (ör. uid == X, productId == Y) */
  async listWhere<T extends Identified>(collection: CollectionName, field: string, value: string): Promise<T[]> {
    const fb = getFirebase()
    if (fb) {
      const { collection: col, getDocs, query, where } = await import('firebase/firestore')
      const snap = await getDocs(query(col(fb.db, collection), where(field, '==', value)))
      return snap.docs.map((d) => ({ ...(d.data() as T), id: d.id }))
    }
    const all = localStore.read<T[]>(lsKey(collection), [])
    return all.filter((item) => (item as unknown as Record<string, unknown>)[field] === value)
  },

  async saveItem<T extends Identified>(collection: CollectionName, item: T): Promise<void> {
    const fb = getFirebase()
    if (fb) {
      const { doc, setDoc } = await import('firebase/firestore')
      await setDoc(doc(fb.db, collection, item.id), item)
      return
    }
    const all = localStore.read<T[]>(lsKey(collection), [])
    const idx = all.findIndex((x) => x.id === item.id)
    if (idx >= 0) all[idx] = item
    else all.push(item)
    localStore.write(lsKey(collection), all)
  },

  async removeItem(collection: CollectionName, id: string): Promise<void> {
    const fb = getFirebase()
    if (fb) {
      const { doc, deleteDoc } = await import('firebase/firestore')
      await deleteDoc(doc(fb.db, collection, id))
      return
    }
    const all = localStore.read<Identified[]>(lsKey(collection), [])
    localStore.write(
      lsKey(collection),
      all.filter((x) => x.id !== id),
    )
  },
}
