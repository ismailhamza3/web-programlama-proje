<script setup lang="ts">
import type { SearchSuggestion } from '~/types'
import { MENU_TABS } from '~/utils/menu'

const catalog = useCatalogStore()
const cart = useCartStore()
const favorites = useFavoritesStore()
const auth = useAuthStore()
const ui = useUiStore()
const router = useRouter()
const route = useRoute()
const products = useProducts()
const { requireLogin } = useAuth()

const query = ref(typeof route.query.q === 'string' ? route.query.q : '')
const debounced = useDebounce(query, 250)
const suggestions = ref<SearchSuggestion[]>([])

watch(debounced, async (v) => {
  const term = v.trim()
  if (term.length < 2) {
    suggestions.value = []
    return
  }
  try {
    suggestions.value = await products.suggestions(term)
  } catch {
    suggestions.value = []
  }
})

function submit() {
  const term = query.value.trim()
  if (!term) return
  suggestions.value = []
  void router.push({ path: '/search', query: { q: term } })
}

function pick(s: SearchSuggestion) {
  query.value = ''
  suggestions.value = []
  void router.push(s.to)
}

function openFavorites() {
  if (requireLogin('Favorilerinizi görmek için giriş yapın')) void router.push('/account/favorites')
}
const tabs = MENU_TABS
const openTab = ref<number | null>(null)
const searchOpen = ref(false)
const currentTab = computed(() => (openTab.value === null ? undefined : tabs[openTab.value]))
function show(i: number) {
  openTab.value = i
}
watch(() => route.fullPath, () => {
  openTab.value = null
  searchOpen.value = false
})
</script>

<template>
  <header class="sticky top-0 z-30 bg-white" @mouseleave="openTab = null" @keydown.esc="openTab = null">
    <TopBrandBar />
    <div class="border-b border-[#ccc]">
      <div class="mx-auto flex h-[60px] max-w-[1560px] items-center gap-2 px-4">
        <AppIconButton class="xl:hidden" icon="menu" label="Menü" @click="ui.openDrawer('mobilemenu')" />
        <NuxtLink to="/" class="mr-4 shrink-0" aria-label="NOVA ana sayfa"><AppLogo /></NuxtLink>

        <nav class="hidden h-full flex-1 items-stretch justify-center xl:flex" aria-label="Kategoriler">
          <NuxtLink to="/store" class="flex items-center px-2 text-center text-[13px] leading-tight text-[#333] hover:text-black 2xl:px-3 2xl:text-[15px]" @mouseenter="openTab = null">Mağaza</NuxtLink>
          <NuxtLink to="/ai" class="flex items-center px-2 text-center text-[13px] leading-tight text-[#333] hover:text-black 2xl:px-3 2xl:text-[15px]" @mouseenter="openTab = null"><span class="whitespace-nowrap">AI ✦</span></NuxtLink>
          <button
            v-for="(t, i) in tabs" :key="t.label" type="button"
            class="max-w-36 border-b-2 px-1.5 text-center text-[13px] leading-tight text-[#333] xl:px-3 xl:text-[14px] 2xl:px-3 2xl:text-[15px]"
            :class="openTab === i ? 'border-black text-black' : 'border-transparent'"
            :aria-expanded="openTab === i" @mouseenter="show(i)" @click="show(i)"
          >{{ t.label }}</button>
          <NuxtLink to="/campaigns" class="flex items-center px-2 text-center text-[13px] leading-tight text-[#333] hover:text-black 2xl:px-3 2xl:text-[15px]" @mouseenter="openTab = null">Kampanyalar</NuxtLink>
          <NuxtLink to="/offers" class="flex items-center px-2 text-center text-[13px] leading-tight text-[#333] hover:text-black 2xl:px-3 2xl:text-[15px]" @mouseenter="openTab = null">Özel Teklifler</NuxtLink>
          <NuxtLink to="/faq" class="flex items-center px-2 text-center text-[13px] leading-tight text-[#333] hover:text-black 2xl:px-3 2xl:text-[15px]" @mouseenter="openTab = null">Destek</NuxtLink>
        </nav>

        <div class="ml-auto flex items-center gap-1">
          <AppIconButton icon="search" label="Ara" @click="searchOpen = !searchOpen" />
          <AppIconButton icon="heart" label="Favorilerim" :badge="favorites.count" @click="openFavorites" />
          <AppIconButton icon="cart" label="Sepetim" :badge="cart.count" @click="ui.openDrawer('minicart')" />
          <AppIconButton v-if="auth.isLoggedIn" icon="user" label="Hesabım" to="/account" />
          <AppIconButton v-else icon="user" label="Giriş yap" @click="ui.openModal('login')" />
        </div>
      </div>
    </div>

    <div v-if="searchOpen" class="mx-auto max-w-2xl px-4 py-3">
      <SearchBar v-model="query" :suggestions="suggestions" @submit="submit" @pick="pick" />
    </div>

    <div v-if="currentTab" class="absolute inset-x-0 top-full hidden max-h-[calc(100vh-120px)] overflow-y-auto border-b border-[#ccc] bg-white xl:block">
      <MegaMenu :tab="currentTab" @close="openTab = null" />
    </div>
  </header>
</template>
