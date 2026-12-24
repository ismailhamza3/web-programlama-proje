<script setup lang="ts">
const props = defineProps<{ page: number; totalPages: number }>()
const emit = defineEmits<{ (e: 'update:page', value: number): void }>()

// 1 … 4 5 6 … 20 biçiminde sayfa listesi
const pages = computed<(number | '…')[]>(() => {
  const total = props.totalPages
  const cur = props.page
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const set = new Set([1, total, cur - 1, cur, cur + 1])
  const sorted = [...set].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b)
  const out: (number | '…')[] = []
  sorted.forEach((n, i) => {
    const prev = sorted[i - 1]
    if (prev !== undefined && n - prev > 1) out.push('…')
    out.push(n)
  })
  return out
})
</script>

<template>
  <nav v-if="totalPages > 1" class="flex items-center justify-center gap-1" aria-label="Sayfalama">
    <button
      type="button"
      class="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white hover:border-ink-900 disabled:opacity-40"
      :disabled="page <= 1"
      aria-label="Önceki sayfa"
      @click="emit('update:page', page - 1)"
    >
      <AppIcon name="chevron-left" :size="18" />
    </button>
    <template v-for="(p, i) in pages" :key="i">
      <span v-if="p === '…'" class="px-1 text-slate-400">…</span>
      <button
        v-else
        type="button"
        class="h-10 min-w-10 rounded-xl border px-3 text-sm font-semibold"
        :class="p === page ? 'border-ink-900 bg-ink-900 text-white' : 'border-slate-200 bg-white hover:border-ink-900'"
        :aria-current="p === page ? 'page' : undefined"
        @click="emit('update:page', p)"
      >
        {{ p }}
      </button>
    </template>
    <button
      type="button"
      class="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white hover:border-ink-900 disabled:opacity-40"
      :disabled="page >= totalPages"
      aria-label="Sonraki sayfa"
      @click="emit('update:page', page + 1)"
    >
      <AppIcon name="chevron-right" :size="18" />
    </button>
  </nav>
</template>
