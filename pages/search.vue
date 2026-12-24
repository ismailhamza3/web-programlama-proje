<script setup lang="ts">
const route = useRoute()
const q = computed(() => (typeof route.query.q === 'string' ? route.query.q.trim() : ''))

const listing = await useProductListing({
  key: 'search-listing',
  mode: 'search',
  fixed: () => ({ q: q.value || 'a' }),
})

usePageSeo({
  title: () => (q.value ? `"${q.value}" arama sonuçları` : 'Arama'),
  description: () => `${q.value} için arama sonuçları`,
  noindex: true,
})
</script>

<template>
  <div class="container-page py-6">
    <Breadcrumb :items="[{ label: 'Arama' }]" />
    <header class="mb-6 mt-4">
      <h1 class="text-3xl font-extrabold">
        <template v-if="q">“{{ q }}” için sonuçlar</template>
        <template v-else>Ürün ara</template>
      </h1>
    </header>

    <EmptyState v-if="!q" icon="search" title="Aramaya başlayın" text="Üst çubuğa bir ürün, kategori veya marka adı yazın.">
      <AppButton to="/">Ana sayfaya dön</AppButton>
    </EmptyState>

    <ProductListing
      v-else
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
