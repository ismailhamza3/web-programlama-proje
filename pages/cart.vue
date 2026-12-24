<script setup lang="ts">
import { formatPrice } from '~/utils/format'

usePageSeo({ title: 'Sepetim', noindex: true })

const cart = useCartStore()
const auth = useAuthStore()
const ui = useUiStore()

onMounted(() => cart.ensureLoaded())

function checkout() {
  if (!auth.isLoggedIn) {
    ui.pushToast('info', 'Ödemeye geçmek için giriş yapın')
    return navigateTo({ path: '/login', query: { redirect: '/checkout' } })
  }
  return navigateTo('/checkout')
}
</script>

<template>
  <div class="container-page py-6">
    <Breadcrumb :items="[{ label: 'Sepetim' }]" />
    <h1 class="mb-6 mt-4 text-3xl font-extrabold">Sepetim <span class="text-lg font-semibold text-slate-400">({{ cart.count }} ürün)</span></h1>

    <div v-if="!cart.loaded" class="space-y-4"><AppSkeleton v-for="n in 3" :key="n" class="h-28 w-full" /></div>

    <EmptyState v-else-if="cart.items.length === 0" icon="cart" title="Sepetiniz boş" text="Beğendiğiniz ürünleri sepete ekleyerek alışverişe başlayın.">
      <AppButton to="/">Alışverişe başla</AppButton>
    </EmptyState>

    <div v-else class="grid gap-8 lg:grid-cols-[1fr_380px]">
      <div class="space-y-4">
        <div class="rounded-2xl bg-white p-4 text-sm shadow-card">
          <p v-if="cart.freeShipping" class="font-semibold text-emerald-700">Ücretsiz kargo kazandınız.</p>
          <p v-else>Ücretsiz kargo için <strong>{{ formatPrice(cart.remainingForFreeShipping) }}</strong> daha ekleyin.</p>
        </div>
        <div v-for="item in cart.items" :key="item.key" class="rounded-2xl bg-white p-4 shadow-card">
          <CartItemRow :item="item" @update-quantity="cart.setQuantity(item.key, $event)" @remove="cart.remove(item.key)" />
        </div>
        <button type="button" class="text-sm font-semibold text-red-600 hover:underline" @click="cart.clear()">Sepeti temizle</button>
      </div>

      <CheckoutSummary :items="cart.items" :subtotal="cart.subtotal" :show-items="false">
        <AppButton block size="lg" variant="accent" @click="checkout">Ödemeye Geç</AppButton>
        <NuxtLink to="/" class="mt-3 block text-center text-sm font-semibold text-brand-700 hover:underline">Alışverişe devam et</NuxtLink>
      </CheckoutSummary>
    </div>
  </div>
</template>
