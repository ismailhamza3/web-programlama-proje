<script setup lang="ts">
withDefaults(defineProps<{ kind?: 'info' | 'success' | 'error' | 'warning' }>(), { kind: 'info' })

const styles = {
  info: 'border-brand-200 bg-brand-50 text-brand-700',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  error: 'border-red-200 bg-red-50 text-red-700',
  warning: 'border-amber-200 bg-amber-50 text-amber-800',
}
</script>

<template>
  <div class="rounded-xl border px-4 py-3 text-sm" :class="styles[kind]" role="alert">
    <slot />
  </div>
</template>
