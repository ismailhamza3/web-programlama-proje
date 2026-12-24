<script setup lang="ts">
withDefaults(
  defineProps<{ variant?: 'neutral' | 'info' | 'success' | 'danger' | 'accent' | 'dark'; size?: 'sm' | 'md' }>(),
  { variant: 'neutral', size: 'sm' },
)

const styles = {
  neutral: 'bg-slate-100 text-slate-700',
  info: 'bg-brand-100 text-brand-700',
  success: 'bg-emerald-100 text-emerald-700',
  danger: 'bg-red-100 text-red-700',
  accent: 'bg-accent-500 text-white',
  dark: 'bg-ink-900 text-white',
}
</script>

<template>
  <span
    class="inline-flex items-center rounded-full font-semibold"
    :class="[styles[variant], size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-3 py-1 text-xs']"
  >
    <slot />
  </span>
</template>
