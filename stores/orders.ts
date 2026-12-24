import { userData } from '~/services/userData.service'
import { uid as makeId } from '~/utils/format'
import type { CartItem, Order, OrderLine } from '~/types'

export interface PlaceOrderInput {
  items: CartItem[]
  subtotal: number
  shipping: number
  address: Order['address']
  shippingMethod: string
  paymentLast4: string
}

function sampleOrder(uid: string): Order {
  return {
    id: 'ord_sample_1',
    uid,
    number: 'NV-100001',
    createdAt: '2026-11-20T14:30:00',
    status: 'delivered',
    lines: [
      { productId: 'p001', name: 'Aero Slim 14 Dizüstü Bilgisayar', hue: 212, categoryId: 'c01', variantLabel: '16 GB / 512 GB', unitPrice: 25999, quantity: 1 },
      { productId: 'p092', name: 'Zenith Dock Station 12’si 1 Arada', hue: 30, categoryId: 'c09', variantLabel: 'Siyah', unitPrice: 4999, quantity: 1 },
    ],
    subtotal: 30998,
    shipping: 0,
    total: 30998,
    address: { title: 'Ev', fullName: 'Test Kullanıcı', phone: '5551234567', city: 'İstanbul', district: 'Kadıköy', line: 'Örnek Mah. Deneme Sok. No: 5 D: 3', postalCode: '34710' },
    shippingMethod: 'Standart Kargo',
    paymentLast4: '4242',
  }
}

/** Siparişler: `orders` koleksiyonu. Ödeme simüle edilir. */
export const useOrdersStore = defineStore('orders', () => {
  const list = ref<Order[]>([])
  const loading = ref(false)

  async function load() {
    if (import.meta.server) return
    const auth = useAuthStore()
    if (!auth.user) {
      list.value = []
      return
    }
    loading.value = true
    try {
      let orders = await userData.listWhere<Order>('orders', 'uid', auth.user.uid)
      // demo kullanıcı için örnek sipariş
      if (auth.user.uid === 'demo-user' && orders.length === 0) {
        const sample = sampleOrder(auth.user.uid)
        await userData.saveItem('orders', sample)
        orders = [sample]
      }
      list.value = orders.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    } finally {
      loading.value = false
    }
  }

  async function place(input: PlaceOrderInput): Promise<Order> {
    const auth = useAuthStore()
    if (!auth.user) throw new Error('Sipariş için giriş yapmalısınız')
    const lines: OrderLine[] = input.items.map((i) => ({
      productId: i.productId,
      name: i.name,
      hue: i.hue,
      categoryId: i.categoryId,
      variantLabel: i.variantLabel,
      unitPrice: i.unitPrice,
      quantity: i.quantity,
    }))
    // ödeme simülasyonu
    await new Promise((r) => setTimeout(r, 900))
    const order: Order = {
      id: makeId('ord'),
      uid: auth.user.uid,
      number: `NV-${Math.floor(100000 + Math.random() * 899999)}`,
      createdAt: new Date().toISOString(),
      status: 'processing',
      lines,
      subtotal: input.subtotal,
      shipping: input.shipping,
      total: input.subtotal + input.shipping,
      address: input.address,
      shippingMethod: input.shippingMethod,
      paymentLast4: input.paymentLast4,
    }
    await userData.saveItem('orders', order)
    list.value = [order, ...list.value]
    return order
  }

  async function cancel(id: string) {
    const order = list.value.find((o) => o.id === id)
    if (!order || order.status !== 'processing') return
    const next: Order = { ...order, status: 'cancelled' }
    await userData.saveItem('orders', next)
    list.value = list.value.map((o) => (o.id === id ? next : o))
  }

  const byId = (id: string) => list.value.find((o) => o.id === id)

  return { list, loading, load, place, cancel, byId }
})
