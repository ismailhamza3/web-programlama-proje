import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import cors from 'cors'
import express from 'express'
import type { NextFunction, Request, Response } from 'express'
import type {
  ApiFailure,
  ApiSuccess,
  Banner,
  Brand,
  Campaign,
  Category,
  PageMeta,
  Product,
  ProductListResult,
  SampleReview,
  SearchSuggestion,
  SortKey,
} from '../types/index'

const __dirname = dirname(fileURLToPath(import.meta.url))
const DATA_DIR = join(__dirname, 'data')

function load<T>(file: string): T {
  return JSON.parse(readFileSync(join(DATA_DIR, file), 'utf8')) as T
}

const categories = load<Category[]>('categories.json')
const brands = load<Brand[]>('brands.json')
const campaigns = load<Campaign[]>('campaigns.json')
const banners = load<Banner[]>('banners.json')
const products = load<Product[]>('products.json')
const reviews = load<SampleReview[]>('reviews.json')

try {
  process.loadEnvFile()
} catch {
  /* .env yoksa varsayılanlar kullanılır */
}
const PORT = Number(process.env.API_PORT || 3001)

// ---------- yardımcılar ----------
class HttpError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message)
  }
}

function ok<T>(res: Response, data: T, meta?: PageMeta): void {
  const body: ApiSuccess<T> = meta ? { success: true, data, meta } : { success: true, data }
  res.json(body)
}

function str(v: unknown): string | undefined {
  return typeof v === 'string' && v.trim() !== '' ? v.trim() : undefined
}

function num(v: unknown, name: string): number | undefined {
  const s = str(v)
  if (s === undefined) return undefined
  const n = Number(s)
  if (!Number.isFinite(n)) throw new HttpError(400, 'BAD_PARAM', `"${name}" sayısal olmalıdır`)
  return n
}

const SORTS: SortKey[] = ['featured', 'price-asc', 'price-desc', 'rating', 'newest', 'name']

const normalize = (s: string): string =>
  s
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ş/g, 's')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')

const categoryById = new Map(categories.map((c) => [c.id, c]))
const brandById = new Map(brands.map((b) => [b.id, b]))

function enrichCategory(c: Category): Category {
  return { ...c, productCount: products.filter((p) => p.categoryId === c.id).length }
}
function enrichBrand(b: Brand): Brand {
  return { ...b, productCount: products.filter((p) => p.brandId === b.id).length }
}

function filterProducts(query: Request['query']): ProductListResult {
  const categorySlug = str(query.category)
  const brandSlugs = str(query.brand)?.split(',') ?? []
  const campaignSlug = str(query.campaign)
  const q = str(query.q)
  const minPrice = num(query.minPrice, 'minPrice')
  const maxPrice = num(query.maxPrice, 'maxPrice')
  const inStock = str(query.inStock) === 'true'
  const sortRaw = str(query.sort) ?? 'featured'
  if (!SORTS.includes(sortRaw as SortKey)) throw new HttpError(400, 'BAD_PARAM', `Geçersiz sıralama: ${sortRaw}`)
  const sort = sortRaw as SortKey
  const page = Math.max(1, num(query.page, 'page') ?? 1)
  const limit = Math.min(48, Math.max(1, num(query.limit, 'limit') ?? 12))

  let list = products.slice()

  const spec = str(query.spec)
  if (spec) {
    const needle = normalize(spec)
    list = list.filter((p) => normalize(`${p.name} ${p.shortDescription}`).includes(needle))
  }
  const size = str(query.size)
  if (size) {
    const [from, to] = size.split('-').map(Number)
    if (!Number.isFinite(from) || !Number.isFinite(to)) throw new HttpError(400, 'BAD_PARAM', `Geçersiz boyut: ${size}`)
    list = list.filter((p) => {
      const inch = Number(/^(\d+(\.\d+)?)"/.exec(p.shortDescription)?.[1])
      return inch >= from! && inch <= to!
    })
  }

  if (categorySlug) {
    const cat = categories.find((c) => c.slug === categorySlug)
    if (!cat) throw new HttpError(404, 'CATEGORY_NOT_FOUND', 'Kategori bulunamadı')
    list = list.filter((p) => p.categoryId === cat.id)
  }
  if (campaignSlug) {
    const camp = campaigns.find((c) => c.slug === campaignSlug)
    if (!camp) throw new HttpError(404, 'CAMPAIGN_NOT_FOUND', 'Kampanya bulunamadı')
    list = list.filter((p) => p.campaignId === camp.id)
  }
  if (q) {
    const terms = normalize(q).split(/\s+/)
    list = list.filter((p) => {
      const hay = normalize(
        [p.name, p.shortDescription, categoryById.get(p.categoryId)?.name, brandById.get(p.brandId)?.name, p.tags.join(' ')].join(' '),
      )
      return terms.every((t) => hay.includes(t))
    })
  }

  // marka fasetleri, marka filtresi uygulanmadan önceki listeye göre hesaplanır
  const facetBrands = brands
    .map((b) => ({ id: b.id, slug: b.slug, name: b.name, count: list.filter((p) => p.brandId === b.id).length }))
    .filter((b) => b.count > 0)
  const prices = list.map((p) => p.price)
  const facets = {
    brands: facetBrands,
    minPrice: prices.length ? Math.min(...prices) : 0,
    maxPrice: prices.length ? Math.max(...prices) : 0,
  }

  if (brandSlugs.length) {
    const ids = brands.filter((b) => brandSlugs.includes(b.slug)).map((b) => b.id)
    list = list.filter((p) => ids.includes(p.brandId))
  }
  if (minPrice !== undefined) list = list.filter((p) => p.price >= minPrice)
  if (maxPrice !== undefined) list = list.filter((p) => p.price <= maxPrice)
  if (inStock) list = list.filter((p) => p.stock > 0)

  switch (sort) {
    case 'price-asc':
      list.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      list.sort((a, b) => b.price - a.price)
      break
    case 'rating':
      list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
      break
    case 'newest':
      list.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.id.localeCompare(a.id))
      break
    case 'name':
      list.sort((a, b) => a.name.localeCompare(b.name, 'tr'))
      break
    default:
      list.sort((a, b) => b.reviewCount * b.rating - a.reviewCount * a.rating)
  }

  const total = list.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const safePage = Math.min(page, totalPages)
  const items = list.slice((safePage - 1) * limit, safePage * limit)
  return { items, meta: { page: safePage, limit, total, totalPages }, facets }
}

// ---------- uygulama ----------
const app = express()
app.use(cors())
app.use(express.json())

const api = express.Router()

api.get('/health', (_req, res) => ok(res, { status: 'ok', products: products.length, time: new Date().toISOString() }))

// 1) ürün listesi: filtre + sıralama + sayfalama + arama
api.get('/products', (req, res) => {
  const result = filterProducts(req.query)
  res.json({ success: true, data: result.items, meta: result.meta, facets: result.facets })
})

// 2) öne çıkan ürünler
api.get('/products/featured', (req, res) => {
  const limit = Math.min(24, num(req.query.limit, 'limit') ?? 8)
  const list = products
    .filter((p) => p.stock > 0)
    .sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount)
    .slice(0, limit)
  ok(res, list)
})

// 3) yeni ürünler
api.get('/products/new', (req, res) => {
  const limit = Math.min(24, num(req.query.limit, 'limit') ?? 8)
  ok(res, products.filter((p) => p.isNew && p.stock > 0).slice(0, limit))
})

// 4) ürün detayı (id veya slug)
api.get('/products/:id', (req, res) => {
  const id = String(req.params.id)
  const p = products.find((x) => x.id === id || x.slug === id)
  if (!p) throw new HttpError(404, 'PRODUCT_NOT_FOUND', 'Ürün bulunamadı')
  ok(res, p)
})

// 5) benzer ürünler
api.get('/products/:id/related', (req, res) => {
  const id = String(req.params.id)
  const p = products.find((x) => x.id === id || x.slug === id)
  if (!p) throw new HttpError(404, 'PRODUCT_NOT_FOUND', 'Ürün bulunamadı')
  const related = products
    .filter((x) => x.id !== p.id && x.categoryId === p.categoryId)
    .sort((a, b) => Math.abs(a.price - p.price) - Math.abs(b.price - p.price))
    .slice(0, 6)
  ok(res, related)
})

// 6) ürün yorumları (örnek veri)
api.get('/products/:id/reviews', (req, res) => {
  const id = String(req.params.id)
  const p = products.find((x) => x.id === id || x.slug === id)
  if (!p) throw new HttpError(404, 'PRODUCT_NOT_FOUND', 'Ürün bulunamadı')
  ok(res, reviews.filter((r) => r.productId === p.id))
})

// 7) kategoriler
api.get('/categories', (_req, res) => ok(res, categories.map(enrichCategory)))

// 8) kategori detayı
api.get('/categories/:slug', (req, res) => {
  const c = categories.find((x) => x.slug === req.params.slug || x.id === req.params.slug)
  if (!c) throw new HttpError(404, 'CATEGORY_NOT_FOUND', 'Kategori bulunamadı')
  ok(res, enrichCategory(c))
})

// 9) markalar
api.get('/brands', (_req, res) => ok(res, brands.map(enrichBrand)))

// 10) marka detayı
api.get('/brands/:slug', (req, res) => {
  const b = brands.find((x) => x.slug === req.params.slug || x.id === req.params.slug)
  if (!b) throw new HttpError(404, 'BRAND_NOT_FOUND', 'Marka bulunamadı')
  ok(res, enrichBrand(b))
})

// 11) kampanyalar
api.get('/campaigns', (_req, res) => ok(res, campaigns))

// 12) kampanya detayı
api.get('/campaigns/:slug', (req, res) => {
  const c = campaigns.find((x) => x.slug === req.params.slug || x.id === req.params.slug)
  if (!c) throw new HttpError(404, 'CAMPAIGN_NOT_FOUND', 'Kampanya bulunamadı')
  ok(res, c)
})

// 13) bannerlar
api.get('/banners', (_req, res) => ok(res, banners))

// 14) arama (ürün listesi ile aynı filtreleri destekler, q zorunlu)
api.get('/search', (req, res) => {
  if (!str(req.query.q)) throw new HttpError(400, 'BAD_PARAM', '"q" parametresi zorunludur')
  const result = filterProducts(req.query)
  res.json({ success: true, data: result.items, meta: result.meta, facets: result.facets })
})

// 15) arama önerileri
api.get('/suggestions', (req, res) => {
  const q = str(req.query.q)
  if (!q || q.length < 2) return ok(res, [] as SearchSuggestion[])
  const n = normalize(q)
  const out: SearchSuggestion[] = []
  categories
    .filter((c) => normalize(c.name).includes(n))
    .slice(0, 2)
    .forEach((c) => out.push({ type: 'category', label: c.name, to: `/category/${c.slug}` }))
  brands
    .filter((b) => normalize(b.name).includes(n))
    .slice(0, 2)
    .forEach((b) => out.push({ type: 'brand', label: b.name, to: `/brand/${b.slug}` }))
  products
    .filter((p) => normalize(p.name).includes(n))
    .slice(0, 5)
    .forEach((p) => out.push({ type: 'product', label: p.name, to: `/product/${p.id}` }))
  ok(res, out)
})

app.use('/api', api)

// 404
app.use((_req, _res, next) => next(new HttpError(404, 'NOT_FOUND', 'İstenen uç bulunamadı')))

// tutarlı hata yanıtı
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const e = err instanceof HttpError ? err : new HttpError(500, 'INTERNAL_ERROR', 'Sunucu hatası')
  if (!(err instanceof HttpError)) console.error(err)
  const body: ApiFailure = { success: false, error: { code: e.code, message: e.message } }
  res.status(e.status).json(body)
})

const server = app.listen(PORT)

server.on('listening', () => {
  console.log(`NOVA API hazır: http://localhost:${PORT}/api  (${products.length} ürün)`)
})

// Port doluysa: çalışan bizim API ise onu kullan, değilse anlaşılır bir hata ver.
server.on('error', async (err: NodeJS.ErrnoException) => {
  if (err.code === 'EADDRINUSE') {
    const running = await fetch(`http://localhost:${PORT}/api/health`)
      .then((r) => r.ok)
      .catch(() => false)
    if (running) {
      console.log(`API zaten ${PORT} portunda çalışıyor; o kullanılacak.`)
      setInterval(() => {}, 60_000)
      return
    }
    console.error(`${PORT} portu başka bir program tarafından kullanılıyor.`)
  } else {
    console.error(err)
  }
  process.exit(1)
})
