<script setup lang="ts">
export interface Crumb {
  label: string
  to?: string
}
defineProps<{ items: Crumb[] }>()
</script>

<template>
  <nav aria-label="Sayfa yolu" class="text-sm text-slate-500">
    <ol class="flex flex-wrap items-center gap-1.5">
      <li class="flex items-center gap-1.5">
        <NuxtLink to="/" class="hover:text-ink-900">Ana Sayfa</NuxtLink>
      </li>
      <li v-for="(c, i) in items" :key="i" class="flex items-center gap-1.5">
        <AppIcon name="chevron-right" :size="14" />
        <NuxtLink v-if="c.to" :to="c.to" class="hover:text-ink-900">{{ c.label }}</NuxtLink>
        <span v-else class="font-medium text-ink-900" aria-current="page">{{ c.label }}</span>
      </li>
    </ol>
  </nav>
</template>
