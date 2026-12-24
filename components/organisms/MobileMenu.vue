<script setup lang="ts">
const ui = useUiStore()
const catalog = useCatalogStore()
const auth = useAuthStore()

function openLogin() {
  ui.openModal('login')
}
</script>

<template>
  <BaseDrawer :open="ui.drawer === 'mobilemenu'" title="Menü" side="left" @close="ui.closeDrawer()">
    <div class="p-5">
      <div class="mb-5 rounded-2xl bg-ink-900 p-4 text-white">
        <template v-if="auth.isLoggedIn">
          <p class="text-xs text-slate-400">Hoş geldiniz</p>
          <p class="font-bold">{{ auth.user?.displayName }}</p>
          <NuxtLink to="/account" class="mt-2 inline-block text-sm font-semibold text-brand-400" @click="ui.closeDrawer()">Hesabım</NuxtLink>
        </template>
        <template v-else>
          <p class="mb-3 text-sm">Siparişlerinizi ve favorilerinizi görmek için giriş yapın.</p>
          <AppButton variant="secondary" size="sm" @click="openLogin">Giriş Yap</AppButton>
        </template>
      </div>

      <h3 class="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Kategoriler</h3>
      <ul class="mb-6">
        <li v-for="c in catalog.categories" :key="c.id">
          <NuxtLink :to="`/category/${c.slug}`" class="flex items-center gap-3 rounded-xl px-3 py-3 font-semibold hover:bg-slate-100" @click="ui.closeDrawer()">
            <AppIcon :name="c.icon" :size="20" class="text-brand-700" />{{ c.name }}
          </NuxtLink>
        </li>
      </ul>

      <h3 class="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Diğer</h3>
      <ul>
        <li v-for="l in [{ to: '/store', label: 'Mağaza' }, { to: '/ai', label: 'NOVA AI' }, { to: '/offers', label: 'Özel Teklifler' }, { to: '/about', label: 'Kurumsal' }]" :key="l.to">
          <NuxtLink :to="l.to" class="block rounded-xl px-3 py-3 font-semibold hover:bg-slate-100" @click="ui.closeDrawer()">{{ l.label }}</NuxtLink>
        </li>
        <li><NuxtLink to="/campaigns" class="flex items-center gap-3 rounded-xl px-3 py-3 font-semibold text-accent-600 hover:bg-orange-50" @click="ui.closeDrawer()"><AppIcon name="tag" :size="20" />Kampanyalar</NuxtLink></li>
        <li><NuxtLink to="/faq" class="flex items-center gap-3 rounded-xl px-3 py-3 font-semibold hover:bg-slate-100" @click="ui.closeDrawer()"><AppIcon name="info" :size="20" />Yardım</NuxtLink></li>
        <li><NuxtLink to="/contact" class="flex items-center gap-3 rounded-xl px-3 py-3 font-semibold hover:bg-slate-100" @click="ui.closeDrawer()"><AppIcon name="mail" :size="20" />İletişim</NuxtLink></li>
      </ul>
    </div>
  </BaseDrawer>
</template>
