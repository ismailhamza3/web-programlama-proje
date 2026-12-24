<script setup lang="ts">
import type { Product } from '~/types'

const props = defineProps<{ product: Product; brandName?: string; categoryName?: string }>()

const favorites = useFavoritesStore()
const toast = useToast()
const { addProduct } = useCart()
const { requireLogin } = useAuth()

const variantId = ref<string | null>(props.product.variants[0]?.id ?? null)
const quantity = ref(1)

watch(
  () => props.product.id,
  () => {
    variantId.value = props.product.variants[0]?.id ?? null
    quantity.value = 1
  },
)

const variant = computed(() => props.product.variants.find((v) => v.id === variantId.value) ?? null)
const price = computed(() => props.product.price + (variant.value?.priceDelta ?? 0))
const oldPrice = computed(() => (props.product.oldPrice ? props.product.oldPrice + (variant.value?.priceDelta ?? 0) : null))
const isFav = computed(() => favorites.has(props.product.id))

function add() {
  addProduct(props.product, { variantId: variantId.value, quantity: quantity.value })
}

async function toggleFavorite() {
  if (!requireLogin('Favorilere eklemek için giriş yapın')) return
  const added = await favorites.toggle(props.product.id)
  toast.success(added ? 'Favorilere eklendi' : 'Favorilerden çıkarıldı')
}
</script>

<template>
  <div class="space-y-5">
    <div class="space-y-2">
      <NuxtLink v-if="brandName" :to="`/brand/${brandName.toLowerCase()}`" class="text-xs font-bold uppercase tracking-widest text-brand-700 hover:underline">{{ brandName }}</NuxtLink>
      <h1 class="text-2xl font-extrabold leading-tight sm:text-3xl">{{ product.name }}</h1>
      <div class="flex flex-wrap items-center gap-3">
        <AppRating :value="product.rating" :count="product.reviewCount" show-value />
        <AppBadge v-if="product.isNew" variant="info">Yeni</AppBadge>
        <span class="text-xs text-slate-400">Ürün kodu: {{ product.id.toUpperCase() }}</span>
      </div>
    </div>

    <ProductPrice :price="price" :old-price="oldPrice" size="xl" />
    <p class="text-sm text-slate-600">{{ product.shortDescription }}</p>

    <div v-if="product.variants.length" class="space-y-2">
      <p class="text-sm font-bold">Seçenek: <span class="font-medium text-slate-600">{{ variant?.label }}</span></p>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="v in product.variants"
          :key="v.id"
          type="button"
          class="rounded-xl border px-4 py-2 text-sm font-semibold transition"
          :class="v.id === variantId ? 'border-ink-900 bg-ink-900 text-white' : 'border-slate-300 bg-white hover:border-ink-900'"
          :aria-pressed="v.id === variantId"
          @click="variantId = v.id"
        >
          {{ v.label }}
        </button>
      </div>
    </div>

    <div class="flex items-center gap-2 text-sm">
      <template v-if="product.stock === 0"><AppBadge variant="danger" size="md">Tükendi</AppBadge></template>
      <template v-else-if="product.stock <= 5"><AppBadge variant="accent" size="md">Son {{ product.stock }} ürün</AppBadge></template>
      <template v-else><AppBadge variant="success" size="md">Stokta var</AppBadge></template>
    </div>

    <div class="flex flex-wrap items-center gap-3">
      <QuantitySelector v-model="quantity" :max="Math.max(1, product.stock)" />
      <AppButton class="min-w-48 flex-1" size="lg" variant="accent" :disabled="product.stock === 0" @click="add"><AppIcon name="cart" :size="20" />Sepete Ekle</AppButton>
      <AppIconButton
        icon="heart"
        :label="isFav ? 'Favorilerden çıkar' : 'Favorilere ekle'"
        :filled="isFav"
        class="!h-12 !w-12 border border-slate-300 bg-white"
        :class="isFav ? '!text-red-500' : ''"
        @click="toggleFavorite"
      />
    </div>

    <ul class="grid gap-3 rounded-2xl bg-white p-4 text-sm shadow-card sm:grid-cols-3">
      <li class="flex items-center gap-2"><AppIcon name="truck" :size="20" class="text-brand-700" />2-4 iş gününde kargo</li>
      <li class="flex items-center gap-2"><AppIcon name="refresh" :size="20" class="text-brand-700" />14 gün koşulsuz iade</li>
      <li class="flex items-center gap-2"><AppIcon name="shield" :size="20" class="text-brand-700" />2 yıl garanti</li>
    </ul>
  </div>
</template>
