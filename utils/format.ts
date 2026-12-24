const priceFormatter = new Intl.NumberFormat('tr-TR', {
  style: 'currency',
  currency: 'TRY',
  maximumFractionDigits: 0,
})

export function formatPrice(value: number): string {
  return priceFormatter.format(value)
}

export function formatDate(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('tr-TR', { day: '2-digit', month: 'long', year: 'numeric' })
}

export function discountPercent(price: number, oldPrice: number | null): number {
  if (!oldPrice || oldPrice <= price) return 0
  return Math.round(((oldPrice - price) / oldPrice) * 100)
}

export function uid(prefix = 'id'): string {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`
}

export const ORDER_STATUS_LABELS: Record<string, string> = {
  processing: 'Hazırlanıyor',
  shipped: 'Kargoda',
  delivered: 'Teslim edildi',
  cancelled: 'İptal edildi',
}

export const SHIPPING_METHODS = [
  { id: 'standard', name: 'Standart Kargo', eta: '2-4 iş günü', price: 49 },
  { id: 'express', name: 'Hızlı Kargo', eta: '1-2 iş günü', price: 99 },
  { id: 'pickup', name: 'Mağazadan Teslim', eta: 'Aynı gün', price: 0 },
]

export const FREE_SHIPPING_THRESHOLD = 5000
