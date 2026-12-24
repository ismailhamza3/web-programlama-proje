<template>
  <div class="flex min-h-screen flex-col bg-gradient-to-br from-ink-900 via-ink-800 to-brand-700">
    <div class="container-page flex items-center justify-between py-5">
      <NuxtLink to="/" aria-label="Ana sayfa"><AppLogo light /></NuxtLink>
      <NuxtLink to="/" class="flex items-center gap-1 text-sm font-semibold text-white/80 hover:text-white">
        <AppIcon name="chevron-left" :size="16" />Mağazaya dön
      </NuxtLink>
    </div>
    <main class="flex flex-1 items-center justify-center px-4 pb-12">
      <div class="w-full max-w-md rounded-3xl bg-white p-6 shadow-pop sm:p-8"><slot /></div>
    </main>
    <p class="pb-6 text-center text-xs text-white/50">© 2026 NOVA · Eğitim amaçlı proje</p>
  </div>
</template>
