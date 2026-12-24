<script setup lang="ts">
defineProps<{ hue: number; categoryId: string; name: string }>()

const shifts = [0, 28, -28, 56]
const active = ref(0)
</script>

<template>
  <div class="space-y-3">
    <div class="aspect-[4/3] overflow-hidden rounded-2xl bg-white shadow-card">
      <AppProductImage :hue="hue" :category-id="categoryId" :name="name" :shift="shifts[active] ?? 0" />
    </div>
    <div class="grid grid-cols-4 gap-3">
      <button
        v-for="(s, i) in shifts"
        :key="i"
        type="button"
        class="aspect-[4/3] overflow-hidden rounded-xl border-2 transition"
        :class="i === active ? 'border-brand-500' : 'border-transparent opacity-70 hover:opacity-100'"
        :aria-label="`Görsel ${i + 1}`"
        @click="active = i"
      >
        <AppProductImage :hue="hue" :category-id="categoryId" :name="name" :shift="s" />
      </button>
    </div>
  </div>
</template>
