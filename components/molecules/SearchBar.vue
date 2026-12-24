<script setup lang="ts">
import type { SearchSuggestion } from '~/types'

const props = withDefaults(
  defineProps<{ modelValue: string; suggestions?: SearchSuggestion[]; placeholder?: string }>(),
  { suggestions: () => [], placeholder: 'Ürün, kategori veya marka ara…' },
)
const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'submit'): void
  (e: 'pick', value: SearchSuggestion): void
}>()

const focused = ref(false)
const showList = computed(() => focused.value && props.suggestions.length > 0 && props.modelValue.trim().length >= 2)
const typeLabel = { product: 'Ürün', category: 'Kategori', brand: 'Marka' } as const

function onBlur() {
  // tıklamanın işlenebilmesi için kapanışı geciktir
  setTimeout(() => {
    focused.value = false
  }, 150)
}
</script>

<template>
  <form class="relative w-full" role="search" @submit.prevent="emit('submit')">
    <AppInput
      :model-value="modelValue"
      type="search"
      :placeholder="placeholder"
      autocomplete="off"
      class="!rounded-full !border-transparent !py-2.5 !pl-11 !pr-24"
      @update:model-value="emit('update:modelValue', $event)"
      @focusin="focused = true"
      @blur="onBlur"
    />
    <span class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"><AppIcon name="search" :size="18" /></span>
    <button
      type="submit"
      class="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-brand-500 px-4 py-1.5 text-sm font-semibold text-white hover:bg-brand-600"
    >
      Ara
    </button>

    <ul
      v-if="showList"
      class="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl bg-white py-2 shadow-pop"
      role="listbox"
    >
      <li v-for="s in suggestions" :key="s.type + s.to" role="option">
        <button
          type="button"
          class="flex w-full items-center justify-between gap-3 px-4 py-2 text-left text-sm hover:bg-slate-50"
          @mousedown.prevent="emit('pick', s)"
        >
          <span class="truncate text-ink-900">{{ s.label }}</span>
          <span class="shrink-0 text-xs text-slate-400">{{ typeLabel[s.type] }}</span>
        </button>
      </li>
    </ul>
  </form>
</template>
