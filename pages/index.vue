<script setup lang="ts">
usePageSeo({
  title: 'Teknolojinin Yeni Merkezi',
  description: 'Dizüstü bilgisayar, oyun bilgisayarı, monitör, telefon ve aksesuarlarda kampanyalı fiyatlar. NOVA örnek e-ticaret projesi.',
})

const catalog = useCatalogStore()
const api = useProducts()

const { data, pending, error, refresh } = await useAsyncData('home-shelves', async () => {
  const [featured, fresh] = await Promise.all([api.featured(24), api.newest(4)])
  return { featured, fresh }
})

async function retry() {
  await catalog.fetchTaxonomy()
  await refresh()
}
const tab = ref('')
const deals = computed(() =>
  (data.value?.featured ?? []).filter((p) => !tab.value || p.categoryId === tab.value).slice(0, 4),
)
const dealTabs = computed(() => [{ id: '', name: 'Tümü' }, ...catalog.categories.slice(0, 4)])
</script>

<template>
  <div>
    <AnnouncementBar />

    <ErrorState v-if="error || catalog.error" :message="catalog.error ?? error?.message" @retry="retry" />

    <template v-else>
      <HeroCarousel v-if="catalog.banners.length" :banners="catalog.banners" />

      <div class="space-y-3 pt-3">
        <section
          v-for="(b, i) in catalog.banners.slice(1)" :key="b.id"
          class="flex min-h-[420px] flex-col items-center justify-start px-4 pt-14 text-center text-white"
          :style="{ background: `radial-gradient(circle at 50% 75%, hsl(${b.hue2} 60% 36%), #07080b 75%)` }"
        >
          <h2 class="text-3xl font-semibold !text-white sm:text-4xl">{{ b.title }}</h2>
          <p class="mt-3 max-w-2xl text-white/80">{{ b.subtitle }}</p>
          <NuxtLink :to="b.link" class="mt-5 text-[#4aa3ff] hover:underline">{{ b.cta }} ›</NuxtLink>
          <div class="my-8 aspect-[4/3] w-full max-w-md overflow-hidden rounded-2xl shadow-pop">
            <AppProductImage :hue="b.hue2" :category-id="['c02', 'c04', 'c01'][i % 3]" :name="b.title" :rounded="false" />
          </div>
        </section>
      </div>

      <section class="mt-3 grid gap-3 px-3 md:grid-cols-2">
        <NuxtLink
          v-for="c in catalog.categories.slice(0, 4)" :key="c.id" :to="`/category/${c.slug}`"
          class="flex flex-col items-center bg-[#f5f5f5] px-4 pt-10 text-center"
        >
          <h3 class="text-2xl font-semibold text-[#181818]">{{ c.name }}</h3>
          <span class="mt-2 text-brand-600">Keşfet ›</span>
          <div class="mt-6 h-60 w-full max-w-sm"><AppProductImage :hue="c.hue" :category-id="c.id" :name="c.name" :rounded="false" /></div>
        </NuxtLink>
      </section>

      <section class="mx-auto max-w-[1440px] px-4 pt-14">
        <h2 class="mb-6 text-center text-3xl font-semibold">Kampanyalar ve Etkinlikler</h2>
        <CampaignStrip :campaigns="catalog.campaigns" />
        <p class="mt-4 text-center"><NuxtLink to="/campaigns" class="text-brand-600 hover:underline">Tümünü Gör ›</NuxtLink></p>
      </section>

      <section class="mx-auto max-w-[1440px] px-4 py-14">
        <h2 class="text-center text-3xl font-semibold">Sıcak Fırsatlar</h2>
        <div class="my-6 flex flex-wrap justify-center gap-6">
          <button
            v-for="t in dealTabs" :key="t.id" type="button" class="border-b-2 pb-2"
            :class="tab === t.id ? 'border-black text-black' : 'border-transparent text-[#595959]'"
            @click="tab = t.id"
          >{{ t.name }}</button>
        </div>
        <ProductGrid :products="deals" :loading="pending" />
      </section>
    </template>
  </div>
</template>
