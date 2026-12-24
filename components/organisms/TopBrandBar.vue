<script setup lang="ts">
const lines = [
  { label: 'NOVA Oyun', to: '/category/oyun-bilgisayarlari' },
  { label: 'NOVA Studio', to: '/category/monitorler' },
  { label: 'NOVA IoT', to: '/category/ag-urunleri' },
]
</script>

<template>
  <div class="hidden border-b border-[#ddd] bg-white text-sm md:block">
    <div class="mx-auto flex h-11 max-w-[1560px] items-center justify-between px-4">
      <ul class="flex divide-x divide-[#ddd]">
        <li v-for="l in lines" :key="l.to">
          <NuxtLink :to="l.to" class="block px-6 font-semibold text-[#999] hover:text-black">{{ l.label }}</NuxtLink>
        </li>
      </ul>
      <div class="flex gap-5 text-[#333]">
        <NuxtLink to="/about" class="hover:underline">NOVA Hakkında</NuxtLink>
        <NuxtLink to="/contact" class="hover:underline">Kurumsal</NuxtLink>
      </div>
    </div>
  </div>
</template>
