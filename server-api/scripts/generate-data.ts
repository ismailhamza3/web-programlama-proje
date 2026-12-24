/**
 * Örnek katalog verisini üretir (tamamen uydurma / eğitim amaçlı veri).
 * Çalıştırma: npm run seed
 * Çıktı: server-api/data/*.json
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Banner, Brand, Campaign, Category, Product, ProductVariant, SampleReview } from '../../types/index'

const __dirname = dirname(fileURLToPath(import.meta.url))
const OUT = join(__dirname, '..', 'data')
mkdirSync(OUT, { recursive: true })

// deterministik rastgele sayı üreteci
function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const rng = mulberry32(20261219)
const pick = <T>(arr: T[]): T => arr[Math.floor(rng() * arr.length)] as T
const between = (min: number, max: number) => min + rng() * (max - min)

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ş/g, 's')
    .replace(/ü/g, 'u')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const categories: Category[] = [
  { id: 'c01', slug: 'dizustu-bilgisayarlar', name: 'Dizüstü Bilgisayarlar', icon: 'laptop', description: 'İş, okul ve yaratıcı çalışmalar için ince ve hafif dizüstü bilgisayarlar.', hue: 200 },
  { id: 'c02', slug: 'oyun-bilgisayarlari', name: 'Oyun Bilgisayarları', icon: 'gamepad', description: 'Yüksek yenileme hızlı ekranlar ve güçlü ekran kartlarıyla oyun dizüstüleri.', hue: 355 },
  { id: 'c03', slug: 'masaustu-bilgisayarlar', name: 'Masaüstü Bilgisayarlar', icon: 'cpu', description: 'Kule, mini ve hepsi bir arada masaüstü sistemler.', hue: 260 },
  { id: 'c04', slug: 'monitorler', name: 'Monitörler', icon: 'monitor', description: 'Ofis, tasarım ve oyun için geniş monitör seçenekleri.', hue: 170 },
  { id: 'c05', slug: 'ekran-kartlari', name: 'Ekran Kartları', icon: 'zap', description: 'Oyun ve içerik üretimi için yüksek performanslı grafik kartları.', hue: 30 },
  { id: 'c06', slug: 'anakartlar', name: 'Anakartlar', icon: 'server', description: 'Yeni nesil platformlarla uyumlu anakartlar.', hue: 140 },
  { id: 'c07', slug: 'ag-urunleri', name: 'Ağ Ürünleri', icon: 'wifi', description: 'Yönlendirici, mesh sistemler ve ağ anahtarları.', hue: 215 },
  { id: 'c08', slug: 'akilli-telefonlar', name: 'Akıllı Telefonlar', icon: 'smartphone', description: '5G destekli, uzun pil ömürlü akıllı telefonlar.', hue: 310 },
  { id: 'c09', slug: 'klavye-mouse', name: 'Klavye & Mouse', icon: 'mouse', description: 'Mekanik klavyeler, oyuncu mouse’ları ve çevre birimleri.', hue: 45 },
  { id: 'c10', slug: 'kulaklik-ses', name: 'Kulaklık & Ses', icon: 'headphones', description: 'Kablosuz kulaklıklar, hoparlörler ve soundbar’lar.', hue: 190 },
]

const brands: Brand[] = [
  { id: 'b01', slug: 'aero', name: 'Aero', tagline: 'Hafif. Hızlı. Her yerde.', hue: 200 },
  { id: 'b02', slug: 'pulse', name: 'Pulse', tagline: 'Oyunun ritmini yakala.', hue: 350 },
  { id: 'b03', slug: 'vertex', name: 'Vertex', tagline: 'Profesyoneller için güç.', hue: 250 },
  { id: 'b04', slug: 'lumen', name: 'Lumen', tagline: 'Net görüntü, canlı renkler.', hue: 170 },
  { id: 'b05', slug: 'orbit', name: 'Orbit', tagline: 'Bağlantının merkezi.', hue: 215 },
  { id: 'b06', slug: 'helix', name: 'Helix', tagline: 'Akıllı, zarif, kesintisiz.', hue: 310 },
  { id: 'b07', slug: 'kryon', name: 'Kryon', tagline: 'Soğuk kafa, sıcak performans.', hue: 30 },
  { id: 'b08', slug: 'zenith', name: 'Zenith', tagline: 'Zirveye giden yol.', hue: 140 },
]

const campaigns: Campaign[] = [
  { id: 'k01', slug: 'yilbasi-indirimleri', title: 'Yılbaşı İndirimleri', subtitle: 'Seçili ürünlerde %25’e varan fırsatlar', description: 'Yeni yıla yeni teknolojiyle girin. Seçili dizüstü, monitör ve aksesuarlarda sezonun en iyi fiyatları.', discountLabel: '%25’e varan', hue: 350, endsAt: '2027-01-05T23:59:00' },
  { id: 'k02', slug: 'oyuncu-haftasi', title: 'Oyuncu Haftası', subtitle: 'Oyun bilgisayarı ve ekipmanlarında özel fiyatlar', description: 'Oyun dizüstüleri, ekran kartları ve oyuncu çevre birimlerinde haftaya özel avantajlar.', discountLabel: '%20’ye varan', hue: 280, endsAt: '2027-01-12T23:59:00' },
  { id: 'k03', slug: 'ogrenci-firsati', title: 'Öğrenci Fırsatı', subtitle: 'Dizüstü bilgisayarlarda öğrenciye özel', description: 'Öğrenci belgesiyle seçili dizüstü bilgisayarlarda ek avantajlar ve taksit seçenekleri.', discountLabel: '%15’e varan', hue: 200, endsAt: '2027-02-01T23:59:00' },
  { id: 'k04', slug: 'super-monitor', title: 'Süper Monitör Günleri', subtitle: 'Geniş ve hızlı monitörlerde indirim', description: 'Ofis, tasarım ve oyun monitörlerinde stoklarla sınırlı özel fiyatlar.', discountLabel: '%18’e varan', hue: 170, endsAt: '2027-01-20T23:59:00' },
]

const banners: Banner[] = [
  { id: 'n1', title: 'Yılbaşı İndirimleri Başladı', subtitle: 'Seçili ürünlerde %25’e varan indirim ve 12 aya varan taksit', cta: 'Fırsatları Gör', link: '/campaigns/yilbasi-indirimleri', hue: 350, hue2: 20 },
  { id: 'n2', title: 'Yeni Nesil Oyun Dizüstüleri', subtitle: 'Yüksek yenileme hızı ve güçlü soğutma ile kesintisiz oyun', cta: 'Oyun Bilgisayarları', link: '/category/oyun-bilgisayarlari', hue: 280, hue2: 330 },
  { id: 'n3', title: 'Süper Monitör Günleri', subtitle: 'Geniş ekran, net görüntü: monitörlerde kaçırılmayacak fiyatlar', cta: 'Monitörleri İncele', link: '/campaigns/super-monitor', hue: 175, hue2: 210 },
  { id: 'n4', title: 'Öğrenciye Özel Avantajlar', subtitle: 'Hafif ve uzun pil ömürlü dizüstüler öğrenci fırsatıyla', cta: 'Dizüstüleri Gör', link: '/campaigns/ogrenci-firsati', hue: 205, hue2: 245 },
]

interface CatDef {
  categoryId: string
  names: string[]
  suffix: string
  priceMin: number
  priceMax: number
  specs: (model: string) => Record<string, string>
  variants?: 'storage' | 'phone' | 'color'
}

/** Model adındaki ilk iki haneli sayıyı ekran boyutu (inç) olarak okur: "Slim 14" -> 14 */
function modelSize(model: string, fallback: number): number {
  const m = /(\d{2})/.exec(model)
  return m ? Number(m[1]) : fallback
}

const cpus = ['6 çekirdekli işlemci', '8 çekirdekli işlemci', '10 çekirdekli işlemci', '12 çekirdekli işlemci', '14 çekirdekli işlemci']
const ram = ['8 GB', '16 GB', '16 GB', '32 GB', '64 GB']
const ssd = ['256 GB SSD', '512 GB SSD', '1 TB SSD', '2 TB SSD']

const defs: CatDef[] = [
  {
    categoryId: 'c01', suffix: 'Dizüstü Bilgisayar', priceMin: 18000, priceMax: 55000, variants: 'storage',
    names: ['Slim 14', 'Slim 15', 'Book 16', 'Air 13', 'Work 15', 'Studio 16', 'Flex 14', 'Lite 15', 'Pro 14', 'Edge 15', 'Core 14', 'Zen 16'],
    specs: (model) => ({
      Ekran: `${modelSize(model, 14)}" ${pick(['FHD IPS', '2.5K IPS', '2.8K OLED'])}`,
      İşlemci: pick(cpus),
      Bellek: pick(ram),
      Depolama: pick(ssd),
      Ağırlık: `${between(1.1, 1.9).toFixed(1)} kg`,
      Pil: `${Math.round(between(42, 75))} Wh`,
    }),
  },
  {
    categoryId: 'c02', suffix: 'Oyun Dizüstü', priceMin: 35000, priceMax: 110000, variants: 'storage',
    names: ['Strike 15', 'Strike 17', 'Blaze 16', 'Titan 18', 'Raptor 15', 'Fury 16', 'Viper 17', 'Apex 15', 'Nitro 16', 'Storm 15'],
    specs: (model) => ({
      Ekran: `${modelSize(model, 16)}" ${pick(['FHD 144Hz', 'QHD 165Hz', 'QHD+ 240Hz'])}`,
      İşlemci: pick(cpus.slice(2)),
      'Ekran Kartı': pick(['8 GB GDDR6', '12 GB GDDR6', '16 GB GDDR6X']),
      Bellek: pick(ram.slice(1)),
      Depolama: pick(ssd.slice(1)),
      Soğutma: pick(['Çift fanlı', 'Üç fanlı + sıvı metal', 'Buhar odacıklı']),
    }),
  },
  {
    categoryId: 'c03', suffix: 'Masaüstü Bilgisayar', priceMin: 15000, priceMax: 70000, variants: 'storage',
    names: ['Tower X1', 'Tower X2', 'Mini M1', 'Mini M3', 'All-in-One 24', 'All-in-One 27', 'Station S5', 'Cube C2', 'Forge F9', 'Core D3'],
    specs: () => ({
      Kasa: pick(['Mini kule', 'Orta kule', 'Hepsi bir arada', 'Küp']),
      İşlemci: pick(cpus),
      Bellek: pick(ram),
      Depolama: pick(ssd),
      Bağlantı: pick(['Wi-Fi 6 + Bluetooth 5.2', 'Wi-Fi 6E + Bluetooth 5.3', 'Gigabit Ethernet + Wi-Fi 6']),
    }),
  },
  {
    categoryId: 'c04', suffix: 'Monitör', priceMin: 4500, priceMax: 28000,
    names: ['View 24', 'View 27', 'Vision 27', 'Vision 32', 'Curve 34', 'Curve 49', 'Pixel 24', 'Pixel 27', 'Arc 32', 'Flow 28', 'Hz 25', 'Hz 27'],
    specs: (model) => {
      const size = modelSize(model, 27)
      const wide = size >= 49 ? 'Süper Ultrawide' : size >= 34 ? 'Ultrawide' : ''
      const resolution = size >= 49 ? '5120×1440' : size >= 34 ? '3440×1440' : size <= 25 ? pick(['1920×1080', '2560×1440']) : pick(['2560×1440', '3840×2160'])
      return {
      'Ekran Boyutu': `${size}"${wide ? ` ${wide}` : ''}`,
      Çözünürlük: resolution,
      Panel: pick(['IPS', 'VA', 'OLED']),
      'Yenileme Hızı': pick(['75 Hz', '144 Hz', '165 Hz', '240 Hz']),
      'Tepki Süresi': pick(['1 ms', '4 ms', '5 ms']),
      }
    },
  },
  {
    categoryId: 'c05', suffix: 'Ekran Kartı', priceMin: 9000, priceMax: 60000,
    names: ['Titan 8G', 'Titan 12G', 'Titan 16G', 'Edge 6G', 'Edge 8G', 'Pulse 10G', 'Pulse 12G', 'Core 8G', 'Core 16G', 'Apex 24G'],
    specs: () => ({
      Bellek: pick(['6 GB GDDR6', '8 GB GDDR6', '12 GB GDDR6', '16 GB GDDR6X', '24 GB GDDR6X']),
      'Bellek Arayüzü': pick(['128-bit', '192-bit', '256-bit', '384-bit']),
      Soğutma: pick(['Çift fan', 'Üç fan', 'Sıvı soğutma']),
      'Güç Girişi': pick(['1×8 pin', '2×8 pin', '12VHPWR']),
      Çıkışlar: '3× DisplayPort, 1× HDMI',
    }),
  },
  {
    categoryId: 'c06', suffix: 'Anakart', priceMin: 3500, priceMax: 18000,
    names: ['Atlas 650', 'Atlas 760', 'Atlas 790', 'Atlas 670', 'Prime 610', 'Prime 550', 'Forge 790', 'Forge 570', 'Mini 660', 'Mini 670'],
    specs: () => ({
      'Form Faktörü': pick(['ATX', 'Micro-ATX', 'Mini-ITX']),
      'Bellek Desteği': pick(['DDR4 3200', 'DDR5 5600', 'DDR5 6400']),
      'M.2 Yuvası': `${Math.round(between(1, 4))} adet`,
      Ağ: pick(['2.5 Gigabit Ethernet', 'Gigabit + Wi-Fi 6E', '2.5G + Wi-Fi 7']),
    }),
  },
  {
    categoryId: 'c07', suffix: '', priceMin: 700, priceMax: 9000,
    names: ['Link AX3000 Yönlendirici', 'Link AX5400 Yönlendirici', 'Mesh Pro 2’li Set', 'Mesh Pro 3’lü Set', 'Range 1200 Menzil Genişletici', 'Switch 8 Port', 'Switch 16 Port', 'USB-C Hub 7’si 1 Arada', 'VDSL Modem Router', 'Link BE7200 Yönlendirici'],
    specs: () => ({
      'Wi-Fi Standardı': pick(['Wi-Fi 5', 'Wi-Fi 6', 'Wi-Fi 6E', 'Wi-Fi 7']),
      'Maksimum Hız': pick(['1200 Mbps', '3000 Mbps', '5400 Mbps', '7200 Mbps']),
      'Ethernet Portu': pick(['4× Gigabit', '4× Gigabit + 1× 2.5G', '8× Gigabit']),
      Kapsama: pick(['100 m²', '200 m²', '350 m²', '500 m²']),
    }),
  },
  {
    categoryId: 'c08', suffix: 'Akıllı Telefon', priceMin: 8000, priceMax: 55000, variants: 'phone',
    names: ['One', 'Plus', 'Max', 'Spark 5G', 'Spark Lite', 'Edge Fold', 'Edge Mini', 'Flux 12', 'Flux 12 Pro', 'Wave S'],
    specs: () => ({
      Ekran: pick(['6.1" OLED 120Hz', '6.5" AMOLED 120Hz', '6.7" AMOLED 144Hz', '7.6" Katlanabilir OLED']),
      Kamera: pick(['50 MP çift kamera', '50 MP + 12 MP + 10 MP', '108 MP üçlü kamera']),
      Pil: pick(['4500 mAh', '5000 mAh', '5500 mAh']),
      Şarj: pick(['33 W', '67 W', '100 W', '120 W']),
      Bağlantı: '5G, Wi-Fi 6, NFC',
    }),
  },
  {
    categoryId: 'c09', suffix: '', priceMin: 400, priceMax: 6000, variants: 'color',
    names: ['Mekanik Klavye K1', 'Mekanik Klavye K3', 'Kablosuz Mouse M2', 'Oyuncu Mouse M7', 'Mouse Pad XL', 'Webcam 2K', 'USB Mikrofon', 'Dock Station 12’si 1 Arada', 'Oyuncu Koltuğu', 'Kablosuz Klavye Mouse Seti'],
    specs: () => ({
      Bağlantı: pick(['USB-C kablolu', '2.4 GHz kablosuz', 'Bluetooth 5.2', 'Üçlü bağlantı']),
      Aydınlatma: pick(['RGB', 'Beyaz arka ışık', 'Yok']),
      Uyumluluk: 'Windows, macOS, Linux',
      Garanti: '2 yıl',
    }),
  },
  {
    categoryId: 'c10', suffix: '', priceMin: 600, priceMax: 12000, variants: 'color',
    names: ['Kulaklık H1', 'Kulaklık H3 Pro', 'TWS Buds 2', 'TWS Buds Pro', 'Soundbar S2', 'Bluetooth Hoparlör BT5', 'Oyuncu Kulaklık G7', 'Kablosuz Kulaklık W3', 'Stüdyo Kulaklık', 'Mini Hoparlör'],
    specs: () => ({
      Bağlantı: pick(['Bluetooth 5.3', '2.4 GHz + Bluetooth', '3.5 mm kablolu']),
      'Gürültü Engelleme': pick(['Aktif', 'Pasif', 'Hibrit ANC']),
      'Pil Ömrü': pick(['12 saat', '24 saat', '40 saat', '60 saat']),
      Su: pick(['IPX4', 'IPX5', 'IPX7', 'Yok']),
    }),
  },
]

const campaignByCategory: Record<string, string> = {
  c01: 'k03', c02: 'k02', c04: 'k04', c05: 'k02', c09: 'k02', c10: 'k01', c03: 'k01', c08: 'k01',
}

function roundPrice(n: number): number {
  return Math.round(n / 100) * 100 - 1
}

function buildVariants(kind: CatDef['variants']): ProductVariant[] {
  if (kind === 'storage') {
    return [
      { id: 'v1', label: '16 GB / 512 GB', priceDelta: 0 },
      { id: 'v2', label: '16 GB / 1 TB', priceDelta: 2500 },
      { id: 'v3', label: '32 GB / 1 TB', priceDelta: 5500 },
    ]
  }
  if (kind === 'phone') {
    return [
      { id: 'v1', label: '128 GB', priceDelta: 0 },
      { id: 'v2', label: '256 GB', priceDelta: 2000 },
      { id: 'v3', label: '512 GB', priceDelta: 4500 },
    ]
  }
  if (kind === 'color') {
    return [
      { id: 'v1', label: 'Siyah', priceDelta: 0 },
      { id: 'v2', label: 'Beyaz', priceDelta: 0 },
      { id: 'v3', label: 'Gece Mavisi', priceDelta: 100 },
    ]
  }
  return []
}

const products: Product[] = []
let counter = 1
defs.forEach((def, ci) => {
  def.names.forEach((model, i) => {
    const brand = brands[(i + ci) % brands.length] as Brand
    const baseName = def.suffix ? `${brand.name} ${model} ${def.suffix}` : `${brand.name} ${model}`
    const name = baseName.replace(/\s+/g, ' ').trim()
    const t = i / Math.max(1, def.names.length - 1)
    const price = roundPrice(def.priceMin + (def.priceMax - def.priceMin) * (0.7 * t + 0.3 * rng()))
    const campaignId = rng() < 0.55 ? (campaignByCategory[def.categoryId] ?? null) : null
    const hasOld = campaignId !== null || rng() < 0.2
    const oldPrice = hasOld ? roundPrice(price * between(1.08, 1.3)) : null
    const specs = def.specs(model)
    const specKeys = Object.keys(specs)
    const s1 = specs[specKeys[0] as string] ?? ''
    const s2 = specs[specKeys[1] as string] ?? ''
    const id = `p${String(counter).padStart(3, '0')}`
    counter += 1
    const outOfStock = rng() < 0.07
    products.push({
      id,
      slug: slugify(name),
      name,
      categoryId: def.categoryId,
      brandId: brand.id,
      price,
      oldPrice,
      rating: Number(between(3.6, 5).toFixed(1)),
      reviewCount: Math.round(between(2, 480)),
      stock: outOfStock ? 0 : Math.round(between(3, 60)),
      hue: (categories.find((c) => c.id === def.categoryId)?.hue ?? 200) + Math.round(between(-18, 18)),
      shortDescription: `${s1} · ${s2}`,
      description: `${name}, ${s1.toLowerCase()} ve ${s2.toLowerCase()} özellikleriyle günlük kullanımdan yoğun iş yüklerine kadar çok yönlü bir deneyim sunar. Bu ürün, eğitim amaçlı örnek veri olarak üretilmiştir ve gerçek bir ürünü temsil etmez.`,
      specs,
      tags: [def.suffix || 'Aksesuar', brand.name].filter(Boolean),
      isNew: rng() < 0.25,
      campaignId,
      variants: buildVariants(def.variants),
    })
  })
})

const reviewTitles = ['Beklentimi karşıladı', 'Fiyatına göre çok iyi', 'Hızlı kargo, sağlam paket', 'Performans harika', 'Biraz pahalı ama değer', 'Tavsiye ederim', 'Kullanımı çok rahat']
const reviewComments = [
  'Birkaç haftadır kullanıyorum, şimdiye kadar hiçbir sorun yaşamadım. Kurulum çok kolaydı.',
  'Kalite hissi çok iyi. Kutudan çıkar çıkmaz kullanıma hazırdı.',
  'Fiyat performans açısından rakiplerine göre bir adım önde. Memnun kaldım.',
  'Paketleme özenliydi, ürün sorunsuz ulaştı. Teşekkürler.',
  'Günlük işlerimde ve biraz da oyunda kullanıyorum, hiç zorlanmıyor.',
  'Tasarımı sade ve şık. Eksi yönü yok denecek kadar az.',
]
const authors = ['Ayşe K.', 'Mehmet D.', 'Elif Y.', 'Can T.', 'Zeynep A.', 'Burak S.', 'Selin M.', 'Emre B.', 'Deniz Ö.', 'Gizem R.']

const reviews: SampleReview[] = []
let rc = 1
products.forEach((p) => {
  if (rng() < 0.55) {
    const n = 1 + Math.floor(rng() * 3)
    for (let i = 0; i < n; i += 1) {
      const day = Math.floor(between(1, 28))
      const month = Math.floor(between(8, 12))
      reviews.push({
        id: `r${String(rc).padStart(4, '0')}`,
        productId: p.id,
        author: pick(authors),
        rating: Math.round(between(3, 5)),
        title: pick(reviewTitles),
        comment: pick(reviewComments),
        createdAt: `2026-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}T10:00:00`,
      })
      rc += 1
    }
  }
})

const files: Record<string, unknown> = { categories, brands, campaigns, banners, products, reviews }
for (const [name, data] of Object.entries(files)) {
  writeFileSync(join(OUT, `${name}.json`), JSON.stringify(data, null, 2), 'utf8')
}
console.log(`Veri üretildi: ${products.length} ürün, ${categories.length} kategori, ${brands.length} marka, ${campaigns.length} kampanya, ${reviews.length} yorum`)
