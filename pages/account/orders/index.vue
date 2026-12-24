<script setup lang="ts">
import { ORDER_STATUS_LABELS, formatDate, formatPrice } from '~/utils/format'

definePageMeta({ layout: 'account', middleware: 'auth' })
usePageSeo({ title: 'Siparişlerim', noindex: true })

const orders = useOrdersStore()
onMounted(() => orders.load())

const variants = { processing: 'info', shipped: 'accent', delivered: 'success', cancelled: 'danger' } as const
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-extrabold">Siparişlerim</h1>

    <div v-if="orders.loading" class="space-y-3"><AppSkeleton v-for="n in 3" :key="n" class="h-24 w-full" /></div>

    <EmptyState v-else-if="orders.list.length === 0" icon="package" title="Henüz siparişiniz yok" text="Verdiğiniz siparişler burada listelenir.">
      <AppButton to="/">Alışverişe başla</AppButton>
    </EmptyState>

    <ul v-else class="space-y-3">
      <li v-for="o in orders.list" :key="o.id">
        <NuxtLink :to="`/account/orders/${o.id}`" class="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-card transition hover:shadow-pop">
          <div>
            <p class="font-bold">{{ o.number }}</p>
            <p class="text-sm text-slate-500">{{ formatDate(o.createdAt) }} · {{ o.lines.length }} kalem</p>
          </div>
          <div class="flex items-center gap-4">
            <AppBadge :variant="variants[o.status]" size="md">{{ ORDER_STATUS_LABELS[o.status] }}</AppBadge>
            <span class="font-extrabold tabular-nums">{{ formatPrice(o.total) }}</span>
            <AppIcon name="chevron-right" :size="18" class="text-slate-400" />
          </div>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>
