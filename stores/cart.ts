import { FREE_SHIPPING_THRESHOLD } from '~/utils/format'
import { localStore } from '~/services/localStore'
import { userData } from '~/services/userData.service'
import type { CartDoc, CartItem, Product } from '~/types'

const GUEST_KEY = 'nova_cart_guest'

/** Sepet: misafirken localStorage, girişliyken `carts` koleksiyonu. */
export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const loaded = ref(false)

  const count = computed(() => items.value.reduce((s, i) => s + i.quantity, 0))
  const subtotal = computed(() => items.value.reduce((s, i) => s + i.unitPrice * i.quantity, 0))
  const freeShipping = computed(() => subtotal.value >= FREE_SHIPPING_THRESHOLD)
  const remainingForFreeShipping = computed(() => Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal.value))

  async function persist() {
    if (import.meta.server) return
    const auth = useAuthStore()
    if (auth.user) {
      const doc: CartDoc = { uid: auth.user.uid, items: items.value }
      await userData.setDocument('carts', auth.user.uid, doc).catch(() => undefined)
    } else {
      localStore.write(GUEST_KEY, items.value)
    }
  }

  /** Oturum durumuna göre sepeti yükler; girişte misafir sepetini birleştirir. */
  async function load() {
    if (import.meta.server) return
    const auth = useAuthStore()
    const guest = localStore.read<CartItem[]>(GUEST_KEY, [])
    if (auth.user) {
      const doc = await userData.getDocument<CartDoc>('carts', auth.user.uid).catch(() => null)
      const merged = [...(doc?.items ?? [])]
      for (const g of guest) {
        const existing = merged.find((m) => m.key === g.key)
        if (existing) existing.quantity = Math.min(existing.stock, existing.quantity + g.quantity)
        else merged.push(g)
      }
      items.value = merged
      if (guest.length) {
        localStore.write(GUEST_KEY, [])
        await persist()
      }
    } else {
      items.value = guest
    }
    loaded.value = true
  }

  async function ensureLoaded() {
    if (!loaded.value) await load()
  }

  const keyOf = (productId: string, variantId: string | null) => `${productId}:${variantId ?? 'base'}`

  function add(product: Product, variantId: string | null, quantity = 1): boolean {
    const variant = product.variants.find((v) => v.id === variantId) ?? null
    const key = keyOf(product.id, variant?.id ?? null)
    const existing = items.value.find((i) => i.key === key)
    if (existing) {
      if (existing.quantity + quantity > product.stock) return false
      existing.quantity += quantity
    } else {
      if (quantity > product.stock) return false
      items.value.push({
        key,
        productId: product.id,
        variantId: variant?.id ?? null,
        variantLabel: variant?.label ?? null,
        name: product.name,
        hue: product.hue,
        categoryId: product.categoryId,
        unitPrice: product.price + (variant?.priceDelta ?? 0),
        quantity,
        stock: product.stock,
      })
    }
    void persist()
    return true
  }

  function setQuantity(key: string, quantity: number) {
    const item = items.value.find((i) => i.key === key)
    if (!item) return
    item.quantity = Math.max(1, Math.min(item.stock, quantity))
    void persist()
  }

  function remove(key: string) {
    items.value = items.value.filter((i) => i.key !== key)
    void persist()
  }

  function clear() {
    items.value = []
    void persist()
  }

  return { items, loaded, count, subtotal, freeShipping, remainingForFreeShipping, load, ensureLoaded, add, setQuantity, remove, clear }
})
