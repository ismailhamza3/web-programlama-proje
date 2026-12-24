<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
usePageSeo({ title: 'Adreslerim', noindex: true })

const addresses = useAddressesStore()
const ui = useUiStore()
const toast = useToast()

onMounted(() => addresses.load())

async function remove(id: string) {
  await addresses.remove(id)
  toast.info('Adres silindi')
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between gap-3">
      <h1 class="text-2xl font-extrabold">Adreslerim</h1>
      <AppButton @click="ui.openAddress()"><AppIcon name="plus" :size="16" />Yeni Adres</AppButton>
    </div>

    <div v-if="addresses.loading" class="grid gap-4 md:grid-cols-2"><AppSkeleton v-for="n in 2" :key="n" class="h-40 w-full" /></div>
    <EmptyState v-else-if="addresses.list.length === 0" icon="map-pin" title="Kayıtlı adresiniz yok" text="Ödeme sırasında hızlıca seçebilmek için adres ekleyin." />
    <div v-else class="grid gap-4 md:grid-cols-2">
      <AddressCard v-for="a in addresses.list" :key="a.id" :address="a" @edit="ui.openAddress(a.id)" @remove="remove(a.id)" />
    </div>
  </div>
</template>
