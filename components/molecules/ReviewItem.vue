<script setup lang="ts">
import { formatDate } from '~/utils/format'

defineProps<{ author: string; rating: number; title: string; comment: string; createdAt: string; productName?: string }>()
</script>

<template>
  <article class="rounded-2xl border border-slate-200 bg-white p-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="flex items-center gap-2">
        <span class="flex h-8 w-8 items-center justify-center rounded-full bg-ink-900 text-xs font-bold text-white">{{ author.charAt(0).toUpperCase() }}</span>
        <span class="text-sm font-semibold">{{ author }}</span>
      </div>
      <span class="text-xs text-slate-500">{{ formatDate(createdAt) }}</span>
    </div>
    <p v-if="productName" class="mt-2 text-xs font-medium text-brand-700">{{ productName }}</p>
    <div class="mt-2"><AppRating :value="rating" /></div>
    <h4 class="mt-2 text-sm font-bold">{{ title }}</h4>
    <p class="mt-1 text-sm text-slate-600">{{ comment }}</p>
    <slot />
  </article>
</template>
