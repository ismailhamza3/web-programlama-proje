<script setup lang="ts">
import type { Campaign } from '~/types'
defineProps<{ campaigns: Campaign[] }>()
</script>

<template>
  <section>
    <SectionHeader title="Güncel Kampanyalar" subtitle="Sınırlı süreli fırsatları kaçırmayın" to="/campaigns" />
    <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <NuxtLink
        v-for="c in campaigns"
        :key="c.id"
        :to="`/campaigns/${c.slug}`"
        class="group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-2xl p-5 text-white transition hover:-translate-y-0.5 hover:shadow-pop"
        :style="{ background: `linear-gradient(135deg, hsl(${c.hue} 65% 26%), hsl(${(c.hue + 40) % 360} 70% 42%))` }"
      >
        <span class="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
        <span class="relative text-xs font-bold uppercase tracking-widest text-white/80">{{ c.discountLabel }} indirim</span>
        <span class="relative">
          <span class="block text-xl font-extrabold leading-tight">{{ c.title }}</span>
          <span class="mt-1 block text-sm text-white/80">{{ c.subtitle }}</span>
          <span class="mt-3 inline-flex items-center gap-1 text-sm font-semibold">Fırsatları gör<AppIcon name="arrow-right" :size="16" class="transition group-hover:translate-x-1" /></span>
        </span>
      </NuxtLink>
    </div>
  </section>
</template>
