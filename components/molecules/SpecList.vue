<script setup lang="ts">
defineProps<{ specs: Record<string, string> }>()
</script>

<template>
  <dl class="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white text-sm">
    <div v-for="(value, key) in specs" :key="key" class="grid grid-cols-3 gap-4 px-4 py-3 odd:bg-slate-50/60">
      <dt class="font-semibold text-slate-600">{{ key }}</dt>
      <dd class="col-span-2 text-ink-900">{{ value }}</dd>
    </div>
  </dl>
</template>
