<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'danger'
    size?: 'sm' | 'md' | 'lg'
    to?: string
    type?: 'button' | 'submit' | 'reset'
    block?: boolean
    loading?: boolean
    disabled?: boolean
  }>(),
  { variant: 'primary', size: 'md', type: 'button', block: false, loading: false, disabled: false },
)

const NuxtLink = resolveComponent('NuxtLink')

const classes = computed(() => {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'
  const sizes = { sm: 'px-3 py-1.5 text-sm', md: 'px-5 py-2.5 text-sm', lg: 'px-7 py-3.5 text-base' }
  const variants = {
    primary: 'bg-ink-900 text-white hover:bg-ink-700',
    secondary: 'bg-brand-500 text-white hover:bg-brand-600',
    accent: 'bg-accent-500 text-white hover:bg-accent-600',
    outline: 'border border-slate-300 bg-white text-ink-900 hover:border-ink-900',
    ghost: 'text-ink-900 hover:bg-slate-100',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  }
  return [base, sizes[props.size], variants[props.variant], props.block ? 'w-full' : '']
})
</script>

<template>
  <component
    :is="to ? NuxtLink : 'button'"
    :to="to"
    :type="to ? undefined : type"
    :disabled="to ? undefined : disabled || loading"
    :class="classes"
  >
    <AppSpinner v-if="loading" :size="16" />
    <slot />
  </component>
</template>
