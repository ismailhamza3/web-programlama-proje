<script setup lang="ts">
withDefaults(
  defineProps<{
    icon: string
    label: string
    badge?: number
    size?: number
    tone?: 'dark' | 'light'
    filled?: boolean
    to?: string
  }>(),
  { badge: 0, size: 22, tone: 'light', filled: false },
)

const NuxtLink = resolveComponent('NuxtLink')
</script>

<template>
  <component
    :is="to ? NuxtLink : 'button'"
    :to="to"
    :type="to ? undefined : 'button'"
    :aria-label="label"
    :title="label"
    class="relative inline-flex h-10 w-10 items-center justify-center rounded-full transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
    :class="tone === 'dark' ? 'text-white hover:bg-white/10' : 'text-ink-900 hover:bg-slate-100'"
  >
    <AppIcon :name="icon" :size="size" :filled="filled" />
    <span
      v-if="badge > 0"
      class="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent-500 px-1 text-[11px] font-bold leading-none text-white"
    >
      {{ badge > 99 ? '99+' : badge }}
    </span>
  </component>
</template>
