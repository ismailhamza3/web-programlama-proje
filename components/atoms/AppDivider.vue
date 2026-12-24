<script setup lang="ts">
defineProps<{ label?: string }>()
</script>

<template>
  <div class="flex items-center gap-3 text-xs uppercase tracking-wide text-slate-400" role="separator">
    <span class="h-px flex-1 bg-slate-200" />
    <span v-if="label">{{ label }}</span>
    <span v-if="label" class="h-px flex-1 bg-slate-200" />
  </div>
</template>
