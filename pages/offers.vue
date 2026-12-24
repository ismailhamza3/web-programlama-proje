<script setup lang="ts">
const catalog = useCatalogStore()
usePageSeo({ title: 'Özel Teklifler', description: 'NOVA üyelerine özel indirimli ürün grupları.' })
</script>

<template>
  <div class="container-page py-6">
    <Breadcrumb :items="[{ label: 'Özel Teklifler' }]" />
    <h1 class="mb-6 mt-4 text-3xl font-extrabold">Özel Teklifler</h1>
    <CampaignStrip v-if="catalog.campaigns.length" :campaigns="catalog.campaigns" />
    <EmptyState v-else icon="tag" title="Şu anda teklif yok" text="Daha sonra tekrar bakın.">
      <AppButton to="/store">Mağazaya git</AppButton>
    </EmptyState>
  </div>
</template>
