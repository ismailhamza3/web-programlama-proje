<script setup lang="ts">
import type { Category } from '~/types'
defineProps<{ category: Category }>()
</script>

<template>
  <NuxtLink
    :to="`/category/${category.slug}`"
    class="group flex flex-col items-center gap-3 rounded-2xl bg-white p-5 text-center shadow-card transition hover:-translate-y-0.5 hover:shadow-pop"
  >
    <span
      class="flex h-14 w-14 items-center justify-center rounded-2xl text-ink-900 transition group-hover:scale-105"
      :style="{ background: `hsl(${category.hue} 85% 90%)`, color: `hsl(${category.hue} 60% 28%)` }"
    >
      <AppIcon :name="category.icon" :size="28" />
    </span>
    <span class="text-sm font-semibold leading-tight">{{ category.name }}</span>
    <span v-if="category.productCount !== undefined" class="text-xs text-slate-500">{{ category.productCount }} ürün</span>
  </NuxtLink>
</template>
