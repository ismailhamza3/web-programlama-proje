<script setup lang="ts">
import type { ListingState, ProductListResponse } from '~/types'

const props = withDefaults(
  defineProps<{
    result: ProductListResponse | null | undefined
    state: ListingState
    pending: boolean
    error: unknown
    showBrands?: boolean
  }>(),
  { showBrands: true },
)
const emit = defineEmits<{ (e: 'change', patch: Partial<ListingState>): void; (e: 'clear'): void; (e: 'retry'): void }>()

const ui = useUiStore()
const catalog = useCatalogStore()

const products = computed(() => props.result?.data ?? [])
const meta = computed(() => props.result?.meta)
const activeBrandNames = computed(() =>
  props.state.brands.map((slug) => ({ slug, name: catalog.brandBySlug(slug)?.name ?? slug })),
)
</script>

<template>
  <div class="grid gap-8 lg:grid-cols-[260px_1fr]">
    <aside class="hidden lg:block">
      <div class="sticky top-36 rounded-2xl bg-white p-5 shadow-card">
        <FilterSidebar :facets="result?.facets" :state="state" :show-brands="showBrands" @change="emit('change', $event)" @clear="emit('clear')" />
      </div>
    </aside>

    <div class="min-w-0">
      <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <AppButton class="lg:hidden" variant="outline" size="sm" @click="ui.openDrawer('filters')"><AppIcon name="filter" :size="16" />Filtrele</AppButton>
          <p v-if="meta" class="text-sm text-slate-500"><strong class="text-ink-900">{{ meta.total }}</strong> ürün</p>
        </div>
        <SortSelect :model-value="state.sort" @update:model-value="emit('change', { sort: $event })" />
      </div>

      <div v-if="activeBrandNames.length || state.minPrice !== undefined || state.maxPrice !== undefined || state.inStock" class="mb-4 flex flex-wrap gap-2">
        <AppTag v-for="b in activeBrandNames" :key="b.slug" removable @remove="emit('change', { brands: state.brands.filter((x) => x !== b.slug) })">{{ b.name }}</AppTag>
        <AppTag v-if="state.minPrice !== undefined || state.maxPrice !== undefined" removable @remove="emit('change', { minPrice: undefined, maxPrice: undefined })">
          {{ state.minPrice ?? 0 }} – {{ state.maxPrice ?? '∞' }} ₺
        </AppTag>
        <AppTag v-if="state.inStock" removable @remove="emit('change', { inStock: false })">Stokta var</AppTag>
      </div>

      <ErrorState v-if="error && !pending" :message="error instanceof Error ? error.message : undefined" @retry="emit('retry')" />
      <template v-else>
        <ProductGrid :products="products" :loading="pending && !result" :columns="3" empty-title="Aramanıza uygun ürün bulunamadı">
          <template #empty>
            <AppButton variant="outline" @click="emit('clear')">Filtreleri temizle</AppButton>
          </template>
        </ProductGrid>
        <div v-if="meta" class="mt-8">
          <Pagination :page="meta.page" :total-pages="meta.totalPages" @update:page="emit('change', { page: $event })" />
        </div>
      </template>
    </div>

    <FilterDrawer :result-count="meta?.total">
      <FilterSidebar :facets="result?.facets" :state="state" :show-brands="showBrands" @change="emit('change', $event)" @clear="emit('clear')" />
    </FilterDrawer>
  </div>
</template>
