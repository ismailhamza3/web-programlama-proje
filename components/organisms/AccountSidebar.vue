<script setup lang="ts">
const auth = useAuthStore()
const { logout } = useAuth()

const links = [
  { to: '/account', label: 'Profilim', icon: 'user', exact: true },
  { to: '/account/orders', label: 'Siparişlerim', icon: 'package', exact: false },
  { to: '/account/addresses', label: 'Adreslerim', icon: 'map-pin', exact: false },
  { to: '/account/favorites', label: 'Favorilerim', icon: 'heart', exact: false },
  { to: '/account/reviews', label: 'Değerlendirmelerim', icon: 'star', exact: false },
]
</script>

<template>
  <aside class="rounded-2xl bg-white p-4 shadow-card">
    <div class="mb-4 flex items-center gap-3 border-b border-slate-100 pb-4">
      <span class="flex h-12 w-12 items-center justify-center rounded-full bg-ink-900 text-lg font-bold text-white">{{ auth.user?.displayName?.charAt(0).toUpperCase() }}</span>
      <div class="min-w-0">
        <p class="truncate font-bold">{{ auth.user?.displayName }}</p>
        <p class="truncate text-xs text-slate-500">{{ auth.user?.email }}</p>
      </div>
    </div>
    <nav class="flex gap-1 overflow-x-auto lg:flex-col" aria-label="Hesap menüsü">
      <NuxtLink
        v-for="l in links"
        :key="l.to"
        :to="l.to"
        class="flex items-center gap-3 whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
        :exact-active-class="l.exact ? '!bg-ink-900 !text-white' : ''"
        :active-class="l.exact ? '' : '!bg-ink-900 !text-white'"
      >
        <AppIcon :name="l.icon" :size="18" />{{ l.label }}
      </NuxtLink>
      <button type="button" class="flex items-center gap-3 whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50" @click="logout">
        <AppIcon name="log-out" :size="18" />Çıkış Yap
      </button>
    </nav>
  </aside>
</template>
