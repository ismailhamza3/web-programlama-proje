<script setup lang="ts">
import type { MenuTab } from '~/utils/menu'
import type { Product } from '~/types'

const props = defineProps<{ tab: MenuTab }>()
defineEmits<{ close: [] }>()

const catalog = useCatalogStore()
const api = useProducts()
const active = ref(0)
const section = computed(() => props.tab.sections[active.value] ?? props.tab.sections[0]!)
const picks = ref<Product[]>([])

watch(() => props.tab, () => (active.value = 0))
watch(
  () => section.value.category,
  async (category) => {
    picks.value = []
    try {
      const res = await api.list({ category, limit: 2 })
      if (category === section.value.category) picks.value = res.data
    } catch {
      picks.value = []
    }
  },
  { immediate: true },
)
</script>

<template>
  <div class="relative mx-auto grid max-w-[1100px] grid-cols-4 py-8 text-[17px] text-[#444]">
    <ul class="border-r border-[#ddd]">
      <li v-for="(s, i) in tab.sections" :key="s.label">
        <NuxtLink
          :to="`/category/${s.category}`" class="block px-5 py-2.5"
          :class="i === active ? 'bg-[#f5f5f5] text-black' : ''"
          @mouseenter="active = i" @focus="active = i"
        >{{ s.label }}</NuxtLink>
      </li>
    </ul>
    <div class="border-r border-[#ddd] px-5">
      <p class="py-2 text-[#808080]">{{ section.heading }}</p>
      <NuxtLink v-for="l in section.links" :key="l.label" :to="l.to" class="flex items-center gap-3 py-2 hover:text-black">
        <AppIcon v-if="l.icon" :name="l.icon" :size="22" />{{ l.label }}
      </NuxtLink>
    </div>
    <div class="border-r border-[#ddd] px-5">
      <p class="py-2 text-[#808080]">SERİ</p>
      <NuxtLink :to="`/category/${section.category}`" class="block py-2 hover:text-black">Tüm Seriler</NuxtLink>
      <NuxtLink v-for="b in catalog.brands" :key="b.id" :to="`/category/${section.category}?brand=${b.slug}`" class="block py-2 hover:text-black">{{ b.name }}</NuxtLink>
    </div>
    <div class="space-y-4 px-5">
      <NuxtLink v-for="p in picks" :key="p.id" :to="`/product/${p.id}`" class="block bg-[#f5f5f5] p-4 text-center">
        <div class="aspect-[4/3]"><AppProductImage :hue="p.hue" :category-id="p.categoryId" :name="p.name" bare /></div>
        <p class="mt-2 text-base text-[#181818]">{{ p.name }}</p>
      </NuxtLink>
    </div>
    <button type="button" class="absolute -right-10 top-8 text-3xl font-light text-[#333]" aria-label="Menüyü kapat" @click="$emit('close')">×</button>
  </div>
</template>
