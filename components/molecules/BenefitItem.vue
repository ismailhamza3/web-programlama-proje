<script setup lang="ts">
defineProps<{ icon: string; title: string; text: string }>()
</script>

<template>
  <div class="flex items-center gap-3">
    <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700"><AppIcon :name="icon" :size="22" /></span>
    <div>
      <p class="text-sm font-bold">{{ title }}</p>
      <p class="text-xs text-slate-500">{{ text }}</p>
    </div>
  </div>
</template>
