<script setup lang="ts">
import type { CartItem } from '~/types'

withDefaults(defineProps<{ item: CartItem; compact?: boolean }>(), { compact: false })
const emit = defineEmits<{ (e: 'update-quantity', value: number): void; (e: 'remove'): void }>()
</script>

<template>
  <div class="flex gap-4">
    <NuxtLink
      :to="`/product/${item.productId}`"
      class="shrink-0 overflow-hidden rounded-xl"
      :class="compact ? 'h-16 w-20' : 'h-24 w-32'"
    >
      <AppProductImage :hue="item.hue" :category-id="item.categoryId" :name="item.name" />
    </NuxtLink>
    <div class="flex min-w-0 flex-1 flex-col gap-1">
      <NuxtLink :to="`/product/${item.productId}`" class="line-clamp-2 text-sm font-semibold hover:text-brand-700">{{ item.name }}</NuxtLink>
      <p v-if="item.variantLabel" class="text-xs text-slate-500">{{ item.variantLabel }}</p>
      <div class="mt-auto flex flex-wrap items-center justify-between gap-2">
        <QuantitySelector size="sm" :model-value="item.quantity" :max="item.stock" @update:model-value="emit('update-quantity', $event)" />
        <div class="flex items-center gap-2">
          <AppPrice :value="item.unitPrice * item.quantity" size="sm" />
          <AppIconButton icon="trash" label="Sepetten çıkar" :size="16" class="!h-8 !w-8" @click="emit('remove')" />
        </div>
      </div>
    </div>
  </div>
</template>
