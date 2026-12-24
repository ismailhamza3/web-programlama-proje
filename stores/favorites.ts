import { userData } from '~/services/userData.service'
import type { FavoriteDoc } from '~/types'

/** Favoriler: yalnızca girişli kullanıcı için, `favorites` koleksiyonunda. */
export const useFavoritesStore = defineStore('favorites', () => {
  const ids = ref<string[]>([])

  const count = computed(() => ids.value.length)
  const has = (productId: string) => ids.value.includes(productId)

  async function load() {
    if (import.meta.server) return
    const auth = useAuthStore()
    if (!auth.user) {
      ids.value = []
      return
    }
    const doc = await userData.getDocument<FavoriteDoc>('favorites', auth.user.uid).catch(() => null)
    ids.value = doc?.productIds ?? []
  }

  async function persist() {
    const auth = useAuthStore()
    if (!auth.user) return
    const doc: FavoriteDoc = { uid: auth.user.uid, productIds: ids.value }
    await userData.setDocument('favorites', auth.user.uid, doc).catch(() => undefined)
  }

  async function toggle(productId: string): Promise<boolean> {
    if (has(productId)) ids.value = ids.value.filter((x) => x !== productId)
    else ids.value = [...ids.value, productId]
    await persist()
    return has(productId)
  }

  return { ids, count, has, load, toggle }
})
