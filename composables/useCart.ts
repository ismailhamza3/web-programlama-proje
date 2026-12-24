import type { Product } from '~/types'

/** Sepet işlemleri: mağaza + bildirim + mini sepet çekmecesi. */
export function useCart() {
  const cart = useCartStore()
  const ui = useUiStore()
  const toast = useToast()

  function addProduct(product: Product, opts: { variantId?: string | null; quantity?: number; openDrawer?: boolean } = {}): boolean {
    if (product.stock <= 0) {
      toast.error('Bu ürün şu anda stokta yok')
      return false
    }
    const added = cart.add(product, opts.variantId ?? product.variants[0]?.id ?? null, opts.quantity ?? 1)
    if (!added) {
      toast.error('Stok limitine ulaşıldı')
      return false
    }
    toast.success('Ürün sepete eklendi')
    if (opts.openDrawer !== false) ui.openDrawer('minicart')
    return true
  }

  return {
    items: computed(() => cart.items),
    count: computed(() => cart.count),
    subtotal: computed(() => cart.subtotal),
    isEmpty: computed(() => cart.items.length === 0),
    addProduct,
    setQuantity: cart.setQuantity,
    remove: cart.remove,
    clear: cart.clear,
  }
}
