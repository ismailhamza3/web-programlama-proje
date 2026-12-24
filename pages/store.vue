<script setup lang="ts">
const listing = await useProductListing({ key: 'store-listing', fixed: () => ({}) })
usePageSeo({ title: 'NOVA Mağaza', description: 'Tüm NOVA katalog ürünleri tek sayfada.' })
</script>

<template>
  <div class="container-page py-6">
    <Breadcrumb :items="[{ label: 'NOVA Mağaza' }]" />
    <header class="mb-6 mt-4">
      <h1 class="text-3xl font-extrabold">NOVA Mağaza</h1>
      <p class="mt-1 max-w-2xl text-slate-500">Tüm NOVA katalog ürünleri tek sayfada.</p>
    </header>
    <ProductListing
      :result="listing.data.value"
      :state="listing.state.value"
      :pending="listing.pending.value"
      :error="listing.error.value"
      @change="listing.change"
      @clear="listing.clear"
      @retry="listing.refresh"
    />
  </div>
</template>
