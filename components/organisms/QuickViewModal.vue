<script setup lang="ts">
const ui = useUiStore()
const catalog = useCatalogStore()
const { addProduct } = useCart()

const product = computed(() => ui.quickViewProduct)

function add() {
  if (!product.value) return
  if (addProduct(product.value, { openDrawer: false })) ui.closeModal()
}
</script>

<template>
  <BaseModal :open="ui.modal === 'quickview' && !!product" title="Hızlı Bakış" size="lg" @close="ui.closeModal()">
    <div v-if="product" class="grid gap-6 md:grid-cols-2">
      <div class="aspect-[4/3] overflow-hidden rounded-2xl"><AppProductImage :hue="product.hue" :category-id="product.categoryId" :name="product.name" /></div>
      <div class="space-y-3">
        <p class="text-xs font-semibold uppercase tracking-wide text-brand-700">{{ catalog.brandById(product.brandId)?.name }}</p>
        <h3 class="text-xl font-extrabold">{{ product.name }}</h3>
        <AppRating :value="product.rating" :count="product.reviewCount" show-value />
        <ProductPrice :price="product.price" :old-price="product.oldPrice" size="lg" />
        <p class="text-sm text-slate-600">{{ product.shortDescription }}</p>
        <ul class="space-y-1 text-sm text-slate-600">
          <li v-for="(v, k) in Object.fromEntries(Object.entries(product.specs).slice(0, 4))" :key="k"><strong class="text-ink-900">{{ k }}:</strong> {{ v }}</li>
        </ul>
        <div class="flex flex-wrap gap-3 pt-2">
          <AppButton :disabled="product.stock === 0" @click="add"><AppIcon name="cart" :size="18" />Sepete Ekle</AppButton>
          <AppButton variant="outline" :to="`/product/${product.id}`" @click="ui.closeModal()">Ürün Detayı</AppButton>
        </div>
      </div>
    </div>
  </BaseModal>
</template>
