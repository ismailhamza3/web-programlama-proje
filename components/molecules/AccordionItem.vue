<script setup lang="ts">
defineProps<{ title: string }>()
const open = ref(false)
</script>

<template>
  <div class="rounded-2xl border border-slate-200 bg-white">
    <button type="button" class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold" :aria-expanded="open" @click="open = !open">
      {{ title }}
      <AppIcon :name="open ? 'minus' : 'plus'" :size="18" />
    </button>
    <div v-show="open" class="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600"><slot /></div>
  </div>
</template>
