// Merkezi tip tanımları (strict mod, açık any yok)

export interface Category {
  id: string
  slug: string
  name: string
  icon: string
  description: string
  hue: number
  productCount?: number
}

export interface Brand {
  id: string
  slug: string
  name: string
  tagline: string
  hue: number
  productCount?: number
}

export interface Product {
  id: string
  slug: string
  name: string
  categoryId: string
  brandId: string
  price: number
  oldPrice: number | null
  rating: number
  reviewCount: number
  stock: number
  hue: number
  shortDescription: string
  description: string
  specs: Record<string, string>
  tags: string[]
  isNew: boolean
  campaignId: string | null
  variants: ProductVariant[]
}

export interface ProductVariant {
  id: string
  label: string
  priceDelta: number
}

export interface Campaign {
  id: string
  slug: string
  title: string
  subtitle: string
  description: string
  discountLabel: string
  hue: number
  endsAt: string
}

export interface Banner {
  id: string
  title: string
  subtitle: string
  cta: string
  link: string
  hue: number
  hue2: number
}

export interface SampleReview {
  id: string
  productId: string
  author: string
  rating: number
  title: string
  comment: string
  createdAt: string
}

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest' | 'name'

export interface ProductQuery {
  category?: string
  brand?: string
  campaign?: string
  q?: string
  /** ad veya kısa açıklamada geçen özellik (ör. OLED) */
  spec?: string
  /** ekran boyutu aralığı, ör. "23-26.9" */
  size?: string
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  sort?: SortKey
  page?: number
  limit?: number
}

export interface PageMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface ApiSuccess<T> {
  success: true
  data: T
  meta?: PageMeta
}

export interface ApiFailure {
  success: false
  error: { code: string; message: string }
}

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure

export interface ProductListResult {
  items: Product[]
  meta: PageMeta
  facets: { brands: { id: string; slug: string; name: string; count: number }[]; minPrice: number; maxPrice: number }
}

export interface CartItem {
  key: string
  productId: string
  variantId: string | null
  variantLabel: string | null
  name: string
  hue: number
  categoryId: string
  unitPrice: number
  quantity: number
  stock: number
}

export interface User {
  uid: string
  email: string
  displayName: string
  phone: string
  createdAt: string
}

export interface Address {
  id: string
  uid: string
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  line: string
  postalCode: string
}

export type OrderStatus = 'processing' | 'shipped' | 'delivered' | 'cancelled'

export interface OrderLine {
  productId: string
  name: string
  hue: number
  categoryId: string
  variantLabel: string | null
  unitPrice: number
  quantity: number
}

export interface Order {
  id: string
  uid: string
  number: string
  createdAt: string
  status: OrderStatus
  lines: OrderLine[]
  subtotal: number
  shipping: number
  total: number
  address: Omit<Address, 'id' | 'uid'>
  shippingMethod: string
  paymentLast4: string
}

export interface Review {
  id: string
  uid: string
  productId: string
  productName: string
  author: string
  rating: number
  title: string
  comment: string
  createdAt: string
}

export interface FavoriteDoc {
  uid: string
  productIds: string[]
}

export interface CartDoc {
  uid: string
  items: CartItem[]
}

export type ToastKind = 'success' | 'error' | 'info'

export interface Toast {
  id: number
  kind: ToastKind
  message: string
}

export type DrawerName = 'minicart' | 'mobilemenu' | 'filters' | null
export type ModalName = 'login' | 'quickview' | 'address' | null

export interface SearchSuggestion {
  type: 'product' | 'category' | 'brand'
  label: string
  to: string
}

export type ValidationRule = (value: string) => string | true

export interface ProductListResponse {
  success: true
  data: Product[]
  meta: PageMeta
  facets: ProductListResult['facets']
}

export interface ListingState {
  brands: string[]
  minPrice?: number
  maxPrice?: number
  sort: SortKey
  page: number
  inStock: boolean
}

export interface ShippingMethod {
  id: string
  name: string
  eta: string
  price: number
}
