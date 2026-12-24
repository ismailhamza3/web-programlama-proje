<script setup lang="ts">
import { iconPaths } from '~/utils/icons'

const props = withDefaults(
  defineProps<{
    name: string
    size?: number
    filled?: boolean
    strokeWidth?: number
  }>(),
  { size: 20, filled: false, strokeWidth: 2 },
)

const paths = computed(() => iconPaths(props.name))
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    :fill="filled ? 'currentColor' : 'none'"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
    class="inline-block shrink-0"
    v-html="paths"
  />
</template>
