<script setup lang="ts">
import { formatPrice } from '~/utils/format'

definePageMeta({ middleware: 'auth' })
usePageSeo({ title: 'Siparişiniz alındı', noindex: true })

const route = useRoute()
const orders = useOrdersStore()
const loaded = ref(false)

onMounted(async () => {
  if (!orders.list.length) await orders.load()
  loaded.value = true
})

const order = computed(() => orders.byId(String(route.params.id)))
</script>

<template>
  <div class="container-page py-12">
    <div v-if="!loaded" class="mx-auto max-w-xl"><AppSkeleton class="h-64 w-full" /></div>

    <EmptyState v-else-if="!order" icon="package" title="Sipariş bulunamadı" text="Bu sipariş mevcut değil veya size ait değil.">
      <AppButton to="/account/orders">Siparişlerime git</AppButton>
    </EmptyState>

    <div v-else class="mx-auto max-w-xl rounded-3xl bg-white p-8 text-center shadow-card">
      <span class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"><AppIcon name="check-circle" :size="42" /></span>
      <h1 class="mt-5 text-3xl font-extrabold">Siparişiniz alındı!</h1>
      <p class="mt-2 text-slate-500">Teşekkür ederiz. Sipariş numaranız:</p>
      <p class="mt-1 text-2xl font-black tracking-wider text-brand-700">{{ order.number }}</p>

      <dl class="mt-6 space-y-2 rounded-2xl bg-slate-50 p-4 text-left text-sm">
        <div class="flex justify-between"><dt class="text-slate-600">Ürün sayısı</dt><dd class="font-semibold">{{ order.lines.reduce((s, l) => s + l.quantity, 0) }}</dd></div>
        <div class="flex justify-between"><dt class="text-slate-600">Kargo</dt><dd class="font-semibold">{{ order.shippingMethod }}</dd></div>
        <div class="flex justify-between"><dt class="text-slate-600">Ödenen tutar</dt><dd class="font-extrabold">{{ formatPrice(order.total) }}</dd></div>
        <div class="flex justify-between"><dt class="text-slate-600">Kart</dt><dd class="font-semibold">**** {{ order.paymentLast4 }}</dd></div>
      </dl>

      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <AppButton :to="`/account/orders/${order.id}`">Sipariş detayı</AppButton>
        <AppButton to="/" variant="outline">Alışverişe devam et</AppButton>
      </div>
    </div>
  </div>
</template>
