<script setup lang="ts">
import { formatPrice } from '~/utils/format'

withDefaults(defineProps<{ value: number; size?: 'sm' | 'md' | 'lg' | 'xl'; muted?: boolean; strike?: boolean }>(), {
  size: 'md',
  muted: false,
  strike: false,
})

const sizes = { sm: 'text-sm', md: 'text-lg', lg: 'text-2xl', xl: 'text-3xl' }
</script>

<template>
  <span
    class="font-bold tabular-nums"
    :class="[sizes[size], muted ? 'text-slate-400' : 'text-ink-900', strike ? 'line-through font-medium' : '']"
  >
    {{ formatPrice(value) }}
  </span>
</template>
