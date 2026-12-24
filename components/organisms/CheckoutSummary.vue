<script setup lang="ts">
import { formatPrice } from '~/utils/format'
import type { CartItem } from '~/types'

const props = withDefaults(
  defineProps<{ items: CartItem[]; subtotal: number; shipping?: number | null; showItems?: boolean }>(),
  { shipping: null, showItems: true },
)

const total = computed(() => props.subtotal + (props.shipping ?? 0))
</script>

<template>
  <aside class="rounded-2xl bg-white p-5 shadow-card">
    <h2 class="mb-4 text-lg font-extrabold">Sipariş Özeti</h2>

    <ul v-if="showItems" class="mb-4 max-h-64 space-y-3 overflow-y-auto border-b border-slate-100 pb-4">
      <li v-for="i in items" :key="i.key" class="flex items-center gap-3 text-sm">
        <span class="h-12 w-16 shrink-0 overflow-hidden rounded-lg"><AppProductImage :hue="i.hue" :category-id="i.categoryId" :name="i.name" /></span>
        <span class="min-w-0 flex-1">
          <span class="line-clamp-1 font-medium">{{ i.name }}</span>
          <span class="text-xs text-slate-500">{{ i.quantity }} adet<template v-if="i.variantLabel"> · {{ i.variantLabel }}</template></span>
        </span>
        <span class="font-semibold tabular-nums">{{ formatPrice(i.unitPrice * i.quantity) }}</span>
      </li>
    </ul>

    <dl class="space-y-2 text-sm">
      <div class="flex justify-between"><dt class="text-slate-600">Ara toplam</dt><dd class="font-semibold tabular-nums">{{ formatPrice(subtotal) }}</dd></div>
      <div class="flex justify-between">
        <dt class="text-slate-600">Kargo</dt>
        <dd class="font-semibold tabular-nums">
          <template v-if="shipping === null">Sonraki adımda</template>
          <template v-else-if="shipping === 0"><span class="text-emerald-600">Ücretsiz</span></template>
          <template v-else>{{ formatPrice(shipping) }}</template>
        </dd>
      </div>
      <div class="flex justify-between border-t border-slate-100 pt-3 text-base">
        <dt class="font-bold">Toplam</dt>
        <dd class="text-xl font-extrabold tabular-nums">{{ formatPrice(total) }}</dd>
      </div>
    </dl>
    <div v-if="$slots.default" class="mt-5"><slot /></div>
  </aside>
</template>
