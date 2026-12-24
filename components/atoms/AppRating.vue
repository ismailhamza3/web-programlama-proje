<script setup lang="ts">
import { ICONS } from '~/utils/icons'

const props = withDefaults(defineProps<{ value: number; count?: number; size?: number; showValue?: boolean }>(), {
  size: 14,
  showValue: false,
})

const star = ICONS.star ?? ''
const percent = computed(() => `${Math.max(0, Math.min(5, props.value)) * 20}%`)
</script>

<template>
  <span class="inline-flex items-center gap-1.5" :aria-label="`5 üzerinden ${value} puan`">
    <span class="relative inline-flex" :style="{ width: `${size * 5}px`, height: `${size}px` }">
      <svg
        v-for="i in 5"
        :key="`bg-${i}`"
        :width="size"
        :height="size"
        viewBox="0 0 24 24"
        fill="#e2e8f0"
        stroke="#e2e8f0"
        stroke-width="1"
        class="shrink-0"
        v-html="star"
      />
      <span class="absolute inset-y-0 left-0 flex overflow-hidden" :style="{ width: percent }">
        <svg
          v-for="i in 5"
          :key="`fg-${i}`"
          :width="size"
          :height="size"
          viewBox="0 0 24 24"
          fill="#f59e0b"
          stroke="#f59e0b"
          stroke-width="1"
          class="shrink-0"
          v-html="star"
        />
      </span>
    </span>
    <span v-if="showValue" class="text-xs font-semibold text-slate-700">{{ value.toFixed(1) }}</span>
    <span v-if="count !== undefined" class="text-xs text-slate-500">({{ count }})</span>
  </span>
</template>
