<script setup lang="ts">
import type { Brand } from '~/types'
defineProps<{ brand: Brand }>()
</script>

<template>
  <NuxtLink
    :to="`/brand/${brand.slug}`"
    class="flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-6 text-center transition hover:border-ink-900 hover:shadow-card"
  >
    <span class="text-lg font-extrabold uppercase tracking-[0.2em]" :style="{ color: `hsl(${brand.hue} 55% 32%)` }">{{ brand.name }}</span>
  </NuxtLink>
</template>
