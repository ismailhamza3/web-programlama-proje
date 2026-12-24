<script setup lang="ts">
export interface SelectOption {
  value: string
  label: string
}

withDefaults(
  defineProps<{
    modelValue: string
    options: SelectOption[]
    id?: string
    invalid?: boolean
    ariaLabel?: string
  }>(),
  { invalid: false },
)

const emit = defineEmits<{ (e: 'update:modelValue', value: string): void }>()

function onChange(ev: Event) {
  emit('update:modelValue', (ev.target as HTMLSelectElement).value)
}
</script>

<template>
  <select
    :id="id"
    :value="modelValue"
    :aria-label="ariaLabel"
    class="w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-ink-900 transition focus:outline-none focus:ring-2"
    :class="invalid ? 'border-red-400 focus:ring-red-200' : 'border-slate-300 focus:border-brand-500 focus:ring-brand-100'"
    @change="onChange"
  >
    <option v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</option>
  </select>
</template>
