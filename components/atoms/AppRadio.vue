<script setup lang="ts">
defineProps<{ modelValue: string; value: string; name: string }>()
const emit = defineEmits<{ (e: 'update:modelValue', value: string): void }>()
</script>

<template>
  <label class="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700">
    <input
      type="radio"
      :name="name"
      :value="value"
      :checked="modelValue === value"
      class="h-4 w-4 border-slate-300 text-brand-600 focus:ring-brand-500"
      @change="emit('update:modelValue', value)"
    />
    <slot />
  </label>
</template>
