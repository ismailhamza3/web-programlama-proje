import type { ListingState, ProductListResponse, ProductQuery, SortKey } from '~/types'

const SORTS: SortKey[] = ['featured', 'price-asc', 'price-desc', 'rating', 'newest', 'name']

/**
 * Kategori / marka / kampanya / arama sayfalarının ortak listeleme mantığı.
 * Filtre durumu URL sorgusunda (query) tutulur: paylaşılabilir ve SSR uyumlu.
 */
export async function useProductListing(options: { key: string; fixed: () => ProductQuery; mode?: 'list' | 'search' }) {
  const route = useRoute()
  const router = useRouter()
  const api = useProducts()

  const str = (v: unknown): string | undefined => (typeof v === 'string' && v !== '' ? v : undefined)
  const num = (v: unknown): number | undefined => {
    const s = str(v)
    if (s === undefined) return undefined
    const n = Number(s)
    return Number.isFinite(n) ? n : undefined
  }

  const state = computed<ListingState>(() => {
    const sort = str(route.query.sort)
    return {
      brands: str(route.query.brand)?.split(',').filter(Boolean) ?? [],
      minPrice: num(route.query.minPrice),
      maxPrice: num(route.query.maxPrice),
      sort: sort && SORTS.includes(sort as SortKey) ? (sort as SortKey) : 'featured',
      page: Math.max(1, Math.floor(num(route.query.page) ?? 1)),
      inStock: str(route.query.inStock) === 'true',
    }
  })

  const fullQuery = computed<ProductQuery>(() => {
    const fixed = options.fixed()
    const s = state.value
    return {
      ...fixed,
      spec: str(route.query.spec),
      size: str(route.query.size),
      brand: s.brands.length ? s.brands.join(',') : fixed.brand,
      minPrice: s.minPrice,
      maxPrice: s.maxPrice,
      sort: s.sort,
      page: s.page,
      inStock: s.inStock,
      limit: 12,
    }
  })

  const { data, pending, error, refresh } = await useAsyncData<ProductListResponse>(
    options.key,
    () => (options.mode === 'search' ? api.search(fullQuery.value) : api.list(fullQuery.value)),
    { watch: [fullQuery] },
  )

  /** Durumu URL sorgusuna yazar. */
  function change(patch: Partial<ListingState>) {
    const next = { ...state.value, ...patch }
    // sayfa dışındaki bir değişiklik ilk sayfaya döner
    if (!('page' in patch)) next.page = 1
    const query: Record<string, string> = {}
    const q = str(route.query.q)
    if (q) query.q = q
    for (const key of ['spec', 'size']) {
      const value = str(route.query[key])
      if (value) query[key] = value
    }
    if (next.brands.length) query.brand = next.brands.join(',')
    if (next.minPrice !== undefined) query.minPrice = String(next.minPrice)
    if (next.maxPrice !== undefined) query.maxPrice = String(next.maxPrice)
    if (next.sort !== 'featured') query.sort = next.sort
    if (next.page > 1) query.page = String(next.page)
    if (next.inStock) query.inStock = 'true'
    void router.push({ query })
    if (import.meta.client && 'page' in patch) window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function clear() {
    change({ brands: [], minPrice: undefined, maxPrice: undefined, inStock: false, sort: state.value.sort })
  }

  return { state, data, pending, error, refresh, change, clear }
}
