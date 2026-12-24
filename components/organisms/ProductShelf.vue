<script setup lang="ts">
import type { Product } from '~/types'

defineProps<{ title: string; subtitle?: string; products: Product[]; to?: string; loading?: boolean }>()
</script>

<template>
  <section>
    <SectionHeader :title="title" :subtitle="subtitle" :to="to" />
    <ProductGrid :products="products" :loading="loading" />
  </section>
</template>
