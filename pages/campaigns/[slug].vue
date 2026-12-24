<script setup lang="ts">
import { formatDate } from '~/utils/format'

const route = useRoute()
const catalog = useCatalogStore()
const slug = computed(() => String(route.params.slug))
const campaign = computed(() => catalog.campaignBySlug(slug.value))

if (catalog.loaded && !campaign.value) {
  throw createError({ statusCode: 404, statusMessage: 'Not Found', message: 'Kampanya bulunamadı', fatal: true })
}

const listing = await useProductListing({ key: 'campaign-listing', fixed: () => ({ campaign: slug.value }) })

usePageSeo({
  title: () => campaign.value?.title ?? 'Kampanya',
  description: () => campaign.value?.description ?? 'Kampanya ürünleri',
})
</script>

<template>
  <div class="container-page py-6">
    <Breadcrumb :items="[{ label: 'Kampanyalar', to: '/campaigns' }, { label: campaign?.title ?? '' }]" />
    <header
      v-if="campaign"
      class="relative my-5 overflow-hidden rounded-3xl p-8 text-white sm:p-12"
      :style="{ background: `linear-gradient(120deg, hsl(${campaign.hue} 65% 24%), hsl(${(campaign.hue + 40) % 360} 70% 40%))` }"
    >
      <span class="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/10" />
      <span class="relative inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-widest">{{ campaign.discountLabel }} indirim</span>
      <h1 class="relative mt-3 text-3xl font-black text-white sm:text-4xl">{{ campaign.title }}</h1>
      <p class="relative mt-2 max-w-2xl text-white/85">{{ campaign.description }}</p>
      <p class="relative mt-4 flex items-center gap-2 text-sm text-white/80"><AppIcon name="clock" :size="16" />Kampanya bitiş: {{ formatDate(campaign.endsAt) }}</p>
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
