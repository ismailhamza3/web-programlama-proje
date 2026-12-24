<script setup lang="ts">
const catalog = useCatalogStore()

usePageSeo({ title: 'Kampanyalar', description: 'Güncel indirim ve kampanyaları keşfedin.' })
</script>

<template>
  <div class="container-page space-y-6 py-6">
    <Breadcrumb :items="[{ label: 'Kampanyalar' }]" />
    <header>
      <h1 class="text-3xl font-extrabold">Kampanyalar</h1>
      <p class="mt-1 text-slate-500">Sınırlı süreli fırsatlar ve indirimler.</p>
    </header>
    <ErrorState v-if="catalog.error" :message="catalog.error" @retry="catalog.fetchTaxonomy()" />
    <CampaignStrip v-else :campaigns="catalog.campaigns" />
  </div>
</template>
