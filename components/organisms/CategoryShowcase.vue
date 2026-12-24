<script setup lang="ts">
import type { Category } from '~/types'
defineProps<{ categories: Category[] }>()
</script>

<template>
  <section>
    <SectionHeader title="Kategorilere Göz Atın" subtitle="İhtiyacınıza uygun ürün grubunu seçin" />
    <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      <CategoryTile v-for="c in categories" :key="c.id" :category="c" />
    </div>
  </section>
</template>
