<script setup lang="ts">
import type { Product } from '~/types'

definePageMeta({ layout: 'account', middleware: 'auth' })
usePageSeo({ title: 'Favorilerim', noindex: true })

const favorites = useFavoritesStore()
const api = useProducts()
const items = ref<Product[]>([])
const loading = ref(true)
const failed = ref(false)

async function load() {
  loading.value = true
  failed.value = false
  try {
    await favorites.load()
    const results = await Promise.all(favorites.ids.map((id) => api.detail(id).catch(() => null)))
    items.value = results.filter((p): p is Product => p !== null)
  } catch {
    failed.value = true
  } finally {
    loading.value = false
  }
}

onMounted(load)

// favoriden çıkarılan ürünü listeden de kaldır
watch(
  () => favorites.ids.length,
  () => {
    items.value = items.value.filter((p) => favorites.has(p.id))
  },
)
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-extrabold">Favorilerim</h1>
    <ErrorState v-if="failed" @retry="load" />
    <ProductGrid
      v-else
      :products="items"
      :loading="loading"
      :skeleton-count="3"
      :columns="3"
      empty-title="Favori ürününüz yok"
      empty-text="Beğendiğiniz ürünlerin kalp simgesine tıklayarak buraya ekleyebilirsiniz."
    />
  </div>
</template>
