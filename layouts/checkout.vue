<template>
  <div class="flex min-h-screen flex-col bg-slate-50">
    <header class="border-b border-slate-200 bg-white">
      <div class="container-page flex items-center justify-between py-4">
        <NuxtLink to="/" aria-label="Ana sayfa"><AppLogo /></NuxtLink>
        <span class="flex items-center gap-2 text-sm font-semibold text-emerald-700"><AppIcon name="lock" :size="18" />Güvenli Ödeme</span>
        <NuxtLink to="/cart" class="hidden items-center gap-1 text-sm font-semibold text-slate-600 hover:text-ink-900 sm:flex">
          <AppIcon name="chevron-left" :size="16" />Sepete dön
        </NuxtLink>
      </div>
    </header>
    <main class="flex-1"><slot /></main>
    <footer class="border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">
      Bu bir eğitim projesidir. Gerçek ödeme alınmaz, kart bilgileri saklanmaz.
    </footer>
  </div>
</template>
