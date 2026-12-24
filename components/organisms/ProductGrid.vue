<script setup lang="ts">
import type { Product } from '~/types'

withDefaults(
  defineProps<{
    products: Product[]
    loading?: boolean
    skeletonCount?: number
    emptyTitle?: string
    emptyText?: string
    columns?: 3 | 4
  }>(),
  { loading: false, skeletonCount: 8, emptyTitle: 'Ürün bulunamadı', emptyText: 'Filtreleri değiştirerek tekrar deneyin.', columns: 4 },
)

const catalog = useCatalogStore()
const favorites = useFavoritesStore()
const ui = useUiStore()
const toast = useToast()
const { addProduct } = useCart()
const { requireLogin } = useAuth()

async function toggleFavorite(p: Product) {
  if (!requireLogin('Favorilere eklemek için giriş yapın')) return
  const added = await favorites.toggle(p.id)
  toast.success(added ? 'Favorilere eklendi' : 'Favorilerden çıkarıldı')
}
</script>

<template>
  <div>
    <div
      v-if="loading"
      class="grid grid-cols-2 gap-4"
      :class="columns === 4 ? 'md:grid-cols-3 xl:grid-cols-4' : 'md:grid-cols-3'"
    >
      <div v-for="n in skeletonCount" :key="n" class="overflow-hidden rounded-2xl bg-white p-0 shadow-card">
        <AppSkeleton class="aspect-[4/3] !rounded-none" />
        <div class="space-y-3 p-4">
          <AppSkeleton class="h-3 w-1/3" />
          <AppSkeleton class="h-4 w-full" />
          <AppSkeleton class="h-4 w-2/3" />
          <AppSkeleton class="h-9 w-full" />
        </div>
      </div>
    </div>

    <EmptyState v-else-if="products.length === 0" icon="search" :title="emptyTitle" :text="emptyText"><slot name="empty" /></EmptyState>

    <div v-else class="grid grid-cols-2 gap-4" :class="columns === 4 ? 'md:grid-cols-3 xl:grid-cols-4' : 'md:grid-cols-3'">
      <ProductCard
        v-for="p in products"
        :key="p.id"
        :product="p"
        :brand-name="catalog.brandById(p.brandId)?.name"
        :favorite="favorites.has(p.id)"
        @add="addProduct(p)"
        @toggle-favorite="toggleFavorite(p)"
        @quick-view="ui.openQuickView(p)"
      />
    </div>
  </div>
</template>
