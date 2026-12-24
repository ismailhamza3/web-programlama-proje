<script setup lang="ts">
import type { ListingState, ProductListResponse } from '~/types'

// Boolean prop verilmezse Vue onu `false` yapar; bu yüzden varsayılanı açıkça true tanımlıyoruz.
const props = withDefaults(
  defineProps<{
    facets: ProductListResponse['facets'] | undefined
    state: ListingState
    showBrands?: boolean
  }>(),
  { showBrands: true },
)
const emit = defineEmits<{ (e: 'change', patch: Partial<ListingState>): void; (e: 'clear'): void }>()

const brandOptions = computed(() => (props.facets?.brands ?? []).map((b) => ({ value: b.slug, label: b.name, count: b.count })))
const hasFilters = computed(
  () => props.state.brands.length > 0 || props.state.minPrice !== undefined || props.state.maxPrice !== undefined || props.state.inStock,
)
</script>

<template>
  <div>
    <div class="flex items-center justify-between pb-2">
      <h2 class="text-base font-extrabold">Filtreler</h2>
      <button v-if="hasFilters" type="button" class="text-sm font-semibold text-brand-700 hover:underline" @click="emit('clear')">Temizle</button>
    </div>

    <FilterGroup
      v-if="showBrands && brandOptions.length"
      title="Marka"
      :options="brandOptions"
      :model-value="state.brands"
      @update:model-value="emit('change', { brands: $event })"
    />

    <div class="border-b border-slate-200 py-4">
      <h3 class="mb-3 text-sm font-bold">Fiyat Aralığı</h3>
      <PriceRangeFilter
        :min="state.minPrice"
        :max="state.maxPrice"
        :floor="facets?.minPrice ?? 0"
        :ceil="facets?.maxPrice ?? 0"
        @apply="emit('change', { minPrice: $event.min, maxPrice: $event.max })"
      />
    </div>

    <div class="py-4">
      <AppCheckbox :model-value="state.inStock" @update:model-value="emit('change', { inStock: $event })">Sadece stokta olanlar</AppCheckbox>
    </div>
  </div>
</template>
