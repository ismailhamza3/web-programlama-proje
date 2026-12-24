<script setup lang="ts">
const catalog = useCatalogStore()

// Kategori/marka/kampanya/banner verisi bir kez yüklenir (SSR'da sunucuda, sonuç istemciye aktarılır)
await callOnce('taxonomy', () => catalog.fetchTaxonomy())

// Sunucu/derleme sırasında API'ye ulaşılamadıysa tarayıcıda bir kez daha dene
onMounted(() => {
  if (!catalog.loaded) void catalog.fetchTaxonomy()
})
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>

    <!-- tüm layout'larda ortak çekmece / modal / bildirimler -->
    <MiniCart />
    <MobileMenu />
    <LoginModal />
    <QuickViewModal />
    <AddressModal />
    <ToastHost />
  </div>
</template>
