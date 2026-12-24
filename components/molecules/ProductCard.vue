<script setup lang="ts">
import type { Product } from '~/types'

defineProps<{ product: Product; brandName?: string; favorite?: boolean }>()
const emit = defineEmits<{
  (e: 'add'): void
  (e: 'toggle-favorite'): void
  (e: 'quick-view'): void
}>()
</script>

<template>
  <article class="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-card transition hover:-translate-y-0.5 hover:shadow-pop">
    <div class="relative aspect-[4/3] overflow-hidden">
      <NuxtLink :to="`/product/${product.id}`" :aria-label="product.name" class="block h-full">
        <AppProductImage :hue="product.hue" :category-id="product.categoryId" :name="product.name" :rounded="false" />
      </NuxtLink>
      <div class="absolute left-3 top-3 flex flex-col gap-1">
        <AppBadge v-if="product.isNew" variant="info">Yeni</AppBadge>
        <AppBadge v-if="product.stock === 0" variant="dark">Tükendi</AppBadge>
        <AppBadge v-else-if="product.stock <= 5" variant="danger">Son {{ product.stock }} ürün</AppBadge>
      </div>
      <div class="absolute right-2 top-2 flex flex-col gap-1">
        <AppIconButton
          :icon="'heart'"
          :label="favorite ? 'Favorilerden çıkar' : 'Favorilere ekle'"
          :filled="favorite"
          :size="18"
          class="bg-white/90 shadow-sm"
          :class="favorite ? '!text-red-500' : ''"
          @click="emit('toggle-favorite')"
        />
        <AppIconButton
          icon="eye"
          label="Hızlı bakış"
          :size="18"
          class="bg-white/90 opacity-0 shadow-sm transition group-hover:opacity-100 focus:opacity-100"
          @click="emit('quick-view')"
        />
      </div>
    </div>

    <div class="flex flex-1 flex-col gap-2 p-4">
      <p v-if="brandName" class="text-xs font-semibold uppercase tracking-wide text-brand-700">{{ brandName }}</p>
      <h3 class="line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-snug">
        <NuxtLink :to="`/product/${product.id}`" class="hover:text-brand-700">{{ product.name }}</NuxtLink>
      </h3>
      <p class="line-clamp-1 text-xs text-slate-500">{{ product.shortDescription }}</p>
      <AppRating :value="product.rating" :count="product.reviewCount" />
      <div class="mt-auto pt-2">
        <ProductPrice :price="product.price" :old-price="product.oldPrice" />
        <AppButton class="mt-3" size="sm" block :disabled="product.stock === 0" @click="emit('add')">
          <AppIcon name="cart" :size="16" />
          {{ product.stock === 0 ? 'Stokta yok' : 'Sepete Ekle' }}
        </AppButton>
      </div>
    </div>
  </article>
</template>
