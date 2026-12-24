<script setup lang="ts">
const items = [
  { text: 'NOVA üyelerine özel fırsatlar.', cta: 'Şimdi katılın', to: '/register' },
  { text: 'Standart teslimat ve iade koşullarını inceleyin.', cta: 'Ayrıntılar', to: '/returns' },
  { text: 'Yeni kampanyalar mağazada.', cta: 'Göz atın', to: '/campaigns' },
]
const index = ref(0)
const move = (step: number) => {
  index.value = (index.value + step + items.length) % items.length
}
const current = computed(() => items[index.value]!)
</script>

<template>
  <div class="bg-[#f5f5f5] text-sm text-[#181818]">
    <div class="mx-auto flex min-h-[60px] max-w-[1560px] items-center justify-between gap-2 px-4">
      <AppIconButton icon="chevron-left" label="Önceki duyuru" @click="move(-1)" />
      <p class="text-center" aria-live="polite">
        {{ current.text }} <NuxtLink :to="current.to" class="text-brand-600 hover:underline">{{ current.cta }} ›</NuxtLink>
      </p>
      <AppIconButton icon="chevron-right" label="Sonraki duyuru" @click="move(1)" />
    </div>
  </div>
</template>
