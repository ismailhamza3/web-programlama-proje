import type { DrawerName, ModalName, Product, Toast, ToastKind } from '~/types'

/** Arayüz durumu: çekmeceler, modallar ve bildirimler (toast). */
export const useUiStore = defineStore('ui', () => {
  const drawer = ref<DrawerName>(null)
  const modal = ref<ModalName>(null)
  const quickViewProduct = ref<Product | null>(null)
  const editingAddressId = ref<string | null>(null)
  const toasts = ref<Toast[]>([])
  let seq = 0

  function openDrawer(name: Exclude<DrawerName, null>) {
    modal.value = null
    drawer.value = name
  }
  function closeDrawer() {
    drawer.value = null
  }

  function openModal(name: Exclude<ModalName, null>) {
    drawer.value = null
    modal.value = name
  }
  function closeModal() {
    modal.value = null
    quickViewProduct.value = null
    editingAddressId.value = null
  }

  function openQuickView(product: Product) {
    quickViewProduct.value = product
    openModal('quickview')
  }

  function openAddress(id: string | null = null) {
    editingAddressId.value = id
    openModal('address')
  }

  function pushToast(kind: ToastKind, message: string, duration = 3500) {
    seq += 1
    const id = seq
    toasts.value.push({ id, kind, message })
    if (import.meta.client) setTimeout(() => dismissToast(id), duration)
  }
  function dismissToast(id: number) {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  // açık çekmece/modal varken sayfa kaydırmasını kilitle
  if (import.meta.client) {
    watch(
      () => drawer.value !== null || modal.value !== null,
      (locked) => {
        document.body.style.overflow = locked ? 'hidden' : ''
      },
    )
  }

  return {
    drawer,
    modal,
    quickViewProduct,
    editingAddressId,
    toasts,
    openDrawer,
    closeDrawer,
    openModal,
    closeModal,
    openQuickView,
    openAddress,
    pushToast,
    dismissToast,
  }
})
