<script setup lang="ts">
withDefaults(
  defineProps<{
    modelValue: string
    id?: string
    type?: string
    placeholder?: string
    autocomplete?: string
    invalid?: boolean
    disabled?: boolean
    inputmode?: 'text' | 'numeric' | 'tel' | 'email' | 'search'
    maxlength?: number
  }>(),
  { type: 'text', invalid: false, disabled: false },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'blur'): void
}>()

function onInput(ev: Event) {
  emit('update:modelValue', (ev.target as HTMLInputElement).value)
}
</script>

<template>
  <input
    :id="id"
    :value="modelValue"
    :type="type"
    :placeholder="placeholder"
    :autocomplete="autocomplete"
    :disabled="disabled"
    :inputmode="inputmode"
    :maxlength="maxlength"
    :aria-invalid="invalid || undefined"
    class="w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-ink-900 placeholder-slate-400 transition focus:outline-none focus:ring-2 disabled:bg-slate-100"
    :class="invalid ? 'border-red-400 focus:ring-red-200' : 'border-slate-300 focus:border-brand-500 focus:ring-brand-100'"
    @input="onInput"
    @blur="emit('blur')"
  />
</template>
