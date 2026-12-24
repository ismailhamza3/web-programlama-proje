import type {
  ApiSuccess,
  Brand,
  Banner,
  Campaign,
  Category,
  Product,
  ProductListResponse,
  ProductQuery,
  SampleReview,
  SearchSuggestion,
} from '~/types'

/** Katalog verisi (Express API) için tipli sorgu fonksiyonları. */
export function useProducts() {
  const { get } = useApi()

  const toParams = (q: ProductQuery) => ({
    category: q.category,
    brand: q.brand,
    campaign: q.campaign,
    q: q.q,
    minPrice: q.minPrice,
    maxPrice: q.maxPrice,
    inStock: q.inStock ? 'true' : undefined,
    sort: q.sort,
    page: q.page,
    limit: q.limit,
  })

  return {
    list: (q: ProductQuery) => get<ProductListResponse>('/products', toParams(q)),
    search: (q: ProductQuery) => get<ProductListResponse>('/search', toParams(q)),
    detail: async (id: string) => (await get<ApiSuccess<Product>>(`/products/${id}`)).data,
    related: async (id: string) => (await get<ApiSuccess<Product[]>>(`/products/${id}/related`)).data,
    featured: async (limit = 8) => (await get<ApiSuccess<Product[]>>('/products/featured', { limit })).data,
    newest: async (limit = 8) => (await get<ApiSuccess<Product[]>>('/products/new', { limit })).data,
    reviews: async (id: string) => (await get<ApiSuccess<SampleReview[]>>(`/products/${id}/reviews`)).data,
    suggestions: async (q: string) => (await get<ApiSuccess<SearchSuggestion[]>>('/suggestions', { q })).data,
    categories: async () => (await get<ApiSuccess<Category[]>>('/categories')).data,
    category: async (slug: string) => (await get<ApiSuccess<Category>>(`/categories/${slug}`)).data,
    brands: async () => (await get<ApiSuccess<Brand[]>>('/brands')).data,
    brand: async (slug: string) => (await get<ApiSuccess<Brand>>(`/brands/${slug}`)).data,
    campaigns: async () => (await get<ApiSuccess<Campaign[]>>('/campaigns')).data,
    campaign: async (slug: string) => (await get<ApiSuccess<Campaign>>(`/campaigns/${slug}`)).data,
    banners: async () => (await get<ApiSuccess<Banner[]>>('/banners')).data,
  }
}
