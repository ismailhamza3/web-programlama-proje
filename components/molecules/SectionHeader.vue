<script setup lang="ts">
defineProps<{ title: string; subtitle?: string; to?: string; linkLabel?: string }>()
</script>

<template>
  <div class="mb-6 flex items-end justify-between gap-4">
    <div>
      <h2 class="text-2xl font-extrabold sm:text-3xl">{{ title }}</h2>
      <p v-if="subtitle" class="mt-1 text-sm text-slate-500">{{ subtitle }}</p>
    </div>
    <NuxtLink v-if="to" :to="to" class="flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-700 hover:underline">
      {{ linkLabel ?? 'Tümünü gör' }}<AppIcon name="arrow-right" :size="16" />
    </NuxtLink>
  </div>
</template>
