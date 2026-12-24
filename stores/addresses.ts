import { userData } from '~/services/userData.service'
import { uid as makeId } from '~/utils/format'
import type { Address } from '~/types'

export type AddressInput = Omit<Address, 'id' | 'uid'>

/** Adres defteri: `addresses` koleksiyonu. */
export const useAddressesStore = defineStore('addresses', () => {
  const list = ref<Address[]>([])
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
      list.value = await userData.listWhere<Address>('addresses', 'uid', auth.user.uid)
    } finally {
      loading.value = false
    }
  }

  async function save(input: AddressInput, id?: string | null) {
    const auth = useAuthStore()
    if (!auth.user) return
    const address: Address = { ...input, id: id ?? makeId('adr'), uid: auth.user.uid }
    await userData.saveItem('addresses', address)
    const idx = list.value.findIndex((a) => a.id === address.id)
    if (idx >= 0) list.value[idx] = address
    else list.value.push(address)
    return address
  }

  async function remove(id: string) {
    await userData.removeItem('addresses', id)
    list.value = list.value.filter((a) => a.id !== id)
  }

  const byId = (id: string | null) => list.value.find((a) => a.id === id)

  return { list, loading, load, save, remove, byId }
})
