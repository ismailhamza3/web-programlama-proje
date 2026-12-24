<script setup lang="ts">
export interface FilterOption {
  value: string
  label: string
  count?: number
}

const props = defineProps<{ title: string; options: FilterOption[]; modelValue: string[] }>()
const emit = defineEmits<{ (e: 'update:modelValue', value: string[]): void }>()

const open = ref(true)

function toggle(value: string, checked: boolean) {
  const next = checked ? [...props.modelValue, value] : props.modelValue.filter((v) => v !== value)
  emit('update:modelValue', next)
}
</script>

<template>
  <fieldset class="border-b border-slate-200 py-4">
    <legend class="sr-only">{{ title }}</legend>
    <button type="button" class="flex w-full items-center justify-between text-left text-sm font-bold" :aria-expanded="open" @click="open = !open">
      {{ title }}
      <AppIcon :name="open ? 'chevron-up' : 'chevron-down'" :size="16" />
    </button>
    <ul v-show="open" class="mt-3 space-y-2">
      <li v-for="o in options" :key="o.value" class="flex items-center justify-between">
        <AppCheckbox :model-value="modelValue.includes(o.value)" @update:model-value="toggle(o.value, $event)">{{ o.label }}</AppCheckbox>
        <span v-if="o.count !== undefined" class="text-xs text-slate-400">{{ o.count }}</span>
      </li>
    </ul>
  </fieldset>
</template>
