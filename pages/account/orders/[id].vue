<script setup lang="ts">
import { ORDER_STATUS_LABELS, formatDate, formatPrice } from '~/utils/format'

definePageMeta({ layout: 'account', middleware: 'auth' })
usePageSeo({ title: 'Sipariş Detayı', noindex: true })

const route = useRoute()
const orders = useOrdersStore()
const toast = useToast()
const loaded = ref(false)

onMounted(async () => {
  if (!orders.list.length) await orders.load()
  loaded.value = true
})

const order = computed(() => orders.byId(String(route.params.id)))
const variants = { processing: 'info', shipped: 'accent', delivered: 'success', cancelled: 'danger' } as const

async function cancel() {
  if (!order.value) return
  await orders.cancel(order.value.id)
  toast.info('Sipariş iptal edildi')
}
</script>

<template>
  <div class="space-y-6">
    <NuxtLink to="/account/orders" class="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline"><AppIcon name="chevron-left" :size="16" />Siparişlerime dön</NuxtLink>

    <AppSkeleton v-if="!loaded" class="h-64 w-full" />
    <EmptyState v-else-if="!order" icon="package" title="Sipariş bulunamadı" text="Bu sipariş mevcut değil veya size ait değil." />

    <template v-else>
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 class="text-2xl font-extrabold">{{ order.number }}</h1>
          <p class="text-sm text-slate-500">{{ formatDate(order.createdAt) }}</p>
        </div>
        <AppBadge :variant="variants[order.status]" size="md">{{ ORDER_STATUS_LABELS[order.status] }}</AppBadge>
      </div>

      <div class="divide-y divide-slate-100 rounded-2xl bg-white shadow-card">
        <div v-for="(l, i) in order.lines" :key="i" class="flex items-center gap-4 p-4">
          <NuxtLink :to="`/product/${l.productId}`" class="h-16 w-20 shrink-0 overflow-hidden rounded-xl"><AppProductImage :hue="l.hue" :category-id="l.categoryId" :name="l.name" /></NuxtLink>
          <div class="min-w-0 flex-1">
            <NuxtLink :to="`/product/${l.productId}`" class="line-clamp-1 font-semibold hover:text-brand-700">{{ l.name }}</NuxtLink>
            <p class="text-xs text-slate-500">{{ l.quantity }} adet<template v-if="l.variantLabel"> · {{ l.variantLabel }}</template></p>
          </div>
          <span class="font-bold tabular-nums">{{ formatPrice(l.unitPrice * l.quantity) }}</span>
        </div>
      </div>

      <div class="grid gap-4 md:grid-cols-2">
        <div class="rounded-2xl bg-white p-5 text-sm shadow-card">
          <h2 class="mb-2 font-bold">Teslimat adresi</h2>
          <p class="text-slate-600">{{ order.address.fullName }} · {{ order.address.phone }}<br />{{ order.address.line }}<br />{{ order.address.district }} / {{ order.address.city }} {{ order.address.postalCode }}</p>
        </div>
        <dl class="space-y-2 rounded-2xl bg-white p-5 text-sm shadow-card">
          <div class="flex justify-between"><dt class="text-slate-600">Ara toplam</dt><dd class="tabular-nums">{{ formatPrice(order.subtotal) }}</dd></div>
          <div class="flex justify-between"><dt class="text-slate-600">Kargo ({{ order.shippingMethod }})</dt><dd class="tabular-nums">{{ order.shipping === 0 ? 'Ücretsiz' : formatPrice(order.shipping) }}</dd></div>
          <div class="flex justify-between"><dt class="text-slate-600">Ödeme</dt><dd>**** {{ order.paymentLast4 }}</dd></div>
          <div class="flex justify-between border-t border-slate-100 pt-2 text-base"><dt class="font-bold">Toplam</dt><dd class="font-extrabold tabular-nums">{{ formatPrice(order.total) }}</dd></div>
        </dl>
      </div>

      <AppButton v-if="order.status === 'processing'" variant="danger" @click="cancel">Siparişi iptal et</AppButton>
    </template>
  </div>
</template>
