<script setup lang="ts">
import type { SortKey } from '~/types'

defineProps<{ modelValue: SortKey }>()
const emit = defineEmits<{ (e: 'update:modelValue', value: SortKey): void }>()

const options = [
  { value: 'featured', label: 'Önerilen' },
  { value: 'price-asc', label: 'Fiyat: Düşükten yükseğe' },
  { value: 'price-desc', label: 'Fiyat: Yüksekten düşüğe' },
  { value: 'rating', label: 'En yüksek puan' },
  { value: 'newest', label: 'En yeniler' },
  { value: 'name', label: 'İsme göre (A-Z)' },
]
</script>

<template>
  <div class="flex items-center gap-2">
    <label for="sort-select" class="hidden text-sm text-slate-500 sm:block">Sırala</label>
    <AppSelect id="sort-select" :model-value="modelValue" :options="options" aria-label="Sıralama" @update:model-value="emit('update:modelValue', $event as SortKey)" />
  </div>
</template>
