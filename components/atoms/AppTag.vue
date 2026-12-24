<script setup lang="ts">
defineProps<{ removable?: boolean }>()
const emit = defineEmits<{ (e: 'remove'): void }>()
</script>

<template>
  <span class="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700">
    <slot />
    <button
      v-if="removable"
      type="button"
      class="-mr-1 ml-0.5 rounded-full p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
      aria-label="Kaldır"
      @click="emit('remove')"
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    </button>
  </span>
</template>
