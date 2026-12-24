<script setup lang="ts">
const route = useRoute()
const catalog = useCatalogStore()
const slug = computed(() => String(route.params.slug))
const brand = computed(() => catalog.brandBySlug(slug.value))

if (catalog.loaded && !brand.value) {
  throw createError({ statusCode: 404, statusMessage: 'Not Found', message: 'Marka bulunamadı', fatal: true })
}

const listing = await useProductListing({ key: 'brand-listing', fixed: () => ({ brand: slug.value }) })

usePageSeo({
  title: () => brand.value?.name ?? 'Marka',
  description: () => `${brand.value?.name ?? 'Marka'} ürünleri: ${brand.value?.tagline ?? ''}`,
})
</script>

<template>
  <div class="container-page py-6">
    <Breadcrumb :items="[{ label: 'Markalar' }, { label: brand?.name ?? '' }]" />
    <header
      v-if="brand"
      class="relative my-5 overflow-hidden rounded-3xl p-8 text-white sm:p-12"
      :style="{ background: `linear-gradient(120deg, hsl(${brand.hue} 60% 20%), hsl(${(brand.hue + 40) % 360} 65% 36%))` }"
    >
      <span class="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/10" />
      <p class="relative text-xs font-bold uppercase tracking-[0.3em] text-white/70">Marka Mağazası</p>
      <h1 class="relative mt-2 text-4xl font-black uppercase tracking-[0.2em] text-white sm:text-5xl">{{ brand.name }}</h1>
      <p class="relative mt-2 text-white/85">{{ brand.tagline }}</p>
      <p class="relative mt-4 text-sm text-white/70">{{ brand.productCount }} ürün</p>
    </header>
    <ProductListing
      :result="listing.data.value"
      :state="listing.state.value"
      :pending="listing.pending.value"
      :error="listing.error.value"
      :show-brands="false"
      @change="listing.change"
      @clear="listing.clear"
      @retry="listing.refresh"
    />
  </div>
</template>
