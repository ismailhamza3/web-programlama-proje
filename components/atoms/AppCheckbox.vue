<script setup lang="ts">
defineProps<{ modelValue: boolean; id?: string }>()
const emit = defineEmits<{ (e: 'update:modelValue', value: boolean): void }>()

function onChange(ev: Event) {
  emit('update:modelValue', (ev.target as HTMLInputElement).checked)
}
</script>

<template>
  <label class="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700">
    <input
      :id="id"
      type="checkbox"
      :checked="modelValue"
      class="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
      @change="onChange"
    />
    <span><slot /></span>
  </label>
</template>
