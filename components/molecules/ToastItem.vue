<script setup lang="ts">
import type { ToastKind } from '~/types'

defineProps<{ kind: ToastKind; message: string }>()
const emit = defineEmits<{ (e: 'close'): void }>()

const icons: Record<ToastKind, string> = { success: 'check-circle', error: 'alert', info: 'info' }
const colors: Record<ToastKind, string> = { success: 'text-emerald-400', error: 'text-red-400', info: 'text-brand-400' }
</script>

<template>
  <div class="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl bg-ink-900 px-4 py-3 text-sm text-white shadow-pop" role="status">
    <AppIcon :name="icons[kind]" :size="20" :class="colors[kind]" />
    <p class="flex-1">{{ message }}</p>
    <button type="button" class="text-white/60 hover:text-white" aria-label="Kapat" @click="emit('close')">
      <AppIcon name="x" :size="16" />
    </button>
  </div>
</template>
