<script setup lang="ts">
const listing = await useProductListing({ key: 'ai-listing', fixed: () => ({ category: 'dizustu-bilgisayarlar' }) })
usePageSeo({ title: 'NOVA AI', description: 'Yapay zeka uygulamaları için öne çıkan dizüstü bilgisayarlar.' })
</script>

<template>
  <div class="container-page py-6">
    <Breadcrumb :items="[{ label: 'NOVA AI' }]" />
    <header class="mb-6 mt-4">
      <h1 class="text-3xl font-extrabold">NOVA AI</h1>
      <p class="mt-1 max-w-2xl text-slate-500">Yapay zeka uygulamaları için öne çıkan dizüstü bilgisayarlar.</p>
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
