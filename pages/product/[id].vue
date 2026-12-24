<script setup lang="ts">
import { ApiClientError } from '~/composables/useApi'

const route = useRoute()
const catalog = useCatalogStore()
const api = useProducts()
const id = computed(() => String(route.params.id))

const { data, error, pending, refresh } = await useAsyncData(
  'product-detail',
  async () => {
    try {
      const product = await api.detail(id.value)
      const [related, reviews] = await Promise.all([api.related(product.id), api.reviews(product.id)])
      return { product, related, reviews }
    } catch (err) {
      if (err instanceof ApiClientError && err.status === 404) {
        throw createError({ statusCode: 404, statusMessage: 'Not Found', message: 'Ürün bulunamadı' })
      }
      throw err
    }
  },
  { watch: [id] },
)

if (error.value?.statusCode === 404) {
  throw createError({ statusCode: 404, statusMessage: 'Not Found', message: 'Ürün bulunamadı', fatal: true })
}

const product = computed(() => data.value?.product)
const category = computed(() => (product.value ? catalog.categoryById(product.value.categoryId) : undefined))
const brand = computed(() => (product.value ? catalog.brandById(product.value.brandId) : undefined))

usePageSeo({
  title: () => product.value?.name ?? 'Ürün',
  description: () => product.value?.description.slice(0, 155) ?? 'Ürün detayı',
})
</script>

<template>
  <div class="container-page space-y-12 py-6">
    <ErrorState v-if="error" :message="error.message" @retry="refresh" />

    <template v-else-if="product">
      <Breadcrumb
        :items="[
          { label: category?.name ?? 'Kategori', to: category ? `/category/${category.slug}` : undefined },
          { label: product.name },
        ]"
      />

      <div class="grid gap-8 lg:grid-cols-2">
        <ProductGallery :hue="product.hue" :category-id="product.categoryId" :name="product.name" />
        <ProductBuyBox :product="product" :brand-name="brand?.name" :category-name="category?.name" />
      </div>

      <section class="grid gap-8 lg:grid-cols-2">
        <div>
          <h2 class="mb-3 text-2xl font-extrabold">Ürün Açıklaması</h2>
          <p class="leading-relaxed text-slate-600">{{ product.description }}</p>
        </div>
        <div>
          <h2 class="mb-3 text-2xl font-extrabold">Teknik Özellikler</h2>
          <SpecList :specs="product.specs" />
        </div>
      </section>

      <ReviewSection :product-id="product.id" :product-name="product.name" :sample-reviews="data?.reviews ?? []" />

      <ProductShelf title="Benzer Ürünler" :products="(data?.related ?? []).slice(0, 4)" />
    </template>

    <div v-else-if="pending" class="grid gap-8 lg:grid-cols-2">
      <AppSkeleton class="aspect-[4/3]" />
      <div class="space-y-4"><AppSkeleton class="h-8 w-3/4" /><AppSkeleton class="h-6 w-1/3" /><AppSkeleton class="h-12 w-full" /></div>
    </div>
  </div>
</template>
