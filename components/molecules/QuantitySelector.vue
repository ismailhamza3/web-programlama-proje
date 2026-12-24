<script setup lang="ts">
const props = withDefaults(defineProps<{ modelValue: number; min?: number; max?: number; size?: 'sm' | 'md' }>(), {
  min: 1,
  max: 99,
  size: 'md',
})
const emit = defineEmits<{ (e: 'update:modelValue', value: number): void }>()

const set = (n: number) => emit('update:modelValue', Math.max(props.min, Math.min(props.max, n)))
</script>

<template>
  <div class="inline-flex items-center rounded-xl border border-slate-300 bg-white" :class="size === 'sm' ? 'text-sm' : ''">
    <button
      type="button"
      class="flex items-center justify-center text-slate-600 hover:text-ink-900 disabled:opacity-30"
      :class="size === 'sm' ? 'h-8 w-8' : 'h-10 w-10'"
      :disabled="modelValue <= min"
      aria-label="Azalt"
      @click="set(modelValue - 1)"
    >
      <AppIcon name="minus" :size="16" />
    </button>
    <span class="min-w-8 text-center font-semibold tabular-nums" aria-live="polite">{{ modelValue }}</span>
    <button
      type="button"
      class="flex items-center justify-center text-slate-600 hover:text-ink-900 disabled:opacity-30"
      :class="size === 'sm' ? 'h-8 w-8' : 'h-10 w-10'"
      :disabled="modelValue >= max"
      aria-label="Artır"
      @click="set(modelValue + 1)"
    >
      <AppIcon name="plus" :size="16" />
    </button>
  </div>
</template>
