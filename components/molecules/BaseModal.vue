<script setup lang="ts">
const props = withDefaults(defineProps<{ open: boolean; title?: string; size?: 'sm' | 'md' | 'lg' }>(), { size: 'md' })
const emit = defineEmits<{ (e: 'close'): void }>()

const widths = { sm: 'max-w-md', md: 'max-w-xl', lg: 'max-w-4xl' }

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
        <div v-if="open" class="fixed inset-0 z-50 flex items-end justify-center bg-ink-950/60 p-0 sm:items-center sm:p-4" @mousedown.self="emit('close')">
          <Transition name="pop" appear>
            <div
              v-if="open"
              class="relative max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white shadow-pop sm:rounded-2xl"
              :class="widths[size]"
              role="dialog"
              aria-modal="true"
              :aria-label="title"
            >
              <div class="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-5 py-4">
                <h2 class="text-lg font-bold">{{ title }}</h2>
                <AppIconButton icon="x" label="Kapat" :size="20" @click="emit('close')" />
              </div>
              <div class="p-5"><slot /></div>
            </div>
          </Transition>
        </div>
      </Transition>
    </Teleport>
  </ClientOnly>
</template>
