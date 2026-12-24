import type { Banner, Brand, Campaign, Category } from '~/types'

/** Katalog sınıflandırmaları: kategori, marka, kampanya, banner (Express API). */
export const useCatalogStore = defineStore('catalog', () => {
  const categories = ref<Category[]>([])
  const brands = ref<Brand[]>([])
  const campaigns = ref<Campaign[]>([])
  const banners = ref<Banner[]>([])
  const error = ref<string | null>(null)
  const loaded = ref(false)

  const categoryById = (id: string) => categories.value.find((c) => c.id === id)
  const brandById = (id: string) => brands.value.find((b) => b.id === id)
  const categoryBySlug = (slug: string) => categories.value.find((c) => c.slug === slug)
  const brandBySlug = (slug: string) => brands.value.find((b) => b.slug === slug)
  const campaignBySlug = (slug: string) => campaigns.value.find((c) => c.slug === slug)

  async function fetchTaxonomy() {
    const api = useProducts()
    try {
      const [c, b, k, n] = await Promise.all([api.categories(), api.brands(), api.campaigns(), api.banners()])
      categories.value = c
      brands.value = b
      campaigns.value = k
      banners.value = n
      error.value = null
      loaded.value = true
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Katalog yüklenemedi'
    }
  }

  return {
    categories,
    brands,
    campaigns,
    banners,
    error,
    loaded,
    categoryById,
    brandById,
    categoryBySlug,
    brandBySlug,
    campaignBySlug,
    fetchTaxonomy,
  }
})
