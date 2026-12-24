<script setup lang="ts">
withDefaults(
  defineProps<{
    modelValue: string
    id?: string
    placeholder?: string
    rows?: number
    invalid?: boolean
  }>(),
  { rows: 4, invalid: false },
)

const emit = defineEmits<{ (e: 'update:modelValue', value: string): void; (e: 'blur'): void }>()

function onInput(ev: Event) {
  emit('update:modelValue', (ev.target as HTMLTextAreaElement).value)
}
</script>

<template>
  <textarea
    :id="id"
    :value="modelValue"
    :rows="rows"
    :placeholder="placeholder"
    :aria-invalid="invalid || undefined"
    class="w-full resize-y rounded-xl border bg-white px-4 py-2.5 text-sm text-ink-900 placeholder-slate-400 transition focus:outline-none focus:ring-2"
    :class="invalid ? 'border-red-400 focus:ring-red-200' : 'border-slate-300 focus:border-brand-500 focus:ring-brand-100'"
    @input="onInput"
    @blur="emit('blur')"
  />
</template>
