<script setup lang="ts">
const props = withDefaults(defineProps<{ open: boolean; title: string; side?: 'left' | 'right' }>(), { side: 'right' })
const emit = defineEmits<{ (e: 'close'): void }>()

function onKey(ev: KeyboardEvent) {
  if (ev.key === 'Escape' && props.open) emit('close')
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <ClientOnly>
    <Teleport to="body">
      <Transition name="fade">
        <div v-if="open" class="fixed inset-0 z-40 bg-ink-950/60" @click="emit('close')" />
      </Transition>
      <Transition :name="side === 'right' ? 'slide-right' : 'slide-left'">
        <aside
          v-if="open"
          class="fixed inset-y-0 z-50 flex w-full max-w-md flex-col bg-white shadow-pop"
          :class="side === 'right' ? 'right-0' : 'left-0'"
          role="dialog"
          aria-modal="true"
          :aria-label="title"
        >
          <div class="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 class="text-lg font-bold">{{ title }}</h2>
            <AppIconButton icon="x" label="Kapat" :size="20" @click="emit('close')" />
          </div>
          <div class="flex-1 overflow-y-auto"><slot /></div>
          <div v-if="$slots.footer" class="border-t border-slate-100 p-5"><slot name="footer" /></div>
        </aside>
      </Transition>
    </Teleport>
  </ClientOnly>
</template>
