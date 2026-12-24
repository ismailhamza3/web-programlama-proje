import { userData } from '~/services/userData.service'
import { uid as makeId } from '~/utils/format'
import type { Review } from '~/types'

export interface ReviewInput {
  productId: string
  productName: string
  rating: number
  title: string
  comment: string
}

/** Kullanıcı yorumları: `reviews` koleksiyonu. */
export const useReviewsStore = defineStore('reviews', () => {
  const mine = ref<Review[]>([])
  const forProduct = ref<Review[]>([])
  const loading = ref(false)

  async function loadMine() {
    if (import.meta.server) return
    const auth = useAuthStore()
    if (!auth.user) {
      mine.value = []
      return
    }
    loading.value = true
    try {
      mine.value = (await userData.listWhere<Review>('reviews', 'uid', auth.user.uid)).sort((a, b) =>
        b.createdAt.localeCompare(a.createdAt),
      )
    } finally {
      loading.value = false
    }
  }

  async function loadForProduct(productId: string) {
    if (import.meta.server) return
    forProduct.value = (await userData.listWhere<Review>('reviews', 'productId', productId).catch(() => [])).sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt),
    )
  }

  async function add(input: ReviewInput): Promise<Review | null> {
    const auth = useAuthStore()
    if (!auth.user) return null
    const review: Review = {
      id: makeId('rev'),
      uid: auth.user.uid,
      author: auth.user.displayName,
      createdAt: new Date().toISOString(),
      ...input,
    }
    await userData.saveItem('reviews', review)
    mine.value = [review, ...mine.value]
    forProduct.value = [review, ...forProduct.value]
    return review
  }

  async function remove(id: string) {
    await userData.removeItem('reviews', id)
    mine.value = mine.value.filter((r) => r.id !== id)
    forProduct.value = forProduct.value.filter((r) => r.id !== id)
  }

  return { mine, forProduct, loading, loadMine, loadForProduct, add, remove }
})
