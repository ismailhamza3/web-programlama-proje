<script setup lang="ts">
const route = useRoute()
const catalog = useCatalogStore()
const slug = computed(() => String(route.params.slug))
const category = computed(() => catalog.categoryBySlug(slug.value))

if (catalog.loaded && !category.value) {
  throw createError({ statusCode: 404, statusMessage: 'Not Found', message: 'Kategori bulunamadı', fatal: true })
}

const listing = await useProductListing({ key: 'category-listing', fixed: () => ({ category: slug.value }) })

usePageSeo({
  title: () => category.value?.name ?? 'Kategori',
  description: () => category.value?.description ?? 'Kategori ürünleri',
})
</script>

<template>
  <div class="container-page py-6">
    <Breadcrumb :items="[{ label: category?.name ?? 'Kategori' }]" />
    <header class="mb-6 mt-4">
      <h1 class="text-3xl font-extrabold">{{ category?.name }}</h1>
      <p class="mt-1 max-w-2xl text-slate-500">{{ category?.description }}</p>
    </header>
    <p v-if="route.query.spec || route.query.size" class="mb-4 text-sm">
      Menü filtresi: <strong>{{ route.query.spec ?? `${route.query.size} inç` }}</strong>
      <NuxtLink :to="`/category/${slug}`" class="link ml-3">Kaldır</NuxtLink>
    </p>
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
