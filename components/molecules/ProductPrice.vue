<script setup lang="ts">
import { discountPercent } from '~/utils/format'

const props = withDefaults(defineProps<{ price: number; oldPrice?: number | null; size?: 'md' | 'lg' | 'xl' }>(), {
  oldPrice: null,
  size: 'md',
})

const percent = computed(() => discountPercent(props.price, props.oldPrice))
</script>

<template>
  <div class="flex flex-wrap items-baseline gap-x-2 gap-y-1">
    <AppPrice :value="price" :size="size" />
    <template v-if="oldPrice && percent > 0">
      <AppPrice :value="oldPrice" size="sm" muted strike />
      <AppBadge variant="accent">%{{ percent }} indirim</AppBadge>
    </template>
  </div>
</template>
