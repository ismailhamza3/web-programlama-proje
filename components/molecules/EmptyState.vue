<script setup lang="ts">
withDefaults(defineProps<{ icon?: string; title: string; text?: string }>(), { icon: 'package' })
</script>

<template>
  <div class="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
    <span class="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-400"><AppIcon :name="icon" :size="30" /></span>
    <h3 class="text-lg font-bold">{{ title }}</h3>
    <p v-if="text" class="max-w-md text-sm text-slate-500">{{ text }}</p>
    <div v-if="$slots.default" class="mt-2"><slot /></div>
  </div>
</template>
